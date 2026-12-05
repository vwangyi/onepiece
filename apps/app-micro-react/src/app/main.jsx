import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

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
  root = createRoot(mountNode);
  root.render(
    <StrictMode>
      <App {...props} />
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
