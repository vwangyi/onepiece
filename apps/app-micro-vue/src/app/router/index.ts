import { createRouter, createWebHistory } from 'vue-router';
// import { ImageProcessPage } from '@/widgets/image-process';
import type { RouteRecordRaw } from 'vue-router';

export const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/list' },
  { path: '/list', name: 'Search', component: () => import('@/pages/search') },
  { path: '/render', component: () => import('@/pages/render') },
  { path: '/teller', component: () => import('@/pages/teller') },
  { path: '/links', name: 'Links', component: () => import('@/pages/links') },
  { path: '/tasks', name: 'ToDo', component: () => import('@/pages/todo') },
  { path: '/admin', name: 'Admin', component: () => import('@/pages/admin') },
  { path: '/video', name: 'Video', component: () => import('@/pages/video') },
  { path: '/:pathMatch(.*)*', component: () => import('@/pages/not-found') },
];
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export function createSubVueRouter(history = createWebHistory('/sub-vue')) {
  return createRouter({
    history,
    routes,
  });
}

export default router;
