import { createRouter, createWebHistory } from 'vue-router';
import { HomePage } from '@/pages/home';
import { ImageProcessPage } from '@/widgets/image-process';
import type { RouteRecordRaw } from 'vue-router';

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/list',
  },
  {
    path: '/list',
    name: 'Search',
    component: () => import('@/pages/search'),
  },
  {
    path: '/links',
    name: 'Links',
    component: () => import('@/pages/links'),
  },
  {
    path: '/tasks',
    name: 'ToDo',
    component: () => import('@/pages/todo'),
  },
  {
    path: '/admin',
    name: 'AdminPage',
    component: () => import('@/pages/admin'),
  },
  {
    path: '/video',
    name: 'Video',
    component: () => import('@/pages/video'),
  },
  {
    path: '/:pathMatch(.*)*',
    name: '404',
    component: () => import('@/pages/not-found'),
  },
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
