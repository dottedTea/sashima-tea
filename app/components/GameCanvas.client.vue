<script setup lang="ts">
import type { GameEngine } from "@/game/GameEngine";
import { PASSIVES } from "@/game/data/passives";
import {
  GAME_CONFIG,
  type UpgradeOption,
  type WeaponId,
} from "@/game/data/types";
import { WEAPONS } from "@/game/data/weapons";
import { useGameStore } from "@/stores/game";

const store = useGameStore();
const canvasHost = ref<HTMLElement | null>(null);
const isInitializing = ref(true);
const initError = ref("");

let engine: GameEngine | null = null;
let isUnmounted = false;

const ownedWeaponList = computed(() =>
  store.weapons.map((w) => ({
    ...w,
    def: WEAPONS[w.id],
  })),
);

const ownedPassiveList = computed(() =>
  store.passives.map((p) => ({
    ...p,
    def: PASSIVES[p.id],
  })),
);

const starterWeaponCards = computed(() =>
  store.starterChoices.map((id) => WEAPONS[id]),
);

const bossHpRatio = computed(() =>
  store.activeBoss && store.activeBoss.maxHp > 0
    ? Math.max(0, Math.min(1, store.activeBoss.hp / store.activeBoss.maxHp))
    : 0,
);

const handleStart = () => {
  store.startNewRun();
  engine?.resetRun();
};

const handleSelectStarter = (id: WeaponId) => {
  store.selectStarterWeapon(id);
};

const handleChooseUpgrade = (option: UpgradeOption) => {
  const applied = store.applyUpgrade(option);
  engine?.onUpgradeApplied(applied);
};

const handleTogglePause = () => {
  store.togglePause();
};

const handleReturnToTitle = () => {
  store.returnToTitle();
  engine?.resetRun();
};

const handleLevelUpKey = (e: KeyboardEvent) => {
  if (store.phase !== "levelup") return;
  const idx = e.key === "1" ? 0 : e.key === "2" ? 1 : e.key === "3" ? 2 : -1;
  if (idx >= 0 && store.levelUpChoices[idx]) {
    e.preventDefault();
    handleChooseUpgrade(store.levelUpChoices[idx]!);
  }
};

onMounted(async () => {
  window.addEventListener("keydown", handleLevelUpKey);
  if (!canvasHost.value) return;

  try {
    const { GameEngine } = await import("@/game/GameEngine");
    if (isUnmounted) return;

    const instance = new GameEngine({
      getPhase: () => store.phase,
      getWeapons: () => store.weapons,
      getPassives: () => store.passives,
      onSecondChange: (sec) => store.syncSecond(sec),
      onVitalsChange: (hp, maxHp) => store.syncVitals(hp, maxHp),
      onExpChange: (exp, nextLevelExp, level) =>
        store.syncExp(exp, nextLevelExp, level),
      onKillsChange: (kills) => store.syncKills(kills),
      onBossChange: (boss) => store.syncBoss(boss),
      onLevelUp: () => store.openLevelUp(),
      onChestPickup: () => store.applyChestReward(),
      onClear: (reason) => store.triggerClear(reason),
      onGameOver: () => store.triggerGameOver(),
      onBanner: (msg) => store.showBanner(msg),
      onTogglePause: () => store.togglePause(),
    });

    await instance.init(canvasHost.value);
    if (isUnmounted) {
      instance.destroy();
      return;
    }

    engine = instance;
    isInitializing.value = false;
  } catch (err) {
    console.error("[GameCanvas] init error:", err);
    initError.value =
      "ゲームの読み込みに失敗しました。ページを再読み込みしてお試しください。";
    isInitializing.value = false;
  }
});

onBeforeUnmount(() => {
  isUnmounted = true;
  window.removeEventListener("keydown", handleLevelUpKey);
  if (engine) {
    engine.destroy();
    engine = null;
  }
});
</script>

<template>
  <section
    aria-label="ミニゲーム らきさばいばー"
    class="relative w-full h-[70vh] min-h-[500px] max-h-[720px] rounded-[8px] overflow-hidden border-2 border-matchaDark bg-[#324027] shadow-lg select-none"
  >
    <!-- PixiJS Canvas マウント先 -->
    <div
      ref="canvasHost"
      class="absolute inset-0 w-full h-full touch-none"
    />

    <!-- 初期化ローディング / エラー -->
    <div
      v-if="isInitializing"
      class="absolute inset-0 z-30 flex items-center justify-center bg-matchaDarkest/90 text-washi p-6"
    >
      <p class="font-serif font-bold text-base">らきさばいばーを準備中...</p>
    </div>
    <div
      v-else-if="initError"
      role="alert"
      class="absolute inset-0 z-30 flex items-center justify-center bg-matchaDarkest/95 text-washi p-6 text-center"
    >
      <p class="text-sm sm:text-base leading-relaxed">{{ initError }}</p>
    </div>

    <!-- プレイ中・一時停止中 HUD -->
    <div
      v-if="!isInitializing && !initError && store.phase !== 'title'"
      class="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-3 sm:p-4"
    >
      <!-- 上部HUD: EXPバー・タイマー・撃破数・一時停止 -->
      <div class="space-y-2">
        <!-- EXP バー -->
        <div class="w-full h-3 rounded-full bg-matchaDarkest/85 border border-wakaba/40 overflow-hidden">
          <div
            class="h-full bg-goldAccent transition-[width] duration-150"
            :style="{ width: `${Math.round(store.expRatio * 100)}%` }"
          />
        </div>

        <div class="flex items-start justify-between gap-3">
          <!-- 左: HP & Lv -->
          <div class="bg-matchaDarkest/80 border border-wakaba/35 rounded-[8px] px-3 py-2 min-w-[168px] sm:min-w-[216px]">
            <div class="flex items-center justify-between gap-2 text-xs text-washi mb-1">
              <span class="font-bold tabular-nums">Lv.{{ store.level }}</span>
              <span class="font-mono tabular-nums text-wakaba">
                HP {{ store.hp }} / {{ store.maxHp }}
              </span>
            </div>
            <div class="w-full h-2.5 rounded-full bg-matchaDark overflow-hidden">
              <div
                class="h-full bg-vermilionAccent transition-[width] duration-150"
                :style="{ width: `${Math.round(store.hpRatio * 100)}%` }"
              />
            </div>
          </div>

          <!-- 中央: タイマー & 撃破数 -->
          <div class="bg-matchaDarkest/80 border border-wakaba/35 rounded-[8px] px-3 py-1.5 text-center text-washi">
            <p class="font-mono font-bold text-lg sm:text-xl leading-none tabular-nums">
              {{ store.formattedElapsed }}
            </p>
            <p class="font-mono text-[11px] text-wakaba tabular-nums mt-0.5">
              撃破 {{ store.kills }} / 残 {{ store.formattedRemaining }}
            </p>
          </div>

          <!-- 右: 一時停止ボタン -->
          <button
            type="button"
            aria-label="一時停止"
            class="pointer-events-auto min-h-[40px] px-3 py-2 rounded-[8px] bg-matchaDarkest/85 border border-wakaba/45 text-washi text-xs font-bold hover:bg-matchaDark transition-colors cursor-pointer dads-focus shrink-0"
            @click="handleTogglePause"
          >
            {{ store.phase === "paused" ? "再開" : "一時停止" }}
          </button>
        </div>

        <!-- ボス HP バー -->
        <div
          v-if="store.activeBoss"
          class="mx-auto max-w-md bg-matchaDarkest/85 border border-vermilionAccent/70 rounded-[8px] px-4 py-2"
        >
          <div class="flex items-center justify-between gap-2 text-xs text-washi mb-1">
            <span class="font-serif font-bold truncate">{{ store.activeBoss.name }}</span>
            <span class="font-mono tabular-nums text-wakaba shrink-0">
              {{ store.activeBoss.hp }} / {{ store.activeBoss.maxHp }}
            </span>
          </div>
          <div class="w-full h-2.5 rounded-full bg-vermilionDarkest overflow-hidden">
            <div
              class="h-full bg-vermilionAccent transition-[width] duration-100"
              :style="{ width: `${Math.round(bossHpRatio * 100)}%` }"
            />
          </div>
        </div>

        <!-- イベント通知バナー -->
        <div v-if="store.bannerMessage" class="flex justify-center pt-1">
          <p
            role="status"
            aria-live="polite"
            class="bg-matchaDarkest/90 border border-goldAccent text-washiLight font-serif font-bold text-xs sm:text-sm px-4 py-1.5 rounded-[8px] shadow-md"
          >
            {{ store.bannerMessage }}
          </p>
        </div>
      </div>

      <!-- 下部HUD: 所持武器(4枠) / パッシブ(4枠) -->
      <div class="flex flex-wrap items-end justify-between gap-2">
        <div class="flex items-center gap-1.5" aria-label="所持武器">
          <div
            v-for="slot in GAME_CONFIG.MAX_WEAPON_SLOTS"
            :key="`w-${slot}`"
            class="relative w-10 h-10 sm:w-11 sm:h-11 rounded-[6px] border border-wakaba/45 bg-matchaDarkest/80 flex items-center justify-center"
            :title="ownedWeaponList[slot - 1]?.def.name"
          >
            <img
              v-if="ownedWeaponList[slot - 1]"
              :src="ownedWeaponList[slot - 1]!.def.icon"
              :alt="ownedWeaponList[slot - 1]!.def.name"
              width="32"
              height="32"
              class="w-7 h-7 sm:w-8 sm:h-8 pixelated"
            />
            <span
              v-if="ownedWeaponList[slot - 1]"
              class="absolute -bottom-1 -right-1 px-1 rounded bg-matchaDark border border-wakaba/60 font-mono text-[10px] font-bold text-washi leading-tight tabular-nums"
            >
              {{ ownedWeaponList[slot - 1]!.level }}
            </span>
          </div>
        </div>

        <div class="flex items-center gap-1.5" aria-label="所持アイテム">
          <div
            v-for="slot in GAME_CONFIG.MAX_PASSIVE_SLOTS"
            :key="`p-${slot}`"
            class="relative w-10 h-10 sm:w-11 sm:h-11 rounded-[6px] border border-goldAccent/45 bg-matchaDarkest/80 flex items-center justify-center"
            :title="ownedPassiveList[slot - 1]?.def.name"
          >
            <img
              v-if="ownedPassiveList[slot - 1]"
              :src="ownedPassiveList[slot - 1]!.def.icon"
              :alt="ownedPassiveList[slot - 1]!.def.name"
              width="32"
              height="32"
              class="w-7 h-7 sm:w-8 sm:h-8 pixelated"
            />
            <span
              v-if="ownedPassiveList[slot - 1]"
              class="absolute -bottom-1 -right-1 px-1 rounded bg-goldDarkest border border-goldAccent/70 font-mono text-[10px] font-bold text-washi leading-tight tabular-nums"
            >
              {{ ownedPassiveList[slot - 1]!.level }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- タイトルオーバーレイ -->
    <div
      v-if="!isInitializing && !initError && store.phase === 'title'"
      class="absolute inset-0 z-20 flex flex-col items-center justify-center bg-matchaDarkest/80 p-4 sm:p-6 overflow-y-auto"
    >
      <div class="w-full max-w-2xl rounded-[8px] bg-washiLight border-2 border-matchaDark p-5 sm:p-6 text-matchaDark shadow-xl">
        <div class="text-center mb-4">
          <h2 class="font-serif font-bold text-2xl sm:text-4xl text-matchaDark tracking-wide">
            らきさばいばー
          </h2>
          <p class="mt-2 text-xs sm:text-sm text-matchaText leading-relaxed">
            PCは WASD / 矢印キー、スマホは画面ドラッグで移動。最大10分生き残るか、8:00出現のダイダラボウ撃破でクリア！
          </p>
        </div>

        <div class="mb-4">
          <div class="flex items-center justify-between gap-2 mb-2">
            <p class="font-serif font-bold text-sm text-matchaDark">
              初期武器を選んでください
            </p>
            <button
              type="button"
              class="text-xs font-medium text-link underline underline-offset-4 hover:text-linkHover cursor-pointer dads-focus rounded px-1"
              @click="store.rollStarterChoices()"
            >
              候補を入れ替える
            </button>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <button
              v-for="weapon in starterWeaponCards"
              :key="weapon.id"
              type="button"
              :aria-pressed="store.selectedStarterWeapon === weapon.id"
              class="flex flex-col items-center text-center p-3 rounded-[8px] border-2 transition-colors cursor-pointer dads-focus"
              :class="
                store.selectedStarterWeapon === weapon.id
                  ? 'bg-matchaDark text-washiLight border-matchaDark'
                  : 'bg-white text-matchaDark border-matcha/60 hover:border-matchaDark'
              "
              @click="handleSelectStarter(weapon.id)"
            >
              <img
                :src="weapon.icon"
                :alt="weapon.name"
                width="48"
                height="48"
                class="w-10 h-10 sm:w-12 sm:h-12 mb-2 pixelated"
              />
              <span class="font-serif font-bold text-xs sm:text-sm leading-tight">
                {{ weapon.name }}
              </span>
            </button>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            class="w-full sm:w-auto min-h-[48px] px-10 py-3 rounded-[8px] bg-matchaDark text-washiLight font-serif font-bold text-base sm:text-lg border-2 border-matchaDark hover:bg-matchaDeep transition-colors cursor-pointer dads-focus"
            @click="handleStart"
          >
            スタート
          </button>
        </div>
      </div>
    </div>

    <!-- レベルアップ3択モーダル -->
    <div
      v-if="store.phase === 'levelup'"
      role="dialog"
      aria-modal="true"
      aria-labelledby="levelup-heading"
      class="absolute inset-0 z-20 flex items-center justify-center bg-matchaDarkest/75 p-4 overflow-y-auto"
    >
      <div class="w-full max-w-2xl rounded-[8px] bg-washiLight border-2 border-goldBorder p-5 sm:p-6 text-matchaDark shadow-xl">
        <div class="text-center mb-4">
          <h2 id="levelup-heading" class="font-serif font-bold text-xl sm:text-2xl text-matchaDark">
            レベルアップ！（Lv.{{ store.level }}）
          </h2>
          <p class="mt-1 text-xs sm:text-sm text-matchaText">
            強化する武器・アイテムを1つ選んでください（キー 1 / 2 / 3 でも選択可）
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            v-for="(option, index) in store.levelUpChoices"
            :key="`${option.kind}-${option.id}`"
            type="button"
            class="flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2 p-3.5 rounded-[8px] bg-white border-2 border-matcha/70 hover:border-matchaDark hover:bg-matchaLight/40 transition-colors cursor-pointer dads-focus text-left"
            @click="handleChooseUpgrade(option)"
          >
            <img
              :src="option.icon"
              :alt="option.name"
              width="48"
              height="48"
              class="w-12 h-12 shrink-0 pixelated"
            />
            <div class="min-w-0 flex-1 sm:flex-none">
              <div class="flex sm:justify-center items-center gap-1.5 mb-1">
                <span
                  class="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded"
                  :class="
                    option.kind === 'weapon'
                      ? 'bg-vermilionDeep text-washiLight'
                      : option.kind === 'passive'
                        ? 'bg-tealDeep text-washiLight'
                        : 'bg-goldDarkest text-washiLight'
                  "
                >
                  {{ option.kind === "weapon" ? "武器" : option.kind === "passive" ? "強化" : "回復" }}
                </span>
                <span
                  v-if="option.kind !== 'heal'"
                  class="font-mono text-[11px] font-bold text-matchaDark tabular-nums"
                >
                  {{ option.isNew ? "NEW" : `Lv.${option.currentLevel}→${option.nextLevel}` }}
                </span>
              </div>
              <p class="font-serif font-bold text-sm sm:text-base text-matchaDark leading-tight">
                {{ index + 1 }}. {{ option.name }}
              </p>
              <p class="mt-1 text-xs text-matchaText leading-relaxed">
                {{ option.description }}
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- 一時停止モーダル -->
    <div
      v-if="store.phase === 'paused'"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-heading"
      class="absolute inset-0 z-20 flex items-center justify-center bg-matchaDarkest/70 p-4"
    >
      <div class="w-full max-w-sm rounded-[8px] bg-washiLight border-2 border-matchaDark p-6 text-center text-matchaDark shadow-xl">
        <h2 id="pause-heading" class="font-serif font-bold text-xl mb-2">
          一時停止中
        </h2>
        <p class="text-xs sm:text-sm text-matchaText mb-5 tabular-nums">
          経過 {{ store.formattedElapsed }} / Lv.{{ store.level }} / 撃破 {{ store.kills }}
        </p>
        <div class="flex flex-col gap-3">
          <button
            type="button"
            class="min-h-[44px] px-6 py-2.5 rounded-[8px] bg-matchaDark text-washiLight font-bold text-sm hover:bg-matchaDeep transition-colors cursor-pointer dads-focus"
            @click="handleTogglePause"
          >
            ゲームに戻る
          </button>
          <button
            type="button"
            class="min-h-[44px] px-6 py-2.5 rounded-[8px] bg-white text-matchaDark border-2 border-matchaDark font-bold text-sm hover:bg-matchaLight/50 transition-colors cursor-pointer dads-focus"
            @click="handleReturnToTitle"
          >
            タイトルへ戻る
          </button>
        </div>
      </div>
    </div>

    <!-- クリア / ゲームオーバー画面 -->
    <div
      v-if="store.phase === 'clear' || store.phase === 'gameover'"
      role="dialog"
      aria-modal="true"
      aria-labelledby="result-heading"
      class="absolute inset-0 z-20 flex items-center justify-center bg-matchaDarkest/80 p-4 overflow-y-auto"
    >
      <div class="w-full max-w-md rounded-[8px] bg-washiLight border-2 border-matchaDark p-6 text-center text-matchaDark shadow-xl">
        <h2
          id="result-heading"
          class="font-serif font-bold text-2xl sm:text-3xl mb-2"
          :class="store.phase === 'clear' ? 'text-tealDeep' : 'text-vermilionDeep'"
        >
          {{ store.phase === "clear" ? "ゲームクリア！" : "ゲームオーバー" }}
        </h2>
        <p class="text-xs sm:text-sm text-matchaText mb-5">
          {{
            store.phase === "clear"
              ? store.clearReason === "boss"
                ? "ラスボス「ダイダラボウ」を撃破しました！"
                : "10分間生き延びました！"
              : "体力が尽きてしまいました。装備を組み替えて再挑戦してみましょう。"
          }}
        </p>

        <dl class="grid grid-cols-3 gap-2 mb-5 bg-white border border-matcha/50 rounded-[8px] p-3">
          <div>
            <dt class="text-[11px] text-matchaText">生存時間</dt>
            <dd class="font-mono font-bold text-base tabular-nums text-matchaDark">
              {{ store.formattedElapsed }}
            </dd>
          </div>
          <div>
            <dt class="text-[11px] text-matchaText">レベル</dt>
            <dd class="font-mono font-bold text-base tabular-nums text-matchaDark">
              Lv.{{ store.level }}
            </dd>
          </div>
          <div>
            <dt class="text-[11px] text-matchaText">撃破数</dt>
            <dd class="font-mono font-bold text-base tabular-nums text-matchaDark">
              {{ store.kills }}
            </dd>
          </div>
        </dl>

        <div class="flex flex-col sm:flex-row justify-center gap-3">
          <button
            type="button"
            class="min-h-[44px] px-6 py-2.5 rounded-[8px] bg-matchaDark text-washiLight font-bold text-sm hover:bg-matchaDeep transition-colors cursor-pointer dads-focus"
            @click="handleStart"
          >
            もう一度遊ぶ
          </button>
          <button
            type="button"
            class="min-h-[44px] px-6 py-2.5 rounded-[8px] bg-white text-matchaDark border-2 border-matchaDark font-bold text-sm hover:bg-matchaLight/50 transition-colors cursor-pointer dads-focus"
            @click="handleReturnToTitle"
          >
            タイトルへ戻る
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pixelated {
  image-rendering: pixelated;
}
</style>
