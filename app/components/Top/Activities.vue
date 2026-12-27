<script setup lang="ts">
import { ACTIVITIES, type ChipTone } from "@/constants";

const ACCENT_BAR_CLASS: Record<ChipTone, string> = {
  matcha: "bg-[#879A6B]",
  vermilion: "bg-[#7A1F1F]",
  gold: "bg-[#C8A84B]",
  blue: "bg-[#234B73]",
  purple: "bg-[#5A3B78]",
  teal: "bg-[#1F5943]",
  neutral: "bg-[#4A5A3A]",
};

const BORDER_CLASS: Record<ChipTone, string> = {
  matcha: "border-[#879A6B]/80",
  vermilion: "border-[#7A1F1F]/60",
  gold: "border-[#7A5B0B]/60",
  blue: "border-[#234B73]/60",
  purple: "border-[#5A3B78]/60",
  teal: "border-[#1F5943]/60",
  neutral: "border-[#2C3820]/35",
};

const CHAPTER_TEXT_CLASS: Record<ChipTone, string> = {
  matcha: "text-[#C8DAAA] border-[#879A6B]",
  vermilion: "text-[#FFD4CC] border-[#C84848]",
  gold: "text-[#F7E3A3] border-[#C8A84B]",
  blue: "text-[#F0EAD6] border-[#6B8AAA]",
  purple: "text-[#F0EAD6] border-[#8B6BAA]",
  teal: "text-[#F0EAD6] border-[#4A8A6B]",
  neutral: "text-[#F0EAD6] border-[#879A6B]",
};
</script>

<template>
  <section id="activities" class="border-t border-[#879A6B]/35 pt-20 pb-0">
    <div class="max-w-6xl mx-auto px-6 pb-20">
      <!-- セクション見出し -->
      <div class="text-center mb-12">
        <p class="inline-block px-3.5 py-1 text-xs font-mono font-medium bg-[#FAF6EC] text-[#2C3820] border-2 border-[#879A6B] tracking-[0.12em] rounded-[4px] mb-4">
          ACTIVITIES
        </p>
        <h2 class="font-serif font-bold text-2xl sm:text-3xl text-[#2C3820]">
          3つの活動軸
        </h2>
        <p class="mt-3 text-sm sm:text-base text-[#4A5A3A] font-medium">
          個性ある3フィールドを軸に、幅広いコラボ・お仕事をお受けしています
        </p>
      </div>

      <!-- 3カラムカード（DADS Card） -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <UiCard
          v-for="act in ACTIVITIES"
          :key="act.id"
          :accent-border="BORDER_CLASS[act.tone]"
        >
          <template #media>
            <div class="relative h-36 bg-[#2C3820] overflow-hidden flex flex-col justify-between p-4">
              <!-- 軽量SVG幾何学パターン -->
              <svg
                class="absolute inset-0 w-full h-full pointer-events-none opacity-20"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <pattern
                    v-if="act.patternType === 'grid'"
                    :id="`pat-${act.id}`"
                    x="0"
                    y="0"
                    width="24"
                    height="24"
                    patternUnits="userSpaceOnUse"
                  >
                    <path d="M24 0H0v24" fill="none" stroke="#879A6B" stroke-width="1" />
                  </pattern>
                  <pattern
                    v-else-if="act.patternType === 'seigaiha'"
                    :id="`pat-${act.id}`"
                    x="0"
                    y="0"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="20" cy="20" r="18" fill="none" stroke="#C84848" stroke-width="1" />
                    <circle cx="0" cy="20" r="18" fill="none" stroke="#C84848" stroke-width="0.6" />
                    <circle cx="40" cy="20" r="18" fill="none" stroke="#C84848" stroke-width="0.6" />
                  </pattern>
                  <pattern
                    v-else
                    :id="`pat-${act.id}`"
                    x="0"
                    y="0"
                    width="28"
                    height="28"
                    patternUnits="userSpaceOnUse"
                  >
                    <polygon points="14,0 28,14 14,28 0,14" fill="none" stroke="#C8A84B" stroke-width="1" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" :fill="`url(#pat-${act.id})`" />
              </svg>

              <span
                class="relative self-start px-2 py-0.5 text-xs font-mono border rounded-[4px] bg-[#1E2A14]/80"
                :class="CHAPTER_TEXT_CLASS[act.tone]"
              >
                {{ act.chapter }}
              </span>

              <div class="relative flex items-end gap-2">
                <span class="text-3xl leading-none" aria-hidden="true">{{ act.emoji }}</span>
                <span class="text-xs font-mono tracking-[0.08em] text-[#F0EAD6]/75 pb-0.5">
                  {{ act.subtitle }}
                </span>
              </div>
            </div>
          </template>

          <template #header>
            <div class="flex items-center gap-2">
              <span class="w-1 h-5 rounded-sm shrink-0" :class="ACCENT_BAR_CLASS[act.tone]" aria-hidden="true" />
              <h3 class="font-serif font-bold text-xl text-[#2C3820]">
                {{ act.title }}
              </h3>
            </div>
          </template>

          <p class="text-sm sm:text-base mb-4">
            {{ act.description }}
          </p>

          <div class="flex flex-wrap gap-1.5">
            <UiChipLabel
              v-for="tag in act.tags"
              :key="tag"
              variant="outlined"
              :tone="act.tone"
              size="sm"
            >
              {{ tag }}
            </UiChipLabel>
          </div>

          <template #footer>
            <UiButton
              :href="act.ctaHref"
              :target="act.ctaHref.startsWith('http') ? '_blank' : undefined"
              variant="solid"
              tone="primary"
              size="md"
              block
            >
              {{ act.cta }} →
            </UiButton>
          </template>
        </UiCard>
      </div>
    </div>

    <!-- 波型ディバイダー（薄抹茶 → 深抹茶） -->
    <div class="leading-none -mb-px" aria-hidden="true">
      <svg
        viewBox="0 0 1440 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        class="w-full h-12 block"
      >
        <path
          d="M0,24 C180,48 360,0 540,24 C720,48 900,0 1080,24 C1260,48 1350,12 1440,24 L1440,48 L0,48 Z"
          fill="#2C3820"
        />
      </svg>
    </div>
  </section>
</template>
