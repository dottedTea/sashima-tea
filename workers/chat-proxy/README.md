# Sarashina Chat Proxy (Cloudflare Workers)

GitHub Pages（静的ホスティング）で運用している「茶芝間ティー」公式サイトから、APIキーを露出させずに [Sarashina.ai](https://sarashina.ai/)（`sarashina3-nano`）を呼び出すための Cloudflare Workers プロキシです。

`src/knowledge.ts` は `app/constants/{top,ibamon,gallery,url}.ts` を直接 `import` してシステムプロンプトを生成するため、お知らせ・PR実績・イバモン・ギャラリーのデータを二重管理する必要はありません。

## 1. Sarashina APIキーの取得

1. [sarashina.ai](https://sarashina.ai/) にログインします。
2. コンソールから APIキーを発行して控えます。

## 2. ローカル開発・動作確認

```bash
cd workers/chat-proxy
pnpm install
cp .dev.vars.example .dev.vars
# .dev.vars の SARASHINA_API_KEY を編集

pnpm dev
# http://127.0.0.1:8787 で起動します
```

リポジトリルート側にも `.env` を作成し、ローカル Worker の URL を設定します。

```bash
cp .env.example .env
# NUXT_PUBLIC_CHAT_API_URL=http://127.0.0.1:8787
```

その後、通常の `pnpm dev` を再起動するとハンバーガーメニュー内のチャットボットから質問できます。

## 3. Cloudflare Workers へデプロイ

```bash
cd workers/chat-proxy
pnpm exec wrangler login
pnpm exec wrangler secret put SARASHINA_API_KEY
# プロンプトが表示されたら APIキーを入力

pnpm deploy
```

デプロイ後に表示される URL（例: `https://sashima-tea-chat.<your-subdomain>.workers.dev`）を控えます。

## 4. GitHub Actions（本番デプロイ）への設定

GitHub リポジトリの **Settings → Secrets and variables → Actions → Variables** に以下を追加してください。

- Name: `NUXT_PUBLIC_CHAT_API_URL`
- Value: デプロイした Worker の URL（例: `https://sashima-tea-chat.<your-subdomain>.workers.dev`）

また、`main` への push 時に Cloudflare Workers も自動デプロイしたい場合は、**Settings → Secrets and variables → Actions → Secrets** に以下を追加してください（未設定の場合はスキップされます）。

- Name: `CLOUDFLARE_API_TOKEN`
- Value: Cloudflare の API トークン（`Edit Cloudflare Workers` テンプレート）

※ 公開後に別ドメインから利用する場合は、`wrangler.toml` の `ALLOWED_ORIGINS` を更新して再デプロイしてください。
