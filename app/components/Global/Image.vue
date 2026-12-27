<script setup lang="ts">
import type { ConfiguredImageProviders } from "@nuxt/image";

/**
 * NuxtImgのProps型
 * @see https://image.nuxt.com/usage/nuxt-img
 */
type Props = {
  src: string;
  width?: string | number;
  height?: string | number;
  alt?: string;
  sizes?: string;
  densities?: string;
  placeholder?:
    | string
    | boolean
    | number
    | [w: number, h: number, q?: number, b?: number];
  placeholderClass?: string;
  provider?: keyof ConfiguredImageProviders;
  preset?: string;
  format?: string;
  quality?: string | number;
  fit?: "cover" | "contain" | "fill" | "inside" | "outside";
  preload?: boolean | { fetchPriority: "high" | "low" | "auto" };
  loading?: "lazy" | "eager";
  fetchpriority?: "high" | "low" | "auto";
  decoding?: "async" | "sync" | "auto";
  nonce?: string;
  onLoad?: () => void;
};

const {
  src,
  width,
  height,
  alt,
  sizes,
  densities,
  placeholder,
  placeholderClass,
  provider,
  preset,
  format = "webp",
  quality,
  fit = "cover",
  preload,
  loading,
  fetchpriority,
  decoding,
  nonce,
  onLoad,
} = defineProps<Props>();
</script>

<template>
  <NuxtImg
    :src="src"
    :width="width"
    :height="height"
    :alt="alt"
    :sizes="sizes"
    :densities="densities"
    :placeholder="placeholder"
    :placeholder-class="placeholderClass"
    :provider="provider"
    :preset="preset"
    :format="format"
    :quality="quality"
    :fit="fit"
    :preload="preload"
    :loading="loading"
    :fetchpriority="fetchpriority"
    :decoding="decoding"
    :nonce="nonce"
    @load="onLoad"
  />
</template>
