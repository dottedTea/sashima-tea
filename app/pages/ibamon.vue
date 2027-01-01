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
const dialogEl = ref<HTMLDialogElement | null>(null);

const openModal = (clickedNickname: string) => {
  const target = [
    ...OTODAMAS_MAIN,
    ...OTODAMAS_SUB,
    ...ZA_MAIN,
    ...ZA_SUB,
  ].find(({ nickname }) => nickname === clickedNickname);
  modalTarget.value = target;

  document.documentElement.style.overflow = "hidden";
  dialogEl.value?.showModal();
};

const closeModal = () => {
  dialogEl.value?.close();
};

const handleDialogClose = () => {
  document.documentElement.style.overflow = "";
};

onUnmounted(() => {
  document.documentElement.style.overflow = "";
});
</script>

<template>
  <main class="max-w-6xl mx-auto px-6 pb-20">
    <h1>
      <GlobalImage
        src="/images/ibamon.webp"
        alt="イバモン企画「茨城に関連するモンスターしか仲間にできないRPG」"
        width="448"
        height="448"
        fit="inside"
        :preload="{ fetchPriority: 'high' }"
        fetchpriority="high"
        class="w-full max-w-md mx-auto"
      />
    </h1>

    <div class="space-y-16 md:space-y-20">
      <section>
        <div class="mb-6">
          <h2 class="font-serif font-bold text-2xl sm:text-3xl text-matchaDark">
            イバモンとは？
          </h2>
        </div>
        <div class="max-w-3xl space-y-4 text-sm sm:text-base leading-[1.8] text-matchaText">
          <p>いばらき観光マイスターのVTuber「茶芝間ティー」がお送りする、茨城に関連するモンスターしか仲間にできないRPG企画。</p>
          <p>例えば、チョウチンアンコウをモチーフにしたモンスターがいたとしたら、茨城発祥の伝統料理「アンコウ鍋」があるので捕まえられます。はい。要はいかに茨城に関するものにこじつけられるかが鍵です。</p>
          <p>モンスター収集系のゲームを中心に、週1の生配信でプレイしていきます（切り抜き横動画も上がるかも）。</p>
        </div>
      </section>

      <!-- 第一弾 -->
      <section>
        <div class="mb-6">
          <h2 class="font-serif font-bold text-2xl sm:text-3xl text-matchaDark">
            第一弾：<br class="md:hidden" />
            <a
              :href="EXTERNAL_URL.OTODAMASTER"
              target="_blank"
              rel="noopener noreferrer"
              class="dads-link dads-focus rounded"
            >絶対音感オトダマスタ<span class="whitespace-nowrap">ー<span aria-hidden="true" class="ml-0.5">↗</span></span><span class="sr-only">（新しいタブで開く）</span></a>
          </h2>
        </div>
        <p class="max-w-3xl text-sm sm:text-base leading-[1.8] text-matchaText">
          2007年にDSで発売された、音・言葉・リズムをマイクに入力し「オトダマ」を収集するRPG。私はポケモンにハマる前にこれにハマってました。続編出してくれないかなぁ。
        </p>
        <div class="mt-6 w-full max-w-2xl rounded-[8px] overflow-hidden shadow-sm">
          <iframe class="w-full aspect-video" src="https://www.youtube.com/embed/videoseries?si=vQCB9KDCpZLrr1cI&amp;list=PLlIIRUvyBd94r14qp_3U38SG0iihNDya6" title="絶対音感オトダマスター 再生リスト（YouTube）" loading="lazy" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
        <h3 class="flex items-center gap-2.5 font-serif font-bold text-lg sm:text-xl text-matchaDark mt-8 mb-4">
          <span class="w-2.5 h-2.5 rotate-45 rounded-[2px] bg-purpleDot shrink-0" aria-hidden="true" />
          <span>仲間一覧</span>
          <span class="font-mono text-xs font-normal text-matchaText">（2025/09/08更新）</span>
        </h3>
        <div class="grid grid-cols-3 md:grid-cols-6 gap-4">
          <div v-for="({ nickname, src }) in OTODAMAS_MAIN" :key="nickname">
            <button
              v-if="src"
              type="button"
              class="block w-full rounded-full overflow-hidden dads-focus cursor-pointer transition-transform duration-200 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100"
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
        <h3 class="flex items-center gap-2.5 font-serif font-bold text-base sm:text-lg text-matchaDark mt-6 mb-4">
          <span class="w-2 h-2 rotate-45 rounded-[1px] bg-matcha shrink-0" aria-hidden="true" />
          <span>控え</span>
        </h3>
        <div class="grid grid-cols-3 md:grid-cols-6 gap-4">
          <div v-for="({ nickname, src }) in OTODAMAS_SUB" :key="nickname">
            <button
              v-if="src"
              type="button"
              class="block w-full rounded-full overflow-hidden dads-focus cursor-pointer transition-transform duration-200 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100"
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
          <h2 class="font-serif font-bold text-2xl sm:text-3xl text-matchaDark">
            第二弾：<br class="md:hidden" />
            <a
              :href="EXTERNAL_URL.POKEMON_ZA"
              target="_blank"
              rel="noopener noreferrer"
              class="dads-link dads-focus rounded"
            >Pokémon LEGENDS Z-<span class="whitespace-nowrap">A<span aria-hidden="true" class="ml-0.5">↗</span></span><span class="sr-only">（新しいタブで開く）</span></a>
          </h2>
        </div>
        <p class="max-w-3xl text-sm sm:text-base leading-[1.8] text-matchaText">
          ポケモンレジェンズの最新作です。新しいメガ進化がいっぱいいて嬉しいです。
        </p>
        <div class="mt-6 w-full max-w-2xl rounded-[8px] overflow-hidden shadow-sm">
          <iframe class="w-full aspect-video" src="https://www.youtube.com/embed/videoseries?si=4CvyGfEhMa5o1b0D&amp;list=PLlIIRUvyBd97CsGwZ1bFNuwlPfxOSnfeo" title="Pokémon LEGENDS Z-A 再生リスト（YouTube）" loading="lazy" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        </div>
        <h3 class="flex items-center gap-2.5 font-serif font-bold text-lg sm:text-xl text-matchaDark mt-8 mb-4">
          <span class="w-2.5 h-2.5 rotate-45 rounded-[2px] bg-purpleDot shrink-0" aria-hidden="true" />
          <span>仲間一覧</span>
          <span class="font-mono text-xs font-normal text-matchaText">（2026/01/01更新）</span>
        </h3>
        <div class="grid grid-cols-3 md:grid-cols-6 gap-4">
          <div v-for="({ nickname, src }) in ZA_MAIN" :key="nickname">
            <button
              v-if="src"
              type="button"
              class="block w-full rounded-full overflow-hidden dads-focus cursor-pointer transition-transform duration-200 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100"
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
        <h3 class="flex items-center gap-2.5 font-serif font-bold text-base sm:text-lg text-matchaDark mt-6 mb-4">
          <span class="w-2 h-2 rotate-45 rounded-[1px] bg-matcha shrink-0" aria-hidden="true" />
          <span>控え</span>
        </h3>
        <div class="grid grid-cols-3 md:grid-cols-6 gap-4">
          <div v-for="({ nickname, src }) in ZA_SUB" :key="nickname">
            <button
              v-if="src"
              type="button"
              class="block w-full rounded-full overflow-hidden dads-focus cursor-pointer transition-transform duration-200 hover:scale-105 motion-reduce:transition-none motion-reduce:hover:scale-100"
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

      <!-- 関連コンテンツ -->
      <section>
        <h2 class="font-serif font-bold text-2xl sm:text-3xl text-matchaDark mb-6">
          関連コンテンツ
        </h2>
        <article class="bg-washiLight border-2 border-matcha/80 rounded-[8px] shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-[280px_1fr] items-center selection-light">
          <div class="md:pl-6 md:py-6">
            <div class="aspect-video overflow-hidden md:rounded-[6px] bg-matchaLight/30">
              <GlobalImage
                src="/images/sashimap.webp"
                alt="さしまっぷ by 茶芝間ティー（茨城県の観光スポット紹介マップ）"
                width="1280"
                height="720"
                fit="cover"
                loading="lazy"
                decoding="async"
                class="w-full h-full object-cover"
              />
            </div>
          </div>
          <div class="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 class="font-serif font-bold text-lg sm:text-xl text-matchaDark">
                さしまっぷ
              </h3>
              <p class="mt-2 text-sm leading-[1.8] text-matchaText">
                イバモンの元ネタにもなる茨城県の観光スポットやグルメを、地図から探して紹介動画と一緒に巡れます。
              </p>
            </div>
            <UiButton
              :href="EXTERNAL_URL.SASHIMAP"
              target="_blank"
              variant="solid"
              tone="primary"
              size="md"
              class="shrink-0"
            >
              さしまっぷを開く <span aria-hidden="true">↗</span>
            </UiButton>
          </div>
        </article>
      </section>
    </div>

    <!-- ダイアログ -->
    <dialog
      ref="dialogEl"
      aria-labelledby="ibamon-dialog-title"
      class="dialog rounded-[8px] bg-washiLight text-matchaDark border-2 border-purpleDot/75 p-0 shadow-lg"
      @click.self="closeModal"
      @close="handleDialogClose"
    >
      <div v-if="modalTarget" class="w-[320px] sm:w-[400px] max-w-[calc(100vw-48px)] p-6">
        <div class="flex items-center justify-between gap-4 mb-6">
          <p id="ibamon-dialog-title">
            <span class="font-serif font-bold text-xl">{{ modalTarget.nickname }}</span>
            <span class="text-sm text-matchaText">（{{ modalTarget.name }}）</span>
          </p>
          <button
            type="button"
            aria-label="閉じる"
            class="w-8 h-8 flex items-center justify-center rounded-[6px] hover:bg-matchaLight dads-focus shrink-0"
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
          <p class="whitespace-pre-wrap mt-6 text-sm leading-[1.8] text-matchaText">{{ modalTarget.description }}</p>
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
