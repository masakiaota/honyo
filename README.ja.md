# Honyo

[English（正本）](README.md) | 日本語

<img src="assets/icon.svg" width="96" height="96" alt="Honyo のアイコン">

**文章を選び、Command（Windows/Linux では Ctrl）を押したまま C を素早く二度押すと翻訳できる。**

Honyo は、**DeepL のような操作感**で使えるデスクトップ翻訳アプリだ。選択した文章を好みの AI モデルで翻訳し、ポップアップまたは通知に結果を表示する。

このリポジトリは、[eukarya-inc/honyo](https://github.com/eukarya-inc/honyo) にChatGPT接続、オフライン翻訳、モデルごとの推論設定とFast mode を追加した [masakiaota による派生版](https://github.com/masakiaota/honyo)だ。

![Honyo のポップアップウィンドウとトレイメニュー](assets/screenshot.png)

## 主な特長

- **Apple Silicon搭載Macでオフライン翻訳する**：初回に約1.13GBのモデルを取得すると、アカウントやAPIキーなしで翻訳できる。訳文は生成に合わせて順次表示する。

- **推論の強さと Fast mode を選ぶ**：軽量なモデルと低推論を組み合わせることで高速なレスポンスを実現
- **AI の提供元を選ぶ**：API キーを使って Claude、GPT、Gemini で翻訳できる。API モデルの一覧は公開カタログから自動で更新される。
- **双方向に翻訳する**：原文に応じて、主言語と副言語のどちらに翻訳するかを選ぶ。逆翻訳で結果を読み直すこともできる。
- **訳文の書き方を指定する**：用語や文体の指示を追加できる。指示文の作成を AI に手伝わせることもできる。

## 利用条件

英語と日本語のオフライン翻訳には、Apple Silicon搭載Macと初回のモデルダウンロードが必要だ。クラウドで翻訳する場合は、インターネット接続と、ChatGPT接続またはAPIキーを使う。

| 接続方法 | 必要なもの                                                  | 利用枠と料金                                                                                                                                                                                        |
| -------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ChatGPT  | ChatGPTプランの利用を許可したアカウント                     | アカウントとアプリに設定された利用枠が適用される。[ChatGPTの利用状況](https://chatgpt.com/settings/usage)で確認できる。                                                                             |
| API キー | 選択する Anthropic、OpenAI、Google のモデルを利用できるキー | 各社の API 料金と利用上限が適用される。OpenAI API の料金は ChatGPT の契約料金と別に請求される。[OpenAI の認証方法と料金の説明](https://learn.chatgpt.com/docs/auth#sign-in-with-an-api-key)を参照。 |

クラウドで翻訳する場合は、原文と追加した翻訳指示を選択中のAIサービスへ送信する。送信した情報には、そのサービスのデータ取り扱い方針が適用される。オフライン翻訳の原文は、このMacの中で処理する。

## インストール

Apple Silicon 搭載 Mac では、Homebrew を使ってビルド済みアプリをインストールできる。

```console
$ brew install --cask masakiaota/tap/honyo
```

## ソースから起動する

この派生版には、現在、ビルド済みアプリの公開リリースがない。このリポジトリのソースからビルドして起動する。

### ビルドに必要なもの

Git、**Node.js 23.6.0 以上**、npm を用意する。ネイティブモジュールのビルドには、次のツールも必要だ。導入方法は [node-gyp のインストールガイド](https://github.com/nodejs/node-gyp#installation)を参照。

| OS      | ネイティブモジュールのビルドに必要なツール                                                         |
| ------- | -------------------------------------------------------------------------------------------------- |
| macOS   | Python 3 と Xcode Command Line Tools（`xcode-select --install`）。Node.js の開発用ヘッダーも必要。 |
| Windows | Python 3 と Visual Studio 2022。「C++ によるデスクトップ開発」をインストールする。                 |
| Linux   | Python 3、`make`、C/C++ コンパイラー、X11 の開発用ライブラリ。                                     |

<details>
<summary>Debian/Ubuntu のビルド依存パッケージ</summary>

```bash
sudo apt-get update
sudo apt-get install -y build-essential python3 \
  libx11-dev libxtst-dev libxt-dev libx11-xcb-dev \
  libxkbcommon-dev libxkbcommon-x11-dev libxrandr-dev \
  libxinerama-dev libxcursor-dev libxi-dev
```

</details>

### Honyo の起動

```bash
git clone https://github.com/masakiaota/honyo.git
cd honyo
npm ci
npm start
```

`npm start` はアプリをビルドしてから起動する。Honyo はシステムトレイ、macOS ではメニューバーに常駐する。そのメニューから設定を開ける。

macOS では、ショートカットを検出するために**システム設定 → プライバシーとセキュリティ → アクセシビリティ**でアプリを許可する。`npm start` で起動した場合は Electron が対象になる。該当する Electron を有効にし、許可後に `npm start` を再実行する。

## 最初の翻訳

### アカウントなしでオフライン翻訳する場合

1. **Settings → Model → Local / On-device** を開き、モデルを選んで **Download** を選ぶ。
2. ダウンロードと検証が完了したら、**Save** を選ぶ。翻訳言語と表示設定は変更されない。
3. 設定画面の入力欄で試すか、通常どおり文章を選んでコピー操作を二度行う。

ローカルモデルは **PLaMo 3 Translateの0.8B、2B、8B、31B**から選ぶ。形式はMLX 4bitに統一し、同梱のSwift実行プログラムで専用のMetal処理を使う。ダウンロード容量は順に約0.98 GB、2.41 GB、6.07 GB、18.66 GBで、使用中のメモリ量とは異なる。[構成と検証方法](docs/local-mlx-runtime.md)を参照できる。

選択中はモデルをメモリに保持し、アプリの起動時にも読み込む。同時に常駐するモデルは1つで、切り替え時には終了を確認してから次のモデルを読み込む。翻訳ごとの計算キャッシュは使い捨てにし、以前の原文や訳文を次の翻訳へ持ち越さない。入力文字数の上限は、他のモデルと共通の設定「Maximum Input Characters」に従う。文脈は4,096トークン、1要求は90秒までに制限する。

モデルは `~/Library/Application Support/Honyo/models` に保存する。Gitやアプリ本体には含めない。取得元の版を固定し、SHA-256で内容を検証する。設定画面からダウンロードの中止、再試行、モデルの削除ができる。中止したダウンロードは最初から取得し直す。Pythonの導入、利用者によるモデル変換、外部の推論サーバーは不要だ。

General設定でストリーミングを有効にすると、ポップアップに訳文を順次表示する。追加の翻訳指示と指示文のAI生成には対応していない。専門用語や曖昧な文章には誤訳が残る。空の出力、繰り返し、途中で切れた訳文、一部の言語違いは検出するが、意味の正確さまでは保証しない。[PLaMoの検証方法](docs/local-mlx-runtime.md)も参照できる。

### ChatGPTで接続する場合

1. **Settings → Model → ChatGPT → Continue with ChatGPT** を選ぶ。
2. ブラウザーでログインし、HonyoによるChatGPTプランの利用を許可する。
3. Honyoに戻り、モデルと **Reasoning effort** を選んで保存する。モデル一覧は接続したアカウントから取得する。`none` に対応するモデルでは、推論量の初期値を `none` とする。**Model default** を選ぶと、モデルの標準設定を使う。

接続欄からアカウントの追加・切り替え・サインアウトができる。**Manage usage** で利用枠を確認できる。利用枠を使い切った場合も、APIキーによる課金へ自動で切り替わることはない。

認証情報はOSの鍵保管機能で暗号化し、アプリのデータフォルダーに保存する。翻訳は[公開Responses API](https://developers.openai.com/siwc/token-sharing-open-source/models-and-inference)へ直接送る。Codexのインストールやapp-serverの起動は不要だ。接続には、ChatGPTプランの共有を利用できるアカウント・ワークスペースが必要になる。

### API キーで接続する場合

1. [Anthropic Console](https://console.anthropic.com/)、[OpenAI Platform](https://platform.openai.com/api-keys)、[Google AI Studio](https://aistudio.google.com/apikey)のいずれかでキーを取得する。
2. **Settings... → API Keys** を開き、対応する提供元の欄にキーを入力して **Save** を選ぶ。
3. トレイメニューの **AI Model** から、その提供元のモデルを選ぶ。

### OpenAI 互換サーバーに接続する場合

自分でサーバーを起動し、**Model Settings → OpenAI-compatible server** を開きます。
ベース URL（Ollama の例は `http://127.0.0.1:11434/v1`）とサーバー上のモデル ID を入力します。
キーが不要なら空欄のままで使えます。必要な場合は URL を入力してから **Manage API key → Save key** で保存します。
例文で試してからモデルを保存してください。元に戻すには以前のプロバイダーを選んで保存します。

選択した文章と翻訳指示を、ストリーミングなしの Chat Completions リクエストで一度に送ります。
信頼できるサーバーだけを指定してください。HTTP はループバックに限り、それ以外には HTTPS が必要です。
キーは他の API キーと同じ場所に保存し、保存時のベース URL にだけ送ります。
接続先を変えてもキーは引き継ぎません。削除するには **Remove key** を使います。

### 翻訳の操作

1. **Primary** に普段読みたい主言語、**Secondary** にもう一方の副言語を設定する。
2. トレイメニューの **Display Mode** で表示方法を選ぶ。訳文を読んで確認するなら **Popup Window**、結果を自動でコピーするなら **Notification & Copy** を選ぶ。
3. 文章を選び、macOS では **Cmd+C を二度**、Windows と Linux では **Ctrl+C を二度**、素早く押す。

主言語の文章は副言語へ、それ以外の言語の文章は主言語へ翻訳する。たとえば主言語が日本語、副言語が英語なら、英文は日本語に、日本語の文章は英語になる。

| 表示方法            | 動作                                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Popup Window        | 訳文と翻訳方向を表示する。**⇄** で逆翻訳して確認できる。**Enter** または **Copy** でコピーして閉じ、**Escape** で閉じる。 |
| Notification & Copy | システム通知を表示し、クリップボードの内容を訳文に置き換える。初期設定はこちら。                                          |

トレイメニューの **Pause Translation** でショートカットを一時停止できる。実行中の翻訳を取り消すには **Stop Current Translation** を選ぶ。

## モデルと翻訳の設定

### 推論の強さと Fast mode

トレイメニューでモデルを選び、**Settings... → Model** を開く。

- **Reasoning effort**：モデルがどの程度推論するかを設定する。標準の動作を使う場合は **Model default** を選ぶ。
- **Use Fast mode**：選択中のモデルが対応している場合に、高速な処理を要求する。

**Save** を選ぶと、選択中のモデルの設定として保存される。利用できる設定はモデルによって異なる。

対応する OpenAI API モデルで Fast mode を使うと、個別の API 料金が設定された Priority 処理を使う。[OpenAI による Fast mode と料金の説明](https://learn.chatgpt.com/docs/agent-configuration/speed)を参照。

### 翻訳指示

**Settings... → Customization → Custom Prompt** で毎回の翻訳に含める指示を入力し、**Save** を選ぶ。たとえば、次のように指定できる。

```text
製品名は原語のまま残す。
ソフトウェア開発の用語を統一する。
文体を敬体にする。
```

**Generate with AI** を使うと、選択中のモデルで指示文を作成したり、書き直したりできる。

同じ **Customization** タブでは、次の項目も追加できる。

- **Custom Model**：正確なモデル ID と API の提供元を入力して保存し、トレイメニューの **AI Model** で **Custom Model** を選ぶ。
- **Custom Languages**：言語名を一行に一つずつ入力して保存する。**Primary** と **Secondary** のメニューから選べるようになる。

## 困ったとき

| 症状                                   | 確認すること                                                                                                                                                 |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| ショートカットが反応しない             | Honyo が起動中で、**Pause Translation** が無効になっており、文章をコピーできているか確認する。macOS では、起動しているアプリにアクセシビリティ権限を与える。 |
| 翻訳に失敗する                         | 接続状態、モデルの利用権限、そのモデルで使うアカウントの利用上限や支払い状況を確認する。                                                                     |
| ポップアップが表示されない             | **Display Mode → Popup Window** を選ぶ。初期設定は **Notification & Copy** になっている。                                                                    |
| ネイティブモジュールのビルドに失敗する | OS ごとのビルド要件を確認する。macOS では Xcode Command Line Tools と Node.js の開発用ヘッダーを確認する。                                                   |

ローカルでパッケージ化した macOS アプリをビルドし直した後、アクセシビリティ権限を繰り返し求められる場合は、保存された権限をリセットする。

```bash
tccutil reset Accessibility com.rot1024.honyo
```

その後、ビルドし直した Honyo を起動し、アクセシビリティ設定で再び有効にする。このバンドル ID は、現在この派生版でも使われているものだ。

## ローカルに保存する情報

設定と API キーは、アプリのローカルデータディレクトリに保存する。API キーは暗号化されていない JSON として `apikeys.json` に保存する。

コンソール出力にはコピーした文章の一部が含まれることがある。不具合報告でログを共有する際は、非公開の文章と認証情報を取り除く。

## 更新

パッケージ化したアプリは、トレイメニューの **Download Latest Release...** を使う。この派生版の[リリースページ](https://github.com/masakiaota/honyo/releases/latest)が開く。Honyo を終了し、新しいダウンロードでアプリを置き換える。アプリ内での自動更新はない。

ソースから実行している場合は、Honyo を終了し、リポジトリのディレクトリで次を実行する。

```bash
git pull --ff-only
npm ci
npm start
```

## 開発と貢献

| コマンド               | 用途                                   |
| ---------------------- | -------------------------------------- |
| `npm start`            | アプリをビルドして起動する             |
| `npm run typecheck`    | TypeScript の型を検査する              |
| `npm run lint`         | ESLint を実行する                      |
| `npm run format:check` | 書式を検査する                         |
| `npm --silent test`    | 出力を抑えてテストを実行する           |
| `npm run test:verbose` | 詳細な出力でテストを実行する           |
| `npm run test:watch`   | 編集に合わせてテストを実行する         |
| `npm run dist:mac`     | macOS 向けのローカルパッケージを作る   |
| `npm run dist:win`     | Windows 向けのローカルパッケージを作る |
| `npm run dist:linux`   | Linux 向けのローカルパッケージを作る   |

パッケージの出力先は `dist/` になる。Apple Silicon 向けの配布は[ローカルリリース手順書](docs/manual-release.md)に従い、Mac でビルドしたアプリを ZIP にして `gh` で公開する。GitHub Actions や Secrets は不要だ。公証は行わないため、macOS が初回起動をブロックする場合がある。更新は GitHub Releases から手動で行う。

開発時には、環境変数 `ANTHROPIC_API_KEY`、`OPENAI_API_KEY`、`GOOGLE_API_KEY` でも API キーを指定できる。プロジェクト直下の `.env` ファイルも使える。設定画面で保存したキーが優先される。

不具合は [このリポジトリの Issue](https://github.com/masakiaota/honyo/issues) に、OS、リビジョン、再現手順を添えて報告できる。[プルリクエスト](https://github.com/masakiaota/honyo/pulls)による貢献も歓迎する。

正本は [英語の README.md](README.md) だ。文書を変更する際は英語版を先に更新し、同じ変更で日本語版にも反映する。

## 謝辞とライセンス

このプロジェクトは、rot1024 が作成した [Honyo](https://github.com/eukarya-inc/honyo) をもとにしている。Honyo を開発し、公開してきた原作者と貢献者に感謝する。

元の著作権表示を保持し、[MIT ライセンス](LICENSE)で配布する。
