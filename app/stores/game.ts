import { defineStore } from "pinia";
import { PASSIVES, PASSIVE_LIST } from "@/game/data/passives";
import {
  GAME_CONFIG,
  type BossHudState,
  type GamePhase,
  type OwnedPassiveState,
  type OwnedWeaponState,
  type PassiveId,
  type UpgradeOption,
  type WeaponId,
} from "@/game/data/types";
import { WEAPONS, WEAPON_LIST } from "@/game/data/weapons";

function formatClock(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(clamped / 60);
  const s = clamped % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function shuffle<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i]!;
    copy[i] = copy[j]!;
    copy[j] = tmp;
  }
  return copy;
}

function pickRandomStarterWeapons(): WeaponId[] {
  return shuffle(WEAPON_LIST)
    .slice(0, 4)
    .map((w) => w.id);
}

let bannerTimer: ReturnType<typeof setTimeout> | null = null;

export const useGameStore = defineStore("game", {
  state: () => {
    const initialStarters = pickRandomStarterWeapons();
    return {
      phase: "title" as GamePhase,
      elapsedSeconds: 0,
      hp: GAME_CONFIG.PLAYER_BASE_HP as number,
      maxHp: GAME_CONFIG.PLAYER_BASE_HP as number,
      level: 1,
      exp: 0,
      nextLevelExp: 30,
      kills: 0,
      weapons: [] as OwnedWeaponState[],
      passives: [] as OwnedPassiveState[],
      starterChoices: initialStarters as WeaponId[],
      selectedStarterWeapon: initialStarters[0] as WeaponId,
      levelUpChoices: [] as UpgradeOption[],
      activeBoss: null as BossHudState | null,
      bannerMessage: "",
      clearReason: null as "boss" | "time" | null,
      runId: 0,
    };
  },
  getters: {
    remainingSeconds: (state): number =>
      Math.max(0, GAME_CONFIG.MAX_TIME_SECONDS - state.elapsedSeconds),
    formattedElapsed: (state): string => formatClock(state.elapsedSeconds),
    formattedRemaining(): string {
      return formatClock(this.remainingSeconds);
    },
    hpRatio: (state): number =>
      state.maxHp > 0 ? Math.max(0, Math.min(1, state.hp / state.maxHp)) : 0,
    expRatio: (state): number =>
      state.nextLevelExp > 0
        ? Math.max(0, Math.min(1, state.exp / state.nextLevelExp))
        : 0,
  },
  actions: {
    rollStarterChoices(): void {
      const choices = pickRandomStarterWeapons();
      this.starterChoices = choices;
      this.selectedStarterWeapon = choices[0]!;
    },

    selectStarterWeapon(id: WeaponId): void {
      if (this.starterChoices.includes(id)) {
        this.selectedStarterWeapon = id;
      }
    },

    startNewRun(): void {
      this.clearBanner();
      this.elapsedSeconds = 0;
      this.hp = GAME_CONFIG.PLAYER_BASE_HP;
      this.maxHp = GAME_CONFIG.PLAYER_BASE_HP;
      this.level = 1;
      this.exp = 0;
      this.nextLevelExp = 30;
      this.kills = 0;
      this.weapons = [{ id: this.selectedStarterWeapon, level: 1 }];
      this.passives = [];
      this.levelUpChoices = [];
      this.activeBoss = null;
      this.clearReason = null;
      this.runId += 1;
      this.phase = "playing";
    },

    syncSecond(sec: number): void {
      const floored = Math.min(
        GAME_CONFIG.MAX_TIME_SECONDS,
        Math.max(0, Math.floor(sec)),
      );
      if (this.elapsedSeconds !== floored) {
        this.elapsedSeconds = floored;
      }
    },

    syncVitals(hp: number, maxHp: number): void {
      const nextHp = Math.max(0, Math.round(hp));
      const nextMaxHp = Math.max(1, Math.round(maxHp));
      if (this.hp !== nextHp) this.hp = nextHp;
      if (this.maxHp !== nextMaxHp) this.maxHp = nextMaxHp;
    },

    syncExp(exp: number, nextLevelExp: number, level: number): void {
      this.exp = Math.max(0, Math.floor(exp));
      this.nextLevelExp = Math.max(1, Math.floor(nextLevelExp));
      this.level = Math.max(1, Math.floor(level));
    },

    syncKills(kills: number): void {
      if (this.kills !== kills) {
        this.kills = kills;
      }
    },

    syncBoss(boss: BossHudState | null): void {
      if (!boss) {
        if (this.activeBoss !== null) this.activeBoss = null;
        return;
      }
      const nextHp = Math.max(0, Math.round(boss.hp));
      const nextMaxHp = Math.max(1, Math.round(boss.maxHp));
      if (
        !this.activeBoss ||
        this.activeBoss.id !== boss.id ||
        this.activeBoss.hp !== nextHp ||
        this.activeBoss.maxHp !== nextMaxHp
      ) {
        this.activeBoss = {
          id: boss.id,
          name: boss.name,
          hp: nextHp,
          maxHp: nextMaxHp,
        };
      }
    },

    showBanner(message: string): void {
      this.bannerMessage = message;
      if (bannerTimer) {
        clearTimeout(bannerTimer);
      }
      bannerTimer = setTimeout(() => {
        this.bannerMessage = "";
        bannerTimer = null;
      }, 3600);
    },

    clearBanner(): void {
      this.bannerMessage = "";
      if (bannerTimer) {
        clearTimeout(bannerTimer);
        bannerTimer = null;
      }
    },

    buildUpgradePool(): UpgradeOption[] {
      const pool: UpgradeOption[] = [];

      for (const w of WEAPON_LIST) {
        const owned = this.weapons.find((o) => o.id === w.id);
        if (owned) {
          if (owned.level < GAME_CONFIG.MAX_ITEM_LEVEL) {
            pool.push({
              kind: "weapon",
              id: w.id,
              name: w.name,
              icon: w.icon,
              description: w.levelUpText,
              currentLevel: owned.level,
              nextLevel: owned.level + 1,
              isNew: false,
            });
          }
        } else if (this.weapons.length < GAME_CONFIG.MAX_WEAPON_SLOTS) {
          pool.push({
            kind: "weapon",
            id: w.id,
            name: w.name,
            icon: w.icon,
            description: w.description,
            currentLevel: 0,
            nextLevel: 1,
            isNew: true,
          });
        }
      }

      for (const p of PASSIVE_LIST) {
        const owned = this.passives.find((o) => o.id === p.id);
        if (owned) {
          if (owned.level < GAME_CONFIG.MAX_ITEM_LEVEL) {
            pool.push({
              kind: "passive",
              id: p.id,
              name: p.name,
              icon: p.icon,
              description: p.perLevelText,
              currentLevel: owned.level,
              nextLevel: owned.level + 1,
              isNew: false,
            });
          }
        } else if (this.passives.length < GAME_CONFIG.MAX_PASSIVE_SLOTS) {
          pool.push({
            kind: "passive",
            id: p.id,
            name: p.name,
            icon: p.icon,
            description: p.description,
            currentLevel: 0,
            nextLevel: 1,
            isNew: true,
          });
        }
      }

      return pool;
    },

    openLevelUp(): void {
      const pool = shuffle(this.buildUpgradePool());
      if (pool.length === 0) {
        this.levelUpChoices = [
          {
            kind: "heal",
            id: "heal",
            name: "干し芋のおやつ",
            icon: "/images/game/hoshiimo.webp",
            description: `HPを ${GAME_CONFIG.HEAL_FALLBACK_AMOUNT} 回復します`,
            currentLevel: 0,
            nextLevel: 0,
            isNew: false,
          },
        ];
      } else {
        this.levelUpChoices = pool.slice(0, 3);
      }
      this.phase = "levelup";
    },

    applyUpgrade(option: UpgradeOption): UpgradeOption {
      if (option.kind === "weapon") {
        const id = option.id as WeaponId;
        const owned = this.weapons.find((w) => w.id === id);
        if (owned) {
          owned.level = Math.min(GAME_CONFIG.MAX_ITEM_LEVEL, owned.level + 1);
        } else if (this.weapons.length < GAME_CONFIG.MAX_WEAPON_SLOTS) {
          this.weapons.push({ id, level: 1 });
        }
      } else if (option.kind === "passive") {
        const id = option.id as PassiveId;
        const owned = this.passives.find((p) => p.id === id);
        if (owned) {
          owned.level = Math.min(GAME_CONFIG.MAX_ITEM_LEVEL, owned.level + 1);
        } else if (this.passives.length < GAME_CONFIG.MAX_PASSIVE_SLOTS) {
          this.passives.push({ id, level: 1 });
        }
      }
      this.levelUpChoices = [];
      this.phase = "playing";
      return option;
    },

    applyChestReward(): UpgradeOption {
      const ownedUpgrades = this.buildUpgradePool().filter((u) => !u.isNew);
      const allUpgrades =
        ownedUpgrades.length > 0 ? ownedUpgrades : this.buildUpgradePool();
      if (allUpgrades.length === 0) {
        const healOption: UpgradeOption = {
          kind: "heal",
          id: "heal",
          name: "宝箱の干し芋",
          icon: "/images/game/chest.webp",
          description: `HPを ${GAME_CONFIG.HEAL_FALLBACK_AMOUNT * 2} 回復`,
          currentLevel: 0,
          nextLevel: 0,
          isNew: false,
        };
        this.showBanner("宝箱獲得！ HPを大きく回復しました");
        return healOption;
      }
      const chosen =
        allUpgrades[Math.floor(Math.random() * allUpgrades.length)]!;
      if (chosen.kind === "weapon") {
        const id = chosen.id as WeaponId;
        const owned = this.weapons.find((w) => w.id === id);
        if (owned) {
          owned.level = Math.min(GAME_CONFIG.MAX_ITEM_LEVEL, owned.level + 1);
        } else {
          this.weapons.push({ id, level: 1 });
        }
        this.showBanner(`宝箱から「${WEAPONS[id].name}」を強化！`);
      } else {
        const id = chosen.id as PassiveId;
        const owned = this.passives.find((p) => p.id === id);
        if (owned) {
          owned.level = Math.min(GAME_CONFIG.MAX_ITEM_LEVEL, owned.level + 1);
        } else {
          this.passives.push({ id, level: 1 });
        }
        this.showBanner(`宝箱から「${PASSIVES[id].name}」を強化！`);
      }
      return chosen;
    },

    togglePause(): void {
      if (this.phase === "playing") {
        this.phase = "paused";
      } else if (this.phase === "paused") {
        this.phase = "playing";
      }
    },

    setPaused(paused: boolean): void {
      if (paused && this.phase === "playing") {
        this.phase = "paused";
      } else if (!paused && this.phase === "paused") {
        this.phase = "playing";
      }
    },

    triggerClear(reason: "boss" | "time"): void {
      if (this.phase === "clear" || this.phase === "gameover") return;
      this.clearBanner();
      this.clearReason = reason;
      this.activeBoss = null;
      this.phase = "clear";
    },

    triggerGameOver(): void {
      if (this.phase === "clear" || this.phase === "gameover") return;
      this.clearBanner();
      this.phase = "gameover";
    },

    returnToTitle(): void {
      this.clearBanner();
      this.elapsedSeconds = 0;
      this.activeBoss = null;
      this.levelUpChoices = [];
      this.clearReason = null;
      this.rollStarterChoices();
      this.phase = "title";
    },
  },
});
