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
      <main class="grow w-full max-w-6xl mx-auto px-6 py-20">
        <div class="mb-6">
          <h1 class="font-serif font-bold text-3xl sm:text-4xl text-matchaDark">
            {{ error?.statusCode === 404 ? 'お探しのページはございません。' : 'エラーが発生しました。' }}
          </h1>
          <p v-if="error?.statusCode" class="mt-2 font-mono text-sm text-matchaText">
            エラーコード：{{ error.statusCode }}
          </p>
        </div>
        <p class="text-sm sm:text-base leading-[1.8] text-matchaText mb-8">
          URLをご確認のうえ、トップページへお戻りください。
        </p>
        <UiButton :href="INTERNAL_URL.TOP" variant="solid" tone="primary" size="md">
          TOPに戻る
        </UiButton>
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
