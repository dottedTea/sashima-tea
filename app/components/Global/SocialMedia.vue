<script setup lang="ts">
import { EXTERNAL_URL } from "@/constants";

const SNS_LINKS = [
  { label: "X", href: EXTERNAL_URL.X, icon: "original:x", color: "x" },
  {
    label: "YouTube",
    href: EXTERNAL_URL.YOUTUBE,
    icon: "original:youtube",
    color: "youtube",
  },
] as const;
</script>

<template>
  <div class="flex justify-center gap-8 md:gap-12">
    <UiDiamondIconButton
      v-for="sns in SNS_LINKS"
      :key="sns.label"
      :href="sns.href"
      :label="sns.label"
    >
      <GlobalIcon :name="sns.icon" :color="sns.color" class="w-5 h-5" />
    </UiDiamondIconButton>
  </div>
</template>
