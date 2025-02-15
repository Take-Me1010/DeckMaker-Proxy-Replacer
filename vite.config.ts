import { crx } from "@crxjs/vite-plugin";
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import react from "@vitejs/plugin-react";
import { defineConfig, PluginOption } from "vite";
import { viteStaticCopy } from "vite-plugin-static-copy";

import devManifest from "./manifest.dev.json";

const plugins = (command: "build" | "serve"): PluginOption[] => {
  const commons = [react(), vanillaExtractPlugin()];

  if (command === "build") {
    return [
      ...commons,
      viteStaticCopy({
        targets: [
          { src: "manifest.json", dest: "." }, // dest は dist 配下から見たパス
        ],
        structured: false,
        silent: false,
        watch: {
          reloadPageOnChange: true,
        },
      }),
    ];
  }

  if (command === "serve") {
    return [
      ...commons,
      crx({
        manifest: devManifest,
      }),
    ];
  }

  return commons;
};

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  plugins: plugins(command),
  server: {
    port: 30000,
    strictPort: true,
    hmr: {
      port: 30000,
    },
  },
  build: {
    emptyOutDir: true,
    outDir: "dist",
    rollupOptions:
      command === "build"
        ? {
            input: {
              content: devManifest.content_scripts[0].js[0],
              options: devManifest.options_page,
            },
            output: {
              entryFileNames: "[name].js",
              chunkFileNames: "chunks/[name]-[hash].js",
              assetFileNames: "assets/[name]-[hash][extname]",
            },
          }
        : undefined,
  },
}));
