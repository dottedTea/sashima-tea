<script setup lang="ts">
import { INTERNAL_URL } from "@/constants";

type Props = {
  error?: {
    statusCode: number;
  };
};
const { error } = defineProps<Props>();
</script>

<template>
  <NuxtLayout>
    <main class="w-full max-w-6xl mx-auto px-6 py-20">
      <div class="mb-6">
        <h1 class="font-serif font-bold text-3xl sm:text-4xl text-matchaDark">
          {{ error?.statusCode === 404 ? 'お探しのページはございません。' : 'エラーが発生しました。' }}
        </h1>
        <p v-if="error?.statusCode" class="mt-2 font-mono text-sm text-matchaText">
          エラーコード：{{ error.statusCode }}
        </p>
      </div>
      <p class="text-sm sm:text-base leading-[1.8] text-matchaText mb-8">
        URLをご確認のうえ、トップページへお戻りください。
      </p>
      <UiButton :href="INTERNAL_URL.TOP" variant="solid" tone="primary" size="md">
        TOPに戻る
      </UiButton>
    </main>
  </NuxtLayout>
</template>
