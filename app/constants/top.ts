import { EXTERNAL_URL } from "./url";

export type ChipTone =
  | "matcha"
  | "vermilion"
  | "gold"
  | "blue"
  | "purple"
  | "teal"
  | "neutral";

/** ヒーロー領域のトピックタグ */
export const HERO_TAGS = [
  "🏯 茨城VTuber",
  "🕹️ レトロゲーム実況",
  "🎲 ボードゲーム",
  "🍵 茨城観光マイスター",
] as const;

/** ヒーロー領域の資格・所属バッジ */
export const HERO_CREDENTIALS: ReadonlyArray<{
  label: string;
  tone: ChipTone;
}> = [
  { label: "茨城観光マイスター", tone: "vermilion" },
  { label: "Vきゃらンジャー所属", tone: "matcha" },
];

/** 3つの活動軸 */
export const ACTIVITIES: ReadonlyArray<{
  id: string;
  chapter: string;
  emoji: string;
  title: string;
  subtitle: string;
  tone: ChipTone;
  description: string;
  tags: ReadonlyArray<string>;
  cta: string;
  ctaHref: string;
  patternType: "grid" | "seigaiha" | "diamond";
}> = [
  {
    id: "retro",
    chapter: "第一章",
    emoji: "🕹️",
    title: "レトロゲーム実況",
    subtitle: "Retro Game Streaming",
    tone: "matcha",
    description:
      "カイロソフト作品を中心に、懐かしのゲームを丁寧に実況。攻略だけでなく、開発背景・ゲーム史も深掘りしながら、名作の奥深さをまるごとお届け！",
    tags: ["カイロソフト", "シミュレーション", "攻略解説"],
    cta: "チャンネルを見る",
    ctaHref: EXTERNAL_URL.YOUTUBE,
    patternType: "grid",
  },
  {
    id: "ibaraki",
    chapter: "第二章",
    emoji: "🏯",
    title: "茨城ご当地活動",
    subtitle: "Ibaraki Local PR",
    tone: "vermilion",
    description:
      "いばらき観光マイスター認定VTuber！地元グルメ・観光・文化をエンタメで全国発信。イベント出演・観光コラボ・タイアップなど茨城PR系のお仕事お待ちしています。",
    tags: ["いばらき観光マイスター", "VRegion friends", "地方PRコラボ歓迎"],
    cta: "PR実績を見る",
    ctaHref: "#news",
    patternType: "seigaiha",
  },
  {
    id: "boardgame",
    chapter: "第三章",
    emoji: "🎲",
    title: "ボードゲーム",
    subtitle: "Board Game",
    tone: "gold",
    description:
      "Virtual Dice Party 2025 応援V大使就任！ルール解説・対戦配信など、アナログゲームの楽しさを広める活動にも積極参加中です。",
    tags: ["VDP2025応援V大使", "ボードゲーム配信", "イベント参加"],
    cta: "動画を見る",
    ctaHref: EXTERNAL_URL.YOUTUBE,
    patternType: "diamond",
  },
];

/** お知らせ・実績フィルタータグ */
export const NEWS_FILTER_TAGS = [
  "すべて",
  "大会",
  "イベント",
  "PR",
  "称号",
  "杯",
  "トーク",
] as const;

export type NewsFilterTag = (typeof NEWS_FILTER_TAGS)[number];
export type NewsCategoryTag = Exclude<NewsFilterTag, "すべて">;

export const NEWS_TAG_TONE: Record<NewsCategoryTag, ChipTone> = {
  大会: "vermilion",
  イベント: "matcha",
  トーク: "blue",
  杯: "gold",
  PR: "purple",
  称号: "teal",
};

export type NewsAchievementItem = {
  tag: NewsCategoryTag;
  date: string;
  title: string;
  detail: string;
  href?: string;
  hot?: boolean;
};

/** お知らせ・PR実績タイムライン（news.json の実リンクと統合） */
export const NEWS_AND_ACHIEVEMENTS: ReadonlyArray<NewsAchievementItem> = [
  {
    tag: "大会",
    date: "2025/12/08",
    title: "第3回ご当地VTuber PR王決定戦 出場決定！",
    detail: "茨城代表として全国のVTuberとPR力を競います",
    href: "https://vregion.jp/pr-event3",
    hot: true,
  },
  {
    tag: "称号",
    date: "2025/11/30",
    title: "ご当地団体！Vきゃらンジャー 参画",
    detail: "地方VTuberグループ メンバーとして活動中",
    href: "https://www.youtube.com/watch?v=_-hJUKVgdQE",
  },
  {
    tag: "PR",
    date: "2025/10/29",
    title: "Virtual Dice Party 2025 応援V大使 就任",
    detail: "VRChat上のアナログゲーム祭典をPR・お散歩配信",
    href: "https://x.com/HitProjectV/status/1983438400263995732",
  },
  {
    tag: "トーク",
    date: "2025/10/23",
    title: "ご当地自慢トークシヨウ 関東編2 出演",
    detail: "そらのうえショッピングモールでの茨城PRトークイベント",
    href: "https://x.com/soranoue_st/status/1981148547828634024",
  },
  {
    tag: "イベント",
    date: "2025/09/08",
    title: "東京ゲームショウ2025 動画放映&名刺配布",
    detail: "ご当地VTuber図鑑コラボコーナーに参加",
    href: "https://x.com/GotochiVTuber/status/1963590067202793852",
  },
  {
    tag: "大会",
    date: "2025/09/01",
    title: "第2回ご当地VTuber PR王決定戦 出場",
    detail: "連続出場。沼津干物市場のPR企画に挑戦",
    href: "https://vregion.jp/pr-event2",
  },
  {
    tag: "称号",
    date: "2025/08/21",
    title: "VRegion friends 茨城担当 登録",
    detail: "全国のご当地VTuberネットワークに参加",
    href: "https://vregion.jp/vregionfriends",
  },
  {
    tag: "称号",
    date: "2025/08/13",
    title: "そらのうえショッピングモール ご当地館茨城応援大使 就任",
    detail: "47都道府県ご当地ショップの茨城エリア応援大使",
    href: "https://soranoue.com/17839",
  },
  {
    tag: "杯",
    date: "2025/08/10",
    title: "ファーストペンギン Vきゃらンジャー杯 出場・優勝",
    detail: "チーム「いもりんてぃー」で公認大会優勝",
    href: "https://vcharanger.jimdofree.com/home/activity/#cc-m-10343599186",
  },
  {
    tag: "PR",
    date: "2025/07/23",
    title: "ご当地VTuber図鑑（茨城県）掲載",
    detail: "ご当地VTuberのポータルサイトに掲載",
    href: "https://tokotabi.wixsite.com/local/茨城県",
  },
  {
    tag: "大会",
    date: "2025/06/30",
    title: "第1回ご当地VTuber PR王決定戦 出場",
    detail: "デビュー後すぐ初参戦！高知かわうそ市場のカツオをPR",
    href: "https://vregion.jp/pr-event",
  },
  {
    tag: "イベント",
    date: "2025/06/23",
    title: "VTuberデビュー！",
    detail: "茶芝間ティーとして活動開始",
  },
  {
    tag: "称号",
    date: "2024",
    title: "いばらき観光マイスター 認定",
    detail: "茨城県観光物産協会 公認",
    href: EXTERNAL_URL.IBARAKI_TOURISM_MASTER,
  },
];

/** プロフィール項目 */
export const PROFILE_ITEMS: ReadonlyArray<{ label: string; value: string }> = [
  { label: "名前", value: "茶芝間ティー（Sashima Tea）" },
  { label: "活動開始", value: "2025年6月23日" },
  { label: "拠点", value: "茨城県" },
  { label: "SNS", value: "@dottedTea" },
  { label: "公認資格", value: "いばらき観光マイスター" },
  { label: "所属", value: "Vきゃらンジャー / VRegion friends" },
];
