<script setup lang="ts">
import { ACTIVITIES, type ChipTone } from "@/constants";

const ACCENT_BAR_CLASS: Record<ChipTone, string> = {
  matcha: "bg-[#879A6B]",
  vermilion: "bg-[#E06058]",
  gold: "bg-[#DFB955]",
  blue: "bg-[#5CA4E0]",
  purple: "bg-[#9E7EC0]",
  teal: "bg-[#4A9E7D]",
  neutral: "bg-[#FAF6EC]",
};

const BORDER_CLASS: Record<ChipTone, string> = {
  matcha: "border-[#879A6B]/80",
  vermilion: "border-[#E06058]/80",
  gold: "border-[#DFB955]/80",
  blue: "border-[#5CA4E0]/80",
  purple: "border-[#9E7EC0]/80",
  teal: "border-[#4A9E7D]/80",
  neutral: "border-[#FAF6EC]/40",
};

const splitDescription = (
  description: string,
  link?: { text: string; href: string },
): Array<{ text: string; href?: string }> => {
  if (!link) return [{ text: description }];
  const index = description.indexOf(link.text);
  if (index === -1) return [{ text: description }];
  return [
    { text: description.slice(0, index) },
    { text: link.text, href: link.href },
    { text: description.slice(index + link.text.length) },
  ].filter((part) => part.text.length > 0);
};
</script>

<template>
  <section id="activities" class="bg-[#2C3820] bg-[url('/images/sankuzushi.svg')] bg-repeat text-[#F0EAD6] py-20">
    <div class="max-w-6xl mx-auto px-6">
      <!-- セクション見出し -->
      <div class="mb-12">
        <p class="font-mono font-medium text-xs tracking-[0.12em] text-[#C8DAAA] mb-1">
          ACTIVITIES
        </p>
        <h2 class="font-serif font-bold text-2xl sm:text-3xl text-[#F0EAD6]">
          3つの活動軸
        </h2>
      </div>

      <!-- 3カラムカード（DADS Card） -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <UiCard
          v-for="act in ACTIVITIES"
          :key="act.id"
          :accent-border="BORDER_CLASS[act.tone]"
        >
          <template #media>
            <div class="relative h-44 bg-[#2C3820] overflow-hidden flex flex-col justify-end p-4">
              <GlobalImage
                :src="act.image"
                :alt="act.title"
                width="368"
                height="207"
                fit="cover"
                loading="lazy"
                decoding="async"
                class="absolute inset-0 w-full h-full object-cover [image-rendering:pixelated]"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-[#1E2A14]/85 via-[#1E2A14]/25 to-transparent"
                aria-hidden="true"
              />

              <div class="relative z-10 flex items-center gap-2">
                <span
                  class="w-1 h-5 rounded-sm shrink-0"
                  :class="ACCENT_BAR_CLASS[act.tone]"
                  aria-hidden="true"
                />
                <h3 class="font-serif font-bold text-xl text-[#FAF6EC] leading-tight drop-shadow-sm">
                  {{ act.title }}
                </h3>
              </div>
            </div>
          </template>

          <p class="text-sm sm:text-base">
            <template
              v-for="(part, i) in splitDescription(act.description, act.descriptionLink)"
              :key="i"
            >
              <NuxtLink
                v-if="part.href"
                :to="part.href"
                class="underline underline-offset-4 font-medium text-[#5A3B78] hover:text-[#2C3820] transition-colors dads-focus rounded"
              >{{ part.text }}</NuxtLink>
              <template v-else>{{ part.text }}</template>
            </template>
          </p>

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
  </section>
</template>
