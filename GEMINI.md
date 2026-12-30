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

`workers/chat-proxy/src/knowledge.ts`、`workers/chat-proxy/src/index.ts`、または `knowledge.ts` が `import` している `app/constants/*.ts` を変更した際は、以下の検証を実行してください。

- 型チェック: `./node_modules/.bin/tsc -p workers/chat-proxy/tsconfig.json --noEmit`
- バンドル確認: `cd workers/chat-proxy && mise exec -- pnpm exec wrangler deploy --dry-run`

## 開発・デザイン共通ルール

- **ツールチェーン**: `mise` + `pnpm` を使用します。変更後は `mise exec -- pnpm format`（Biome）および `mise exec -- pnpm exec nuxt typecheck` でエラーがないことを確認してください。
- **デジタル庁デザインシステム（DADS）とアクセシビリティ**:
  - コンポーネントを新規作成・改修する際は、**必ずデジタル庁デザインシステム（DADS: `https://design.digital.go.jp/dads/`）を参照**し、デザインガイドラインおよびアクセシビリティに問題がないか確認してください。
  - 確認観点: セマンティック HTML・ARIA 属性・見出し階層、キーボード操作と `.dads-focus` フォーカスインジケーター、WCAG 2.1 AA コントラスト比（通常テキスト 4.5:1 以上、大きな文字・UI 部品 3:1 以上）と色覚多様性（リンクの下線・未訪問/訪問済みの区別等）、十分なタップ領域と 8px ベース（細部のみ 4px 刻み）の余白スケール、適切な `alt` 属性、外部リンクの `rel="noopener noreferrer"` と新規タブ遷移の明示。
- **Impeccable（AI っぽさ回避・デザイン品質ガードレール）**:
  - UI の新規作成・改修時は、DADS 準拠とあわせて導入済みの Impeccable スキル（`.agent/skills/impeccable/`）の基準（`critique` / `audit`・AI slop アンチパターン回避）を参照してください。
  - 茶芝間ティー公式サイトの世界観（和紙・抹茶・青海波・三崩し・ドット絵・茨城ご当地 VTuber としての親しみやすさ）を最優先し、許可なく既存ページの UI デザインを大きく書き換えないでください。
  - UI 変更後は `pnpm run check:design`（`pnpm run generate` 後の `.output/public` 静的 HTML スキャン）で検証し、必要に応じて `pnpm run check:design:url`（PC / SP ローカルプレビュー URL スキャン）も併用してください（Nuxt 4 + Tailwind CSS 環境では `app/` ソーススキャンのみでは Tailwind クラスが解決されず検知漏れするため）。
- **パフォーマンス重視**:
  - GitHub Pages（SSG / 静的ホスティング）環境を前提に、初期 JS バンドル削減（`Lazy` プレフィックス・遅延ハイドレーション・不要モジュールやグローバルプラグインの排除）、ビルド時アセット最適化（`@nuxt/image` / `@nuxt/fonts` / `@nuxt/icon`）、プリフェッチ制御（`prefetchOn: { interaction: true, visibility: false }`）、オフスクリーン画像・`iframe` の遅延読み込みを徹底してください。
- **セキュリティ重視（Public リポジトリ前提の厳格管理）**:
  - **このリポジトリは Public（公開リポジトリ）である**ことを常に意識し、ソースコード・設定ファイル・コメント・ドキュメント・コミットメッセージ・PR 説明文に個人情報（本名、住所、電話番号、私用メールアドレス、勤務先、プライベート情報など）を一切記載しないでください。
  - API キー・トークン・シークレット・認証情報・`.env` / `workers/chat-proxy/.dev.vars` 等を絶対にコミット・ハードコード・ログ出力・チャット出力しないでください（環境変数や Cloudflare Workers Secrets / GitHub Actions Secrets 経由で管理すること）。
  - XSS・プロンプトインジェクション・CSP 緩和（`'unsafe-inline'` の安易な許可等）・オープンリダイレクト・依存パッケージの脆弱性にも注意してください。
- **画像形式**: ギャラリー用画像（`app/constants/gallery.ts` 参照分）は元ファイル形式を維持し、それ以外のラスター画像は WebP 形式を使用してください。
- **画像の学習利用禁止**: `public/images/gallery/retro.png` をはじめ、本サイトで使用している画像は一切 AI の学習や画像生成の参照入力に使用しないでください。
