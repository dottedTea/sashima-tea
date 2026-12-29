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
  disabled?: boolean;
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
  disabled = false,
  ariaPressed,
} = defineProps<Props>();

const SIZE_CLASSES: Record<Size, string> = {
  lg: "min-h-[56px] min-w-[136px] px-6 py-4 text-base rounded-[8px]",
  md: "min-h-[48px] min-w-[96px] px-4 py-3 text-base rounded-[8px]",
  sm: "min-h-[36px] min-w-[80px] px-3 py-2 text-sm rounded-[6px]",
};

const VARIANT_TONE_CLASSES: Record<Variant, Record<Tone, string>> = {
  solid: {
    primary:
      "bg-matchaDark text-washiLight border-2 border-matchaDark hover:bg-matchaHover hover:border-matchaHover hover:text-white active:bg-matchaHover active:border-matchaHover active:text-white disabled:bg-matchaDisabled disabled:border-matchaDisabled disabled:text-washiLight disabled:hover:bg-matchaDisabled disabled:hover:border-matchaDisabled disabled:hover:text-washiLight disabled:active:bg-matchaDisabled disabled:active:border-matchaDisabled disabled:active:text-washiLight disabled:cursor-not-allowed selection:bg-wakaba selection:text-matchaDarkest",
    accent:
      "bg-vermilionDeep text-white border-2 border-vermilionDeep hover:bg-vermilionDarkest selection:bg-wakaba selection:text-matchaDarkest",
    light:
      "bg-washiLight text-matchaDark border-2 border-washiLight hover:bg-white selection:bg-matchaDark selection:text-washiLight",
  },
  outlined: {
    primary:
      "bg-washiLight text-matchaDark border-2 border-matchaDark hover:bg-matchaLight selection:bg-matchaDark selection:text-washiLight",
    accent:
      "bg-washiLight text-vermilionDeep border-2 border-vermilionDeep hover:bg-washi selection:bg-matchaDark selection:text-washiLight",
    light:
      "bg-transparent text-washiLight border-2 border-washiLight/80 hover:bg-white/10",
  },
  text: {
    primary: "bg-transparent text-matchaDark hover:bg-matcha/20",
    accent: "bg-transparent text-vermilionDeep hover:bg-washiLight/60",
    light: "bg-transparent text-washiLight hover:bg-white/10",
  },
};

const buttonClasses = computed(() => [
  "inline-flex items-center justify-center gap-2 font-sans font-bold leading-none tracking-[0.02em] transition-colors duration-150 cursor-pointer dads-focus",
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
    <span v-if="target === '_blank'" class="sr-only">（新しいタブで開く）</span>
  </NuxtLink>
  <button
    v-else
    :type="type"
    :disabled="disabled"
    :aria-pressed="ariaPressed"
    :class="buttonClasses"
  >
    <slot name="lead" />
    <slot />
    <slot name="tail" />
  </button>
</template>
