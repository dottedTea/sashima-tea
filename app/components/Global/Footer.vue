<script setup lang="ts">
import { EXTERNAL_URL } from "@/constants";
</script>

<template>
  <div>
    <!-- お仕事のご依頼（Activitiesと同じ深抹茶＋青海波背景） -->
    <section id="contact" class="relative bg-[#2C3820] text-[#F0EAD6] py-20 px-6 overflow-hidden">
      <!-- 青海波パターン -->
      <svg
        class="absolute inset-0 w-full h-full pointer-events-none opacity-[0.04]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id="sg-contact-bg" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="18" fill="none" stroke="#879A6B" stroke-width="0.8" />
            <circle cx="0" cy="20" r="18" fill="none" stroke="#879A6B" stroke-width="0.4" />
            <circle cx="40" cy="20" r="18" fill="none" stroke="#879A6B" stroke-width="0.4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#sg-contact-bg)" />
      </svg>

      <div class="relative z-10 max-w-6xl mx-auto">
        <div class="text-center mb-10">
          <p class="inline-block font-mono font-medium text-xs tracking-[0.12em] text-[#C8DAAA]">
            CONTACT
          </p>
          <h2 class="font-serif font-bold text-2xl sm:text-3xl text-[#F0EAD6]">
            お仕事のご依頼
          </h2>
        </div>

        <p class="max-w-2xl mx-auto text-center leading-[1.8] text-sm sm:text-base text-[#F0EAD6]/85 mb-8">
          観光PR・ゲームイベント・ボードゲーム関連など、幅広いコラボ・タイアップをお受けしています。
          お問い合わせフォームまたは X の DM よりお気軽にご連絡ください。
        </p>

        <div class="flex flex-wrap justify-center gap-3">
          <UiButton
            :href="EXTERNAL_URL.CONTACT"
            target="_blank"
            variant="solid"
            tone="light"
            size="md"
          >
            お問い合わせフォーム
          </UiButton>
          <UiButton
            :href="EXTERNAL_URL.X"
            target="_blank"
            variant="outlined"
            tone="light"
            size="md"
          >
            X でDMする
          </UiButton>
          <UiButton
            :href="EXTERNAL_URL.YOUTUBE"
            target="_blank"
            variant="outlined"
            tone="light"
            size="md"
          >
            YouTubeを見る
          </UiButton>
        </div>
      </div>
    </section>

    <!-- フッター -->
    <footer class="bg-[#1E2A14] text-[#F0EAD6]">
      <div class="py-5 px-6 text-center flex items-center justify-center gap-3">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="11" stroke="#879A6B" stroke-width="1" />
          <circle cx="12" cy="12" r="7" stroke="#879A6B" stroke-width="0.8" />
          <circle cx="12" cy="12" r="3" stroke="#879A6B" stroke-width="0.8" />
          <circle cx="12" cy="12" r="1" fill="#879A6B" />
        </svg>
        <p class="text-xs font-mono text-[#F0EAD6]/60">
          © 2025 茶芝間ティー (Sashima Tea)
        </p>
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="11" stroke="#879A6B" stroke-width="1" />
          <circle cx="12" cy="12" r="7" stroke="#879A6B" stroke-width="0.8" />
          <circle cx="12" cy="12" r="3" stroke="#879A6B" stroke-width="0.8" />
          <circle cx="12" cy="12" r="1" fill="#879A6B" />
        </svg>
      </div>
    </footer>
  </div>
</template>
