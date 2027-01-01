/** サイトURL */
export const SITE_URL = "https://dottedtea.me" as const;

/** 内部リンク */
export const INTERNAL_URL = {
  /** TOP */
  TOP: "/",
  /** 3つの活動軸 */
  ACTIVITIES: "/#activities",
  /** イバモン企画 */
  IBAMON: "/ibamon",
  /** ギャラリー */
  GALLERY: "/gallery",
  /** よくある質問 */
  FAQ: "/faq",
} as const;

/** 外部リンク */
export const EXTERNAL_URL = {
  /** いばらき観光マイスター */
  IBARAKI_TOURISM_MASTER:
    "https://www.pref.ibaraki.jp/shokorodo/kanbutsu/kikaku/ibarakikannkoumaisuta.html",
  /** お問い合わせ（Googleフォーム） */
  CONTACT: "https://forms.gle/xj4x82bDEGET6qa47",
  /** X（Twitter） */
  X: "https://x.com/dottedTea",
  /** YouTube */
  YOUTUBE: "https://www.youtube.com/@dottedTea",
  /** さしまっぷ（茨城県の観光スポット紹介マップ） */
  SASHIMAP: "https://sashimap.dottedtea.me/",
  /** 絶対音感オトダマスター */
  OTODAMASTER: "https://www.nintendo.co.jp/ds/software/yotj/index.html",
  /** Pokémon LEGENDS Z-A */
  POKEMON_ZA: "https://www.pokemon.co.jp/ex/legends_z-a/ja/",
} as const;
