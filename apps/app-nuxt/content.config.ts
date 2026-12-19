import { defineContentConfig, defineCollection } from '@nuxt/content';

// 显式声明类型，避免 TS2742/TS2883：defineContentConfig 的推导类型引用了 c12 的非直接依赖类型
const config: ReturnType<typeof defineContentConfig> = defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: '**',
    }),
  },
});

export default config;
