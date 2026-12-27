<script setup lang="ts">
import {
  EXTERNAL_URL,
  INTERNAL_URL,
  OTODAMAS_MAIN,
  OTODAMAS_SUB,
  SITE_URL,
  ZA_MAIN,
  ZA_SUB,
} from "@/constants";

const pageTitle = "イバモン企画 | 茶芝間ティー";
const pageDescription =
  "茨城に関連するモンスターしか仲間にできないRPG企画「イバモン」。『絶対音感オトダマスター』や『Pokémon LEGENDS Z-A』で仲間にしたモンスター一覧を紹介しています。";
const pageUrl = `${SITE_URL}${INTERNAL_URL.IBAMON}`;

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogTitle: pageTitle,
  ogDescription: pageDescription,
  ogUrl: pageUrl,
  ogImage: `${SITE_URL}/images/ibamon.webp`,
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
      name: "イバモン企画",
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

const modalTarget = ref();

const openModal = (clickedNickname: string) => {
  const target = [
    ...OTODAMAS_MAIN,
    ...OTODAMAS_SUB,
    ...ZA_MAIN,
    ...ZA_SUB,
  ].find(({ nickname }) => nickname === clickedNickname);
  modalTarget.value = target;

  document.documentElement.style.overflow = "hidden";

  const dialog = document.querySelector(".dialog") as HTMLDialogElement;
  dialog.showModal();
};

const closeModal = () => {
  document.documentElement.style.overflow = "";

  const dialog = document.querySelector(".dialog") as HTMLDialogElement;
  dialog.close();
};
</script>

<template>
  <main class="max-w-6xl mx-auto px-6 pb-20">
    <GlobalImage
      src="/images/ibamon.webp"
      alt="イバモン企画「茨城に関連するモンスターしか仲間にできないRPG」"
      width="1200"
      height="1200"
      fit="inside"
      :preload="{ fetchPriority: 'high' }"
      fetchpriority="high"
      class="w-full max-w-md mx-auto"
    />

    <div class="space-y-16 md:space-y-20">
      <section>
        <div class="mb-6">
          <p class="font-mono font-medium text-xs tracking-[0.12em] text-[#2C3820] mb-1">
            ABOUT
          </p>
          <h2 class="font-serif font-bold text-2xl sm:text-3xl text-[#2C3820]">
            イバモンとは？
          </h2>
        </div>
        <div class="space-y-4 text-sm sm:text-base leading-[1.8] text-[#4A5A3A]">
          <p>茨城県公認を目指すVTuber「茶芝間ティー」がお送りする、茨城に関連するモンスターしか仲間にできないRPG企画。</p>
          <p>例えば、チョウチンアンコウをモチーフにしたモンスターがいたとしたら、茨城発祥の伝統料理「アンコウ鍋」があるので捕まえられます。はい。要はいかに茨城に関するものにこじつけられるかが鍵です。</p>
          <p>モンスター収集系のゲームを中心に、週1の生配信でプレイしていきます（切り抜き横動画も上がるかも）。</p>
        </div>
      </section>

      <!-- 第一弾 -->
      <section>
        <div class="mb-6">
          <p class="font-mono font-medium text-xs tracking-[0.12em] text-[#2C3820] mb-1">
            SERIES 01
          </p>
          <h2 class="font-serif font-bold text-2xl sm:text-3xl text-[#2C3820]">
            第一弾：<br class="md:hidden" />
            <a
              :href="EXTERNAL_URL.OTODAMASTER"
              target="_blank"
              rel="noopener noreferrer"
              class="underline underline-offset-4 hover:text-[#4A5A3A] dads-focus rounded"
            >絶対音感オトダマスター ↗</a>
          </h2>
        </div>
        <p class="text-sm sm:text-base leading-[1.8] text-[#4A5A3A]">
          2007年にDSで発売された、音・言葉・リズムをマイクに入力し「オトダマ」を収集するPRG。私はポケモンにハマる前にこれにハマってました。続編出してくれないかなぁ。
        </p>
        <div class="mt-6 w-full max-w-2xl rounded-[8px] overflow-hidden shadow-sm">
          <iframe class="w-full aspect-video" src="https://www.youtube.com/embed/videoseries?si=vQCB9KDCpZLrr1cI&amp;list=PLlIIRUvyBd94r14qp_3U38SG0iihNDya6" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
        <h3 class="flex items-center gap-2 font-serif font-bold text-lg sm:text-xl text-[#2C3820] mt-8 mb-4">
          <span class="w-1 h-5 rounded-sm bg-[#6B4890] shrink-0" aria-hidden="true" />
          <span>仲間一覧</span>
          <span class="font-mono text-xs font-normal text-[#4A5A3A]">（2025/09/08更新）</span>
        </h3>
        <div class="grid grid-cols-3 md:grid-cols-6 gap-4">
          <div v-for="({ nickname, src }) in OTODAMAS_MAIN" :key="nickname">
            <button
              v-if="src"
              type="button"
              class="block w-full rounded-full overflow-hidden dads-focus cursor-pointer transition-transform duration-200 hover:scale-105"
              @click="openModal(nickname)"
            >
              <GlobalImage
                :src="src"
                :alt="nickname"
                width="200"
                height="200"
                fit="inside"
                loading="lazy"
                decoding="async"
                class="w-full h-full"
              />
            </button>
            <div v-else class="opacity-50">
              <GlobalImage
                src="/images/silhouette.webp"
                :alt="nickname"
                width="200"
                height="200"
                fit="inside"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
        <h3 class="flex items-center gap-2 font-serif font-bold text-base sm:text-lg text-[#2C3820] mt-6 mb-4">
          <span class="w-1 h-4 rounded-sm bg-[#879A6B] shrink-0" aria-hidden="true" />
          <span>控え</span>
        </h3>
        <div class="grid grid-cols-3 md:grid-cols-6 gap-4">
          <div v-for="({ nickname, src }) in OTODAMAS_SUB" :key="nickname">
            <button
              v-if="src"
              type="button"
              class="block w-full rounded-full overflow-hidden dads-focus cursor-pointer transition-transform duration-200 hover:scale-105"
              @click="openModal(nickname)"
            >
              <GlobalImage
                :src="src"
                :alt="nickname"
                width="200"
                height="200"
                fit="inside"
                loading="lazy"
                decoding="async"
                class="w-full h-full"
              />
            </button>
            <div v-else class="opacity-50">
              <GlobalImage
                src="/images/silhouette.webp"
                :alt="nickname"
                width="200"
                height="200"
                fit="inside"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- 第二弾 -->
      <section>
        <div class="mb-6">
          <p class="font-mono font-medium text-xs tracking-[0.12em] text-[#2C3820] mb-1">
            SERIES 02
          </p>
          <h2 class="font-serif font-bold text-2xl sm:text-3xl text-[#2C3820]">
            第二弾：<br class="md:hidden" />
            <a
              :href="EXTERNAL_URL.POKEMON_ZA"
              target="_blank"
              rel="noopener noreferrer"
              class="underline underline-offset-4 hover:text-[#4A5A3A] dads-focus rounded"
            >Pokémon LEGENDS Z-A ↗</a>
          </h2>
        </div>
        <p class="text-sm sm:text-base leading-[1.8] text-[#4A5A3A]">
          ポケモンレジェンズの最新作です。新しいメガ進化がいっぱいいて嬉しいです。
        </p>
        <div class="mt-6 w-full max-w-2xl rounded-[8px] overflow-hidden shadow-sm">
          <iframe class="w-full aspect-video" src="https://www.youtube.com/embed/videoseries?si=4CvyGfEhMa5o1b0D&amp;list=PLlIIRUvyBd97CsGwZ1bFNuwlPfxOSnfeo" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
        <h3 class="flex items-center gap-2 font-serif font-bold text-lg sm:text-xl text-[#2C3820] mt-8 mb-4">
          <span class="w-1 h-5 rounded-sm bg-[#6B4890] shrink-0" aria-hidden="true" />
          <span>仲間一覧</span>
          <span class="font-mono text-xs font-normal text-[#4A5A3A]">（2026/01/01更新）</span>
        </h3>
        <div class="grid grid-cols-3 md:grid-cols-6 gap-4">
          <div v-for="({ nickname, src }) in ZA_MAIN" :key="nickname">
            <button
              v-if="src"
              type="button"
              class="block w-full rounded-full overflow-hidden dads-focus cursor-pointer transition-transform duration-200 hover:scale-105"
              @click="openModal(nickname)"
            >
              <GlobalImage
                :src="src"
                :alt="nickname"
                width="200"
                height="200"
                fit="inside"
                loading="lazy"
                decoding="async"
                class="w-full h-full"
              />
            </button>
            <div v-else class="opacity-50">
              <GlobalImage
                src="/images/silhouette.webp"
                :alt="nickname"
                width="200"
                height="200"
                fit="inside"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
        <h3 class="flex items-center gap-2 font-serif font-bold text-base sm:text-lg text-[#2C3820] mt-6 mb-4">
          <span class="w-1 h-4 rounded-sm bg-[#879A6B] shrink-0" aria-hidden="true" />
          <span>控え</span>
        </h3>
        <div class="grid grid-cols-3 md:grid-cols-6 gap-4">
          <div v-for="({ nickname, src }) in ZA_SUB" :key="nickname">
            <button
              v-if="src"
              type="button"
              class="block w-full rounded-full overflow-hidden dads-focus cursor-pointer transition-transform duration-200 hover:scale-105"
              @click="openModal(nickname)"
            >
              <GlobalImage
                :src="src"
                :alt="nickname"
                width="200"
                height="200"
                fit="inside"
                loading="lazy"
                decoding="async"
                class="w-full h-full"
              />
            </button>
            <div v-else class="opacity-50">
              <GlobalImage
                src="/images/silhouette.webp"
                :alt="nickname"
                width="200"
                height="200"
                fit="inside"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- ダイアログ -->
    <dialog
      class="dialog rounded-[8px] bg-[#FAF6EC] text-[#2C3820] border-2 border-[#6B4890]/75 p-0 shadow-lg"
      @click.self="closeModal"
    >
      <div v-if="modalTarget" class="w-[320px] sm:w-[400px] max-w-[calc(100vw-48px)] p-6">
        <div class="flex items-center justify-between gap-4 mb-6">
          <p>
            <span class="font-serif font-bold text-xl">{{ modalTarget.nickname }}</span>
            <span class="text-sm text-[#4A5A3A]">（{{ modalTarget.name }}）</span>
          </p>
          <button
            type="button"
            aria-label="閉じる"
            class="w-8 h-8 flex items-center justify-center rounded-[6px] hover:bg-[#DCE4D1] dads-focus shrink-0"
            @click="closeModal"
          >
            <GlobalIcon name="original:close" class="w-4 h-4" />
          </button>
        </div>
        <div>
          <GlobalImage
            :src="modalTarget.src"
            :alt="modalTarget.nickname"
            width="200"
            height="200"
            fit="inside"
            loading="lazy"
            decoding="async"
            class="w-[200px] h-[200px] mx-auto rounded-full"
          />
          <p class="whitespace-pre-wrap mt-6 text-sm leading-[1.8] text-[#4A5A3A]">{{ modalTarget.description }}</p>
        </div>
      </div>
    </dialog>
  </main>
</template>

<style scoped>
.dialog::backdrop {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background-color: black;
  opacity: 0.5;
}
</style>
