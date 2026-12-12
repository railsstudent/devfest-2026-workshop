author:            Connie Leung
summary:           Building a workshop to build an Angular web app with Firebase AI Logic Server Prompt Template
id:                angular-firebase-ai-logic-server-prompt-template
categories:        technology, ai
environments:      Codelabs
status:            draft
feedback link:     https://github.com/railsstudent/devfest-2026-workshop

# Build an Angular Web App with Firebase AI Logic Server Prompt Templates

<!-- ------------------------ -->

## Overview and Prerequisites

Duration: 4

Welcome to the **Build an Angular Web App with Firebase AI Logic Server Prompt Templates** workshop! This workshop is split into two parts:

1. **Part 1: Firebase Configuration** — Set up a Firebase project, configure billing with Google Cloud Credits, enable Firebase AI Logic (in template-only mode) and App Check, create Server Prompt Templates, and configure Firebase Remote Config.
2. **Part 2: Angular Web App Integration** — Connect an Angular application to Firebase AI Logic and Remote Config to invoke your Server Prompt Templates securely from the client.

### Prerequisites

* **Node.js 24+** installed (<a href="https://nodejs.org/" target="_blank" rel="noopener">https://nodejs.org/</a>) — *not required if using Cloud Shell*
* **Git** installed — *not required if using Cloud Shell*
* A **Gmail / Google account** (you can run all Part 2 commands and edits directly inside **Cloud Shell** in the Firebase Console if you do not have Git or Node.js installed locally)
* **Redeem the Google Cloud Credit** provided for this workshop before starting the Firebase billing setup. Credit Link: <a href="https://g.dev/credits/gdg-george-town-devfest-2026-12" target="_blank" rel="noopener">https://g.dev/credits/gdg-george-town-devfest-2026-12</a>
* A **stable internet connection** (needed for `npm install`, Firebase CLI scripts, and Gemini AI Logic API calls; manual Firebase Console fallbacks are included if conference Wi-Fi slows down the scripts).

<!-- ------------------------ -->

## Part 1: Create a Firebase Project and Web App

Duration: 5

1. Go to the Firebase Console at <a href="https://console.firebase.google.com/u/0/" target="_blank" rel="noopener">https://console.firebase.google.com/u/0/</a> to create a new Firebase project.

   <img src="images/firebase-console.png" alt="Firebase Console" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

2. Create a Firebase project, enable Gemini in Firebase, and disable Google Analytics.

   <img src="images/create-a-firebase-project.png" alt="Create a Firebase project in step 1" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

   <img src="images/enable-gemini-in-firebase.png" alt="Enable Gemini in Firebase in step 2" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

3. Once your project is created, add a new **Web App** (`</>`) to your Firebase project from the Project Overview page.

   <img src="images/firebase-web-app-integration.png" alt="Add a web app" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

4. After adding Firebase to the web app, a Firebase configuration is created that we will use to initialize a Firebase app in the Angular app.

   <img src="images/add-firebase-to-web-app.png" alt="Add firebase to web app" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

<!-- ------------------------ -->

## Part 1: Enable Firebase AI Logic

Duration: 3

### Enable Firebase AI Logic

1. In the Firebase Console sidebar, navigate to **Firebase -> AI Services -> AI Logic -> Get Started**.
2. Enable the **Gemini Developer API** and **Agent Platform Gemini API** provider. Click the **Get started with this API** button.

   <img src="images/enable-api.png" alt="Enable Gemini Developer API" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

3. Keep the default settings to enable the API, AI Monitoring, and finish.
4. The overview of **Firebase AI Logic** displays the web app.

   <img src="images/firebase-ai-logic-enabled.png" alt="Firebase AI Logic enabled" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

5. Click the **Settings** tab, scroll down to **Enforce template-only mode** to enable **template-only mode** so the client app can only execute pre-registered Server Prompt Templates.

   <img src="images/enforce-template-mode-only.png" alt="Enforce Template Mode Only" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

<!-- ------------------------ -->

## Part 1: Enable App Check

Duration: 4

1. In the Firebase Console sidebar, navigate to **Firebase -> Security -> App Check -> APIs**.
2. Look for **Firebase AI Logic** and expand the accordion item.

   <img src="images/app-check-set-up.png" alt="Set up App Check configuration" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

3. Click **Set up** and configure the following protections:
   * **Baseline protection**: Select **Enforced**

     <img src="images/app-check-baseline-protection.png" alt="Enforce Baseline Protection" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

   * **Replay protection**: Select **Enforced**

     <img src="images/app-check-replay-protection.png" alt="Enforce Replay Protection" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

   * **Confirmation**: Confirm and save your App Check configuration.

<!-- ------------------------ -->

## Part 1: Assign Billing Account to the Firebase Project

Duration: 4

To use Gemini models and features in Firebase AI Logic, link your redeemed Google Cloud Credits billing account to your Firebase project:

1. Navigate to the Google Cloud Billing Projects page at <a href="https://console.cloud.google.com/billing/projects" target="_blank" rel="noopener">https://console.cloud.google.com/billing/projects</a>.
2. Locate your Firebase project, click the **three dots** (`⋮`) action menu at the end of the row, and choose **Change billing**.

   <img src="images/assign-the-billing-account.png" alt="Assign the billing account in the Google Cloud Console" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

3. Change the billing account to your **Google Cloud Credits** billing account and confirm.

   <img src="images/set-the-billing-account.png" alt="Set the billing account" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

<!-- ------------------------ -->

## Part 1: Create Server Prompt Templates via Cloud Shell

Duration: 7

Instead of creating all three templates manually one by one, you can create them in a few seconds using **Cloud Shell** directly inside the Firebase Console, then inspect and test them in the UI.

1. In the Firebase Console right-side bar, click the **Cloud Shell** (`>_`) icon (click **Authorize** if prompted).

<img src="images/firebase-cloud-shell.jpg" alt="Open Cloud Shell from the Firebase Console right-side bar" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

2. Run these three short commands in Cloud Shell to download and run the template creation script:

```bash
REPO="https://raw.githubusercontent.com/railsstudent/devfest-2026-workshop/main"
curl -sO "$REPO/docs/prompts/create-templates.mjs"
node create-templates.mjs
```

3. Verify the output prints your Firebase **Project ID** and creates all three templates (`country-animal-guide-v0-0-1`, `country-food-guide-v0-0-1`, and `summarize-youtube-url-v0-0-1`):

   * If `Project:` shows a different project, re-run with your Firebase Project ID explicitly:

```bash
PROJECT_ID=<your-firebase-project-id> node create-templates.mjs
```

4. In the Firebase Console sidebar, navigate to (or refresh) **Firebase -> AI Logic -> Prompt templates**. You should see all three templates listed.
5. Open each template to review its **Configuration** and **Prompt text**, then paste its **Prompt input** JSON below and click **Create formatted test request** -> **Run Prompt test** to verify it:

   * **`country-animal-guide-v0-0-1`** and **`country-food-guide-v0-0-1`**:

```json
{
  "country": "Malaysia"
}
```

   <img src="images/server-template-input.png" alt="Input payload for the prompt" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

   <img src="images/server-template-response.png" alt="Server template test response" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

   * **`summarize-youtube-url-v0-0-1`**:

```json
{
  "mime_type": "video/mp4",
  "url": "https://www.youtube.com/watch?v=BHGTA6ZEls4"
}
```

> aside positive
> **Cloud Shell unavailable?** See **Appendix: Manual Fallback — Create Server Prompt Templates** at the end of this codelab to create the templates manually in the Firebase Console.

<!-- ------------------------ -->

## Part 1: Configure Firebase Remote Config

Duration: 4

In the Firebase Console sidebar, navigate to **Firebase -> DevOps & Engagement -> Feature Flagging -> Remote Config**. Instead of adding parameters manually one by one, you can upload a JSON template file that defines both Server Prompt Template ID parameters (`countryTemplateId` and `summarizeTemplateId`), their `STRING` data types, descriptions, and default values in a single step.

<img src="images/remote-config-upload.png" alt="Upload from template" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

1. Download the template file: <a href="assets/remoteconfig.template.json" download="remoteconfig.template.json">Download remoteconfig.template.json</a>

   Its contents (shown below for reference) define both parameters:

```json
{
  "parameters": {
    "countryTemplateId": {
      "defaultValue": {
        "value": "country-food-guide-v0-0-1"
      },
      "description": "Country Prompt Template Id",
      "valueType": "STRING"
    },
    "summarizeTemplateId": {
      "defaultValue": {
        "value": "summarize-youtube-url-v0-0-1"
      },
      "description": "Summarize Template Id",
      "valueType": "STRING"
    }
  }
}
```

2. On the Remote Config welcome screen, click **upload template** (below **Create configuration**) and select `remoteconfig.template.json`. *(If your project already has a Remote Config configuration, click the `⋮` menu -> **Publish from a file** instead.)*
3. Review the imported parameters and click **Publish changes** to make them available to your application.

### Expected Output

After publishing, the Remote Config **Parameters** list displays both parameters with their default Server Prompt Template IDs:

* **`countryTemplateId`** (`String`): `country-food-guide-v0-0-1` — *Country Prompt Template Id*
* **`summarizeTemplateId`** (`String`): `summarize-youtube-url-v0-0-1` — *Summarize Template Id*

<img src="images/remote-config-overview.png" alt="New remote config parameters" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

Your Angular application will fetch these values at runtime so you can switch prompt template versions in Firebase without redeploying the frontend.

<!-- ------------------------ -->

## Part 2: Clone Starter Repo, Link `.firebaserc`, and Run Setup Scripts

Duration: 8

In Part 2, the Angular UI is already built for you. Your focus is connecting the Angular services to Firebase—**App Check (Debug Mode)**, **Remote Config**, and **Firebase AI Logic Server Prompt Templates**—and wiring the component generate buttons.

1. Clone the Angular starter repository and install dependencies in your local terminal (or in **Firebase Console Cloud Shell** if you do not have Git or Node.js installed locally):

```bash
git clone https://github.com/railsstudent/devfest-2026-angular-ai-logic-starter.git
cd devfest-2026-angular-ai-logic-starter
npm install
```

> aside positive
> **No global Angular CLI needed:** `@angular/cli` and `firebase-tools` are included in `devDependencies`, so `npm run firebase:emulators:start` and `npx firebase` work out of the box with **Node.js 24+** (or in Cloud Shell).
>
> **Cloud Shell Editor:** If you are working in Cloud Shell, click **Open Editor** in the Cloud Shell toolbar to view and edit the Angular files. Dotfiles like `.firebaserc` and `firebase/.env` are hidden in the Explorer by default—you can either:
> * Enable **View -> Toggle Hidden Files** in the Editor menu, **or**
> * Open them directly from the Cloud Shell terminal with `cloudshell edit .firebaserc` or `cloudshell edit firebase/.env`.
>
> **Starter vs. Solution:** The `main` branch contains the starter app. If you get stuck, you can inspect the `solution` branch for the complete implementation.

2. Set your Firebase **Project ID** as the `default` project in `.firebaserc`. If you are working **locally**, log in to the Firebase CLI first (if you are in **Cloud Shell**, skip `npx firebase login`—Cloud Shell already uses your Firebase project's authentication):

```bash
# Local only (skip in Cloud Shell)
npx firebase login
```

To find it in the Firebase Console, go to ⚙️ **Firebase** -> **Settings** -> **General** -> **Project ID**. Open `.firebaserc` *(in Cloud Shell, run `cloudshell edit .firebaserc` or enable **View -> Toggle Hidden Files**)* and replace `<your-firebase-project-id>` with your Project ID:

```json
{
  "projects": {
    "default": "<your-firebase-project-id>"
  }
}
```

3. Run the App Check setup script to register a local debug token, create `firebase/.env`, and generate `public/firebase.config.json`:

```bash
npm run appcheck:setup
```

Here is what `npm run appcheck:setup` (`firebase/scripts/setup-appcheck-debug-token.mjs`) does:
* **Runs:** `npx firebase apps:list WEB --json --project default` to detect the single Web App in your Firebase project (make sure your project has exactly one Web App), then `npx firebase appcheck:debugtokens:create --app <appId> --display-name "devfest-local" --no-save-local --project default --force --json`.
* **Writes:** `APP_FIREBASE_APPCHECK_DEBUG_TOKEN="<your-app-check-debug-token>"` in `firebase/.env`.
* **Calls:** `firebase/scripts/generate-firebase-config.mjs` internally (`npx firebase apps:sdkconfig WEB <appId> --json --project default`) to generate `public/firebase.config.json` with `"appCheckDebugToken"` already populated.
* **Expected Output:**

```text
Found Web App "<Firebase Web App Display Name>" with appId: 1:...:web:... Creating App Check debug token "devfest-local"...
Updated APP_FIREBASE_APPCHECK_DEBUG_TOKEN in .../firebase/.env
Regenerating public/firebase.config.json...
Success: Loaded .env file
Querying Firebase CLI for Web App...
Found Web App "<Firebase Web App Display Name>" with appId: 1:...:web:... Fetching SDK configuration...
Successfully generated .../public/firebase.config.json
```

```json
{
  "app": {
    "apiKey": "<your-api-key>",
    "authDomain": "<your-project-id>.firebaseapp.com",
    "projectId": "<your-project-id>",
    "storageBucket": "<your-project-id>.firebasestorage.app",
    "messagingSenderId": "<your-sender-id>",
    "appId": "<your-app-id>"
  },
  "appCheckDebugToken": "<your-app-check-debug-token>"
}
```

4. Fetch your Remote Config template defaults into `public/remote-config-defaults.json`:

```bash
npm run config:fetch
```

* **`firebase/scripts/get-firebase-remote-config.mjs`:**
  * **Reads:** `.firebaserc` (`default` project).
  * **Runs:** `npx firebase remoteconfig:get --json --project default` via the Firebase CLI.
  * **Writes:** `public/remote-config-defaults.json`.
  * **Expected Output:**

```text
Successfully wrote .../public/remote-config-defaults.json
```

```json
{
  "countryTemplateId": "country-food-guide-v0-0-1",
  "summarizeTemplateId": "summarize-youtube-url-v0-0-1"
}
```

*Tip: Calling `npm run appcheck:setup` and `npm run config:fetch` is free, though subject to standard API rate limits—run them manually when needed rather than inside a loop or file watcher.*

> aside positive
> **Slow Wi-Fi / CLI Fallback:** If `npm run appcheck:setup` or `npm run config:fetch` times out on venue Wi-Fi, you can create both files manually from the Firebase Console:
> * **`public/firebase.config.json`**: Go to ⚙️ **Firebase** -> **Settings** -> **General** -> **Your apps**, select **Config** under **SDK setup and configuration**, copy your `firebaseConfig` values into `"app"` (using valid JSON double-quoted keys as shown above), and add `"appCheckDebugToken": ""`. Once the emulator is running, complete **Appendix: Manual Fallback — Register App Check Debug Token** so App Check accepts your local requests.
> * **`public/remote-config-defaults.json`**: Go to **Firebase** -> **DevOps & Engagement** -> **Feature Flagging** -> **Remote Config**, click the top-right `⋮` menu -> **Download default values**, select **`.json`**, click **Download file**, and save/rename the downloaded `remote_config_defaults.json` file to `public/remote-config-defaults.json` (note the hyphens).

**What this means:** Even though Firebase Web SDK keys are public identifiers by design, committing an `apiKey` (`AIzaSy...`) to a repository triggers automated secret-scanning warning emails from GitHub and Google Cloud. Keeping `public/firebase.config.json` in `.gitignore` and generating it locally via `npm run appcheck:setup` avoids noisy scanner alerts, while `npm run config:fetch` syncs `public/remote-config-defaults.json` with your project's Remote Config default values.

<!-- ------------------------ -->

## Part 2: Initialize Firebase in `ConfigService`

Duration: 3

Because your Firebase project enforces **App Check**, initializing Firebase locally happens in two short steps across this tab and the next:
1. Initialize `FirebaseApp` in `ConfigService` and hook it into `app.config.ts`.
2. Enable `AppCheck` with `ReCaptchaEnterpriseProvider` in debug mode using the registered debug token already saved in `public/firebase.config.json` (see [Use App Check with the debug provider](https://firebase.google.com/docs/ai-logic/app-check?api=dev)).

1. Open `src/app/core/firebase/config.service.ts`:
   * Open `public/firebase.config.json` to inspect its contents, then at the top of `config.service.ts`, import `firebaseConfig` from `'@/public/firebase.config.json'` (enabled via `"resolveJsonModule": true` in `tsconfig.json`):

```typescript
import firebaseConfig from '@/public/firebase.config.json';
```

   * Inside `ConfigService`, replace the body of `initialize()`:

```typescript
  async initialize(): Promise<void> {
    // Prevent double initialization
    if (this.#firebaseApp) {
      return;
    }
    this.#firebaseApp = initializeApp(firebaseConfig.app);
  }
```

2. Open `src/app/app.config.ts` and add `provideAppInitializer` inside `appConfig.providers` after `provideRouter(...)` so Angular waits for `ConfigService.initialize()` at application startup:

```typescript
    provideAppInitializer(async () => {
      const configService = inject(ConfigService);
      await configService.initialize();
    }),
```

**What this means:** Initializes your `FirebaseApp` singleton once at Angular application startup using the locally generated `public/firebase.config.json`.

<!-- ------------------------ -->

## Part 2: Configure App Check Debug Mode in `ConfigService`

Duration: 5

1. Open `src/app/core/firebase/config.service.ts` and inside `initialize()` (right below `this.#firebaseApp = initializeApp(firebaseConfig.app);`), configure `FIREBASE_APPCHECK_DEBUG_TOKEN` and initialize App Check:

```typescript
    // configure app check debug token
    (globalThis as Record<string, unknown>)['FIREBASE_APPCHECK_DEBUG_TOKEN'] =
      firebaseConfig.appCheckDebugToken || true;

    initializeAppCheck(this.#firebaseApp, {
      provider: new ReCaptchaEnterpriseProvider('dummyKey'),
      isTokenAutoRefreshEnabled: true,
    });
```

> aside positive
> **Why does `'dummyKey'` in `ReCaptchaEnterpriseProvider` work here?** `initializeAppCheck()` requires a provider instance such as `ReCaptchaEnterpriseProvider`. However, when `FIREBASE_APPCHECK_DEBUG_TOKEN` is set, the Firebase App Check SDK intercepts token requests and exchanges your local debug token instead of calling reCAPTCHA Enterprise. In a production deployment, you replace `'dummyKey'` with a real reCAPTCHA Enterprise site key created in Google Cloud (see [Get started using App Check with reCAPTCHA Enterprise on web apps](https://firebase.google.com/docs/app-check/web/recaptcha-enterprise-provider) if you are interested in configuring this provider).
>
> **What is `"appCheckDebugToken"` and why pin the UUID in `.env`?**
> * **Why not leave it as `true`?** When `FIREBASE_APPCHECK_DEBUG_TOKEN` is `true`, the SDK generates a brand-new random debug token for every browser profile or incognito window, forcing you to register a new token each time. Assigning your registered UUID to `"appCheckDebugToken"` lets **all browsers (Chrome, Safari, Firefox, incognito) and restarts share the exact same debug token**.
> * **Why keep it out of Git?** Unlike your Firebase Web `apiKey`, an `appCheckDebugToken` grants verified access to your protected backend resources (including Firebase AI Logic quota) and **must remain private**. Keeping `firebase/.env` and `public/firebase.config.json` in `.gitignore` ensures you never commit your debug token to GitHub.

2. Verify in the **Firebase Console** that your debug token is registered. *(If you are using **Cloud Shell**, **duplicate your Firebase Console browser tab** first so your Cloud Shell session stays open in the original tab, and perform this check in the duplicated tab.)* Go to **Firebase -> App Check -> Apps -> Your apps**, click the **`⋮` (three dots)** menu on the right side of your web app row *(this menu is easy to miss)*, select **Manage debug tokens**, and confirm **`devfest-local`** is listed.

<img src="images/app-check-manage-debug-token.png" alt="Verify registered app check debug token" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

3. If the Firebase App Hosting emulator is not already running, start it:

```bash
npm run firebase:emulators:start
```

**What this means:** Firebase AI Logic blocks unverified requests when App Check is enforced; initializing `FirebaseApp` + `AppCheck` on startup with your registered debug token in `public/firebase.config.json` authorizes your local environment across browsers without exposing secrets in Git.

<!-- ------------------------ -->

## Part 2: Create the Firebase AI Backend in `ConfigService`

Duration: 4

Now that `FirebaseApp` and `AppCheck` are initialized, create the Firebase AI Logic backend instance in `ConfigService` so the rest of your app can access it via `aiBackend`.

1. Open `src/app/core/firebase/config.service.ts` and inside `initialize()` (right below `initializeAppCheck(...)`), initialize `this.#ai`:

```typescript
    this.#ai = getAI(this.#firebaseApp, {
      backend: new AgentPlatformBackend('global'),
      useLimitedUseAppCheckTokens: true,
    });
```

> aside positive
> **Why `AgentPlatformBackend` and `useLimitedUseAppCheckTokens`?**
> * **`new AgentPlatformBackend('global')`**: Connects Firebase AI Logic to the Agent Platform Gemini API backend.
> * **`useLimitedUseAppCheckTokens: true`**: Requests single-use App Check tokens for AI Logic calls, adding replay protection for sensitive generative AI endpoints.

### Alternative: `GoogleAIBackend()`

In regions where the **Gemini Developer API** is supported (for example, Malaysia), you can use `GoogleAIBackend()` instead of `AgentPlatformBackend('global')` (Blaze is still required for Nano Banana image generation; see **Appendix: `AgentPlatformBackend` vs. `GoogleAIBackend`** for a side-by-side comparison):

```typescript
import { getAI, GoogleAIBackend } from 'firebase/ai';

// ...
    this.#ai = getAI(this.#firebaseApp, {
      backend: new GoogleAIBackend(),
      useLimitedUseAppCheckTokens: true,
    });
```

**What this means:** Initializes your `AI` backend singleton on `ConfigService` with App Check protection enabled, ready for services to call `configService.aiBackend`.

<!-- ------------------------ -->

## Part 2: Fetch Server Template IDs into `AppRemoteConfig` in `ConfigService`

Duration: 5

Next, update `ConfigService` to fetch your Remote Config parameters and store them in the `#appConfig` signal (`AppRemoteConfig`), which is exposed as the read-only `appConfig` signal.

1. Open `public/remote-config-defaults.json` to inspect its fallback template IDs, then open `src/app/core/firebase/config.service.ts` and import `remoteConfigDefault` at the top of the file:

```typescript
import remoteConfigDefault from '@/public/remote-config-defaults.json';
```

2. At the end of `initialize()`, call `await this.loadRemoteConfig();`:

```typescript
  async initialize(): Promise<void> {
    // ...omitted...

    await this.loadRemoteConfig();
  }
```

3. Add the `private async loadRemoteConfig()` method to `ConfigService`:

```typescript
  private async loadRemoteConfig(): Promise<void> {
    try {
      const rc = getRemoteConfig(this.app);
      rc.defaultConfig = remoteConfigDefault;
      rc.settings.minimumFetchIntervalMillis = isDevMode() ? 0 : ONE_HOUR_IN_MILLISECONDS;
      await fetchAndActivate(rc);
      this.#appConfig.set({
        summarizeTemplateId: getString(rc, 'summarizeTemplateId'),
        countryTemplateId: getString(rc, 'countryTemplateId'),
      });
    } catch (e) {
      console.warn('Remote Config fetch timed out or failed. Using defaults:', e);
    }
  }
```

**What this means:**
- **Updating the Angular Signal (`this.#appConfig.set(...)`):** `#appConfig` is an Angular Signal initialized with empty default values (`countryTemplateId: ''`, `summarizeTemplateId: ''`). Calling `this.#appConfig.set(...)` overwrites those default values in the signal with the dynamic template IDs fetched from Remote Config, and any code reading `configService.appConfig()` automatically receives the updated values.
- **Dev vs. production fetch interval (`minimumFetchIntervalMillis`):** This setting controls how long the browser caches fetched Remote Config values locally before `fetchAndActivate(rc)` makes another network request. In development (`isDevMode()` is `true`), `0` disables the local cache so template ID changes published in the Firebase Console appear on your next page reload. In production (`isDevMode()` is `false`), `ONE_HOUR_IN_MILLISECONDS` caches values in the browser for 1 hour to reduce network requests and avoid rate limits.
- **Decoupled template versions:** Your Angular app asks Firebase Remote Config which server prompt template ID to run instead of hardcoding template names in client code.

<!-- ------------------------ -->

## Part 2: Implement `AiService` for Server Prompt Templates

Duration: 4

Now implement `AiService` using `aiBackend` from `ConfigService` (`getTemplateGenerativeModel`). Notice how the service demonstrates both **streaming** (`generateContentStream` for progressive structured JSON) and **non-streaming** (`generateContent` for complete inline images).

1. Open `src/app/core/firebase/ai.service.ts` and implement `getTemplateModel()` to lazily initialize and cache the `TemplateGenerativeModel`:

```typescript
// ...omitted...

  private getTemplateModel(): TemplateGenerativeModel {
    if (!this.#templateModel) {
      this.#templateModel = getTemplateGenerativeModel(this.#firebaseService.aiBackend);
    }
    return this.#templateModel;
  }
```

2. **Streaming (`generateContentStream`)**: Implement `generateResponse()` to stream incremental text chunks and yield `Partial<T>` updates using the provided `parseChunkResponse()` helper (which repairs incomplete JSON with `jsonrepair`):

```typescript
  async *generateResponse<T = unknown>(request: TemplateRequest): AsyncGenerator<Partial<T> | undefined> {
    const result = await this.getTemplateModel().generateContentStream(request);

    let accumulatedText = '';
    for await (const chunk of result.stream) {
      accumulatedText = accumulatedText + chunk.text();
      yield this.parseChunkResponse<T>(accumulatedText);
    }

    // streaming is 100% completed. Resolve the final Response promise
    const finalResponse = await result.response;
    if (finalResponse) {
      yield this.parseChunkResponse<T>(finalResponse.text());
    }

    yield undefined;
  }
```

3. **Non-streaming (`generateContent`)**: Implement `generateInlineData()` to wait for the complete response and return the generated image as a Base64 `data:` URL:

```typescript
  async generateInlineData(request: TemplateRequest): Promise<string> {
    const result = await this.getTemplateModel().generateContent(request);
    const response = result.response;

    const parts = response.inlineDataParts();
    if (!parts) {
      return '';
    }

    const imagePart = parts.find((part) => !!part);
    return imagePart ? `data:${imagePart.inlineData.mimeType};base64,${imagePart.inlineData.data}` : '';
  }
```

**What this means:**
- **Centralized template calls:** Both public methods accept a `TemplateRequest` (`templateId` and `templateVariables`) so prompts, model settings, and Google Search grounding remain protected on Firebase servers.
- **`getTemplateModel()`:** Lazily creates and caches a `TemplateGenerativeModel` instance from `aiBackend` so both streaming and non-streaming calls reuse it.
- **Streaming vs. non-streaming:**
  - **Streaming (`generateResponse`):** Calls `generateContentStream(request)` and returns an `AsyncGenerator<Partial<T> | undefined>`, using `jsonrepair` inside `parseChunkResponse()` so the UI can render structured JSON fields progressively before the full response finishes.
  - **Non-streaming (`generateInlineData`):** Calls `generateContent(request)`, waits for the full image payload, and extracts the first image from `inlineDataParts()` as a Base64 `data:` URL `string` (or `''` if none).

<!-- ------------------------ -->

## Part 2: Test the App on `http://localhost:5005`

Duration: 5

Verify that the entire local stack works end-to-end before testing Remote Config template switching.

1. Open the running app in your browser:
   * **Local:** Open `http://localhost:5005`.
   * **Cloud Shell:** Click **Web Preview** in the Cloud Shell toolbar, select **Change port**, enter **`5005`**, and click **Change and Preview** to open the app in a new tab.
2. **Test Country Guide**: Enter a country (for example, `Japan`) and click **Generate**. Verify that the app displays the dish description, the generated food image (`country-food-guide-v0-0-1`), and the Google Search grounding sources.

3. **Test YouTube Summarizer**: Paste a public YouTube URL (for example, `https://www.youtube.com/watch?v=cGuyrANVi4A`) and click **Generate Summary**. Verify that `summarize-youtube-url-v0-0-1` returns a concise summary.

**What this means:** Confirms the full pipeline—App Check debug token -> Remote Config template IDs -> AI Logic Server Prompt Templates -> grounded multimodal UI output—works together locally.

<!-- ------------------------ -->

## Part 2: Update `countryTemplateId` to Animal Guide and Refresh

Duration: 4

Now update `countryTemplateId` in Remote Config from `country-food-guide-v0-0-1` to `country-animal-guide-v0-0-1` using the CLI scripts, then refresh the browser to see the AI output change with **zero Angular code changes and zero redeployment**.

1. Open a **new terminal tab** (`+` in the Cloud Shell or local terminal, leaving `npm run firebase:emulators:start` running in the first tab), navigate to the Angular app folder, and pull the live Remote Config template from Firebase into `firebase/remote-config-template.json`:

```bash
cd ~/devfest-2026-angular-ai-logic-starter
npm run config:pull
```

* **`npm run config:pull`** (`firebase/scripts/deploy-remote-config.mjs pull`) calls `npx firebase remoteconfig:get --json --project default` and writes `firebase/remote-config-template.json`.
* **Expected Output:**

```text
📥 Pulling active Remote Config template from Firebase Cloud...
✅ Successfully saved live template to: .../firebase/remote-config-template.json
```

2. Open `firebase/remote-config-template.json` and update `countryTemplateId`'s `defaultValue.value` from `country-food-guide-v0-0-1` to `country-animal-guide-v0-0-1`:

```json
"countryTemplateId": {
  "defaultValue": {
    "value": "country-animal-guide-v0-0-1"
  },
  "description": "Country Prompt Template Id",
  "valueType": "STRING"
}
```

3. Push and publish the updated Remote Config template back to Firebase:

```bash
npm run config:push
```

* **`npm run config:push`** (`firebase/scripts/deploy-remote-config.mjs push`) fetches the latest `version` / `etag` metadata from Firebase to prevent `409` conflicts, updates `firebase/remote-config-template.json`, and runs `npx firebase deploy --only remoteconfig --project default`.
* **Expected Output:**

```text
🔄 Preparing to push Remote Config template to Firebase Cloud...
🔍 Fetching latest version metadata to avoid 409 conflicts...
🚀 Deploying template via Firebase CLI...
🎉 Remote Config deployment successfully completed!
```

> aside positive
> **Slow Wi-Fi / CLI Fallback:** If `config:pull` or `config:push` fails on conference Wi-Fi, open **Firebase Console -> Remote Config**, edit `countryTemplateId` to `country-animal-guide-v0-0-1`, click **Save**, and click **Publish changes**.

4. **Refresh** your Angular app at `http://localhost:5005` (or your Cloud Shell Web Preview tab) and submit `Japan` again. The app now generates a **national animal** guide and image—with **no Angular code changes and no redeployment needed**.

**What this means:** Proves that changing Remote Config switches the live AI behavior and prompt template immediately on next fetch without rebuilding or redeploying your frontend.

<!-- ------------------------ -->

## Part 2: Add Real-Time Remote Config Listener & Revert Without Refresh

Duration: 6

> aside positive
> **Optional Bonus:** If we are short on time during the workshop, you can skip this step—your app already supports switching Server Prompt Templates via Remote Config on refresh. Try this if you finish early or after the session!

Finally, add a real-time Remote Config listener in `ConfigService` so updates to `AppRemoteConfig` take effect in-memory **without refreshing the page**, then revert `countryTemplateId` back to `country-food-guide-v0-0-1`.

1. Open `src/app/core/firebase/config.service.ts` and add `#unsubscribe` below `#ai: AI | null = null;`, then add `private registerRemoteConfigListener` at the bottom of `ConfigService` (see [Add a real-time Remote Config listener](https://firebase.google.com/docs/ai-logic/server-prompt-templates/versioning-with-remote-config?api=dev#add-a-real-time-remote-config-listener)):

```typescript
  #unsubscribe: Unsubscribe | null = null;

  // ...omitted...

  private registerRemoteConfigListener(remoteConfig: RemoteConfig): void {
    if (this.#unsubscribe) {
      return;
    }

    this.#unsubscribe = onConfigUpdate(remoteConfig, {
      next: async (configUpdated) => {
        try {
          console.log(configUpdated.getUpdatedKeys());
          await activate(remoteConfig);
          this.#appConfig.set({
            summarizeTemplateId: getString(remoteConfig, 'summarizeTemplateId'),
            countryTemplateId: getString(remoteConfig, 'countryTemplateId'),
          });
        } catch(e) {
          // swallow error
          console.warn('Error in onConfigUpdate():', e)
        }
      },
      error: (error) => {
          console.log("Config update error:", error);
      },
      complete: () => {
          console.log("Listening stopped.");
      }
    });
  }
```

**What `onConfigUpdate(...)` does:** `onConfigUpdate(remoteConfig, ...)` opens a real-time streaming listener to Firebase Remote Config and returns an `Unsubscribe` function (stored in `this.#unsubscribe`). Whenever a new Remote Config version is published, the `next` callback runs `await activate(remoteConfig)` to apply the newly fetched values in-memory and updates `this.#appConfig.set(...)`, so Angular components react immediately without a page reload; `error` and `complete` log connection errors or when listening stops.

2. Inside `loadRemoteConfig()`, call `this.registerRemoteConfigListener(rc);` right after `this.#appConfig.set(...)`:

```typescript
  private async loadRemoteConfig(): Promise<void> {
    try {
      const rc = getRemoteConfig(this.app);
      // ...omitted...
      this.#appConfig.set({
        summarizeTemplateId: getString(rc, 'summarizeTemplateId'),
        countryTemplateId: getString(rc, 'countryTemplateId'),
      });
      this.registerRemoteConfigListener(rc);
    } catch (e) {
      console.warn('Remote Config fetch timed out or failed. Using defaults:', e);
    }
  }
```

3. Finally, add `#destroyRef` right below `#unsubscribe` and add `constructor()` to clean up the listener when `ConfigService` is destroyed:

```typescript
  #unsubscribe: Unsubscribe | null = null;
  #destroyRef = inject(DestroyRef);

  constructor() {
    this.#destroyRef.onDestroy(() => {
      if (this.#unsubscribe) {
        this.#unsubscribe();
        this.#unsubscribe = null;
      }
    });
  }
```

**What `this.#destroyRef.onDestroy(...)` does:** Angular's `DestroyRef` registers a cleanup callback that runs automatically when `ConfigService` is destroyed (such as during app teardown or hot module reload). Calling `this.#unsubscribe()` closes the real-time `onConfigUpdate` stream and resets `#unsubscribe` to `null` to prevent memory leaks or dangling listeners.

> aside positive
> **Note:** Real-time Remote Config updates require enabling the **Firebase Remote Config Realtime API** in your Google Cloud project and keeping an active streaming connection. If conference Wi-Fi drops the stream, refresh the page as a fallback.

4. Revert `countryTemplateId` back to `country-food-guide-v0-0-1` in `firebase/remote-config-template.json`:
   * In your second terminal tab (inside `devfest-2026-angular-ai-logic-starter`), run `npm run config:pull` to pull the latest template.
   * Open `firebase/remote-config-template.json` and update `countryTemplateId`'s `defaultValue.value` back to `"country-food-guide-v0-0-1"`:

```json
"countryTemplateId": {
  "defaultValue": {
    "value": "country-food-guide-v0-0-1"
  },
  "description": "Country Prompt Template Id",
  "valueType": "STRING"
}
```

   * Run `npm run config:push` to publish the updated `firebase/remote-config-template.json` back to Firebase (or update and publish in **Firebase Console -> Remote Config**).

5. **Without refreshing** `http://localhost:5005` (or your Cloud Shell Web Preview tab), submit `Japan` again. `CountryComponent` reads the updated `countryTemplateId` from `ConfigService.appConfig()` and reverts to generating the **Food Guide**.

**What this means:** Demonstrates real-time Remote Config + Angular Signal reactivity—your running app picks up server-side template changes instantly in memory without even a browser refresh.

> aside positive
> **Congratulations!** You have built a secure Angular + Firebase AI Logic application using App Check (with local Debug Mode), Remote Config template versioning with real-time updates, and multimodal Server Prompt Templates grounded with Google Search.

<!-- ------------------------ -->

## Resources

Duration: 0

Explore the official documentation for the services and tools used in this workshop:

### Firebase AI Logic

* **Firebase AI Logic Overview**: <a href="https://firebase.google.com/docs/ai-logic" target="_blank" rel="noopener">https://firebase.google.com/docs/ai-logic</a>
* **Get started with Firebase AI Logic Server Prompt Templates**: <a href="https://firebase.google.com/docs/ai-logic/server-prompt-templates/get-started?api=dev" target="_blank" rel="noopener">https://firebase.google.com/docs/ai-logic/server-prompt-templates/get-started?api=dev</a>

### Firebase App Check & reCAPTCHA Enterprise

* **Firebase App Check Overview**: <a href="https://firebase.google.com/docs/app-check" target="_blank" rel="noopener">https://firebase.google.com/docs/app-check</a>
* **Get started using App Check with reCAPTCHA Enterprise on Web**: <a href="https://firebase.google.com/docs/app-check/web/recaptcha-enterprise-provider" target="_blank" rel="noopener">https://firebase.google.com/docs/app-check/web/recaptcha-enterprise-provider</a>
* **Enforce App Check for Firebase AI Logic**: <a href="https://firebase.google.com/docs/ai-logic/app-check?api=dev" target="_blank" rel="noopener">https://firebase.google.com/docs/ai-logic/app-check?api=dev</a>
* **Google Cloud reCAPTCHA Console (Web Fraud Defense)**: <a href="https://console.cloud.google.com/security/recaptcha" target="_blank" rel="noopener">https://console.cloud.google.com/security/recaptcha</a>

### Firebase Remote Config

* **Firebase Remote Config Overview**: <a href="https://firebase.google.com/docs/remote-config" target="_blank" rel="noopener">https://firebase.google.com/docs/remote-config</a>
* **Get started with Firebase Remote Config on Web**: <a href="https://firebase.google.com/docs/remote-config/get-started?platform=web" target="_blank" rel="noopener">https://firebase.google.com/docs/remote-config/get-started?platform=web</a>
* **Manage Server Prompt Template versions with Remote Config**: <a href="https://firebase.google.com/docs/ai-logic/server-prompt-templates/versioning-with-remote-config?api=dev#add-a-real-time-remote-config-listener" target="_blank" rel="noopener">https://firebase.google.com/docs/ai-logic/server-prompt-templates/versioning-with-remote-config?api=dev#add-a-real-time-remote-config-listener</a>

### Firebase App Hosting & Firebase CLI

* **Firebase App Hosting Overview**: <a href="https://firebase.google.com/docs/app-hosting" target="_blank" rel="noopener">https://firebase.google.com/docs/app-hosting</a>
* **Firebase CLI Reference & Guide**: <a href="https://firebase.google.com/docs/cli" target="_blank" rel="noopener">https://firebase.google.com/docs/cli</a>

### Angular

* **Angular Documentation**: <a href="https://angular.dev" target="_blank" rel="noopener">https://angular.dev</a>

<!-- ------------------------ -->

## Appendix: Manual Fallback — Create Server Prompt Templates

Duration: 0

> aside positive
> **Skip this appendix** if all three templates were created and verified via Cloud Shell in Part 1.

If Cloud Shell is unavailable or slow on conference Wi-Fi, follow the manual steps below in **Firebase -> AI Logic -> Prompt templates**.

For each template, copy the code blocks below into the corresponding sections in the Firebase Console UI:

* Copy the **Configuration** (`yaml`) block into the **Configuration** section.
* Copy the **Prompt text** block into the **Prompt text** section.
* Copy the **Prompt input** (`json`) block into the **Prompt input** section.

1. Click **Create Template -> Blank Template**.

---

### a) Country Animal Guide (`country-animal-guide-v0-0-1`)

* **Template Name**: Country Animal Guide
* **Template ID**: country-animal-guide-v0-0-1

* **Configuration**:

```yaml
model: "gemini-nano-banana-3"
config:
  candidateCount: 1
  thinkingConfig:
    thinkingLevel: MEDIUM
    includeThoughts: false
tools:
  - googleSearch
responseModalities: ["IMAGE"]
location: global
input:
  schema:
    country: string, The country name.
```

The configuration specifies the model name (Nano Banana 3), thinking configuration, Google Search grounding tool, response modalities (image), and input payload.

The Google Search tool is used to verify the country map outline, national flag, and native animals.
The input payload is a JSON object with a `country` property.

<img src="images/server-template-config.png" alt="YAML configuration of the template" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

* **Prompt text**:

```text
First, use Google Search to look up and verify: (1) the accurate geographic map outline and national flag of {{country}}, and (2) the most iconic native wild animals of {{country}}, their exact scientific names, natural habitat regions, and current IUCN Red List conservation status. Then, generate a hyper-realistic 3D animal guide infographic poster for {{country}}. The country shape is rendered as a raised, textured terrain map floating on a clean light gray surface. The most iconic native wild animals of {{country}} are placed as highly detailed, photorealistic 3D sculpted miniature figures at their correct geographic habitats across the map — each animal must be anatomically accurate, instantly recognizable, and true to its natural environment. The terrain biomes change across the map to reflect each animal’s habitat. White paths connect the key regions across the terrain. Around the map, floating 3D decorative props are scattered: a pair of binoculars, a nature field journal, animal paw prints, a magnifying glass, and a postage stamp seal reading "Animal Guide to {{country}}" The national flag of {{country}} is shown as a small realistic folded flag in the upper right corner. Each animal has a bold black label on the map, and beside the map, each animal has a neat checklist showing: common name, scientific name, conservation status, and habitat region — in clean sans-serif typography. A large bold title at the top reads: “ANIMAL GUIDE TO {{country}}" in black uppercase typography with the word {{country}} in heavy bold. The overall aesthetic is premium editorial nature content — soft studio lighting, photorealistic 3D render, white/light gray background, clean layout.

Apply this aspect ratio to the image: 1:1.
Apply this resolution to the image: 1K.
```

<img src="images/server-template-prompt.png" alt="Prompt Text" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

* **Prompt input**:

```json
{
  "country": "Malaysia"
}
```

<img src="images/server-template-input.png" alt="Input payload for the prompt" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

Click the **Save template** button to save all the changes.

**Verify and Test:**

1. Click **Create formatted test request** to verify the request.
2. Click **Run Prompt test** to get the result.

   <img src="images/server-template-response.png" alt="Server template test response" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

---

### b) Country Food Guide (`country-food-guide-v0-0-1`)

* **Template Name**: Country Food Guide
* **Template ID**: country-food-guide-v0-0-1

* **Configuration**:

```yaml
model: "gemini-nano-banana-3"
config:
  candidateCount: 1
  thinkingConfig:
    thinkingLevel: MEDIUM
    includeThoughts: false
tools:
  - googleSearch
responseModalities: ["IMAGE"]
location: global
input:
  schema:
    country: string, The country name.
```

* **Prompt text**:

```text
First, use Google Search to look up and verify: (1) the top 9 most iconic traditional dishes of {{country}}, their exact names, and their authentic visual presentation, and (2) the national flag, iconic landmarks, and traditional cultural symbols of {{country}}. Then generate a vintage editorial food poster, "Top 9 Dishes of {{country}}", aged parchment beige background, 3x3 grid layout of hyper-realistic photographed dishes each on a rustic ceramic plate, bold black and dark red serif typography for title, large country name in distressed slab-serif font, national flag top-left corner, iconic country landmarks illustrated in vintage engraving style as decorative header and footer borders, small cultural icon illustrations in corners (traditional figures, instruments, architecture), diamond ornamental dividers between sections, bold dish name caption beneath each photo, warm golden lighting on food, ultra-detailed, editorial infographic style.

Apply this aspect ratio to the image: 2:3.
Apply this resolution to the image: 1K.
```

* **Prompt input**:

```json
{
  "country": "Malaysia"
}
```

Click the **Save template** button to save all the changes.

**Verify and Test:**

1. Click **Create formatted test request** to verify the request.
2. Click **Run Prompt test** to get the result.

---

### c) Summarize YouTube URL (`summarize-youtube-url-v0-0-1`)

* **Template Name**: Summarize YouTube URL
* **Template ID**: summarize-youtube-url-v0-0-1

* **Configuration**:

```yaml
model: "gemini-3.8-flash"
config:
  thinkingConfig:
    thinkingLevel: HIGH
    includeThoughts: false
location: global
input:
  schema:
     url: string
     mime_type: string
output:
  format: json
  schema:
    summary: string, summary of the URL
    topic?: string, topic of the URL
    tags(array, list of tags relevant to the video): string
```

* **Prompt text** (contains system instruction and user prompt):

```text
{{role "system"}}
You are an expert at summarizing videos, finding the topic, and generating tags relevant to their content. The user provides the URL and MIME type below. 

{{role "user"}}
{{media url="url" mimetype="mime_type"}}
```

* **Prompt input**:

```json
{
  "mime_type": "video/mp4",
  "url": "https://www.youtube.com/watch?v=BHGTA6ZEls4"
}
```

Click the **Save template** button to save all the changes.

**Verify and Test:**

1. Click **Create formatted test request** to verify the request.
2. Click **Run Prompt test** to get the result.

<!-- ------------------------ -->

## Appendix: Manual Fallback — Register App Check Debug Token

Duration: 0

> aside positive
> **Skip this appendix** if `npm run appcheck:setup` succeeded in Part 2.

If `npm run appcheck:setup` timed out and you created `public/firebase.config.json` manually with `"appCheckDebugToken": ""`, register a debug token manually after starting the emulator (`npm run firebase:emulators:start`) and configuring App Check in `ConfigService`:

1. Navigate to `http://localhost:5005` (or your Cloud Shell **Web Preview** tab on port `5005`) in your browser and open **Chrome DevTools -> Console**. Find the App Check debug log and copy `<app check debug token>`:

```text
Firebase App Check debug token: <app check debug token>
```

2. In the **Firebase Console** *(use a **duplicated tab** if you are running Cloud Shell so you do not interrupt your session)*, go to **Firebase -> App Check -> Apps -> Your apps**, click the **`⋮` (three dots)** menu on the right side of your web app row *(this menu is easy to miss)*, and select **Manage debug tokens** -> **Add debug token**.

<img src="images/app-check-manage-debug-token.png" alt="Register app check debug token" width="600" style="max-width: 100%; height: auto; border: 1px solid #e0e0e0; border-radius: 8px;" />

3. Input a recognizable name (for example, `devfest-local`), paste `<app check debug token>` into **Value**, and click **Save**.
4. Pin that registered UUID in `public/firebase.config.json` (`"appCheckDebugToken": "<app check debug token>"`) and in `firebase/.env` (`APP_FIREBASE_APPCHECK_DEBUG_TOKEN="<app check debug token>"`) so `npm run build` (`prebuild`) preserves it.
   * **Cloud Shell tip:** If `firebase/.env` is hidden in Cloud Shell Editor, either enable **View -> Toggle Hidden Files**, open it with `cloudshell edit firebase/.env`, or write it directly from the terminal:

```bash
echo 'APP_FIREBASE_APPCHECK_DEBUG_TOKEN="<app check debug token>"' > firebase/.env
```

<!-- ------------------------ -->

## Appendix: `AgentPlatformBackend` vs. `GoogleAIBackend`

Duration: 0

| Backend | API Provider | Regional Support | Billing / Notes |
| --- | --- | --- | --- |
| `new AgentPlatformBackend('global')` | Agent Platform / Vertex AI | Global (works in Hong Kong, Yangon, Malaysia, etc.) | Used in this workshop; requires Blaze plan |
| `new GoogleAIBackend()` | Gemini Developer API | Supported regions only (e.g., Malaysia; unavailable in Hong Kong and Yangon) | Free Spark plan for text models; Blaze still required for Nano Banana image generation |
