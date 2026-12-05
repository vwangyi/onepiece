import {
  createBrowserRouter,
  createMemoryRouter,
  redirect,
} from 'react-router-dom';
import { SUB_APP_BASE } from '@/app/config';

/**
 * react-router 的懒加载：lazy 返回的是路由配置对象，
 * 需要把模块导出包装成 Component，路由表里就不再静态引入任何组件
 */
const lazyComponent =
  (loader, exportName = 'default') =>
  async () => ({
    Component: (await loader())[exportName],
  });

export const routes = [
  {
    // 根布局路由：没有 path，只负责全局能力（地址栏同步），不套任何页面 UI
    lazy: lazyComponent(() => import('@/app/providers'), 'RootLayout'),
    children: [
      {
        path: '/empty-view',
        lazy: lazyComponent(() => import('@/pages/empty-view')),
      },
      {
        // 布局路由：App 负责导航 + <Outlet />，子页面渲染在 Outlet 里
        path: '/',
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
    ],
  },
];

/**
 * 创建子应用自己的路由实例
 * - qiankun 环境：history 由主应用掌控，子应用用内存路由，避免两边抢同一个浏览器 history
 * - 独立运行：用浏览器路由，地址栏和刷新都正常工作
 */
export function createAppRouter({ memory = false, initialPath = '/' } = {}) {
  if (memory) {
    return createMemoryRouter(routes, {
      basename: SUB_APP_BASE,
      initialEntries: [initialPath],
    });
  }

  return createBrowserRouter(routes, { basename: '/' });
}
