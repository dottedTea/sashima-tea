<script setup lang="ts">
import type { ChipTone } from "@/constants";

/**
 * デジタル庁デザインシステム（DADS v2.18.5）の Chip Label を参考にしたラベル
 */
type Props = {
  variant?: "outlined" | "filled";
  tone?: ChipTone;
  size?: "sm" | "md";
};

const {
  variant = "outlined",
  tone = "matcha",
  size = "sm",
} = defineProps<Props>();

const SIZE_CLASSES = {
  sm: "min-h-[28px] px-2 py-1 text-xs",
  md: "min-h-[32px] px-3 py-1 text-sm",
} as const;

const COLOR_CLASSES: Record<"outlined" | "filled", Record<ChipTone, string>> = {
  outlined: {
    matcha: "bg-washiLight border-matcha text-matchaDark",
    vermilion: "bg-washiLight border-vermilionDeep text-vermilionDeep",
    gold: "bg-washiLight border-goldBorder text-goldDarkest",
    blue: "bg-washiLight border-blueDeep text-blueDarkest",
    purple: "bg-washiLight border-purpleDeep text-purpleDarkest",
    teal: "bg-washiLight border-tealDeep text-tealDarkest",
    neutral: "bg-washiLight border-matchaDark text-matchaDeep",
  },
  filled: {
    matcha: "bg-matchaDark border-matchaDark text-washiLight",
    vermilion: "bg-vermilionDeep border-vermilionDeep text-white",
    gold: "bg-gold border-gold text-matchaDarkest",
    blue: "bg-blueDeep border-blueDeep text-white",
    purple: "bg-purpleDeep border-purpleDeep text-white",
    teal: "bg-tealDeep border-tealDeep text-white",
    neutral: "bg-matchaDark border-matchaDark text-washiLight",
  },
};
</script>

<template>
  <span
    class="inline-flex items-center gap-1 rounded-[8px] border leading-none tracking-[0.02em] font-medium shrink-0"
    :class="[SIZE_CLASSES[size], COLOR_CLASSES[variant][tone]]"
  >
    <slot />
  </span>
</template>
