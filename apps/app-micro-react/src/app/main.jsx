import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { createAppRouter } from '@/app/router';

let root = null;

/** 独自运行时挂到 #root，qiankun 环境下挂到主应用注入的 container 里的 #root */
function getMountNode(container) {
  return container
    ? container.querySelector('#root')
    : document.getElementById('root');
}

function render(props = {}) {
  const mountNode = getMountNode(props.container);
  if (!mountNode) {
    throw new Error('[app-micro-react] 挂载容器 #root 不存在');
  }

  // 路由统一用 browser history + basename（qiankun 下 basename 是 /sub-react）
  const router = createAppRouter();

  root = createRoot(mountNode);
  root.render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
}

// 独自运行兜底：qiankun 环境下由主应用调用 mount，这里不能自动挂载
if (!window.__POWERED_BY_QIANKUN__) {
  render();
}

export async function bootstrap() {
  console.info('[app-micro-react] bootstrap');
}

export async function mount(props) {
  render(props);
}

export async function unmount() {
  root?.unmount();
  root = null;
}
