<script setup lang="ts">
import { ACTIVITIES, type ChipTone } from "@/constants";

const ACCENT_BAR_CLASS: Record<ChipTone, string> = {
  matcha: "bg-matcha",
  vermilion: "bg-vermilionAccent",
  gold: "bg-goldAccent",
  blue: "bg-blueAccent",
  purple: "bg-purpleAccent",
  teal: "bg-tealAccent",
  neutral: "bg-washiLight",
};

const BORDER_CLASS: Record<ChipTone, string> = {
  matcha: "border-matcha/80",
  vermilion: "border-vermilionAccent/80",
  gold: "border-goldAccent/80",
  blue: "border-blueAccent/80",
  purple: "border-purpleAccent/80",
  teal: "border-tealAccent/80",
  neutral: "border-washiLight/40",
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
  <section id="activities" class="bg-matchaDark bg-[url('/images/sankuzushi.svg')] bg-repeat text-washi py-20 selection-dark">
    <div class="max-w-6xl mx-auto px-6">
      <!-- セクション見出し -->
      <div class="mb-12">
        <p class="font-mono font-medium text-xs tracking-[0.12em] text-wakaba mb-1">
          ACTIVITIES
        </p>
        <h2 class="font-serif font-bold text-2xl sm:text-3xl text-washi">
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
            <div class="relative h-44 bg-matchaDark overflow-hidden flex flex-col justify-end p-4">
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
                class="absolute inset-0 bg-gradient-to-t from-matchaDeep/85 via-matchaDeep/25 to-transparent"
                aria-hidden="true"
              />

              <div class="relative z-10 flex items-center gap-2">
                <span
                  class="w-1 h-5 rounded-sm shrink-0"
                  :class="ACCENT_BAR_CLASS[act.tone]"
                  aria-hidden="true"
                />
                <h3 class="font-serif font-bold text-xl text-washiLight leading-tight drop-shadow-sm">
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
                class="font-medium dads-link dads-focus rounded"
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
