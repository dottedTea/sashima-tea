<script setup lang="ts">
import { INTERNAL_URL, SITE_URL } from "@/constants";
import { images } from "@/constants/gallery";

const pageTitle = "ギャラリー | 茶芝間ティー";
const pageDescription =
  "茨城ご当地VTuber「茶芝間ティー」の三面図・素体図・SDキャラ・カーソル・ロゴ・アイコンと、制作クリエイター様情報をまとめて掲載しています。";
const pageUrl = `${SITE_URL}${INTERNAL_URL.GALLERY}`;

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogTitle: pageTitle,
  ogDescription: pageDescription,
  ogUrl: pageUrl,
  ogType: "website",
});

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "トップ",
      item: `${SITE_URL}/`,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "ギャラリー",
      item: pageUrl,
    },
  ],
};

useHead({
  link: [{ rel: "canonical", href: pageUrl }],
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify(breadcrumbJsonLd),
    },
  ],
});

const VueEasyLightbox = defineAsyncComponent(async () => {
  await import("vue-easy-lightbox/external-css/vue-easy-lightbox.css");
  return import("vue-easy-lightbox/external-css");
});

const hasOpenedModal = ref(false);
const isModalVisible = ref(false);
const currentIndex = ref(0);

const openModal = (index: number) => {
  hasOpenedModal.value = true;
  currentIndex.value = index;
  isModalVisible.value = true;
};

const closeModal = () => {
  isModalVisible.value = false;
};
</script>

<template>
  <main class="max-w-6xl mx-auto px-6 pt-12 pb-20">
    <div class="mb-12">
      <p class="font-mono font-medium text-xs tracking-[0.12em] text-[#2C3820] mb-1">
        GALLERY
      </p>
      <h1 class="font-serif font-bold text-3xl sm:text-4xl text-[#2C3820]">
        ギャラリー
      </h1>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <button
        v-for="({ src, title }, index) in images"
        :key="index"
        type="button"
        class="group flex flex-col text-left rounded-[8px] overflow-hidden bg-[#FAF6EC] border-2 border-[#879A6B]/60 shadow-sm transition-colors duration-200 hover:border-[#2C3820] dads-focus cursor-pointer"
        @click="openModal(index)"
      >
        <div class="w-full aspect-square bg-[#2C3820]/10 overflow-hidden flex items-center justify-center p-4">
          <GlobalImage
            :src="src"
            :alt="title.split('\n')[0]"
            width="400"
            height="400"
            fit="contain"
            :loading="index < 3 ? 'eager' : 'lazy'"
            :fetchpriority="index === 0 ? 'high' : undefined"
            decoding="async"
            class="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
          />
        </div>
        <div class="p-4 flex-1 border-t border-[#879A6B]/25">
          <p class="whitespace-pre-wrap text-sm leading-relaxed text-[#2C3820]">{{ title }}</p>
        </div>
      </button>
    </div>
    <VueEasyLightbox
      v-if="hasOpenedModal"
      :visible="isModalVisible"
      :imgs="images"
      :index="currentIndex"
      loop
      @hide="closeModal"
    />
  </main>
</template>
