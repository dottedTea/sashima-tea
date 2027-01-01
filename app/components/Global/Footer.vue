<script setup lang="ts">
import { EXTERNAL_URL, INTERNAL_URL } from "@/constants";

const currentYear = useState("copyright-year", () => new Date().getFullYear());

const FOOTER_LINKS: ReadonlyArray<{
  label: string;
  href: string;
  external?: boolean;
}> = [
  { label: "トップ", href: INTERNAL_URL.TOP },
  { label: "イバモン企画", href: INTERNAL_URL.IBAMON },
  { label: "さしまっぷ", href: EXTERNAL_URL.SASHIMAP, external: true },
  { label: "ギャラリー", href: INTERNAL_URL.GALLERY },
  { label: "よくある質問", href: INTERNAL_URL.FAQ },
];
</script>

<template>
  <div class="bg-matchaDark text-washi selection-dark">
    <!-- お仕事のご依頼（Activitiesと同じ深抹茶＋三崩し背景） -->
    <section id="contact" class="bg-[url('/images/sankuzushi.svg')] bg-repeat py-20">
      <div class="max-w-6xl mx-auto px-6">
        <div class="mb-12">
          <h2 class="font-serif font-bold text-2xl sm:text-3xl text-washi">
            お仕事のご依頼
          </h2>
        </div>

        <p class="max-w-3xl leading-[1.8] text-sm sm:text-base text-washi/85 mb-8">
          観光PR・ゲームイベント・ボードゲーム関連など、幅広いコラボ・タイアップをお受けしています。<br />
          お問い合わせフォームまたは X の DM よりお気軽にご連絡ください。
        </p>

        <div class="flex flex-wrap gap-4">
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
    <footer class="border-t border-matcha/20">
      <div class="max-w-6xl mx-auto px-6 py-6 flex flex-col items-center gap-4">
        <nav
          aria-label="フッターナビゲーション"
          class="flex flex-wrap justify-center gap-x-4 gap-y-0"
        >
          <template v-for="item in FOOTER_LINKS" :key="item.href">
            <a
              v-if="item.external"
              :href="item.href"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1 min-h-[44px] sm:min-h-[40px] py-2 px-1 text-xs text-washi/85 hover:text-washi hover:underline underline-offset-4 transition-colors dads-focus rounded"
            >
              <span>{{ item.label }}</span>
              <span aria-hidden="true">↗</span>
              <span class="sr-only">（新しいタブで開く）</span>
            </a>
            <NuxtLink
              v-else
              :to="item.href"
              class="inline-flex items-center min-h-[44px] sm:min-h-[40px] py-2 px-1 text-xs text-washi/85 hover:text-washi hover:underline underline-offset-4 transition-colors dads-focus rounded"
            >
              {{ item.label }}
            </NuxtLink>
          </template>
        </nav>
        <p class="text-xs font-mono text-washi/75 text-center">
          © 2025 - {{ currentYear }} 茶芝間ティー
        </p>
      </div>
    </footer>
  </div>
</template>
