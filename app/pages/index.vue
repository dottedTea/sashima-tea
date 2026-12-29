<script setup lang="ts">
import { SITE_URL } from "@/constants";

const pageTitle = "茶芝間ティー | 茨城ご当地VTuber";
const pageDescription =
  "いばらき観光マイスターの茨城ご当地VTuber「茶芝間ティー」の公式サイト。レトロ風ゲーム実況・茨城ご当地活動・ボードゲームを中心に活動中。";
const pageUrl = `${SITE_URL}/`;

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogTitle: pageTitle,
  ogDescription: pageDescription,
  ogUrl: pageUrl,
  ogType: "website",
});

useHead({
  link: [{ rel: "canonical", href: pageUrl }],
});
</script>

<template>
  <main>
    <TopHero />
    <LazyTopActivities :hydrate-on-visible="{ rootMargin: '200px' }" />
    <LazyTopNews :hydrate-on-visible="{ rootMargin: '200px' }" />
  </main>
</template>
