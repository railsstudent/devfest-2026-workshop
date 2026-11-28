import { exec } from 'node:child_process';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const execAsync = promisify(exec);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_RAW_BASE =
  process.env.PROMPTS_BASE_URL ||
  'https://raw.githubusercontent.com/railsstudent/devfest-2026-workshop/main/docs/prompts';

const TEMPLATES = [
  {
    id: 'country-animal-guide-v0-0-1',
    displayName: 'Country Animal Guide',
    file: 'country-animal-guide-v0-0-1.prompt',
  },
  {
    id: 'country-food-guide-v0-0-1',
    displayName: 'Country Food Guide',
    file: 'country-food-guide-v-0-0-1.prompt',
  },
  {
    id: 'summarize-youtube-url-v0-0-1',
    displayName: 'Summarize YouTube URL',
    file: 'summarize-youtube-url-v0-0-1.prompt',
  },
];

const isDryRun = process.argv.includes('--dry-run') || process.argv.includes('--validate-only');
const isLocal = process.argv.includes('--local');

async function resolveConfigValue(envValue, command) {
  if (envValue) {
    return envValue.trim();
  }
  const { stdout } = await execAsync(command);
  return stdout.trim();
}

async function loadPromptFile(filename) {
  if (isLocal) {
    return fs.readFile(path.join(__dirname, filename), 'utf8');
  }

  const url = `${REPO_RAW_BASE}/${filename}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url} (${res.status} ${res.statusText})`);
  }
  return res.text();
}

async function createTemplate({ id, displayName, file }, projectId, token) {
  const templateString = await loadPromptFile(file);
  const url = `https://firebasevertexai.googleapis.com/v1beta/projects/${projectId}/locations/global/templates?promptTemplateId=${id}${isDryRun ? '&validateOnly=true' : ''}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'X-Goog-User-Project': projectId,
    },
    body: JSON.stringify({ displayName, templateString }),
  });

  if (res.status === 409) {
    console.log(`⏭️ Already exists (skipped): ${id}`);
    return;
  }
  if (!res.ok) {
    console.error(`❌ Failed (${res.status}) for ${id}:\n${await res.text()}`);
    process.exitCode = 1;
    return;
  }
  console.log(`${isDryRun ? '✅ [DRY-RUN] Valid' : '✅ Created'}: ${id} (${displayName})`);
}

try {
  const [projectId, token] = await Promise.all([
    resolveConfigValue(process.env.PROJECT_ID, 'gcloud config get-value project'),
    resolveConfigValue(process.env.ACCESS_TOKEN, 'gcloud auth print-access-token'),
  ]);

  if (!projectId) {
    throw new Error('Could not determine Firebase Project ID. Set PROJECT_ID or run gcloud config set project <id>.');
  }
  if (!token) {
    throw new Error('Could not obtain access token from gcloud auth print-access-token.');
  }

  console.log(`Project: ${projectId}`);
  console.log(`Mode: ${isDryRun ? 'DRY-RUN (validateOnly=true)' : 'CREATE'}\n`);

  await Promise.all(TEMPLATES.map((template) => createTemplate(template, projectId, token)));
} catch (err) {
  console.error(`❌ ${err.message}`);
  process.exit(1);
}
