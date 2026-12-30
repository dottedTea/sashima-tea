export type GamePhase =
  "title" | "playing" | "levelup" | "paused" | "clear" | "gameover";

export type WeaponId =
  | "weapon_1"
  | "weapon_2"
  | "weapon_3"
  | "weapon_4"
  | "weapon_5"
  | "weapon_6"
  | "weapon_7"
  | "weapon_8";

export type PassiveId =
  | "passive_1"
  | "passive_2"
  | "passive_3"
  | "passive_4"
  | "passive_5"
  | "passive_6"
  | "passive_7"
  | "passive_8";

export type EnemyId =
  | "enemy_1"
  | "enemy_2"
  | "enemy_3"
  | "enemy_4"
  | "enemy_5"
  | "enemy_6"
  | "enemy_7"
  | "enemy_8"
  | "mid_boss"
  | "final_boss";

export type EnemyBehavior =
  "chase" | "charge" | "orbit" | "boss_mid" | "boss_final";

export type EnemyShape =
  | "circle"
  | "diamond"
  | "triangle"
  | "rect_h"
  | "rect_v"
  | "ellipse"
  | "square"
  | "star";

export interface WeaponDefinition {
  id: WeaponId;
  name: string;
  icon: string;
  description: string;
  levelUpText: string;
  baseCooldown: number;
  baseDamage: number;
  color: number;
}

export interface PassiveDefinition {
  id: PassiveId;
  name: string;
  icon: string;
  description: string;
  perLevelText: string;
}

export interface EnemyDefinition {
  id: EnemyId;
  name: string;
  behavior: EnemyBehavior;
  shape: EnemyShape;
  color: number;
  strokeColor: number;
  radius: number;
  hp: number;
  speed: number;
  damage: number;
  exp: number;
  isBoss?: boolean;
  dropsChest?: boolean;
  triggersClear?: boolean;
}

export interface WaveSegment {
  startSec: number;
  endSec: number;
  enemies: ReadonlyArray<EnemyId>;
  spawnInterval: number;
  spawnBatch: number;
  maxActive: number;
  bossId?: EnemyId;
  bossSpawnSec?: number;
  label: string;
}

export interface OwnedWeaponState {
  id: WeaponId;
  level: number;
}

export interface OwnedPassiveState {
  id: PassiveId;
  level: number;
}

export interface UpgradeOption {
  kind: "weapon" | "passive" | "heal";
  id: string;
  name: string;
  icon: string;
  description: string;
  currentLevel: number;
  nextLevel: number;
  isNew: boolean;
}

export interface BossHudState {
  id: EnemyId;
  name: string;
  hp: number;
  maxHp: number;
}

export const GAME_CONFIG = {
  MAX_TIME_SECONDS: 600,
  MAX_WEAPON_SLOTS: 4,
  MAX_PASSIVE_SLOTS: 4,
  MAX_ITEM_LEVEL: 5,
  MAX_DELTA_MS: 50,
  PLAYER_BASE_HP: 100,
  PLAYER_BASE_SPEED: 185,
  PLAYER_RADIUS: 18,
  PLAYER_PICKUP_RADIUS: 78,
  PLAYER_INVINCIBLE_SEC: 0.55,
  GRID_CELL_SIZE: 96,
  HEAL_FALLBACK_AMOUNT: 30,
} as const;
