<script setup lang="ts">
import { EXTERNAL_URL, PROFILE_ITEMS } from "@/constants";
</script>

<template>
  <footer id="contact" class="bg-[#1E2A14] text-[#F0EAD6] border-t border-[#879A6B]/20">
    <!-- プロフィール -->
    <section class="py-20 px-6 border-b border-[#879A6B]/15">
      <div class="max-w-6xl mx-auto">
        <div class="flex items-center gap-3 mb-10">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            class="shrink-0"
          >
            <circle cx="12" cy="12" r="11" stroke="#879A6B" stroke-width="1" />
            <circle cx="12" cy="12" r="7" stroke="#879A6B" stroke-width="0.8" />
            <circle cx="12" cy="12" r="3" stroke="#879A6B" stroke-width="0.8" />
            <circle cx="12" cy="12" r="1" fill="#879A6B" />
          </svg>
          <h2 class="font-serif font-bold text-2xl text-[#F0EAD6]">プロフィール</h2>
        </div>

        <dl class="grid grid-cols-1 lg:grid-cols-2 gap-x-16">
          <div
            v-for="{ label, value } in PROFILE_ITEMS"
            :key="label"
            class="flex gap-5 items-baseline py-3 border-b border-[#879A6B]/15"
          >
            <dt class="w-24 shrink-0 text-xs font-mono text-[#F0EAD6]/60">
              {{ label }}
            </dt>
            <dd class="text-sm sm:text-base text-[#F0EAD6]/90">
              {{ value }}
            </dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- お仕事のご依頼 -->
    <section class="py-20 px-6">
      <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <p class="inline-block px-3 py-1 text-xs font-mono border border-[#879A6B] text-[#879A6B] tracking-[0.1em] mb-4 rounded-[4px]">
            CONTACT
          </p>
          <h2 class="font-serif font-bold text-2xl text-[#F0EAD6] mb-4">
            お仕事のご依頼
          </h2>
          <p class="leading-[1.8] text-sm sm:text-base text-[#F0EAD6]/75 mb-8">
            観光PR・ゲームイベント・ボードゲーム関連など、幅広いコラボ・タイアップをお受けしています。
            お問い合わせフォームまたは X の DM よりお気軽にご連絡ください。
          </p>
          <div class="flex flex-wrap gap-3">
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

        <div class="hidden lg:flex justify-center items-center">
          <div class="w-64">
            <GlobalImage
              src="/images/logo.png"
              alt="茶芝間ティー"
              class="w-full h-auto object-contain opacity-15 brightness-0 invert"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- コピーライト -->
    <div class="py-5 px-6 text-center border-t border-[#879A6B]/15 flex items-center justify-center gap-3">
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
</template>
