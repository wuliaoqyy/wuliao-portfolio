import { defineConfig } from "vite";
export default defineConfig({
  // 本地开发用根路径，部署到 GitHub Pages 时自动带仓库名前缀
  base: process.env.GITHUB_ACTIONS ? "/wuliao-portfolio/" : "/",
  server: { watch: { ignored: ["**/analysis/**"] } },
  build: { rollupOptions: { output: { manualChunks: { three: ["three"] } } } },
});