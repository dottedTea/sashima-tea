<script setup lang="ts">
import { enableScroll, disableScroll } from "@/utils";
import { INTERNAL_URL } from "@/constants";

/** メニュー一覧 */
const HEADER_NAVIGATION = [
  {
    label: "3つの活動軸",
    href: INTERNAL_URL.ACTIVITIES,
  },
  {
    label: "イバモン企画",
    href: INTERNAL_URL.IBAMON,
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
] as const;

const emits = defineEmits<(event: "closeMenu") => void>();
const route = useRoute();

const handleNavClick = async (event: MouseEvent, href: string) => {
  enableScroll();
  emits("closeMenu");

  if (href === "#contact") {
    event.preventDefault();
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    } else {
      await navigateTo("/#contact");
    }
    return;
  }

  if (href === INTERNAL_URL.ACTIVITIES && route.path === "/") {
    event.preventDefault();
    document
      .getElementById("activities")
      ?.scrollIntoView({ behavior: "smooth" });
  }
};

onMounted(() => disableScroll());

onUnmounted(() => enableScroll());
</script>

<template>
  <div class="w-full pointer-events-none">
    <svg
      class="absolute w-0 h-0 pointer-events-none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id="hamburger-wave-clip" clipPathUnits="objectBoundingBox">
          <path d="M1,1 H0 V0.09 C0.4983,0.09,0.5,0.02,1,0.02 V1 Z">
            <animate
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
                <li v-for="{ label, href } in HEADER_NAVIGATION" :key="label">
                  <NuxtLink
                    :to="href"
                    class="group flex items-center justify-between gap-4 px-6 py-4 rounded-[8px] bg-matchaDark/50 border border-washiLight/25 text-washiLight transition-all duration-200 hover:bg-matchaDark/80 hover:border-washiLight/60 dads-focus"
                    @click="handleNavClick($event, href)"
                  >
                    <span class="flex items-center gap-4 min-w-0">
                      <span
                        class="w-1 h-6 rounded-sm bg-wakaba/70 group-hover:bg-washiLight transition-colors shrink-0"
                        aria-hidden="true"
                      />
                      <span class="font-serif font-bold text-base sm:text-lg text-washiLight leading-snug">
                        {{ label }}
                      </span>
                    </span>
                    <span
                      class="font-mono text-base text-washiLight/80 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-washiLight shrink-0"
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
