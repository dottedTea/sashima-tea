<script setup lang="ts">
/**
 * デジタル庁デザインシステム（DADS v2.18.5）の Card を参考にしたカードコンテナ
 */
type Props = {
  accentBorder?: string;
};

const { accentBorder = "border-matchaDeep/35" } = defineProps<Props>();
</script>

<template>
  <article
    class="bg-washiLight border-2 shadow-sm rounded-[8px] overflow-hidden flex flex-col"
    :class="accentBorder"
  >
    <slot name="media" />
    <div class="flex flex-col flex-1 gap-4 px-6 py-5">
      <div v-if="$slots.header">
        <slot name="header" />
      </div>
      <div class="flex-1 text-matchaDark leading-[1.7] tracking-[0.02em]">
        <slot />
      </div>
      <div v-if="$slots.footer" class="mt-auto pt-2">
        <slot name="footer" />
      </div>
    </div>
  </article>
</template>
