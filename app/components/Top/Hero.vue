<script setup lang="ts">
import { EXTERNAL_URL } from "@/constants";

const SNS_LINKS = [
  {
    label: "YouTube",
    href: EXTERNAL_URL.YOUTUBE,
    icon: "original:youtube",
    color: "youtube",
  },
  { label: "X", href: EXTERNAL_URL.X, icon: "original:x", color: "x" },
] as const;
</script>

<template>
  <section class="relative overflow-hidden">
    <div class="hero-glow absolute inset-0 pointer-events-none" />

    <div class="relative z-10 max-w-6xl mx-auto px-6 pb-20 w-full grid grid-cols-1 lg:grid-cols-[440px_1fr] items-center gap-8 lg:gap-12">
      <!-- 左カラム：テキスト・CTA -->
      <div class="flex flex-col gap-8 order-2 lg:order-1">
        <div class="flex flex-col gap-4">
          <div class="text-matchaDark tracking-wide">
            <p class="font-mono font-medium text-xs tracking-[0.12em] mb-1">SASHIMA TEA</p>
            <h1 class="font-serif font-bold text-3xl sm:text-4xl">
              茶芝間ティー
            </h1>
          </div>

          <p class="text-base sm:text-lg leading-[1.8] text-matchaText font-medium">
            いばらき観光マイスターのVTuberです！<br />
            レトロ風ゲーム実況・茨城ご当地・ボードゲームの<br class="hidden md:inline" />3つの軸で活動しています。
          </p>
        </div>

        <div class="flex flex-col gap-4">
          <!-- メインCTA（DADS Button） -->
          <div class="flex flex-wrap gap-4">
            <UiButton href="#contact" variant="solid" tone="primary" size="md">
              お仕事のご依頼
            </UiButton>
            <UiButton href="#activities" variant="outlined" tone="primary" size="md">
              活動内容を見る →
            </UiButton>
          </div>

          <!-- SNSリンク -->
          <div class="flex flex-wrap gap-4">
            <UiDiamondIconButton
              v-for="sns in SNS_LINKS"
              :key="sns.label"
              :href="sns.href"
              :label="sns.label"
            >
              <GlobalIcon :name="sns.icon" :color="sns.color" class="w-5 h-5" />
            </UiDiamondIconButton>
          </div>
        </div>
      </div>

      <!-- 右カラム：立ち絵・深抹茶パネル -->
      <div class="flex justify-center lg:justify-end order-1 lg:order-2 relative lg:pt-6 -mx-6 lg:mx-0 lg:px-4">
        <div
          class="hero-panel absolute inset-0 lg:ml-20"
          aria-hidden="true"
        />

        <p
          class="absolute left-12 lg:right-6 top-10 select-none pointer-events-none leading-none font-serif font-bold text-[5.5rem] sm:text-[7rem] text-matcha/15"
          style="writing-mode: vertical-rl"
          aria-hidden="true"
        >
          茨城
        </p>

        <div class="w-full h-[400px] flex justify-center relative z-10">
          <GlobalImage
            src="/images/avatar.webp"
            alt="茶芝間ティー 立ち絵"
            width="544"
            height="400"
            fit="inside"
            :preload="{ fetchPriority: 'high' }"
            fetchpriority="high"
            class="w-auto h-full object-cover"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-glow {
  background: radial-gradient(
    ellipse at 30% 60%,
    theme("colors.matcha / 14%") 0%,
    transparent 60%
  );
}

.hero-panel {
  background: linear-gradient(
    160deg,
    theme("colors.matchaDeep") 0%,
    theme("colors.matchaDark") 100%
  );
  clip-path: polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%);
}
</style>
