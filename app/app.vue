<script setup lang="ts">
import { EXTERNAL_URL, SITE_URL } from "@/constants";

const siteGraphJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "茶芝間ティー公式サイト",
      alternateName: "Sashima Tea Official Website",
      url: `${SITE_URL}/`,
      inLanguage: "ja",
      publisher: {
        "@id": `${SITE_URL}/#person`,
      },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "茶芝間ティー",
      alternateName: ["さしまてぃー", "Sashima Tea"],
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/images/avatar.webp`,
      description:
        "茨城県観光物産協会公認「いばらき観光マイスター」の茨城ご当地VTuber。レトロ風ゲーム実況・茨城ご当地活動・ボードゲームの3軸で活動中。",
      jobTitle: ["茨城ご当地VTuber", "いばらき観光マイスター"],
      sameAs: [EXTERNAL_URL.YOUTUBE, EXTERNAL_URL.X],
      knowsAbout: [
        "茨城県観光",
        "茨城ご当地グルメ",
        "レトロ風ゲーム実況",
        "カイロソフト",
        "ボードゲーム",
        "ウェブデザイン",
        "情報処理",
      ],
      hasCredential: [
        "いばらき観光マイスター",
        "ウェブデザイン技能検定2級",
        "色彩検定2級",
        "応用情報技術者試験",
        "CG-ARTS ディジタルメディアマイスター",
        "情報セキュリティマネジメント試験",
        "JSTQB 認定テスト技術者",
      ],
      memberOf: [
        "ご当地団体！Vきゃらンジャー",
        "VRegion friends",
        "そらのうえショッピングモール ご当地館茨城応援大使",
      ],
    },
  ],
};

useHead({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify(siteGraphJsonLd),
    },
  ],
});
</script>

<template>
  <NuxtRouteAnnouncer />
  <div class="text-matchaDark min-h-screen">
    <NuxtLayout><NuxtPage /></NuxtLayout>
  </div>
</template>
