<script setup lang="ts">
import {
  INTERNAL_URL,
  NEWS_AND_ACHIEVEMENTS,
  NEWS_FILTER_TAGS,
  NEWS_TAG_TONE,
  type NewsCategoryTag,
  type NewsFilterTag,
} from "@/constants";

const activeTag = ref<NewsFilterTag>("すべて");

const filteredItems = computed(() =>
  activeTag.value === "すべて"
    ? NEWS_AND_ACHIEVEMENTS
    : NEWS_AND_ACHIEVEMENTS.filter((item) => item.tag === activeTag.value),
);

const DOT_BORDER_CLASS: Record<NewsCategoryTag, string> = {
  大会: "border-[#C84848]",
  イベント: "border-[#879A6B]",
  トーク: "border-[#6B8AAA]",
  杯: "border-[#C8A84B]",
  PR: "border-[#8B6BAA]",
  称号: "border-[#4A8A6B]",
};
</script>

<template>
  <section id="news" class="relative bg-[#2C3820] text-[#F0EAD6] pt-20 pb-0 overflow-hidden">
    <!-- 青海波パターン -->
    <svg
      class="absolute inset-0 w-full h-full pointer-events-none opacity-[0.04]"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern id="sg-news-bg" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="20" r="18" fill="none" stroke="#879A6B" stroke-width="0.8" />
          <circle cx="0" cy="20" r="18" fill="none" stroke="#879A6B" stroke-width="0.4" />
          <circle cx="40" cy="20" r="18" fill="none" stroke="#879A6B" stroke-width="0.4" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#sg-news-bg)" />
    </svg>

    <div class="relative z-10 max-w-6xl mx-auto px-6 pb-20">
      <!-- 見出し -->
      <div class="flex items-center gap-4 mb-8">
        <span class="px-3 py-1 text-xs font-mono font-bold bg-[#7A1F1F] text-white border border-[#FAF6EC]/80 rounded-[4px] tracking-[0.1em]">
          NEWS
        </span>
        <h2 class="font-serif font-bold text-2xl text-[#F0EAD6]">
          お知らせ・PR実績
        </h2>
      </div>

      <!-- フィルタータブ（DADS タップ領域・フォーカス） -->
      <div class="flex flex-wrap gap-2 mb-10" role="group" aria-label="お知らせカテゴリー絞り込み">
        <button
          v-for="tag in NEWS_FILTER_TAGS"
          :key="tag"
          type="button"
          :aria-pressed="activeTag === tag"
          class="min-h-[36px] px-3.5 py-1.5 text-xs font-mono font-bold rounded-[8px] border-2 transition-colors duration-150 cursor-pointer dads-focus tracking-[0.04em]"
          :class="
            activeTag === tag
              ? 'bg-[#FAF6EC] text-[#2C3820] border-[#FAF6EC]'
              : 'bg-transparent text-[#F0EAD6]/80 border-[#879A6B]/50 hover:bg-white/10'
          "
          @click="activeTag = tag"
        >
          {{ tag }}
        </button>
      </div>

      <!-- タイムライン -->
      <ul class="border-l-2 border-[#879A6B]/40 ml-3 space-y-6">
        <li
          v-for="item in filteredItems"
          :key="`${item.date}-${item.title}`"
          class="relative pl-6"
        >
          <span
            class="absolute -left-[6px] top-1.5 w-2.5 h-2.5 bg-[#2C3820] border-2"
            :class="DOT_BORDER_CLASS[item.tag]"
            aria-hidden="true"
          />

          <div class="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
            <div class="flex items-center gap-2 shrink-0">
              <UiChipLabel
                variant="filled"
                :tone="NEWS_TAG_TONE[item.tag]"
                size="sm"
              >
                {{ item.tag }}
              </UiChipLabel>

              <span
                v-if="item.hot"
                class="px-1.5 py-0.5 text-[11px] font-mono font-bold bg-[#7A1F1F] text-white rounded-[4px] leading-none"
              >
                NEW
              </span>

              <time class="text-xs font-mono tabular-nums text-[#F0EAD6]/70">
                {{ item.date }}
              </time>
            </div>

            <div>
              <p class="font-serif font-bold text-base text-[#FAF6EC] leading-snug">
                <a
                  v-if="item.href"
                  :href="item.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="dads-focus hover:underline underline-offset-4 rounded"
                >
                  {{ item.title }} ↗
                </a>
                <span v-else>{{ item.title }}</span>
              </p>
              <p class="text-sm text-[#F0EAD6]/75 mt-1 leading-relaxed">
                {{ item.detail }}
              </p>
            </div>
          </div>
        </li>
      </ul>

      <div class="mt-12">
        <UiButton
          :href="INTERNAL_URL.ABOUT"
          variant="outlined"
          tone="light"
          size="md"
        >
          PR実績・経歴・資格を詳しく見る →
        </UiButton>
      </div>
    </div>

    <!-- 波型ディバイダー（深抹茶 → フッター濃抹茶） -->
    <div class="leading-none -mb-px" aria-hidden="true">
      <svg
        viewBox="0 0 1440 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        class="w-full h-12 block"
      >
        <path
          d="M0,24 C180,0 360,48 540,24 C720,0 900,48 1080,24 C1260,0 1350,36 1440,24 L1440,48 L0,48 Z"
          fill="#1E2A14"
        />
      </svg>
    </div>
  </section>
</template>
