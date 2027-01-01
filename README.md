# Honyo

English (canonical) | [日本語](README.ja.md)

<img src="assets/icon.svg" width="96" height="96" alt="Honyo icon">

**Select text, hold Command (Ctrl on Windows/Linux), and press C twice quickly to translate.**

Honyo is a desktop translation app with a **DeepL-style workflow**. It translates selected text with your chosen AI model and displays the result in a popup or notification.

This is [masakiaota's fork](https://github.com/masakiaota/honyo) of [eukarya-inc/honyo](https://github.com/eukarya-inc/honyo), with ChatGPT sign-in, offline translation, and model-specific reasoning and Fast mode settings.

![Honyo popup window and tray menu](assets/screenshot.png)

## Highlights

- **Translate offline on Apple Silicon Macs.** Download a 1.13 GB translation model once; no account or API key is needed. Results stream as they are generated.

- **Choose reasoning effort and Fast mode.** Combining lightweight models with lower reasoning can deliver faster responses.
- **Choose your AI provider.** Use Claude, GPT, or Gemini with an API key. The API model list refreshes automatically from public catalogs.
- **Translate in both directions.** Honyo chooses between your primary and secondary languages based on the source text. Back-translation helps you review the result.
- **Set your translation style.** Add instructions for terminology and tone, or use AI to help write those instructions.

## Requirements and usage

Offline English ↔ Japanese translation requires an Apple Silicon Mac and a one-time model download. Cloud translation requires an internet connection and either a ChatGPT connection or an API key:

| Connection | What you need                                                        | Usage and billing                                                                                                                                                                                                   |
| ---------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ChatGPT    | An account granting access to its ChatGPT plan                       | Account and app usage limits apply. Check [ChatGPT usage settings](https://chatgpt.com/settings/usage).                                                                                                             |
| API key    | A key with access to the selected Anthropic, OpenAI, or Google model | The provider's API rates and limits apply. OpenAI API usage is billed separately from a ChatGPT subscription. See [OpenAI authentication and billing](https://learn.chatgpt.com/docs/auth#sign-in-with-an-api-key). |

Cloud translation sends the source text and any custom instructions to the selected AI service. Its data-handling policies apply. Offline translation keeps the source text on your Mac.

## Install

On Apple Silicon Macs, you can install the prebuilt app via Homebrew:

```console
$ brew install --cask masakiaota/tap/honyo
```

## Run from source

This fork currently has no packaged releases. Build and run it from this repository.

### Build prerequisites

Install Git, **Node.js 23.6.0 or newer**, and npm. Native modules also need the tools below; see the [node-gyp installation guide](https://github.com/nodejs/node-gyp#installation) for setup details.

| Platform | Native build tools                                                                                                                                                                                        |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| macOS    | Python 3 and Xcode Command Line Tools for Node native modules; full Xcode with Swift 6.2+ and Metal Toolchain on Apple Silicon for the bundled MLX helper. Node.js development headers are also required. |
| Windows  | Python 3 and Visual Studio 2022 with the **Desktop development with C++** workload.                                                                                                                       |
| Linux    | Python 3, `make`, a C/C++ compiler, and X11 development libraries.                                                                                                                                        |

<details>
<summary>Debian/Ubuntu build dependencies</summary>

```bash
sudo apt-get update
sudo apt-get install -y build-essential python3 \
  libx11-dev libxtst-dev libxt-dev libx11-xcb-dev \
  libxkbcommon-dev libxkbcommon-x11-dev libxrandr-dev \
  libxinerama-dev libxcursor-dev libxi-dev
```

</details>

### Start Honyo

```bash
git clone https://github.com/masakiaota/honyo.git
cd honyo
npm ci
npm start
```

`npm start` builds the app before launching it. Honyo runs in the system tray or macOS menu bar; open its menu to access settings.

On macOS, allow the app under **System Settings → Privacy & Security → Accessibility** so it can detect the shortcut. When running with `npm start`, the app is Electron. Enable the corresponding Electron entry and run `npm start` again after granting permission.

## Your first translation

### Translate offline (no account)

1. Open **Settings → Model → Local / On-device**, choose a model and select **Download**.
2. Once the download is verified, select **Save**. Translation languages and display preferences stay unchanged.
3. Try the sample text in Settings, or select text anywhere and double-copy as usual.

Choose **PLaMo 3 Translate 0.8B, 2B, 8B, or 31B**. All four use MLX 4-bit weights and specialized Metal kernels in the bundled Swift executable. Downloads are approximately 0.98, 2.41, 6.07, and 18.66 GB respectively; these are not runtime memory requirements. See the [architecture and verification instructions](docs/local-mlx-runtime.md).

Weights stay resident while selected and preload when Honyo starts. Only one model is resident at a time; switching waits for confirmed process exit. Each translation uses fresh KV caches, without retaining previous source text or translations. The input character limit follows the Maximum Input Characters setting shared by all models. A 4,096-token context and a 90-second deadline per request still apply.

Models are saved under `~/Library/Application Support/Honyo/models`, outside Git and the application bundle. Downloads use a pinned revision and SHA-256 verification. You can cancel or retry downloads and delete the model in Settings. Interrupted downloads restart from the beginning. No Python installation, model conversion or external inference server is needed.

Offline translations stream into the popup when streaming is enabled in General settings. Custom translation prompts and AI prompt generation are not supported by this translation-only integration. Technical terminology and ambiguous text can still be mistranslated; validation detects empty output, loops, truncation, and some wrong-language output, but cannot prove semantic accuracy. See the [PLaMo verification instructions](docs/local-mlx-runtime.md).

### Connect with ChatGPT

1. Open **Settings → Model → ChatGPT → Continue with ChatGPT**.
2. Sign in in your browser and allow Honyo to use your ChatGPT plan.
3. Return to Honyo, select a model and **Reasoning effort**, and save. The model list comes from the connected account. Effort initially defaults to `none` on supported models; choose **Model default** to leave it to the model.

Use the connection controls to add or switch accounts and sign out. **Manage usage** opens your plan usage settings. Reaching a limit never silently switches to API-key billing.

Credentials are encrypted with the OS credential storage and saved in the app's data directory. Translation calls the [public Responses API](https://developers.openai.com/siwc/token-sharing-open-source/models-and-inference) directly; no Codex installation or app-server is needed. Your account and workspace must be eligible to share ChatGPT plan usage.

### Connect with an API key

1. Obtain a key from [Anthropic Console](https://console.anthropic.com/), [OpenAI Platform](https://platform.openai.com/api-keys), or [Google AI Studio](https://aistudio.google.com/apikey).
2. Open **Settings... → API Keys**, enter the key in the matching provider field, and select **Save**.
3. Choose a model from that provider in the tray's **AI Model** menu.

### Connect to an OpenAI-compatible server

Start your own server and open **Model Settings → OpenAI-compatible server**.
Use the API root (for example, `http://127.0.0.1:11434/v1` for Ollama), then enter the model ID served there.
Leave the key blank for a keyless server. If required, use **Manage API key → Save key** after entering the URL.
Test a sample before saving the model. Switch back by selecting the previous provider and saving.

Honyo sends the instructions and selected text to that server in one non-streaming Chat Completions request.
Only use a trusted server. HTTP is limited to loopback. Other addresses require HTTPS.
The optional key is stored with the other API keys and is only sent to the saved base URL.
Changing the address does not move the key. Use **Remove key** to forget it.

### Translate

1. Set **Primary** to the language you usually want to read and **Secondary** to the other language you use.
2. Choose a **Display Mode** from the tray menu. Select **Popup Window** to read and review translations, or **Notification & Copy** to copy results automatically.
3. Select text and press **Cmd+C twice** on macOS or **Ctrl+C twice** on Windows and Linux, in quick succession.

Text in your primary language is translated into your secondary language. Text in another language is translated into your primary language. For example, with Japanese as primary and English as secondary, English text becomes Japanese and Japanese text becomes English.

| Display mode        | What happens                                                                                                                                                           |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Popup Window        | Shows the translation and language direction. Use **⇄** to back-translate for review. Press **Enter** or select **Copy** to copy and close; press **Escape** to close. |
| Notification & Copy | Shows a system notification and replaces the clipboard contents with the translation. This is the default mode.                                                        |

Use **Pause Translation** in the tray menu to temporarily disable the shortcut, or **Stop Current Translation** to cancel a request.

## Model and translation settings

### Reasoning effort and Fast mode

Select a model in the tray menu, then open **Settings... → Model**:

- **Reasoning effort** sets how much reasoning the model should use. Leave **Model default** selected to use its default behavior.
- **Use Fast mode** requests faster processing when the selected model supports it.

Select **Save** to save these preferences for the selected model. Availability depends on the model.

For supported OpenAI API models, Fast mode uses Priority processing with separate API rates. See [OpenAI's Fast mode and billing guidance](https://learn.chatgpt.com/docs/agent-configuration/speed).

### Translation instructions

Open **Settings... → Customization → Custom Prompt** to add instructions included in every translation, then select **Save**. For example:

```text
Keep product names in their original language.
Use consistent terminology for software development.
Use a formal tone.
```

**Generate with AI** can write or refine the instructions using your selected model.

The same **Customization** tab lets you add:

- **Custom Model:** enter an exact model ID and its API provider, save, then choose **Custom Model** in the tray's **AI Model** menu.
- **Custom Languages:** enter one language name per line and save. They become available in the **Primary** and **Secondary** menus.

## Troubleshooting

| Symptom                        | What to check                                                                                                                                         |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| The shortcut does nothing      | Confirm Honyo is running, **Pause Translation** is off, and the text was copied. On macOS, grant Accessibility permission to the app you are running. |
| Translation fails              | Check your connection, model access, and the usage limit or billing status of the account used for that model.                                        |
| The popup does not appear      | Select **Display Mode → Popup Window**. The default is **Notification & Copy**.                                                                       |
| A native module fails to build | Check the platform prerequisites above. On macOS, verify that Xcode Command Line Tools and Node.js development headers are installed.                 |

If a locally packaged macOS app keeps requesting Accessibility permission after a rebuild, reset its stored permission:

```bash
tccutil reset Accessibility com.rot1024.honyo
```

Then launch the rebuilt Honyo app and enable it again in Accessibility settings. The bundle ID above is the one currently used by this fork.

## Local data

Settings and API keys are stored in the app's local data directory. API keys are saved in `apikeys.json` as unencrypted JSON.

Console output can include excerpts of copied text. Remove private text and credentials before sharing logs in an issue.

## Update

For the packaged app, use the tray menu **Download Latest Release...**. It opens this fork's [Releases page](https://github.com/masakiaota/honyo/releases/latest). Quit Honyo and replace the app with the newer download. There is no in-app automatic update.

When running from source, quit Honyo, then run these commands in your checkout:

```bash
git pull --ff-only
npm ci
npm start
```

## Development and contributions

| Command                | Purpose                        |
| ---------------------- | ------------------------------ |
| `npm start`            | Build and run the app          |
| `npm run typecheck`    | Check TypeScript types         |
| `npm run lint`         | Run ESLint                     |
| `npm run format:check` | Check formatting               |
| `npm --silent test`    | Run tests with compact output  |
| `npm run test:verbose` | Run tests with detailed output |
| `npm run test:watch`   | Run tests while editing        |
| `npm run dist:mac`     | Build a local macOS package    |
| `npm run dist:win`     | Build a local Windows package  |
| `npm run dist:linux`   | Build a local Linux package    |

Packaging outputs go to `dist/`. For manual Apple Silicon releases, follow the [local release procedure](docs/manual-release.md): build on a Mac, ZIP the app, and upload it with `gh`. No GitHub Actions or Secrets are required. Releases are not notarized; macOS may block the first launch. Updates are installed manually from GitHub Releases.

For development, API keys can also be set through `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, and `GOOGLE_API_KEY`, including in a `.env` file at the project root. Keys saved in Settings take precedence.

Report bugs in [this repository's issues](https://github.com/masakiaota/honyo/issues), including the OS, revision, and reproduction steps. Contributions are welcome through [pull requests](https://github.com/masakiaota/honyo/pulls).

This English README is the canonical version. Update it first and keep [README.ja.md](README.ja.md) in sync in the same change.

## Acknowledgments and license

This project is based on [Honyo](https://github.com/eukarya-inc/honyo), originally created by rot1024. Thanks to the original author and contributors for building and sharing Honyo.

Distributed under the [MIT License](LICENSE), with the original copyright notice retained.
