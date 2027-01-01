import { EXTERNAL_URL, INTERNAL_URL } from "./url";

/** 公式SNSリンク（表示順を全箇所で統一） */
export const SNS_LINKS = [
  {
    label: "YouTube",
    href: EXTERNAL_URL.YOUTUBE,
    icon: "original:youtube",
    color: "youtube",
  },
  {
    label: "X",
    href: EXTERNAL_URL.X,
    icon: "original:x",
    color: "x",
  },
] as const;

export type ChipTone =
  "matcha" | "vermilion" | "gold" | "blue" | "purple" | "teal" | "neutral";

/** 3つの活動軸 */
export const ACTIVITIES: ReadonlyArray<{
  id: string;
  title: string;
  tone: ChipTone;
  description: string;
  descriptionLink?: {
    text: string;
    href: string;
  };
  cta: string;
  ctaHref: string;
  image: string;
}> = [
  {
    id: "retro",
    title: "レトロ風ゲーム実況",
    tone: "vermilion",
    description:
      "カイロソフト作品を中心に、ドット絵で描かれたレトロ風ゲームを実況しています。ジャンルとしてはシミュレーションゲームが多いです。大体グラフィックに一目惚れすることが多いです。",
    cta: "ゲーム実況を見る",
    ctaHref: "https://www.youtube.com/@dottedTea/videos",
    image: "/images/activities/retro.webp",
  },
  {
    id: "ibaraki",
    title: "茨城ご当地活動",
    tone: "purple",
    description:
      "いばらき観光マイスターに認定された知識を使って、観光スポットやグルメなどを発信しています。「茨城に関連するモンスターしか仲間にできないRPG」など、ゲーム実況と絡めた企画も配信しています。動画で紹介したスポットは「さしまっぷ」で地図から探せます！",
    descriptionLink: {
      text: "茨城に関連するモンスターしか仲間にできないRPG",
      href: INTERNAL_URL.IBAMON,
    },
    cta: "さしまっぷを見る",
    ctaHref: EXTERNAL_URL.SASHIMAP,
    image: "/images/activities/ibaraki.webp",
  },
  {
    id: "boardgame",
    title: "ボードゲーム",
    tone: "gold",
    description:
      "丁寧なルール説明をしながら、実写やオンラインでボードゲームを遊んでいます。ボドゲ即売会イベントの公式アンバサダーを務めた経験もあります。ご依頼いただいてボドゲを紹介した実績もあります。",
    cta: "ボドゲ動画を見る",
    ctaHref:
      "https://www.youtube.com/playlist?list=PLlIIRUvyBd96WqdWMjQjAx3YX1EioITp2",
    image: "/images/activities/boardgame.webp",
  },
];

/** 活動実績フィルタータグ */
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

/** 活動実績タイムライン（news.json の実リンクと統合） */
export const NEWS_AND_ACHIEVEMENTS: ReadonlyArray<NewsAchievementItem> = [
  {
    tag: "ご当地活動",
    date: "2026/11/05",
    title: "#旅してみた 第2回VTuber旅動画コンテスト 準グランプリ受賞",
    detail:
      "HIS主催「HISのV旅」コンテスト（HISバスツアー編）にて、大洗のVLOGが準グランプリを受賞しました",
    href: "https://his-vtabi.com/",
  },
  {
    tag: "ご当地活動",
    date: "2026/10/10",
    title: "ご当地VTuberまつり2026 in 沼津 出演",
    detail:
      "静岡県沼津市・プラサヴェルデで開催された大規模イベントに出演し、ご当地プレゼン企画やステージに参加しました",
    href: "https://vmatsuri2026.wixsite.com/gotouti",
  },
  {
    tag: "ゲーム実況",
    date: "2026/09/09",
    title: "サウザンズオブヒーローズ杯 上位入賞＆東京ゲームショウ2026掲載",
    detail:
      "サウザンズオブヒーローズ杯で上位入賞し、東京ゲームショウ2026にて掲載されました",
    href: "https://x.com/HitProjectV/status/2097628331009257515?LW=q6t4pUCqI0ijGMT0Boc",
  },
  {
    tag: "ゲーム実況",
    date: "2026/08/22",
    title: "三ツ矢フェス Faaast Penguin大会（三ツ矢フェス杯）優勝",
    detail:
      "三ツ矢フェス内で開催された『Faaast Penguin』大会に、チーム「爆走肉球ぺんぎんず」で出場し優勝しました",
    href: "https://x.com/dottedtea/status/2091081114412789910?Ob=tv2Y3b0Hd2Oek0Y_BMM",
  },
  {
    tag: "ボードゲーム",
    date: "2026/08/19",
    title: "ゲームマーケット2026秋 ゲーム制作者支援 動画サポーター就任",
    detail:
      "ゲームマーケット公式の制作者支援動画サポーターとして、ボードゲームのルール解説や紹介・PR発信を担当しました",
    href: "https://gamemarket.jp/",
  },
  {
    tag: "ご当地活動",
    date: "2026/05/12",
    title: "茨城県の観光スポット紹介マップ「さしまっぷ」公開",
    detail:
      "ご当地VTuberの日に合わせて、動画で紹介した茨城県の観光スポットやグルメを地図で探せるオリジナルマップを公開しました",
    href: EXTERNAL_URL.SASHIMAP,
  },
  {
    tag: "ゲーム実況",
    date: "2026/03/26",
    title: "エレナイJAPANアンバサダー参加（ゲーム内パネル・称号登場）",
    detail:
      "MMORPG『エレメンタルナイツオンラインR』のJAPANアンバサダーに参加し、ゲーム内パネルや称号が登場しました",
    href: "https://rpgeko.com/",
  },
  {
    tag: "ボードゲーム",
    date: "2026/01/20",
    title: "BGBE2026 公式Vアンバサダー 就任",
    detail:
      "西日本最大級のボドゲイベント「BGBE（Board Game Business Expo Japan）2026」の公式Vアンバサダーに就任しました",
    href: "https://hitv.stars.ne.jp/news/stamp_rally.php#area-2",
  },
  {
    tag: "ご当地活動",
    date: "2025/12/08",
    title: "第3回ご当地VTuber PR王決定戦 出場",
    detail: "茨城代表として全国のVTuberとPR力を競いました",
    href: "https://vregion.jp/pr-event3",
  },
  {
    tag: "ご当地活動",
    date: "2025/11/30",
    title: "ご当地団体！Vきゃらンジャー 参画",
    detail: "地方VTuberグループのメンバーとして活動しています",
    href: "https://www.youtube.com/watch?v=_-hJUKVgdQE",
  },
  {
    tag: "ボードゲーム",
    date: "2025/10/29",
    title: "Virtual Dice Party 2025 応援V大使 就任",
    detail: "VRChat上のアナログゲーム祭典をPRし、お散歩配信を行いました",
    href: "https://x.com/HitProjectV/status/1983438400263995732",
  },
  {
    tag: "ご当地活動",
    date: "2025/10/23",
    title: "ご当地自慢トークシヨウ 関東編2 出演",
    detail:
      "そらのうえショッピングモールでの茨城PRトークイベントに出演しました",
    href: "https://x.com/soranoue_st/status/1981148547828634024",
  },
  {
    tag: "ゲーム実況",
    date: "2025/09/08",
    title: "東京ゲームショウ2025 動画放映&名刺配布",
    detail: "ご当地VTuber図鑑コラボコーナーに参加しました",
    href: "https://x.com/GotochiVTuber/status/1963590067202793852",
  },
  {
    tag: "ご当地活動",
    date: "2025/09/01",
    title: "第2回ご当地VTuber PR王決定戦 出場",
    detail: "連続出場し、沼津干物市場のPR企画に挑戦しました",
    href: "https://vregion.jp/pr-event2",
  },
  {
    tag: "ご当地活動",
    date: "2025/08/21",
    title: "VRegion friends 茨城担当 登録",
    detail: "全国のご当地VTuberネットワークに参加しました",
    href: "https://vregion.jp/vregionfriends",
  },
  {
    tag: "ご当地活動",
    date: "2025/08/13",
    title: "そらのうえショッピングモール ご当地館茨城応援大使 就任",
    detail: "47都道府県ご当地ショップの茨城エリア応援大使に就任しました",
    href: "https://soranoue.com/17839",
  },
  {
    tag: "ゲーム実況",
    date: "2025/08/10",
    title: "ファーストペンギン Vきゃらンジャー杯 出場・優勝",
    detail: "チーム「いもりんてぃー」で公認大会に出場し優勝しました",
    href: "https://vcharanger.jimdofree.com/home/activity/#cc-m-10343599186",
  },
  {
    tag: "ご当地活動",
    date: "2025/07/23",
    title: "ご当地VTuber図鑑（茨城県）掲載",
    detail: "ご当地VTuberのポータルサイトに掲載されました",
    href: "https://tokotabi.wixsite.com/local/茨城県",
  },
  {
    tag: "ご当地活動",
    date: "2025/06/30",
    title: "第1回ご当地VTuber PR王決定戦 出場",
    detail: "デビュー後すぐ初参戦し、高知かわうそ市場のカツオをPRしました",
    href: "https://vregion.jp/pr-event",
  },
  {
    tag: "その他",
    date: "2025/06/23",
    title: "VTuberデビュー！",
    detail: "茶芝間ティーとして活動を開始しました",
  },
  {
    tag: "ご当地活動",
    date: "2024/11/21",
    title: "いばらき観光マイスター 認定",
    detail: "茨城県観光物産協会公認の資格に認定されました",
    href: EXTERNAL_URL.IBARAKI_TOURISM_MASTER,
  },
];
