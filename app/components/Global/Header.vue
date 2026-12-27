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
</script>

<template>
  <header class="w-full bg-matcha/90 backdrop-blur-md border-b border-matchaDeep/20">
    <div class="max-w-6xl mx-auto px-5 h-20 flex justify-between items-center gap-6">
      <GlobalLink
        :href="INTERNAL_URL.TOP"
        class="block h-10 sm:h-12 w-auto shrink-0 dads-focus rounded"
        @click="emits('closeMenu')"
      >
        <GlobalImage
          src="/images/logo.png"
          alt="茶芝間ティー"
          fit="inside"
          preload
          class="h-full w-auto object-contain"
        />
      </GlobalLink>

      <button
        type="button"
        class="relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 dads-focus"
        :aria-expanded="isMenuOpen"
        @click="emits('toggleMenu')"
      >
        <GlobalImage
          src="/images/icon.png"
          alt="メニュー"
          fit="inside"
          preload
          class="h-full w-full object-contain"
        />
        <p
          class="absolute top-6 sm:top-7 inset-x-0 text-[11px] sm:text-xs font-bold transition-colors text-black duration-1000"
          :class="isMenuOpen && 'text-white'"
        >{{ isMenuOpen ? '閉じる' : 'メニュー' }}</p>
      </button>
    </div>
  </header>
</template>
