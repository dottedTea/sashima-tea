/** @type {import('tailwindcss').Config} */
export default {
  content: ["./app/**/*.{vue,js,jsx,mjs,ts,tsx}"],
  theme: {
    extend: {
      animation: {
        wave: "spin 8s linear infinite",
      },
      colors: {
        // 既存互換カラー（Icon.vue・サブページ用）
        brown: "#a09b65",
        green: "#4b7121",
        orange: "#ff9933",
        x: "#0F1419",
        youtube: "#ff0033",
        red: "#CA5937",
        purple: "#956996",
        darkBrown: "#5C4843",
        // リニューアル・DADS 参考トークン
        washi: "#F0EAD6",
        washiLight: "#FAF6EC",
        matchaLight: "#DCE4D1",
        matcha: "#879A6B",
        matchaHover: "#4B6633",
        matchaDisabled: "#A8AEA0",
        matchaDark: "#2C3820",
        matchaDeep: "#1E2A14",
        matchaDarkest: "#141E0D",
        matchaText: "#4A5A3A",
        matchaMuted: "#5F664C",
        vermilion: "#C84848",
        vermilionDark: "#A33636",
        vermilionDeep: "#7A1F1F",
        gold: "#C8A84B",
        wakaba: "#C8DAAA",
        link: "#1F5943",
        linkHover: "#143D2D",
        linkVisited: "#6B3A5E",
        linkVisitedHover: "#4E2844",
        dadsFocusYellow: "#FFD43D",
      },
      fontFamily: {
        sans: ["'Noto Sans JP'", "sans-serif"],
        serif: ["'Noto Serif JP'", "serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      width: {
        container: "1280px",
      },
      zIndex: {
        modal: 200,
        menu: 150,
        header: 100,
        panel: 50,
        base: 0,
        background: -1,
      },
    },
  },
  plugins: [],
};
