import { crx, defineManifest } from "@crxjs/vite-plugin";
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import react from "@vitejs/plugin-react";
import { defineConfig, UserConfig } from "vite";
import { viteStaticCopy } from "vite-plugin-static-copy";

import prodManifest from "./manifest.prod.json";

const PORT = 30000;

const devManifest = defineManifest({
  ...prodManifest,
  name: `${prodManifest.name} (dev)`,
  host_permissions: [`http://localhost:${PORT}/*`],
  // js を ts に変更
  content_scripts: [
    {
      js: ["src/content/index.ts"],
      matches: ["https://deck-maker.com/dm/decks/new/", "https://deck-maker.com/dm/decks/*/edit/"],
    },
  ],
});

const videDevConfig: UserConfig = {
  plugins: [react(), vanillaExtractPlugin(), crx({ manifest: devManifest })],
  server: {
    port: PORT,
    strictPort: true,
    hmr: {
      port: PORT,
    },
  },
  // ref: https://www.masaakiota.net/2025/02/02/%E3%80%90crxjs-vite-plugin%E3%80%91cors%E3%80%81websocket%E3%80%81%E8%AB%B8%E3%80%85%E3%82%A8%E3%83%A9%E3%83%BC/
  legacy: {
    skipWebSocketTokenCheck: true,
  },
  build: {
    emptyOutDir: true,
    outDir: "dist-dev",
  },
};

const viteBuildConfig: UserConfig = {
  plugins: [
    react(),
    vanillaExtractPlugin(),
    viteStaticCopy({
      targets: [
        {
          src: "manifest.prod.json",
          dest: ".", // NOTE: dest は dist 配下から見たパス。
          rename: "manifest.json",
        },
      ],
      structured: false,
      silent: false,
      watch: {
        reloadPageOnChange: true,
      },
    }),
  ],
  // content.ts は vite.config.content.ts でビルドする
  build: {
    emptyOutDir: true,
    outDir: "dist",
    rollupOptions: {
      input: {
        popup: prodManifest.action.default_popup,
        options: prodManifest.options_page,
      },
      output: {
        entryFileNames: "[name].js",
        chunkFileNames: "chunks/[name]-[hash].js",
        assetFileNames: "assets/[name]-[hash][extname]",
      },
    },
  },
};

// https://vite.dev/config/
export default defineConfig(({ command }) => {
  if (command === "serve") {
    return videDevConfig;
  }

  return viteBuildConfig;
});
