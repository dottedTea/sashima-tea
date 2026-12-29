<script setup lang="ts">
/** ハンバーガーメニューが開いているか */
const isMenuOpen = ref<boolean>(false);
</script>

<template>
  <div class="flex flex-col min-h-screen relative">
    <GlobalHeader
      :is-menu-open="isMenuOpen"
      @toggleMenu="isMenuOpen = !isMenuOpen"
      @closeMenu="isMenuOpen = false"
      class="sticky top-0 z-header"
    />
    <div class="grow min-w-0">
      <slot />
    </div>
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
