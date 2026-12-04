import { createWebHistory, createRouter } from 'vue-router';

const routes = [
  { path: '/', component: () => import('@/pages/home') },
  {
    path: '/sub-vue/:pathMatch(.*)*',
    component: () => import('@/pages/home'),
    meta: {
      appName: 'sub-vue',
    },
  },
  // 兜底处理
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
