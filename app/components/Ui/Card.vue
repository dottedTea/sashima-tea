<script setup lang="ts">
/**
 * デジタル庁デザインシステム（DADS v2.18.5）の Card を参考にしたカードコンテナ
 */
type Props = {
  accentBorder?: string;
};

const { accentBorder = "border-[#879A6B]/70" } = defineProps<Props>();
</script>

<template>
  <article
    class="bg-[#FAF6EC] border-2 shadow-sm rounded-[8px] overflow-hidden flex flex-col selection-light"
    :class="accentBorder"
  >
    <slot name="media" />
    <div class="flex flex-col flex-1 gap-4 p-6">
      <div v-if="$slots.header">
        <slot name="header" />
      </div>
      <div class="flex-1 text-[#2C3820] leading-[1.7] tracking-[0.02em]">
        <slot />
      </div>
      <div v-if="$slots.footer" class="mt-auto pt-2">
        <slot name="footer" />
      </div>
    </div>
  </article>
</template>
