<script setup lang="ts">
// SVG の stroke/fill 書き換え用プリセット（外部ブランドカラー等のため Tailwind トークンとは別管理）
const ICON_COLORS: Record<string, string> = {
  black: "#000000",
  white: "#ffffff",
  x: "#0F1419",
  youtube: "#ff0033",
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
