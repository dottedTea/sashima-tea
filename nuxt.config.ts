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
      ],
    },
  },
  compatibilityDate: "2026-12-27",
  future: {
    compatibilityVersion: 5,
  },
  features: {
    inlineStyles: false,
  },
  experimental: {
    defaults: {
      nuxtLink: {
        prefetchOn: {
          interaction: true,
          visibility: false,
        },
      },
    },
  },
  nitro: {
    preset: "github-pages",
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
    "@nuxt/fonts",
    "@nuxt/icon",
    "@nuxt/image",
    "nuxt-security",
    "@pinia/nuxt",
  ],
  fonts: {
    defaults: {
      weights: [400, 500, 700],
      styles: ["normal"],
    },
    families: [
      {
        name: "Noto Sans JP",
        provider: "google",
        weights: ["400 700"],
        fallbacks: [],
      },
      {
        name: "Noto Serif JP",
        provider: "google",
        weights: [700],
        fallbacks: [],
      },
      { name: "DM Mono", provider: "google", weights: [400, 500] },
    ],
  },
  icon: {
    provider: "none",
    mode: "svg",
    clientBundle: {
      includeCustomCollections: true,
    },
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
        // @nuxt/image が SSR 時に付与する onerror="this.setAttribute('data-error', 1)" のみハッシュで許可
        "script-src-attr": [
          "'unsafe-hashes'",
          "'sha256-bwK6T5wZVTANitXbrTsel7kl/PyCjCd/Dq5Qoz3imjM='",
        ],
        "img-src": ["'self'", "data:", "blob:"],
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
