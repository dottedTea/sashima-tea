/** @type {import('tailwindcss').Config} */
export default {
  content: ["./app/**/*.{vue,js,jsx,mjs,ts,tsx}"],
  theme: {
    extend: {
      animation: {
        wave: "spin 8s linear infinite",
      },
      colors: {
        // 和紙・抹茶ベース
        washi: "#F0EAD6",
        washiLight: "#FAF6EC",
        matchaLight: "#DCE4D1",
        wakaba: "#C8DAAA",
        matcha: "#879A6B",
        matchaHover: "#4B6633",
        matchaDisabled: "#A8AEA0",
        matchaText: "#4A5A3A",
        matchaDark: "#2C3820",
        matchaDeep: "#1E2A14",
        matchaDarkest: "#141E0D",
        // DADS リンク・フォーカス
        link: "#1F5943",
        linkHover: "#143D2D",
        linkVisited: "#6B3A5E",
        linkVisitedHover: "#4E2844",
        dadsFocusYellow: "#FFD43D",
        // アクセント・カテゴリー（朱／紫／金／藍／常盤）
        vermilionAccent: "#E06058",
        vermilionDot: "#A83832",
        vermilionDeep: "#7A1F1F",
        vermilionDarkest: "#5E1616",
        purpleAccent: "#9E7EC0",
        purpleDot: "#6B4890",
        purpleDeep: "#5A3B78",
        purpleDarkest: "#452B5E",
        goldAccent: "#DFB955",
        gold: "#C8A84B",
        goldDot: "#9A7420",
        goldBorder: "#7A5B0B",
        goldDarkest: "#5C450E",
        blueAccent: "#5CA4E0",
        blueDeep: "#234B73",
        blueDarkest: "#1C3D5E",
        tealAccent: "#4A9E7D",
        tealDeep: "#1F5943",
        tealDarkest: "#174534",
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
