<script setup lang="ts">
import { SNS_LINKS } from "@/constants";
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
