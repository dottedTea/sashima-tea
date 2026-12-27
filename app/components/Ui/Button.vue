<script setup lang="ts">
/**
 * デジタル庁デザインシステム（DADS v2.18.5）の Button を参考にした共通ボタン
 * - 明確なサイズ（最小タップ領域）・太字・letter-spacing
 * - キーボードフォーカス時は .dads-focus（黄＋黒リング）を表示
 */
type Variant = "solid" | "outlined" | "text";
type Size = "sm" | "md" | "lg";
type Tone = "primary" | "accent" | "light";

type Props = {
  href?: string;
  target?: "_blank" | "_self";
  variant?: Variant;
  size?: Size;
  tone?: Tone;
  block?: boolean;
  type?: "button" | "submit" | "reset";
  ariaPressed?: boolean;
};

const {
  href,
  target,
  variant = "solid",
  size = "md",
  tone = "primary",
  block = false,
  type = "button",
  ariaPressed,
} = defineProps<Props>();

const SIZE_CLASSES: Record<Size, string> = {
  lg: "min-h-[56px] min-w-[136px] px-5 py-4 text-base rounded-[8px]",
  md: "min-h-[48px] min-w-[96px] px-4 py-3 text-base rounded-[8px]",
  sm: "min-h-[36px] min-w-[80px] px-3 py-2 text-sm rounded-[6px]",
};

const VARIANT_TONE_CLASSES: Record<Variant, Record<Tone, string>> = {
  solid: {
    primary:
      "bg-[#2C3820] text-[#FAF6EC] border-2 border-[#2C3820] hover:bg-[#1E2A14] hover:text-white",
    accent:
      "bg-[#7A1F1F] text-white border-2 border-[#7A1F1F] hover:bg-[#5E1616]",
    light:
      "bg-[#FAF6EC] text-[#2C3820] border-2 border-[#FAF6EC] hover:bg-white",
  },
  outlined: {
    primary:
      "bg-[#FAF6EC] text-[#2C3820] border-2 border-[#2C3820] hover:bg-[#DCE4D1]",
    accent:
      "bg-[#FAF6EC] text-[#7A1F1F] border-2 border-[#7A1F1F] hover:bg-[#F0EAD6]",
    light:
      "bg-transparent text-[#FAF6EC] border-2 border-[#FAF6EC]/80 hover:bg-white/10",
  },
  text: {
    primary: "bg-transparent text-[#2C3820] hover:bg-[#879A6B]/20",
    accent: "bg-transparent text-[#7A1F1F] hover:bg-[#FAF6EC]/60",
    light: "bg-transparent text-[#FAF6EC] hover:bg-white/10",
  },
};

const buttonClasses = computed(() => [
  "inline-flex items-center justify-center gap-1.5 font-sans font-bold leading-none tracking-[0.02em] transition-colors duration-150 cursor-pointer dads-focus",
  SIZE_CLASSES[size],
  VARIANT_TONE_CLASSES[variant][tone],
  block ? "w-full" : "",
]);
</script>

<template>
  <NuxtLink
    v-if="href"
    :to="href"
    :target="target"
    :rel="target === '_blank' ? 'noopener noreferrer' : undefined"
    :class="buttonClasses"
  >
    <slot name="lead" />
    <slot />
    <slot name="tail" />
  </NuxtLink>
  <button
    v-else
    :type="type"
    :aria-pressed="ariaPressed"
    :class="buttonClasses"
  >
    <slot name="lead" />
    <slot />
    <slot name="tail" />
  </button>
</template>
