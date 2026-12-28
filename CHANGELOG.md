# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

## 0.8.0 (2026-12-28)

### Features

* コードを含む文章を、コード内のコメントも含めて翻訳。
* URLの直後に日本語が続く文章の言語を正しく判定。

## 0.7.5 (2026-11-13)

### Bug Fixes

* 設定画面に残っていた、ローカルモデルを2,000文字に制限する古い説明を削除。

## 0.7.4 (2026-11-13)

### Bug Fixes

* ローカルモデル使用時に、ポップアップのスピナーが止まらず翻訳が始まらない問題を修正。画面の準備前に届いた結果やエラーを保持し、準備後に表示する。
* 起動時の予備実行中の翻訳を「使用中」で拒否せず、準備完了を待って実行する。
* 翻訳の中断（Cmd+C+C の押し直し、ポップアップを閉じる操作）でモデルを破棄せず、読み込み済みのまま次の翻訳に使う。
* モデル読み込み（5分）と推論（90秒）の期限を分け、大きなモデルの読み込み時間で翻訳が時間切れにならないようにする。
* 入力がモデルの容量を超えた場合に、文章を短くするよう案内する。

### Code Refactoring

* 予備実行・翻訳・削除を1本の待ち行列で順に処理し、使用中フラグ等の状態を削除。
* 起動時のSHA-256再検証を削除（ダウンロード時の検証は維持）。

## 0.7.3 (2026-11-10)

### Bug Fixes

* ローカルモデル専用の2,000文字上限を削除し、Maximum Input Characters に統合。

## [0.7.0](https://github.com/masakiaota/honyo/compare/main-20261005-162529-530ba6e...main) (2026-10-19)

### Features

* add a bundled resident Swift MLX backend for 7B offline translation ([0bb4116](https://github.com/masakiaota/honyo/commit/0bb4116b2704c4283dd2a4306b89323c1536d3d8))
* offer 1.8B and 7B offline models with a simplified model chooser ([20f0149](https://github.com/masakiaota/honyo/commit/20f0149))
* prefill the local instruction cache during startup warmup ([06ff932](https://github.com/masakiaota/honyo/commit/06ff932))
* use a single input character limit with an offline cap ([2d6661d](https://github.com/masakiaota/honyo/commit/2d6661d))
* start Codex only when a Codex model or the settings window needs it ([c1290b1](https://github.com/masakiaota/honyo/commit/c1290b1))

### Bug Fixes

* count input characters lazily to avoid large allocations ([939b95a](https://github.com/masakiaota/honyo/commit/939b95a))
* reconcile the Codex runtime on committed model changes ([5b9684c](https://github.com/masakiaota/honyo/commit/5b9684c))
* release in-flight Codex turns when the server exits ([35d7f04](https://github.com/masakiaota/honyo/commit/35d7f04))
* harden Codex runtime teardown ([d24ee51](https://github.com/masakiaota/honyo/commit/d24ee51))

### Documentation

* synchronize the Japanese offline setup and model choices ([a80b1e1](https://github.com/masakiaota/honyo/commit/a80b1e1))

## [0.6.0](https://github.com/rot1024/honyo/compare/v0.5.0...v0.6.0) (2026-07-23)


### Features

* add AI-assisted custom prompt generation in settings ([ff2b1d4](https://github.com/rot1024/honyo/commit/ff2b1d426b227d2fba25da6a5dca47e67f7357b8))
* add auto-start option for launching Honyo at login ([#4](https://github.com/rot1024/honyo/issues/4)) ([6892685](https://github.com/rot1024/honyo/commit/6892685e8cd84686ef4c5eca5cbb73da3799980f))
* add language direction display and refine popup UI ([a61abf7](https://github.com/rot1024/honyo/commit/a61abf7256a36b8a06b3054297177a0e153450c7))
* enable autoCloseOnBlur and streaming by default ([98f223d](https://github.com/rot1024/honyo/commit/98f223d4663885aec41ff19c2996bad7efc91513))
* refresh model catalog with auto-update, harden prompt, improve popup ([ef0554d](https://github.com/rot1024/honyo/commit/ef0554d2ae939ef9e7a32179ec72dea0138b4e00))
* show language direction in popup header and simplify captions ([5ec1ac5](https://github.com/rot1024/honyo/commit/5ec1ac503cc29d7011f759761350df54691a24f9))


### Code Refactoring

* consolidate customization tabs and rename Anthropic to Claude ([fa3ceb2](https://github.com/rot1024/honyo/commit/fa3ceb2a0c844e44d6b7237ac55e530e570cabd4))


### Documentation

* add development documentation to README ([#3](https://github.com/rot1024/honyo/issues/3)) ([1e49040](https://github.com/rot1024/honyo/commit/1e490408191b9fd3e28995e6a571c889d74c23cb))
* update README with auto-updating models, back-translation, and popup features ([d1d0a2d](https://github.com/rot1024/honyo/commit/d1d0a2daf79ac752f6a74f3a9b5c9f41460fbf87))

## [0.5.0](https://github.com/rot1024/honyo/compare/v0.4.5...v0.5.0) (2025-11-28)


### Features

* add Setup-Honyo.command for macOS quarantine removal ([410c2a2](https://github.com/rot1024/honyo/commit/410c2a2ef27489016aa98f0c8f1c0dfcd7ec2a35))
* update AI model list with latest models ([27e90da](https://github.com/rot1024/honyo/commit/27e90da3648df872ec2f008fe1488f171f157e94))


### Bug Fixes

* remove redundant type cast in config initialization ([a43e0e9](https://github.com/rot1024/honyo/commit/a43e0e9bddd56f53903e33f49715affda1864315))


### Code Refactoring

* migrate scripts to TypeScript and use native Node.js type stripping ([7deaade](https://github.com/rot1024/honyo/commit/7deaadec770cc976fd7d0d2886d566bd486623f8))

### [0.4.5](https://github.com/rot1024/honyo/compare/v0.4.4...v0.4.5) (2025-10-09)


### Features

* add separator for aach model provider in menu ([17af341](https://github.com/rot1024/honyo/commit/17af34102f2ee635e3edabe85a29b6b4a2a166b2))


### Bug Fixes

* clean up system prompt ([a7b628c](https://github.com/rot1024/honyo/commit/a7b628cf8389cdf8d2594f0e7eb201282ab9fee1))
* close popup even in streaming on press enter key ([8078d16](https://github.com/rot1024/honyo/commit/8078d16d191a90ba47c7068d5c4cf422ecda88a7))
* optimisze system prompt to support short text translation ([73770fa](https://github.com/rot1024/honyo/commit/73770fa8b3bd02f2de1db19b239459d7d649282c))

### [0.4.4](https://github.com/rot1024/honyo/compare/v0.4.3...v0.4.4) (2025-10-03)


### Bug Fixes

* show changelog correctly on update ([b2cd37d](https://github.com/rot1024/honyo/commit/b2cd37da9f7e7dbd5db796cc461581d66638fbb5))

### [0.4.3](https://github.com/rot1024/honyo/compare/v0.4.2...v0.4.3) (2025-10-03)

### [0.4.2](https://github.com/rot1024/honyo/compare/v0.4.1...v0.4.2) (2025-10-03)


### Bug Fixes

* open releases page on donwload error ([8734110](https://github.com/rot1024/honyo/commit/8734110a48e21f32364fb24552e345309b7f1556))

## [0.4.0](https://github.com/rot1024/honyo/compare/v0.3.4...v0.4.0) (2025-08-04)


### Features

* add display settings with auto-close option for translation popup ([#1](https://github.com/rot1024/honyo/issues/1)) ([c26e78f](https://github.com/rot1024/honyo/commit/c26e78f8ace5a6ab5ba1675d8098e6b4b30f5001))


### Bug Fixes

* correct formatting of font-family in settings.html ([#2](https://github.com/rot1024/honyo/issues/2)) ([bd8d68a](https://github.com/rot1024/honyo/commit/bd8d68a16cfb494f02ffa56c1d2f73cac849ef42))
* update tray icon ([5037614](https://github.com/rot1024/honyo/commit/50376149f60a8c14a1bce883b77d9458fe65475f))

### [0.3.4](https://github.com/rot1024/honyo/compare/v0.3.3...v0.3.4) (2025-08-04)


### Bug Fixes

* app closes when all windows closed in windows ([661838e](https://github.com/rot1024/honyo/commit/661838e2a02d8f80f4906154423b55cbe8e7a411))


### Documentation

* add installation to readme ([e4b0de0](https://github.com/rot1024/honyo/commit/e4b0de0de2e76d1203109cf95971b0f634b73973))
* update readme ([71fa90b](https://github.com/rot1024/honyo/commit/71fa90ba44b5884954e70a6c6703188cda9f8ef3))

### [0.3.3](https://github.com/rot1024/honyo/compare/v0.3.2...v0.3.3) (2025-08-01)

### [0.3.2](https://github.com/rot1024/honyo/compare/v0.3.1...v0.3.2) (2025-08-01)

### [0.3.1](https://github.com/rot1024/honyo/compare/v0.3.0...v0.3.1) (2025-08-01)


### Bug Fixes

* mac binary did not work ([0a4b015](https://github.com/rot1024/honyo/commit/0a4b01504b5695e8aa349f0e661df91e6ab21f93))

## [0.3.0](https://github.com/rot1024/honyo/compare/v0.2.0...v0.3.0) (2025-08-01)


### Features

* command to stop translation ([fef8a44](https://github.com/rot1024/honyo/commit/fef8a441113dbf232d8774800e14ee29a1f1a401))


### Performance Improvements

* remove lang detector and improve performance ([768006c](https://github.com/rot1024/honyo/commit/768006c89ca7f6292fe0d56bf9582c835ce48f59))

# [0.3.0](https://github.com/rot1024/honyo/compare/v0.2.0...v0.3.0) (2025-08-01)


### Features

* command to stop translation ([fef8a44](https://github.com/rot1024/honyo/commit/fef8a441113dbf232d8774800e14ee29a1f1a401))


### Performance Improvements

* remove lang detector and improve performance ([768006c](https://github.com/rot1024/honyo/commit/768006c89ca7f6292fe0d56bf9582c835ce48f59))



# [0.2.0](https://github.com/rot1024/honyo/compare/v0.1.0...v0.2.0) (2025-08-01)


### Features

* add app icon ([afb55af](https://github.com/rot1024/honyo/commit/afb55af742a1c7ab11184ef73781871e7bfc7fed))
* custom model and custom lang ([4540c4a](https://github.com/rot1024/honyo/commit/4540c4a9c4444c7a992932cccc079aeb951288ce))



# [0.1.0](https://github.com/rot1024/honyo/compare/381dd6ef1b5cfa73c66722f0bd7e3ebfdf554518...v0.1.0) (2025-08-01)


### Bug Fixes

* menu text ([955415e](https://github.com/rot1024/honyo/commit/955415eb4aa21552fd726198335955fa0caea112))


### Features

* check accessibility setting for mac ([d22cdad](https://github.com/rot1024/honyo/commit/d22cdada58c31c8a32de8878ad5487b84d6cf7e8))
* custom prompt settings ([381dd6e](https://github.com/rot1024/honyo/commit/381dd6ef1b5cfa73c66722f0bd7e3ebfdf554518))
* enable auto updater ([b3a2129](https://github.com/rot1024/honyo/commit/b3a21297d8960224afeb5043586f0569d4b0f3a2))
* popup mode ([a267ad2](https://github.com/rot1024/honyo/commit/a267ad259677a0da7cbe87b94796591261b269f6))
