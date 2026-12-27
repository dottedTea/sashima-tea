const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Noto+Sans+JP:wght@400;500;700&family=Noto+Serif+JP:wght@700&display=swap";

const chatApiUrl =
  (
    globalThis as {
      process?: { env?: Record<string, string | undefined> };
    }
  ).process?.env?.NUXT_PUBLIC_CHAT_API_URL ||
  "https://sashima-tea-chat.dottedtea.workers.dev";
let chatApiOrigin: string | null = null;
if (chatApiUrl) {
  try {
    chatApiOrigin = new URL(chatApiUrl).origin;
  } catch {
    chatApiOrigin = null;
  }
}

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      htmlAttrs: {
        lang: "ja",
      },
      title: "茶芝間ティー | 茨城ご当地VTuber",
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      meta: [
        {
          name: "description",
          content:
            "いばらき観光マイスターの茨城ご当地VTuber「茶芝間ティー」の公式サイト。レトロ風ゲーム実況・茨城ご当地活動・ボードゲームを中心に活動中。",
        },
        {
          property: "og:site_name",
          content: "茶芝間ティー公式サイト",
        },
        {
          property: "og:type",
          content: "website",
        },
        {
          property: "og:locale",
          content: "ja_JP",
        },
        {
          property: "og:image",
          content: "https://dottedtea.me/images/avatar.webp",
        },
        {
          name: "twitter:card",
          content: "summary_large_image",
        },
        {
          name: "twitter:site",
          content: "@dottedTea",
        },
        {
          name: "twitter:creator",
          content: "@dottedTea",
        },
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        { rel: "icon", type: "image/png", href: "/favicon-16x16.png" },
        { rel: "icon", type: "image/png", href: "/favicon-32x32.png" },
        {
          rel: "apple-touch-icon",
          sizes: "180x180",
          type: "image/png",
          href: "/apple-touch-icon.png",
        },
        { rel: "manifest", href: "/site.webmanifest" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        {
          rel: "preconnect",
          href: "https://fonts.gstatic.com",
          crossorigin: "",
        },
        { rel: "preload", as: "style", href: GOOGLE_FONTS_URL },
        {
          rel: "stylesheet",
          href: GOOGLE_FONTS_URL,
          media: "print",
          onload: "this.media='all'",
        },
      ],
      noscript: [
        { innerHTML: `<link rel="stylesheet" href="${GOOGLE_FONTS_URL}">` },
      ],
    },
  },
  compatibilityDate: "2026-12-27",
  future: {
    compatibilityVersion: 5,
  },
  components: [
    {
      path: "~/components",
      pathPrefix: true,
    },
  ],
  devtools: { enabled: true },
  modules: [
    "@nuxtjs/tailwindcss",
    "@nuxt/icon",
    "@nuxt/image",
    "nuxt-security",
    "@nuxtjs/device",
    "nuxt-easy-lightbox",
  ],
  icon: {
    provider: "server",
    customCollections: [
      {
        prefix: "original",
        dir: "./public/icons",
      },
    ],
  },
  runtimeConfig: {
    public: {
      chatApiUrl,
    },
  },
  security: {
    headers: {
      contentSecurityPolicy: {
        "script-src-attr": ["'unsafe-inline'"],
        "connect-src": [
          "'self'",
          "https://*.workers.dev",
          "http://127.0.0.1:8787",
          "http://localhost:8787",
          ...(chatApiOrigin ? [chatApiOrigin] : []),
        ],
      },
    },
  },
  tailwindcss: {
    cssPath: "~/assets/css/tailwind.css",
  },
  typescript: {
    typeCheck: true,
  },
});
