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

const { variant = "outlined", tone = "matcha", size = "sm" } =
  defineProps<Props>();

const SIZE_CLASSES = {
  sm: "min-h-[28px] px-2 py-1 text-xs",
  md: "min-h-[32px] px-2.5 py-1 text-sm",
} as const;

const COLOR_CLASSES: Record<"outlined" | "filled", Record<ChipTone, string>> = {
  outlined: {
    matcha: "bg-washiLight border-matchaDeep text-matchaDeep",
    vermilion: "bg-washiLight border-vermilionDeep text-vermilionDeep",
    gold: "bg-washiLight border-[#7A5B0B] text-[#5C450E]",
    blue: "bg-washiLight border-[#234B73] text-[#1C3D5E]",
    purple: "bg-washiLight border-[#5A3B78] text-[#452B5E]",
    teal: "bg-washiLight border-[#1F5943] text-[#174534]",
    neutral: "bg-washiLight border-matchaDark text-matchaDeep",
  },
  filled: {
    matcha: "bg-matchaDeep border-matchaDeep text-washiLight",
    vermilion: "bg-vermilionDeep border-vermilionDeep text-white",
    gold: "bg-gold border-gold text-matchaDarkest",
    blue: "bg-[#234B73] border-[#234B73] text-white",
    purple: "bg-[#5A3B78] border-[#5A3B78] text-white",
    teal: "bg-[#1F5943] border-[#1F5943] text-white",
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
