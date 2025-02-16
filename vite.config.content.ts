// content script は inlineDynamicImports を true にしたいが、この設定は複数エントリーポイントに対しては使えないので、別途用意する
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  build: {
    outDir: "dist",
    emptyOutDir: false, // 他のエントリーポイントと同じディレクトリに出力するため、空にしない
    rollupOptions: {
      input: {
        content: "src/content/index.ts",
      },
      output: {
        entryFileNames: "[name].js",
        inlineDynamicImports: true,
        format: "iife",
      },
    },
  },
});
