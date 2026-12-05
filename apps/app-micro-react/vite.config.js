import { fileURLToPath, URL } from 'node:url';
import { qiankun } from '@qiankunjs/bundler-plugin/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), qiankun()],
  resolve: {
    alias: {
      // @ 指向 src，和 app-micro-vue 保持一致
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 7101,
    strictPort: true, // 固定端口，避免主应用加载地址失效
  },
});
