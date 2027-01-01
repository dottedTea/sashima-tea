<script setup lang="ts">
import {
  EXTERNAL_URL,
  NEWS_AND_ACHIEVEMENTS,
  NEWS_FILTER_TAGS,
  NEWS_TAG_TONE,
  type NewsCategoryTag,
  type NewsFilterTag,
} from "@/constants";
import { getScrollBehavior } from "@/utils";

const HEADER_HEIGHT = 80;

const splitTrailingChar = (text: string): [string, string] => {
  const chars = Array.from(text);
  return [chars.slice(0, -1).join(""), chars.at(-1) ?? ""];
};

const activeTag = ref<NewsFilterTag>("すべて");
const tabsSentinel = ref<HTMLElement | null>(null);
const isTabsSticky = ref<boolean>(false);

let observer: IntersectionObserver | null = null;

const selectTag = async (tag: NewsFilterTag) => {
  const shouldScroll = isTabsSticky.value;
  const targetY = tabsSentinel.value
    ? Math.max(
        0,
        tabsSentinel.value.getBoundingClientRect().top +
          window.scrollY -
          HEADER_HEIGHT,
      )
    : null;

  activeTag.value = tag;

  if (shouldScroll && targetY !== null) {
    await nextTick();
    window.scrollTo({ top: targetY, behavior: getScrollBehavior() });
  }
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

const filteredItems = computed(() =>
  activeTag.value === "すべて"
    ? NEWS_AND_ACHIEVEMENTS
    : NEWS_AND_ACHIEVEMENTS.filter((item) => item.tag === activeTag.value),
);

const DOT_BORDER_CLASS: Record<NewsCategoryTag, string> = {
  ゲーム実況: "border-vermilionDot",
  ご当地活動: "border-purpleDot",
  ボードゲーム: "border-goldDot",
  その他: "border-matchaDark",
};
</script>

<template>
  <section id="news" class="py-20">
    <!-- セクション見出し -->
    <div class="max-w-6xl mx-auto px-6">
      <div class="mb-6">
        <h2 class="font-serif font-bold text-2xl sm:text-3xl text-matchaDark">
          活動実績
        </h2>
      </div>

      <!-- さしまっぷ 横長カード -->
      <article class="mb-4 bg-washiLight border-2 border-matcha/80 shadow-sm rounded-[8px] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-[220px_1fr_auto] md:items-center gap-4 md:gap-6 selection-light">
        <div class="aspect-video overflow-hidden rounded-[6px] bg-matchaLight/30">
          <GlobalImage
            src="/images/sashimap.webp"
            alt="さしまっぷ by 茶芝間ティー（茨城県の観光スポット紹介マップ）"
            width="1280"
            height="720"
            fit="cover"
            loading="lazy"
            decoding="async"
            class="w-full h-full object-cover"
          />
        </div>

        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <h3 class="font-serif font-bold text-lg text-matchaDark leading-snug">
              さしまっぷ
            </h3>
            <UiChipLabel variant="filled" tone="matcha" size="sm">
              ピックアップ実績
            </UiChipLabel>
          </div>
          <p class="mt-1.5 text-sm leading-relaxed text-matchaText">
            動画で紹介した茨城県の観光スポットやグルメを地図で探せるオリジナルマップです。<span class="hidden lg:inline"><br />ピンをクリックするとスポットの概要や紹介動画をその場でチェックできます。</span>
          </p>
        </div>

        <UiButton
          :href="EXTERNAL_URL.SASHIMAP"
          target="_blank"
          variant="solid"
          tone="primary"
          size="md"
          class="w-full md:w-auto shrink-0"
        >
          さしまっぷを開く <span aria-hidden="true">↗</span>
        </UiButton>
      </article>
    </div>

    <div ref="tabsSentinel" aria-hidden="true" />

    <!-- フィルタータブ（DADS タップ領域・フォーカス） -->
    <div
      class="sticky top-20 z-10 py-4 mb-4 transition-[background-color,backdrop-filter] duration-300"
      :class="isTabsSticky ? 'bg-matchaLight/80 backdrop-blur-sm' : 'bg-transparent'"
    >
      <div class="max-w-6xl mx-auto px-6">
        <div class="flex flex-wrap gap-2" role="group" aria-label="活動実績カテゴリー絞り込み">
          <button
            v-for="tag in NEWS_FILTER_TAGS"
            :key="tag"
            type="button"
            :aria-pressed="activeTag === tag"
            class="min-h-[44px] sm:min-h-[40px] px-4 py-2 text-xs font-mono font-bold rounded-[8px] border-2 transition-colors duration-150 cursor-pointer dads-focus tracking-[0.04em]"
            :class="
              activeTag === tag
                ? 'bg-matchaDark text-washiLight border-matchaDark'
                : 'bg-washiLight/80 text-matchaDark border-matcha hover:bg-washiLight'
            "
            @click="selectTag(tag)"
          >
            {{ tag }}
          </button>
        </div>
      </div>
    </div>

    <div class="max-w-6xl mx-auto px-6">
        <!-- タイムライン -->
        <ul class="border-l-2 border-matcha/60 ml-2 space-y-6">
          <li
            v-for="item in filteredItems"
            :key="`${item.date}-${item.title}`"
            class="relative pl-6"
          >
            <span
              class="absolute -left-[6px] top-1.5 w-2.5 h-2.5 bg-matchaLight border-2"
              :class="DOT_BORDER_CLASS[item.tag]"
              aria-hidden="true"
            />

            <div class="grid grid-cols-1 sm:grid-cols-[160px_1fr] sm:items-baseline gap-2 sm:gap-4">
              <div class="flex items-center gap-2 shrink-0">
                <UiChipLabel
                  variant="filled"
                  :tone="NEWS_TAG_TONE[item.tag]"
                  size="sm"
                >
                  {{ item.tag }}
                </UiChipLabel>

                <time class="text-xs font-mono tabular-nums text-matchaText">
                  {{ item.date }}
                </time>
              </div>

              <div>
                <p class="font-serif font-bold text-base text-matchaDark leading-snug">
                  <a
                    v-if="item.href"
                    :href="item.href"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="dads-link dads-focus rounded"
                  >{{ splitTrailingChar(item.title)[0] }}<span class="whitespace-nowrap">{{ splitTrailingChar(item.title)[1] }}<span aria-hidden="true" class="ml-0.5">↗</span></span><span class="sr-only">（新しいタブで開く）</span></a>
                  <span v-else>{{ item.title }}</span>
                </p>
                <p class="text-sm text-matchaText mt-1 leading-relaxed">
                  {{ item.detail }}
                </p>
              </div>
            </div>
          </li>
        </ul>
    </div>
  </section>
</template>
