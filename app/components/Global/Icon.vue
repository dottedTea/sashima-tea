<script setup lang="ts">
const ICON_COLORS: Record<string, string> = {
  black: "#000000",
  white: "#ffffff",
  brown: "#a09b65",
  green: "#4b7121",
  orange: "#ff9933",
  x: "#0F1419",
  youtube: "#ff0033",
  tiktok: "#000000",
  red: "#CA5937",
  purple: "#956996",
  darkBrown: "#5C4843",
  matchaDark: "#2C3820",
  washiLight: "#FAF6EC",
};

type Props = {
  name: string;
  color?: string;
  opacity?: number;
};
const { name, color = "black", opacity = 1 } = defineProps<Props>();

const customize = (
  content: string,
  _name: string,
  _prefix: string,
  _provider: string,
) => {
  const hexColor = ICON_COLORS[color] ?? color;
  return content
    .replace(/stroke="[^"]*"/g, `stroke="${hexColor}"`)
    .replace(/fill="[^"]*"/g, `fill="${hexColor}"`)
    .replace(/opacity="[^"]*"/g, `opacity="${opacity}"`);
};
</script>

<template>
  <Icon :name="name" :customize="customize" />
</template>
