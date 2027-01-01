import { EXTERNAL_URL, INTERNAL_URL } from "./url";

export const FAQ_CATEGORIES = [
  "プロフィール",
  "活動・企画",
  "お仕事のご依頼",
  "その他",
] as const;

export type FaqCategory = (typeof FAQ_CATEGORIES)[number];

export type FaqItem = {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
  link?: {
    label: string;
    href: string;
    external?: boolean;
  };
};

/** よくある質問（FAQページ・JSON-LD・チャットボット知識で単一ソース利用） */
export const FAQ_ITEMS: ReadonlyArray<FaqItem> = [
  {
    id: "who-is-sashima-tea",
    category: "プロフィール",
    question: "茶芝間ティーとはどんなVTuberですか？",
    answer:
      "茨城県観光物産協会公認の「いばらき観光マイスター」として活動する茨城ご当地VTuberです。読み方は「さしまてぃー（Sashima Tea）」で、2025年6月23日にデビューしました。レトロ風ゲーム実況・茨城ご当地活動・ボードゲームの3つの軸で活動しており、ご当地団体！Vきゃらンジャー、VRegion friends（茨城担当）、そらのうえショッピングモール ご当地館茨城応援大使としても参画・活動しています。",
  },
  {
    id: "certifications",
    category: "プロフィール",
    question: "どのような資格や認定を持っていますか？",
    answer:
      "2024年11月21日に茨城県観光物産協会公認「いばらき観光マイスター」に認定されました。本職はWebエンジニアで、ウェブデザイン技能検定2級、色彩検定2級、応用情報技術者試験、CG-ARTS ディジタルメディアマイスター、情報セキュリティマネジメント試験、JSTQB 認定テスト技術者の資格を保有しています。",
    link: {
      label: "いばらき観光マイスター公式ページを見る",
      href: EXTERNAL_URL.IBARAKI_TOURISM_MASTER,
      external: true,
    },
  },
  {
    id: "achievements",
    category: "プロフィール",
    question: "これまでの主な実績や受賞歴を教えてください。",
    answer:
      "HIS主催「#旅してみた 第2回VTuber旅動画コンテスト（HISバスツアー編）」で大洗のVLOGが準グランプリを受賞したほか、ご当地VTuberまつり2026 in 沼津への出演、ゲームマーケット2026秋 ゲーム制作者支援 動画サポーター、BGBE2026 公式Vアンバサダー、エレナイJAPANアンバサダー、東京ゲームショウ2025での動画放映・名刺配布など、観光PR・ゲーム・ボードゲームの各分野で活動実績があります。",
    link: {
      label: "活動実績一覧を見る",
      href: "/#news",
    },
  },
  {
    id: "natto",
    category: "プロフィール",
    question: "納豆は好きですか？",
    answer: "大好きです！毎日食べているので、免疫力が上がっている気がします。",
  },
  {
    id: "activities",
    category: "活動・企画",
    question: "主にどのような配信や動画を投稿していますか？",
    answer:
      "YouTubeを中心に、カイロソフト作品などのドット絵・レトロ風シミュレーションゲーム実況、いばらき観光マイスターの知識を活かした茨城の観光スポット・グルメ紹介、丁寧なルール解説付きのボードゲーム紹介・プレイ配信の3軸で発信しています。",
    link: {
      label: "3つの活動軸を見る",
      href: INTERNAL_URL.ACTIVITIES,
    },
  },
  {
    id: "ibamon",
    category: "活動・企画",
    question: "「イバモン企画」とは何ですか？",
    answer:
      "「茨城に関連するモンスターしか仲間にできないRPG」をテーマにしたオリジナル企画です。茨城発祥のグルメや名所などにこじつけられるモンスターだけを集めながらクリアを目指しており、第一弾『絶対音感オトダマスター』、第二弾『Pokémon LEGENDS Z-A』などを週1回の生配信を中心にプレイしています。",
    link: {
      label: "イバモン企画ページを見る",
      href: INTERNAL_URL.IBAMON,
    },
  },
  {
    id: "sashimap",
    category: "活動・企画",
    question: "「さしまっぷ」とは何ですか？",
    answer:
      "いばらき観光マイスターの茶芝間ティーが動画で紹介した茨城県の観光スポットやグルメを地図上で探せるオリジナルマップです。地図上のピンをクリックするとスポットの概要や住所、紹介動画をその場で確認でき、スポット・グルメ・アクティビティ・イベントの4種別で絞り込むこともできます。",
    link: {
      label: "さしまっぷを見る",
      href: EXTERNAL_URL.SASHIMAP,
      external: true,
    },
  },
  {
    id: "channels",
    category: "活動・企画",
    question: "どこで配信や最新情報をチェックできますか？",
    answer:
      "動画や生配信は公式YouTubeチャンネル（https://www.youtube.com/@dottedTea）、最新のお知らせや日々の発信は公式X（https://x.com/dottedTea）でご覧いただけます。",
    link: {
      label: "公式YouTubeチャンネルを見る",
      href: EXTERNAL_URL.YOUTUBE,
      external: true,
    },
  },
  {
    id: "work-types",
    category: "お仕事のご依頼",
    question: "どのようなお仕事・PR案件を依頼できますか？",
    answer:
      "茨城をはじめとする地域・観光PR、イベント出演・ステージ登壇、レトロゲームやインディーゲームのPR実況・アンバサダー、ボードゲームのルール解説や紹介動画制作など、幅広いコラボ・タイアップをお受けしています。",
  },
  {
    id: "how-to-contact",
    category: "お仕事のご依頼",
    question: "お仕事の依頼や問い合わせはどこから連絡すればよいですか？",
    answer:
      "公式サイト下部「お仕事のご依頼」セクションにあるお問い合わせフォーム、または公式XのDMよりお気軽にご連絡ください。",
    link: {
      label: "「お仕事のご依頼」セクションを見る",
      href: "#contact",
    },
  },
  {
    id: "credits",
    category: "その他",
    question:
      "キャラクターデザインやイラストのクレジットはどこで確認できますか？",
    answer:
      "公式サイトの「ギャラリー」ページにて、三面図・素体図・SDキャラ・カーソル・ロゴ・アイコンなどの制作クリエイター様情報をまとめて掲載しています。",
    link: {
      label: "ギャラリーを見る",
      href: INTERNAL_URL.GALLERY,
    },
  },
  {
    id: "chatbot",
    category: "その他",
    question:
      "公式サイト内のチャットボット「TEAI（テアイ）くん」とは何ですか？",
    answer:
      "画面右上のメニュー内にある公式サイト案内のチャットボットです。茶芝間ティーのプロフィールや活動内容、実績、FAQなどをもとに質問にお答えします。",
  },
];
