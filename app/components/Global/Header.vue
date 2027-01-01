<script setup lang="ts">
import { INTERNAL_URL } from "@/constants";

type Props = {
  /** ハンバーガーメニューが開いているか */
  isMenuOpen: boolean;
};
const { isMenuOpen } = defineProps<Props>();

const emits = defineEmits<{
  (event: "toggleMenu"): void;
  (event: "closeMenu"): void;
}>();

/** ページ最上部からスクロールしているか */
const isScrolled = ref<boolean>(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 0;
};

onMounted(() => {
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>

<template>
  <header
    class="sticky top-0 z-header w-full transition-[background-color,backdrop-filter] duration-300"
    :class="
      isMenuOpen
        ? 'bg-matcha'
        : isScrolled
          ? 'bg-matchaLight/95 backdrop-blur-sm'
          : 'bg-transparent'
    "
  >
    <div class="max-w-6xl mx-auto px-6 h-20 flex justify-between items-center gap-6">
      <NuxtLink
        :to="INTERNAL_URL.TOP"
        class="block h-10 sm:h-12 w-auto shrink-0 dads-focus rounded"
        @click="emits('closeMenu')"
      >
        <GlobalImage
          src="/images/logo.png"
          alt="茶芝間ティー"
          width="174"
          height="48"
          fit="inside"
          class="h-full w-auto object-contain"
        />
      </NuxtLink>

      <button
        type="button"
        class="relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 dads-focus"
        :aria-expanded="isMenuOpen"
        aria-controls="hamburger-menu"
        @click="emits('toggleMenu')"
      >
        <GlobalImage
          src="/images/icon.png"
          alt=""
          width="64"
          height="64"
          fit="inside"
          class="h-full w-full object-contain"
        />
        <span
          class="block absolute top-6 sm:top-7 inset-x-0 text-[11px] sm:text-xs font-bold transition-colors duration-300 motion-reduce:duration-150"
          :class="isMenuOpen ? 'text-white' : 'text-matchaDarkest'"
        >{{ isMenuOpen ? '閉じる' : 'メニュー' }}</span>
      </button>
    </div>
  </header>
</template>
