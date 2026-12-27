# プロジェクトルール（sashima-tea）

このリポジトリ（茶芝間ティー公式サイト / `https://dottedtea.me`）で作業する際は、以下のルールを常に遵守してください。

## サイト更新時のチャットボット知識（`workers/chat-proxy/src/knowledge.ts`）同期ルール

サイトの内容・構成・データを更新した場合は、**必ず `workers/chat-proxy/src/knowledge.ts` も確認し、必要な箇所を合わせて更新してください。**

### 自動反映される範囲（直接 import 済み）

以下の定数は `workers/chat-proxy/src/knowledge.ts` から直接 `import` されているため、配列の要素追加・編集は自動でチャットボットに反映されます。ただし、エクスポート名や型構造を変更した場合は `knowledge.ts` 側の参照も合わせて修正してください。

- `app/constants/top.ts`: `ACTIVITIES`, `NEWS_AND_ACHIEVEMENTS`
- `app/constants/faq.ts`: `FAQ_ITEMS`
- `app/constants/ibamon.ts`: `OTODAMAS_MAIN`, `OTODAMAS_SUB`, `ZA_MAIN`, `ZA_SUB`
- `app/constants/gallery.ts`: `images`
- `app/constants/url.ts`: `EXTERNAL_URL`

### 手動更新が必要な範囲

以下の変更を行った場合は、`workers/chat-proxy/src/knowledge.ts` の `SYSTEM_PROMPT`（および必要に応じて `import`）も必ず更新してください。

- 基本プロフィール（名前・肩書き・所属/登録・活動概要など）や保有資格の追加・変更
- ページの追加・削除・URL 変更、セクション構成の変更（`public/sitemap.xml` と `public/llms.txt` も合わせて更新すること）
- 基本プロフィール・保有資格・主な実績の変更時は `public/llms.txt` および `app/app.vue` の `Person` JSON-LD も合わせて更新すること
- イバモン企画の新シリーズ追加、更新日や概要テキストの変更
- 新しい定数ファイルや新コンテンツの追加（可能であれば `knowledge.ts` から直接 `import` して単一ソース化すること）
- `EXTERNAL_URL` への新規 SNS・公式リンク追加
- チャットボットの回答ルール・案内方針の変更

### 確認事項

`workers/chat-proxy/src/knowledge.ts` または同ファイルが `import` している `app/constants/*.ts` を変更した際は、以下の検証を実行してください。

- 型チェック: `./node_modules/.bin/tsc -p workers/chat-proxy/tsconfig.json --noEmit`
- バンドル確認: `cd workers/chat-proxy && mise exec -- pnpm exec wrangler deploy --dry-run`

## 開発・デザイン共通ルール

- **ツールチェーン**: `mise` + `pnpm` を使用します。変更後は `mise exec -- pnpm format`（Biome）および `mise exec -- pnpm exec nuxt typecheck` でエラーがないことを確認してください。
- **余白ルール**: デジタル庁デザインシステム（DADS）に準拠し、8px ベース（細部のみ 4px 刻み）の余白スケールを使用してください。
- **画像形式**: ギャラリー用画像（`app/constants/gallery.ts` 参照分）は元ファイル形式を維持し、それ以外のラスター画像は WebP 形式を使用してください。
- **機密情報の保護**: `.env` や `workers/chat-proxy/.dev.vars` などの API キー・シークレットを含むファイルはコミットせず、チャット上にも値を出力しないでください。
