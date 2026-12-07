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
  {
    path: '/sub-react/:pathMatch(.*)*',
    component: () => import('@/pages/home'),
    meta: {
      appName: 'sub-react',
    },
  },
  // 兜底处理
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/pages/not-found'),
  },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
