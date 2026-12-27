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
  <div class="w-full grid grid-rows-[auto_1fr]">
    <div class="bg-[url('/images/wave.svg')] bg-cover w-full h-20" />

    <div class="bg-[#879A6B] min-h-0 overflow-y-auto">
      <div class="max-w-3xl mx-auto px-6 py-6 md:py-8">
        <nav aria-label="メニュー">
          <ul class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <li v-for="{ label, href } in HEADER_NAVIGATION" :key="label">
              <NuxtLink
                :to="href"
                class="group flex items-center justify-between gap-4 px-6 py-4 rounded-[8px] bg-[#2C3820]/50 border border-[#FAF6EC]/25 text-[#FAF6EC] transition-all duration-200 hover:bg-[#2C3820]/80 hover:border-[#FAF6EC]/60 dads-focus"
                @click="handleNavClick($event, href)"
              >
                <span class="flex items-center gap-4 min-w-0">
                  <span
                    class="w-1 h-6 rounded-sm bg-[#C8DAAA]/70 group-hover:bg-[#FAF6EC] transition-colors shrink-0"
                    aria-hidden="true"
                  />
                  <span class="font-serif font-bold text-base sm:text-lg text-[#FAF6EC] leading-snug">
                    {{ label }}
                  </span>
                </span>
                <span
                  class="font-mono text-base text-[#FAF6EC]/80 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#FAF6EC] shrink-0"
                  aria-hidden="true"
                >
                  →
                </span>
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <GlobalChatBot class="mt-6" />

        <GlobalSocialMedia class="mt-6" />
      </div>
    </div>
  </div>
</template>
