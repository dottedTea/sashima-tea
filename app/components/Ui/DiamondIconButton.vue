<script setup lang="ts">
/**
 * 菱形（正菱形）アイコンボタン（DADS 8px ベース・最小タップ領域 56x56px）
 */
type Props = {
  href: string;
  label: string;
  target?: "_blank" | "_self";
};

const { href, label, target = "_blank" } = defineProps<Props>();
</script>

<template>
  <NuxtLink
    :to="href"
    :target="target"
    :rel="target === '_blank' ? 'noopener noreferrer' : undefined"
    :aria-label="target === '_blank' ? `${label}（新しいタブで開く）` : label"
    :title="label"
    class="group inline-flex items-center justify-center w-14 h-14 dads-focus rounded-[8px]"
  >
    <span
      class="flex items-center justify-center w-9 h-9 rotate-45 rounded-[4px] bg-washiLight border-2 border-matchaDark/40 shadow-sm transition-[background-color,border-color,transform,box-shadow] duration-200 motion-reduce:transition-colors group-hover:border-matchaDark group-hover:bg-white group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-y-0 group-hover:shadow"
    >
      <span class="-rotate-45 flex items-center justify-center">
        <slot />
      </span>
    </span>
  </NuxtLink>
</template>
