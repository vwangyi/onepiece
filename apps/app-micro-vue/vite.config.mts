import { fileURLToPath, URL } from 'node:url';
import path from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import type { UserConfig, ConfigEnv, Plugin } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import vueDevTools from 'vite-plugin-vue-devtools';
import pkg from './package.json' with { type: 'json' };

const cwd = process.cwd();

export default defineConfig(({ mode }: ConfigEnv): UserConfig => {
  const NODE_ENV = mode || 'development';
  const env = loadEnv(NODE_ENV, cwd, '');
  const isDev = NODE_ENV === 'development';
  const isProd = NODE_ENV === 'production';
  const IS_DROP_CONSOLE = env.DROP_CONSOLE === 'true';
  const VERSION = isProd ? pkg.version : env.VERSION;

  return {
    esbuild: {
      // 用于移除函数调用，如 console.log
      pure: IS_DROP_CONSOLE ? ['console.log'] : [],
      // 用于移除语句，如 debugger
      drop: IS_DROP_CONSOLE ? ['debugger'] : [],
    },
    define: {
      __APP_BUILD_TOOLS__: JSON.stringify('vite'),
      __APP_NODE_ENV__: JSON.stringify(NODE_ENV),
      __APP_PORT__: JSON.stringify(env.PORT),
      __APP_VERSION__: JSON.stringify(VERSION),
      __APP_NAME__: JSON.stringify(pkg.name),

      __VUE_OPTIONS_API__: true, // Vue3是否支持 Options API
      __VUE_PROD_DEVTOOLS__: false, // Vue3生产环境是否启用 DevTools Vue 调试工具
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false, // 生产环境水合失败时 是否显示详细信息
    },
    resolve: {
      extensions: ['.vue', '.ts', '.jsx', '.tsx', '.js', '.mjs', '.json'],
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
        '~': fileURLToPath(new URL('./src/views/DemoView', import.meta.url)),
      },
    },
    plugins: [vue(), vueJsx(), false ? vueDevTools() : false].filter(Boolean),
    worker: {
      // 必须用 ES module 格式的 Worker。
      // 原因：图像处理 Worker 里通过 `?url` 动态引入 OpenCV（12MB 的 UMD 文件），
      // 这会让 Worker 入口产生代码分割，而 Vite 默认的 iife 格式不支持分割。
      format: 'es',
    },
    server: {
      port: Number(env.PORT),
      open: env.OPEN === 'true',
      proxy: {
        '/api': {
          target: String(env.BASE_URL), // 后端 NestJS 默认端口
          changeOrigin: true,
          rewrite: path => path.replace(/^\/api/, ''),
        },
        // /socket.io这个key值是socket.io这个库决定的
        '/socket.io': {
          target: String(env.BASE_URL),
          changeOrigin: true,
          ws: true, // 关键：支持 WebSocket 升级
        },
      },
    },
  };
});
