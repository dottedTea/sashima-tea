<script setup lang="ts">
/**
 * NuxtImgの共通ラッパー（デフォルト format="webp" / fit="cover"）
 */
type Props = {
  src: string;
  width?: string | number;
  height?: string | number;
  alt?: string;
  format?: string;
  fit?: "cover" | "contain" | "fill" | "inside" | "outside";
  preload?: boolean | { fetchPriority: "high" | "low" | "auto" };
  loading?: "lazy" | "eager";
  fetchpriority?: "high" | "low" | "auto";
  decoding?: "async" | "sync" | "auto";
};

const { format = "webp", fit = "cover", ...imgProps } = defineProps<Props>();
</script>

<template>
  <NuxtImg :format="format" :fit="fit" v-bind="imgProps" />
</template>
