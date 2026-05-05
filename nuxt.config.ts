/* oxlint-disable no-console */
import { existsSync } from "node:fs";
import { resolve } from "node:path";

// Resolve wedding config: use local file if it exists, fall back to example.
// This mirrors the .env / .env.example pattern.
const weddingConfigPath = existsSync(resolve("./app/wedding.config.ts"))
  ? resolve("./app/wedding.config.ts")
  : resolve("./app/wedding.config.example.ts");

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  typescript: {
    // Customize app/server TypeScript config
    tsConfig: {
      compilerOptions: {
        strict: true,
        noUncheckedIndexedAccess: false, // Too noisy
      },
    },
  },
  compatibilityDate: "2025-03-30",
  alias: {
    "~/wedding.config": weddingConfigPath,
  },
  debug: false,
  devtools: { enabled: true },
  ssr: false,
  fonts: {
    defaults: {
      weights: ["300", "400"],
    },
  },
  icon: {
    provider: "server",
    aliases: {},
    mode: "svg",
    clientBundle: {
      scan: {
        globInclude: ["app/**/*.vue", "app/**/*.ts"],
        globExclude: ["node_modules", ".nuxt", ".pnpm-store"],
      },
      includeCustomCollections: false,
    },
    serverBundle: {
      collections: ["lucide"],
    },
  },
  imports: {
    presets: [
      {
        from: "nitropack",
        imports: [{ name: "InternalApi", type: true, as: "ApiResponse" }],
      },
    ],
  },
  modules: [
    "@nuxt/eslint",
    "@pinia/nuxt",
    "@vueuse/nuxt",
    "nuxt-security",
    "@nuxt/ui",
  ],
  nitro: {
    esbuild: {
      options: {
        target: "esnext", // Enable top-level await
      },
    },
    experimental: {
      asyncContext: true,
      tasks: true,
    },
  },
  runtimeConfig: {
    adminUsername: process.env.ADMIN_USERNAME,
    adminPassword: process.env.ADMIN_PASSWORD,
    adminJwtSecret: process.env.ADMIN_JWT_SECRET,
    contactPhoneNumber: process.env.CONTACT_PHONE_NUMBER,
    contactEmail: process.env.CONTACT_EMAIL,
    galleryCode: process.env.GALLERY_CODE,
    galleryHdDownloadUrl: process.env.GALLERY_HD_DOWNLOAD_URL,
    galleryZipPassword: process.env.GALLERY_ZIP_PASSWORD,
    public: {
      ENV: "production",
    },
  },
  security: {
    headers: {
      crossOriginEmbedderPolicy: false,
      xDNSPrefetchControl: false,
      contentSecurityPolicy: false,
      permissionsPolicy: {
        microphone: ["self"],
      },
    },
    rateLimiter: {
      tokensPerInterval: 100,
      interval: 30000,
      headers: true,
    },
    xssValidator: false, // Resource intensive
    corsHandler: {
      origin: "*",
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    },
    removeLoggers: false,
  },
  css: ["~/assets/main.css"],
  vite: {
    server: { allowedHosts: ["localhost", ".ngrok-free.app"] },
    optimizeDeps: {
      include: [
        // Prevents repeated page reloads in dev mode caused by deps optimization
        "zod",
        "@nuxt/ui/locale",
        "js-confetti",
        "@fancyapps/ui/dist/fancybox/",
      ],
    },
  },
});
