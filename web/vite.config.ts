import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  root: "web",
  plugins: [react()],
  server: { fs: { allow: [".."] }, proxy: { "/chain": { target: "https://api-testnet.qore.host", changeOrigin: true, rewrite: (p) => p.replace(/^\/chain/, "") } } },
  build: { outDir: "../dist", emptyOutDir: true },
});
