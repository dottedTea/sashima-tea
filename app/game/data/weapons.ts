import type { WeaponDefinition, WeaponId } from "./types";

export const WEAPONS: Record<WeaponId, WeaponDefinition> = {
  weapon_1: {
    id: "weapon_1",
    name: "宇宙ロケット",
    icon: "/images/game/weapon_1.webp",
    description: "一番近い敵へ一直線に進む貫通弾を発射します",
    levelUpText: "弾数+1 / 威力+20% / 貫通数+1",
    baseCooldown: 1.05,
    baseDamage: 24,
    color: 0xe06058,
  },
  weapon_2: {
    id: "weapon_2",
    name: "ガマの油",
    icon: "/images/game/weapon_2.webp",
    description: "近くに瓶を投げ、着弾地点に炎のダメージエリアを生成します",
    levelUpText: "投擲数+1 / 範囲+15% / 持続+0.5秒",
    baseCooldown: 2.8,
    baseDamage: 12,
    color: 0xf5862a,
  },
  weapon_3: {
    id: "weapon_3",
    name: "バラの鞭",
    icon: "/images/game/weapon_3.webp",
    description: "左右に水平方向へ鞭を打ち、敵をノックバックさせます",
    levelUpText: "威力+25% / 範囲+15% / 間隔-10%",
    baseCooldown: 1.35,
    baseDamage: 30,
    color: 0xe03a50,
  },
  weapon_4: {
    id: "weapon_4",
    name: "黄門様の印籠",
    icon: "/images/game/weapon_4.webp",
    description: "周囲に常時展開されるエリアで近づく敵に継続ダメージ",
    levelUpText: "威力+15% / 範囲+20% / ヒット間隔-10%",
    baseCooldown: 0.65,
    baseDamage: 11,
    color: 0xdfb955,
  },
  weapon_5: {
    id: "weapon_5",
    name: "レンコンマシンガン",
    icon: "/images/game/weapon_5.webp",
    description: "自分を中心に全方向へ均等に弾を発射します",
    levelUpText: "弾数+2 / 威力+15% / 弾速+10%",
    baseCooldown: 1.65,
    baseDamage: 16,
    color: 0xefe2c6,
  },
  weapon_6: {
    id: "weapon_6",
    name: "土浦花火砲",
    icon: "/images/game/weapon_6.webp",
    description: "一番近い敵へ撃ち、命中で花火が炸裂して範囲ダメージ",
    levelUpText: "威力+20% / 爆発範囲+20% / 間隔-8%",
    baseCooldown: 2.1,
    baseDamage: 32,
    color: 0xffa040,
  },
  weapon_7: {
    id: "weapon_7",
    name: "ハクレンジャンプ",
    icon: "/images/game/weapon_7.webp",
    description: "画面内のランダムな位置に飛び出して高威力攻撃を行います",
    levelUpText: "出現数+1 / 威力+30% / 範囲+10%",
    baseCooldown: 2.35,
    baseDamage: 52,
    color: 0x7ad7f0,
  },
  weapon_8: {
    id: "weapon_8",
    name: "龍ヶ崎ドラゴン",
    icon: "/images/game/weapon_8.webp",
    description: "画面内を縦横無尽に飛び回るドラゴンを召喚します",
    levelUpText: "威力+25% / 持続+1.5秒 / 間隔-10%",
    baseCooldown: 9.5,
    baseDamage: 34,
    color: 0x52c77e,
  },
};

export const WEAPON_LIST: ReadonlyArray<WeaponDefinition> =
  Object.values(WEAPONS);

export interface ComputedWeaponStats {
  cooldown: number;
  damage: number;
  count: number;
  pierce: number;
  speed: number;
  radius: number;
  duration: number;
  range: number;
}

export function getWeaponStats(
  id: WeaponId,
  level: number,
): ComputedWeaponStats {
  const lv = Math.max(1, Math.min(5, level));
  const step = lv - 1;
  const def = WEAPONS[id];

  switch (id) {
    case "weapon_1":
      return {
        cooldown: def.baseCooldown,
        damage: def.baseDamage * (1 + step * 0.2),
        count: 1 + step,
        pierce: 2 + step,
        speed: 440,
        radius: 10,
        duration: 1.6,
        range: 640,
      };
    case "weapon_2":
      return {
        cooldown: def.baseCooldown,
        damage: def.baseDamage * (1 + step * 0.12),
        count: 1 + step,
        pierce: 99,
        speed: 0,
        radius: 56 * (1 + step * 0.15),
        duration: 3.0 + step * 0.5,
        range: 170,
      };
    case "weapon_3":
      return {
        cooldown: def.baseCooldown * 0.9 ** step,
        damage: def.baseDamage * (1 + step * 0.25),
        count: 2,
        pierce: 99,
        speed: 0,
        radius: 26 * (1 + step * 0.15),
        duration: 0.24,
        range: 132 * (1 + step * 0.15),
      };
    case "weapon_4":
      return {
        cooldown: def.baseCooldown * 0.9 ** step,
        damage: def.baseDamage * (1 + step * 0.15),
        count: 1,
        pierce: 99,
        speed: 0,
        radius: 76 * (1 + step * 0.2),
        duration: 0,
        range: 0,
      };
    case "weapon_5":
      return {
        cooldown: def.baseCooldown,
        damage: def.baseDamage * (1 + step * 0.15),
        count: 6 + step * 2,
        pierce: 1,
        speed: 310 * (1 + step * 0.1),
        radius: 7,
        duration: 1.45,
        range: 460,
      };
    case "weapon_6":
      return {
        cooldown: def.baseCooldown * 0.92 ** step,
        damage: def.baseDamage * (1 + step * 0.2),
        count: 1,
        pierce: 1,
        speed: 360,
        radius: 68 * (1 + step * 0.2),
        duration: 1.8,
        range: 620,
      };
    case "weapon_7":
      return {
        cooldown: def.baseCooldown,
        damage: def.baseDamage * (1 + step * 0.3),
        count: 1 + step,
        pierce: 99,
        speed: 0,
        radius: 58 * (1 + step * 0.1),
        duration: 0.45,
        range: 280,
      };
    case "weapon_8":
      return {
        cooldown: def.baseCooldown * 0.9 ** step,
        damage: def.baseDamage * (1 + step * 0.25),
        count: 1,
        pierce: 99,
        speed: 340,
        radius: 34,
        duration: 4.5 + step * 1.5,
        range: 0,
      };
  }
}
