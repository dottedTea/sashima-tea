<script setup lang="ts">
import { FAQ_CATEGORIES, FAQ_ITEMS, INTERNAL_URL, SITE_URL } from "@/constants";
import { getScrollBehavior } from "@/utils";

const pageTitle = "よくある質問 | 茶芝間ティー";
const pageDescription =
  "茨城ご当地VTuber「茶芝間ティー（さしまてぃー）」のプロフィール・活動内容・イバモン企画・さしまっぷ・保有資格・お仕事のご依頼方法などに関するよくある質問（FAQ）をまとめています。";
const pageUrl = `${SITE_URL}${INTERNAL_URL.FAQ}`;

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogTitle: pageTitle,
  ogDescription: pageDescription,
  ogUrl: pageUrl,
  ogType: "website",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "トップ",
      item: `${SITE_URL}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "よくある質問",
      item: pageUrl,
    },
  ],
};

useHead({
  link: [{ rel: "canonical", href: pageUrl }],
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify(faqJsonLd),
    },
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify(breadcrumbJsonLd),
    },
  ],
});

const groupedFaq = computed(() =>
  FAQ_CATEGORIES.map((category) => ({
    category,
    items: FAQ_ITEMS.filter((item) => item.category === category),
  })),
);

const HEADER_HEIGHT = 80;
const tabsSentinel = ref<HTMLElement | null>(null);
const tabsBarEl = ref<HTMLElement | null>(null);
const isTabsSticky = ref<boolean>(false);

let observer: IntersectionObserver | null = null;

const scrollToCategory = (catIndex: number) => {
  const el = document.getElementById(`faq-category-${catIndex}`);
  if (!el) return;
  const offset = HEADER_HEIGHT + (tabsBarEl.value?.offsetHeight ?? 0) + 16;
  window.scrollTo({
    top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - offset),
    behavior: getScrollBehavior(),
  });
};

onMounted(() => {
  if (!tabsSentinel.value || typeof IntersectionObserver === "undefined") {
    return;
  }
  observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry) return;
      isTabsSticky.value =
        !entry.isIntersecting && entry.boundingClientRect.top < HEADER_HEIGHT;
    },
    { rootMargin: `-${HEADER_HEIGHT}px 0px 0px 0px`, threshold: 0 },
  );
  observer.observe(tabsSentinel.value);
});

onUnmounted(() => {
  observer?.disconnect();
  observer = null;
});
</script>

<template>
  <main class="pt-12 pb-20 overflow-x-clip">
    <div class="max-w-6xl mx-auto px-6 mb-4">
      <h1 class="font-serif font-bold text-3xl sm:text-4xl text-matchaDark">
        よくある質問
      </h1>
      <p class="mt-4 max-w-3xl text-sm sm:text-base leading-[1.8] text-matchaText">
        茶芝間ティーのプロフィールや活動内容、お仕事のご依頼方法などに関するよくある質問をまとめています。
      </p>
    </div>

    <div ref="tabsSentinel" aria-hidden="true" />

    <div
      ref="tabsBarEl"
      class="sticky top-20 z-10 py-4 mb-8 transition-[background-color,backdrop-filter] duration-300"
      :class="isTabsSticky ? 'bg-matchaLight/80 backdrop-blur-sm' : 'bg-transparent'"
    >
      <div class="max-w-6xl mx-auto px-6">
        <nav aria-label="カテゴリー一覧" class="flex flex-wrap gap-2">
          <a
            v-for="(group, catIndex) in groupedFaq"
            :key="group.category"
            :href="`#faq-category-${catIndex}`"
            class="min-h-[40px] px-4 py-2 rounded-[6px] bg-washiLight border border-matcha/60 text-sm font-medium text-matchaDark hover:border-matchaDark transition-colors dads-focus inline-flex items-center"
            @click.prevent="scrollToCategory(catIndex)"
          >
            {{ group.category }}
          </a>
        </nav>
      </div>
    </div>

    <div class="max-w-6xl mx-auto px-6 space-y-16">
      <section
        v-for="(group, catIndex) in groupedFaq"
        :id="`faq-category-${catIndex}`"
        :key="group.category"
        class="scroll-mt-44 sm:scroll-mt-40"
      >
        <h2 class="flex items-center gap-3 font-serif font-bold text-xl sm:text-2xl text-matchaDark mb-6">
          <span
            class="w-2.5 h-2.5 rotate-45 rounded-[2px] bg-matchaDark shrink-0"
            aria-hidden="true"
          />
          <span>{{ group.category }}</span>
        </h2>

        <div class="border-y border-matcha/60 divide-y divide-matcha/60 py-2">
          <details
            v-for="item in group.items"
            :id="item.id"
            :key="item.id"
            class="group py-2 scroll-mt-44 sm:scroll-mt-40"
          >
            <summary class="list-none cursor-pointer flex items-start gap-4 py-2 px-2 sm:px-4 rounded-[4px] hover:bg-washiLight/60 transition-colors dads-focus">
              <span
                class="w-8 h-8 rounded-full border border-matchaDark bg-washiLight text-matchaDark flex items-center justify-center shrink-0 transition-colors group-hover:bg-matchaDark group-hover:text-washiLight"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="w-4 h-4 transition-transform duration-200 group-open:rotate-180"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </span>
              <h3 class="flex-1 min-w-0 pt-0.5 font-serif font-bold text-base sm:text-lg text-matchaDark leading-[1.6] [overflow-wrap:anywhere]">
                {{ item.question }}
              </h3>
            </summary>

            <div class="pl-14 pr-2 sm:pl-16 sm:pr-4 pb-6 pt-2 space-y-3">
              <p class="max-w-3xl text-sm sm:text-base leading-[1.8] text-matchaText [overflow-wrap:anywhere]">
                {{ item.answer }}
              </p>
              <template v-if="item.link">
                <a
                  v-if="item.link.external"
                  :href="item.link.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1 text-sm font-medium dads-link dads-focus rounded"
                >
                  <span>{{ item.link.label }}</span>
                  <span aria-hidden="true">↗</span>
                  <span class="sr-only">（新しいタブで開く）</span>
                </a>
                <NuxtLink
                  v-else
                  :to="item.link.href"
                  class="inline-flex items-center gap-1 text-sm font-medium dads-link dads-focus rounded"
                >
                  <span>{{ item.link.label }}</span>
                  <span aria-hidden="true">→</span>
                </NuxtLink>
              </template>
            </div>
          </details>
        </div>
      </section>
    </div>
  </main>
</template>

<style scoped>
summary::-webkit-details-marker {
  display: none;
}

summary::marker {
  content: "";
}
</style>
