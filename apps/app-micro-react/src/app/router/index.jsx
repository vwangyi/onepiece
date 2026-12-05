import {
  Navigate,
  createBrowserRouter,
  createMemoryRouter,
} from 'react-router-dom';

// export function createFinanceRouter() {
//   return createBrowserRouter(routes);
// }

export function createFinanceRouter(options = {}) {
  const { memory = false, initialPath = defaultFinancePath } = options;

  // 如果是qiankun环境
  if (memory) {
    return createMemoryRouter(router, {
      initialEntries: [initialPath],
    });
  }
  // 如果是独自运行环境
  return createBrowserRouter(routes);
}
