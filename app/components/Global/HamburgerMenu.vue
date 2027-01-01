<script setup lang="ts">
import { EXTERNAL_URL, INTERNAL_URL } from "@/constants";
import { disableScroll, enableScroll, getScrollBehavior } from "@/utils";

/** メニュー一覧 */
const HEADER_NAVIGATION: ReadonlyArray<{
  label: string;
  href: string;
  external?: boolean;
}> = [
  {
    label: "3つの活動軸",
    href: INTERNAL_URL.ACTIVITIES,
  },
  {
    label: "イバモン企画",
    href: INTERNAL_URL.IBAMON,
  },
  {
    label: "さしまっぷ",
    href: EXTERNAL_URL.SASHIMAP,
    external: true,
  },
  {
    label: "ギャラリー",
    href: INTERNAL_URL.GALLERY,
  },
  {
    label: "よくある質問",
    href: INTERNAL_URL.FAQ,
  },
  {
    label: "お問い合わせ",
    href: "#contact",
  },
];

const emits = defineEmits<(event: "closeMenu") => void>();
const route = useRoute();
const prefersReducedMotion = ref<boolean>(false);
let reducedMotionQuery: MediaQueryList | null = null;

const updateReducedMotion = (event: MediaQueryList | MediaQueryListEvent) => {
  prefersReducedMotion.value = event.matches;
};

const handleExternalNavClick = () => {
  enableScroll();
  emits("closeMenu");
};

const handleNavClick = async (event: MouseEvent, href: string) => {
  enableScroll();
  emits("closeMenu");

  if (href === "#contact") {
    event.preventDefault();
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: getScrollBehavior() });
    } else {
      await navigateTo("/#contact");
    }
    return;
  }

  if (href === INTERNAL_URL.ACTIVITIES && route.path === "/") {
    event.preventDefault();
    document
      .getElementById("activities")
      ?.scrollIntoView({ behavior: getScrollBehavior() });
  }
};

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === "Escape") {
    emits("closeMenu");
  }
};

onMounted(() => {
  disableScroll();
  window.addEventListener("keydown", handleKeydown);
  if (typeof window !== "undefined" && window.matchMedia) {
    reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    updateReducedMotion(reducedMotionQuery);
    reducedMotionQuery.addEventListener("change", updateReducedMotion);
  }
});

onUnmounted(() => {
  enableScroll();
  window.removeEventListener("keydown", handleKeydown);
  reducedMotionQuery?.removeEventListener("change", updateReducedMotion);
  reducedMotionQuery = null;
});
</script>

<template>
  <div
    id="hamburger-menu"
    role="dialog"
    aria-modal="true"
    aria-label="サイトメニュー"
    class="w-full pointer-events-none"
  >
    <svg
      class="absolute w-0 h-0 pointer-events-none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id="hamburger-wave-clip" clipPathUnits="objectBoundingBox">
          <path d="M1,1 H0 V0.09 C0.4983,0.09,0.5,0.02,1,0.02 V1 Z">
            <animate
              v-if="!prefersReducedMotion"
              attributeType="XML"
              attributeName="d"
              dur="5s"
              repeatCount="indefinite"
              values="
                M1,1 H0 V0.09 C0.4983,0.09,0.5,0.02,1,0.02 V1 Z;
                M1,1 H0 V0.0558 C0.5008,0,0.5008,0,1,0.055 V1 Z;
                M1,1 H0 V0.02 C0.4983,0.02,0.5,0.09,1,0.09 V1 Z;
                M1,1 H0 V0.055 C0.5,0.1,0.5,0.1,1,0.055 V1 Z;
                M1,1 H0 V0.09 C0.4983,0.09,0.5,0.02,1,0.02 V1 Z
              "
            />
          </path>
        </clipPath>
      </defs>
    </svg>

    <div class="hamburger-wave-clip pointer-events-auto w-full h-full bg-matcha selection-dark">
      <div class="w-full h-full overflow-y-auto">
        <div class="max-w-6xl mx-auto px-6 pt-24 md:pt-28 pb-6 md:pb-8">
          <div class="grid grid-cols-1 md:grid-cols-[320px_1fr] lg:grid-cols-[400px_1fr] md:grid-rows-[auto_auto] gap-6 md:gap-x-8 md:gap-y-6 items-start">
            <nav aria-label="メニュー" class="md:col-start-1 md:row-start-1">
              <ul class="grid grid-cols-1 gap-4">
                <li v-for="{ label, href, external } in HEADER_NAVIGATION" :key="label">
                  <a
                    v-if="external"
                    :href="href"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="group flex items-center justify-between gap-4 min-h-[44px] px-6 py-4 rounded-[8px] bg-matchaDark/50 border border-washiLight/25 text-washiLight transition-[background-color,border-color] duration-200 hover:bg-matchaDark/80 hover:border-washiLight/60 dads-focus"
                    @click="handleExternalNavClick"
                  >
                    <span class="font-serif font-bold text-base sm:text-lg text-washiLight leading-snug min-w-0">
                      {{ label }}
                    </span>
                    <span
                      class="font-mono text-base text-washiLight/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0 group-hover:text-washiLight shrink-0"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                    <span class="sr-only">（新しいタブで開く）</span>
                  </a>
                  <NuxtLink
                    v-else
                    :to="href"
                    class="group flex items-center justify-between gap-4 min-h-[44px] px-6 py-4 rounded-[8px] bg-matchaDark/50 border border-washiLight/25 text-washiLight transition-[background-color,border-color] duration-200 hover:bg-matchaDark/80 hover:border-washiLight/60 dads-focus"
                    @click="handleNavClick($event, href)"
                  >
                    <span class="font-serif font-bold text-base sm:text-lg text-washiLight leading-snug min-w-0">
                      {{ label }}
                    </span>
                    <span
                      class="font-mono text-base text-washiLight/80 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 group-hover:text-washiLight shrink-0"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </NuxtLink>
                </li>
              </ul>
            </nav>

            <div class="md:col-start-2 md:row-start-1 md:row-span-2 md:relative md:self-stretch">
              <GlobalChatBot class="md:absolute md:inset-0" />
            </div>

            <GlobalSocialMedia class="md:col-start-1 md:row-start-2" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hamburger-wave-clip {
  -webkit-clip-path: url("#hamburger-wave-clip");
  clip-path: url("#hamburger-wave-clip");
  transform: translateZ(0);
}
</style>
