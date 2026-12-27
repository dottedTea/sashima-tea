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
    matcha: "bg-[#FAF6EC] border-[#879A6B] text-[#2C3820]",
    vermilion: "bg-[#FAF6EC] border-[#7A1F1F] text-[#7A1F1F]",
    gold: "bg-[#FAF6EC] border-[#7A5B0B] text-[#5C450E]",
    blue: "bg-[#FAF6EC] border-[#234B73] text-[#1C3D5E]",
    purple: "bg-[#FAF6EC] border-[#5A3B78] text-[#452B5E]",
    teal: "bg-[#FAF6EC] border-[#1F5943] text-[#174534]",
    neutral: "bg-[#FAF6EC] border-[#2C3820] text-[#1E2A14]",
  },
  filled: {
    matcha: "bg-[#2C3820] border-[#2C3820] text-[#FAF6EC]",
    vermilion: "bg-[#7A1F1F] border-[#7A1F1F] text-white",
    gold: "bg-[#C8A84B] border-[#C8A84B] text-[#141E0D]",
    blue: "bg-[#234B73] border-[#234B73] text-white",
    purple: "bg-[#5A3B78] border-[#5A3B78] text-white",
    teal: "bg-[#1F5943] border-[#1F5943] text-white",
    neutral: "bg-[#2C3820] border-[#2C3820] text-[#FAF6EC]",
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
