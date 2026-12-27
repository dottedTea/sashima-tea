import { EXTERNAL_URL } from "./url";

export type ChipTone =
  | "matcha"
  | "vermilion"
  | "gold"
  | "blue"
  | "purple"
  | "teal"
  | "neutral";

/** 3つの活動軸 */
export const ACTIVITIES: ReadonlyArray<{
  id: string;
  title: string;
  tone: ChipTone;
  description: string;
  cta: string;
  ctaHref: string;
  image: string;
}> = [
  {
    id: "retro",
    title: "レトロ風ゲーム実況",
    tone: "vermilion",
    description:
      "カイロソフト作品を中心に、ドット絵で描かれたレトロ風ゲームを実況しています。ジャンルとしてはシミュレーションゲームが多いです。大体グラフィックで一目惚れすることが多いです。",
    cta: "動画を見る",
    ctaHref: "https://www.youtube.com/@dottedTea/videos",
    image: "/images/activities/retro.webp",
  },
  {
    id: "ibaraki",
    title: "茨城ご当地活動",
    tone: "purple",
    description:
      "いばらき観光マイスターに認定された知識を使って、観光スポットやグルメなどを発信しています。「茨城に関連するモンスターしか仲間にできないRPG」など、ゲーム実況と絡めた企画も配信しています。茨城の隠れた魅力、ぜひ知ってほしいです。",
    cta: "動画を見る",
    ctaHref: "https://www.youtube.com/playlist?list=PLlIIRUvyBd96tt4ezAbXhYcDveEJ3ptbS",
    image: "/images/activities/ibaraki.webp",
  },
  {
    id: "boardgame",
    title: "ボードゲーム",
    tone: "gold",
    description:
      "丁寧なルール説明をしながら、実写やオンラインでボードゲームを遊んでいます。ボドゲ即売会イベントの公式アンバサダーを務めた経験もあります。ご依頼いただいてボドゲを紹介した実績もあります。",
    cta: "動画を見る",
    ctaHref: "https://www.youtube.com/playlist?list=PLlIIRUvyBd96WqdWMjQjAx3YX1EioITp2",
    image: "/images/activities/boardgame.webp",
  },
];

/** お知らせ・実績フィルタータグ */
export const NEWS_FILTER_TAGS = [
  "すべて",
  "ゲーム実況",
  "ご当地活動",
  "ボードゲーム",
  "その他",
] as const;

export type NewsFilterTag = (typeof NEWS_FILTER_TAGS)[number];
export type NewsCategoryTag = Exclude<NewsFilterTag, "すべて">;

export const NEWS_TAG_TONE: Record<NewsCategoryTag, ChipTone> = {
  ゲーム実況: "vermilion",
  ご当地活動: "purple",
  ボードゲーム: "gold",
  その他: "matcha",
};

export type NewsAchievementItem = {
  tag: NewsCategoryTag;
  date: string;
  title: string;
  detail: string;
  href?: string;
};

/** お知らせ・PR実績タイムライン（news.json の実リンクと統合） */
export const NEWS_AND_ACHIEVEMENTS: ReadonlyArray<NewsAchievementItem> = [
  {
    tag: "ご当地活動",
    date: "2026/11/05",
    title: "#旅してみた 第2回VTuber旅動画コンテスト 準グランプリ受賞",
    detail:
      "HIS主催「HISのV旅」コンテスト（HISバスツアー編）にて、いばらき観光マイスター目線の茨城VLOGが準グランプリを受賞",
    href: "https://his-vtabi.com/",
  },
  {
    tag: "ご当地活動",
    date: "2026/10/10",
    title: "ご当地VTuberまつり2026 in 沼津 出演",
    detail:
      "静岡県沼津市・プラサヴェルデで開催された大規模イベントに出演し、ご当地プレゼン企画やステージに参加",
    href: "https://vmatsuri2026.wixsite.com/gotouti",
  },
  {
    tag: "ゲーム実況",
    date: "2026/08/22",
    title: "三ツ矢フェス Faaast Penguin大会（三ツ矢フェス杯）優勝",
    detail:
      "三ツ矢フェス内で開催された『Faaast Penguin』大会に、チーム「爆走肉球ぺんぎんず」で出場し優勝",
  },
  {
    tag: "ボードゲーム",
    date: "2026/08/19",
    title: "ゲームマーケット2026秋 ゲーム制作者支援 動画サポーター就任",
    detail:
      "ゲームマーケット公式の制作者支援動画サポーターとして、ボードゲームのルール解説や紹介・PR発信を担当",
    href: "https://gamemarket.jp/",
  },
  {
    tag: "ゲーム実況",
    date: "2026/03/26",
    title: "エレナイJAPANアンバサダー参加（ゲーム内パネル・称号登場）",
    detail:
      "MMORPG『エレメンタルナイツオンラインR』のJAPANアンバサダーに参加し、ゲーム内パネルや称号が登場",
    href: "https://rpgeko.com/",
  },
  {
    tag: "ご当地活動",
    date: "2025/12/08",
    title: "第3回ご当地VTuber PR王決定戦 出場決定！",
    detail: "茨城代表として全国のVTuberとPR力を競います",
    href: "https://vregion.jp/pr-event3",
  },
  {
    tag: "ご当地活動",
    date: "2025/11/30",
    title: "ご当地団体！Vきゃらンジャー 参画",
    detail: "地方VTuberグループ メンバーとして活動中",
    href: "https://www.youtube.com/watch?v=_-hJUKVgdQE",
  },
  {
    tag: "ボードゲーム",
    date: "2025/10/29",
    title: "Virtual Dice Party 2025 応援V大使 就任",
    detail: "VRChat上のアナログゲーム祭典をPR・お散歩配信",
    href: "https://x.com/HitProjectV/status/1983438400263995732",
  },
  {
    tag: "ご当地活動",
    date: "2025/10/23",
    title: "ご当地自慢トークシヨウ 関東編2 出演",
    detail: "そらのうえショッピングモールでの茨城PRトークイベント",
    href: "https://x.com/soranoue_st/status/1981148547828634024",
  },
  {
    tag: "ゲーム実況",
    date: "2025/09/08",
    title: "東京ゲームショウ2025 動画放映&名刺配布",
    detail: "ご当地VTuber図鑑コラボコーナーに参加",
    href: "https://x.com/GotochiVTuber/status/1963590067202793852",
  },
  {
    tag: "ご当地活動",
    date: "2025/09/01",
    title: "第2回ご当地VTuber PR王決定戦 出場",
    detail: "連続出場。沼津干物市場のPR企画に挑戦",
    href: "https://vregion.jp/pr-event2",
  },
  {
    tag: "ご当地活動",
    date: "2025/08/21",
    title: "VRegion friends 茨城担当 登録",
    detail: "全国のご当地VTuberネットワークに参加",
    href: "https://vregion.jp/vregionfriends",
  },
  {
    tag: "ご当地活動",
    date: "2025/08/13",
    title: "そらのうえショッピングモール ご当地館茨城応援大使 就任",
    detail: "47都道府県ご当地ショップの茨城エリア応援大使",
    href: "https://soranoue.com/17839",
  },
  {
    tag: "ゲーム実況",
    date: "2025/08/10",
    title: "ファーストペンギン Vきゃらンジャー杯 出場・優勝",
    detail: "チーム「いもりんてぃー」で公認大会優勝",
    href: "https://vcharanger.jimdofree.com/home/activity/#cc-m-10343599186",
  },
  {
    tag: "ご当地活動",
    date: "2025/07/23",
    title: "ご当地VTuber図鑑（茨城県）掲載",
    detail: "ご当地VTuberのポータルサイトに掲載",
    href: "https://tokotabi.wixsite.com/local/茨城県",
  },
  {
    tag: "ご当地活動",
    date: "2025/06/30",
    title: "第1回ご当地VTuber PR王決定戦 出場",
    detail: "デビュー後すぐ初参戦！高知かわうそ市場のカツオをPR",
    href: "https://vregion.jp/pr-event",
  },
  {
    tag: "その他",
    date: "2025/06/23",
    title: "VTuberデビュー！",
    detail: "茶芝間ティーとして活動開始",
  },
  {
    tag: "ご当地活動",
    date: "2024",
    title: "いばらき観光マイスター 認定",
    detail: "茨城県観光物産協会 公認",
    href: EXTERNAL_URL.IBARAKI_TOURISM_MASTER,
  },
];
