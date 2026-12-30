<script setup lang="ts">
import { INTERNAL_URL } from "@/constants";

/** ハンバーガーメニューが開いているか */
const isMenuOpen = ref<boolean>(false);

type Props = {
  error?: {
    statusCode: number;
  };
};
const { error } = defineProps<Props>();
</script>

<template>
  <div class="bg-matchaLight bg-[url('/images/seigaiha.svg')] bg-repeat text-matchaDark">
    <div class="flex flex-col min-h-screen relative">
      <GlobalHeader
        :is-menu-open="isMenuOpen"
        @toggleMenu="isMenuOpen = !isMenuOpen"
        @closeMenu="isMenuOpen = false"
        class="sticky top-0 z-header"
      />
      <main class="grow w-full max-w-6xl mx-auto px-6 py-12 sm:py-16">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <h1 class="font-serif font-bold text-2xl sm:text-3xl text-matchaDark">
              {{ error?.statusCode === 404 ? 'お探しのページはございません。' : 'エラーが発生しました。' }}
            </h1>
            <p v-if="error?.statusCode" class="mt-1 font-mono text-sm text-matchaText">
              エラーコード：{{ error.statusCode }}
            </p>
            <p class="mt-2 text-sm leading-[1.7] text-matchaText">
              URLをご確認のうえ、トップページへお戻りください。
              <span v-if="error?.statusCode === 404">
                ついでに下の茨城ローグライク「らきさばいばー」で遊んでいってください。
              </span>
            </p>
          </div>
          <UiButton :href="INTERNAL_URL.TOP" variant="solid" tone="primary" size="md" class="shrink-0">
            TOPに戻る
          </UiButton>
        </div>

        <ClientOnly v-if="error?.statusCode === 404">
          <GameCanvas />
          <template #fallback>
            <div class="w-full h-[70vh] min-h-[500px] max-h-[720px] rounded-[8px] border-2 border-matchaDark bg-matchaDarkest flex items-center justify-center text-washi">
              <p class="font-serif font-bold text-base">らきさばいばーを読み込み中...</p>
            </div>
          </template>
        </ClientOnly>
      </main>
      <LazyGlobalFooter :hydrate-on-visible="{ rootMargin: '200px' }" />

      <Transition name="fade" class="fixed inset-0 z-panel">
        <div
          v-if="isMenuOpen"
          class="transition-colors bg-black/50 duration-300 motion-reduce:duration-150"
          @click.self="isMenuOpen = false"
        />
      </Transition>
      <Transition
        name="slide"
        class="fixed inset-x-0 bottom-0 z-menu top-[20vh] transition-transform duration-300 ease-out motion-reduce:transition-opacity motion-reduce:duration-150"
      >
        <LazyGlobalHamburgerMenu v-if="isMenuOpen" @closeMenu="isMenuOpen = false" />
      </Transition>
    </div>
  </div>
</template>

<style scoped>
/** ハンバーガーメニューが閉じた状態 */
.fade-enter-from,
.fade-leave-to {
  @apply bg-black/0;
}

/** ハンバーガーメニューが開いた状態 */
.fade-enter-to,
.fade-leave-from {
  @apply bg-black/50;
}

/** ハンバーガーメニューが閉じた状態 */
.slide-enter-from,
.slide-leave-to {
  transform: translateY(100%);
}

/** ハンバーガーメニューが開いた状態 */
.slide-enter-to,
.slide-leave-from {
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  .slide-enter-from,
  .slide-leave-to {
    transform: translateY(0);
    opacity: 0;
  }

  .slide-enter-to,
  .slide-leave-from {
    transform: translateY(0);
    opacity: 1;
  }
}
</style>
