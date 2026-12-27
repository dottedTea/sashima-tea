<script setup lang="ts">
import { EXTERNAL_URL, HERO_CREDENTIALS, HERO_TAGS } from "@/constants";

const SNS_LINKS = [
  { label: "YouTube", href: EXTERNAL_URL.YOUTUBE, icon: "original:youtube", color: "youtube" },
  { label: "X", href: EXTERNAL_URL.X, icon: "original:x", color: "x" },
  { label: "TikTok", href: EXTERNAL_URL.TIKTOK, icon: "original:tiktok", color: "tiktok" },
] as const;
</script>

<template>
  <section class="relative overflow-hidden bg-matcha">
    <!-- 青海波パターン -->
    <svg
      class="absolute inset-0 w-full h-full pointer-events-none opacity-[0.07]"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern id="sg-hero-bg" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="20" cy="0" r="20" fill="none" stroke="#1E2A14" stroke-width="1" />
          <circle cx="0" cy="20" r="20" fill="none" stroke="#1E2A14" stroke-width="0.6" />
          <circle cx="40" cy="20" r="20" fill="none" stroke="#1E2A14" stroke-width="0.6" />
          <circle cx="20" cy="40" r="20" fill="none" stroke="#1E2A14" stroke-width="0.6" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#sg-hero-bg)" />
    </svg>

    <div
      class="absolute inset-0 pointer-events-none"
      style="background: radial-gradient(ellipse at 30% 60%, rgba(250,246,236,0.16) 0%, transparent 60%)"
    />

    <div class="relative z-10 max-w-6xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-10 py-12 lg:py-16">
      <!-- 左カラム：テキスト・CTA -->
      <div class="flex flex-col gap-6 order-2 lg:order-1">
        <div class="flex items-center gap-3">
          <span class="px-3 py-1 text-xs font-mono font-medium bg-matchaDeep text-washiLight border border-matchaDeep rounded-[4px] tracking-[0.12em]">
            VTUBER
          </span>
          <div class="flex-1 h-px bg-gradient-to-r from-matchaDeep to-transparent" />
        </div>

        <h1 class="font-serif font-bold text-3xl sm:text-4xl text-matchaDarkest tracking-wide">
          茶芝間ティー
        </h1>

        <p class="text-base sm:text-lg leading-[1.8] text-matchaDeep font-medium">
          茨城公認VTuberを目指して活動中。<br />
          レトロゲーム・ご当地PR・ボードゲームの<br />
          <strong class="text-matchaDarkest font-bold underline decoration-washiLight/90 decoration-2 underline-offset-4">3つの柱で茨城の魅力を届けます。</strong>
        </p>

        <!-- トピックタグ（DADS Chip Label） -->
        <div class="flex flex-wrap gap-2">
          <UiChipLabel
            v-for="tag in HERO_TAGS"
            :key="tag"
            variant="outlined"
            tone="matcha"
            size="md"
          >
            {{ tag }}
          </UiChipLabel>
        </div>

        <!-- SNSリンク -->
        <div class="flex flex-wrap gap-2">
          <UiButton
            v-for="sns in SNS_LINKS"
            :key="sns.label"
            :href="sns.href"
            target="_blank"
            variant="outlined"
            tone="primary"
            size="sm"
          >
            <template #lead>
              <GlobalIcon :name="sns.icon" :color="sns.color" class="w-4 h-4" />
            </template>
            {{ sns.label }}
          </UiButton>
        </div>

        <!-- メインCTA（DADS Button） -->
        <div class="flex flex-wrap gap-3 pt-1">
          <UiButton href="#contact" variant="solid" tone="primary" size="md">
            お仕事のご依頼
          </UiButton>
          <UiButton href="#activities" variant="outlined" tone="primary" size="md">
            活動内容を見る →
          </UiButton>
        </div>

        <!-- 資格・所属バッジ -->
        <div class="flex flex-wrap gap-2 pt-1">
          <UiChipLabel
            v-for="cred in HERO_CREDENTIALS"
            :key="cred.label"
            variant="outlined"
            :tone="cred.tone"
            size="md"
          >
            ◆ {{ cred.label }}
          </UiChipLabel>
        </div>
      </div>

      <!-- 右カラム：立ち絵・深抹茶パネル -->
      <div class="flex justify-center lg:justify-end order-1 lg:order-2 relative pt-6 px-4">
        <div
          class="absolute inset-0 rounded-[8px]"
          style="background: linear-gradient(160deg, #1E2A14 0%, #2C3820 100%); clip-path: polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%);"
          aria-hidden="true"
        >
          <svg
            class="absolute inset-0 w-full h-full pointer-events-none opacity-[0.08]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id="sg-hero-panel" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="0" r="20" fill="none" stroke="#879A6B" stroke-width="1" />
                <circle cx="0" cy="20" r="20" fill="none" stroke="#879A6B" stroke-width="0.6" />
                <circle cx="40" cy="20" r="20" fill="none" stroke="#879A6B" stroke-width="0.6" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#sg-hero-panel)" />
          </svg>
        </div>

        <p
          class="absolute right-6 top-10 select-none pointer-events-none leading-none font-serif font-bold text-[5.5rem] sm:text-[7rem] text-matcha/15"
          style="writing-mode: vertical-rl"
          aria-hidden="true"
        >
          茶芝間
        </p>

        <div class="w-full max-w-[440px] flex justify-center relative z-10">
          <GlobalImage
            src="/images/standing.png"
            alt="茶芝間ティー 立ち絵"
            fit="inside"
            preload
            class="w-auto max-h-[540px] object-contain"
          />
        </div>
      </div>
    </div>
  </section>
</template>
