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
  ゲーム実況: "border-[#A83832]",
  ご当地活動: "border-[#6B4890]",
  ボードゲーム: "border-[#9A7420]",
  その他: "border-[#2C3820]",
};
</script>

<template>
  <section id="news" class="py-20">
    <div class="max-w-6xl mx-auto px-6">
        <!-- セクション見出し -->
        <div class="text-center mb-12">
          <p class="inline-block font-mono font-medium text-xs tracking-[0.12em] text-[#2C3820]">
            NEWS
          </p>
          <h2 class="font-serif font-bold text-2xl sm:text-3xl text-[#2C3820]">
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
                ? 'bg-[#2C3820] text-[#FAF6EC] border-[#2C3820]'
                : 'bg-[#FAF6EC]/80 text-[#2C3820] border-[#879A6B] hover:bg-[#FAF6EC]'
            "
            @click="activeTag = tag"
          >
            {{ tag }}
          </button>
        </div>

        <!-- タイムライン -->
        <ul class="border-l-2 border-[#879A6B]/60 ml-3 space-y-6">
          <li
            v-for="item in filteredItems"
            :key="`${item.date}-${item.title}`"
            class="relative pl-6"
          >
            <span
              class="absolute -left-[6px] top-1.5 w-2.5 h-2.5 bg-[#DCE4D1] border-2"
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

                <time class="text-xs font-mono tabular-nums text-[#4A5A3A]">
                  {{ item.date }}
                </time>
              </div>

              <div>
                <p class="font-serif font-bold text-base text-[#2C3820] leading-snug">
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
                <p class="text-sm text-[#4A5A3A] mt-1 leading-relaxed">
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
            tone="primary"
            size="md"
          >
            PR実績・経歴・資格を詳しく見る →
          </UiButton>
        </div>
    </div>
  </section>
</template>
