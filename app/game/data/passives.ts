import type { PassiveDefinition, PassiveId } from "./types";

export const PASSIVES: Record<PassiveId, PassiveDefinition> = {
  passive_1: {
    id: "passive_1",
    name: "ネバネバ納豆",
    icon: "/images/game/passive_1.webp",
    description: "敵の移動速度 -10%（上限 -50%）",
    perLevelText: "敵速度 -10%",
  },
  passive_2: {
    id: "passive_2",
    name: "常陸牛のステーキ",
    icon: "/images/game/passive_2.webp",
    description: "攻撃力 +10%",
    perLevelText: "攻撃力 +10%",
  },
  passive_3: {
    id: "passive_3",
    name: "あんこう鍋",
    icon: "/images/game/passive_3.webp",
    description: "最大HP +20%（増加分を即時回復）",
    perLevelText: "最大HP +20%",
  },
  passive_4: {
    id: "passive_4",
    name: "ジューシーメロン",
    icon: "/images/game/passive_4.webp",
    description: "HP自動回復 +0.5/秒",
    perLevelText: "回復 +0.5/秒",
  },
  passive_5: {
    id: "passive_5",
    name: "エクスプレスチケット",
    icon: "/images/game/passive_5.webp",
    description: "プレイヤーの移動速度 +10%",
    perLevelText: "移動速度 +10%",
  },
  passive_6: {
    id: "passive_6",
    name: "水戸の梅干し",
    icon: "/images/game/passive_6.webp",
    description: "全武器の攻撃間隔 -8%",
    perLevelText: "攻撃間隔 -8%",
  },
  passive_7: {
    id: "passive_7",
    name: "笠間の栗",
    icon: "/images/game/passive_7.webp",
    description: "防御力 +1（被ダメージを固定値で軽減）",
    perLevelText: "防御力 +1",
  },
  passive_8: {
    id: "passive_8",
    name: "大仏の加護",
    icon: "/images/game/passive_8.webp",
    description: "経験値獲得量 +15%",
    perLevelText: "経験値 +15%",
  },
};

export const PASSIVE_LIST: ReadonlyArray<PassiveDefinition> =
  Object.values(PASSIVES);
