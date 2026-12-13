import { createElement } from 'react';
import { createBrowserRouter, redirect } from 'react-router-dom';
import { SUB_APP_BASE } from '@/app/config';

/**
 * react-router 的懒加载：lazy 返回的是路由配置对象，
 * 需要把模块导出包装成 Component，路由表里就不再静态引入任何组件
 */
const lazyComponent = loader => async () => ({
  Component: (await loader()).default,
});

// 首次进入时路由懒加载的占位（不给的话 react-router 会警告没有 HydrateFallback）
const hydrateFallbackElement = createElement('div', null, '加载中…');

export const routes = [
  {
    // 一级路由：不套 App 布局（没有导航），整页渲染
    path: '/empty-view',
    hydrateFallbackElement,
    lazy: lazyComponent(() => import('@/pages/empty-view')),
  },
  {
    // 布局路由：App 负责导航 + <Outlet />，子页面渲染在 Outlet 里
    path: '/',
    hydrateFallbackElement,
    lazy: lazyComponent(() => import('@/app')),
    children: [
      // /sub-react 进来直接重定向到列表页（loader 重定向，不用额外引入组件）
      { index: true, loader: () => redirect('list') },
      {
        path: 'list',
        lazy: lazyComponent(() => import('@/pages/list')),
      },
      {
        path: 'detail/:id',
        lazy: lazyComponent(() => import('@/pages/detail')),
      },
      {
        path: '*',
        lazy: lazyComponent(() => import('@/pages/not-found')),
      },
    ],
  },
];

/**
 * 统一用浏览器 history + basename：
 * - qiankun 环境：basename 用主应用分配的 activeRule 前缀 /sub-react，
 *   地址栏由子应用自己维护，刷新 / 前进后退都正常
 * - 独立运行：basename 用根路径
 */
export function createAppRouter() {
  const basename = window.__POWERED_BY_QIANKUN__ ? SUB_APP_BASE : '/';

  return createBrowserRouter(routes, { basename });
}
