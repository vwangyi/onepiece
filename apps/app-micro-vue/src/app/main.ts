import './public-path';
import { createApp } from 'vue';
import type { Plugin, App as AppType } from 'vue';
import {
  createMemoryHistory,
  createWebHashHistory,
  createWebHistory,
} from 'vue-router';
import { createSubVueRouter } from './router';
import { createPinia } from 'pinia';
import App from './App';
import Antd from 'ant-design-vue';
import './styles/index.css';
import './iconfont/iconfont.css';
import { VueQueryPlugin } from '@tanstack/vue-query';
import directives from '@/shared/directives';

let app: AppType | null = null;
let router = null;
let mountNode = null;

// 微应用自定义的业务 props（如果有主应用传参就加在这里）
type CustomProps = Record<string, unknown>;

// mount 收到的完整 props：业务 props + qiankun 注入的 container
type QiankunMountProps = CustomProps & { container: HTMLElement };

// render 的参数：独立运行时没有 props，所以整体可选，container 也可选
type RenderProps = CustomProps & { container?: HTMLElement };

async function render(props?: RenderProps) {
  if (props?.container) {
    mountNode = props.container.querySelector('#app');
  } else {
    mountNode = document.querySelector('#app');
  }
  if (!mountNode) {
    throw new Error('[app-micro-vue] 挂载容器 #app 不存在');
  }
  // -=========================== 解决路由 -==================
  const history = window.__POWERED_BY_QIANKUN__
    ? createMemoryHistory()
    : createWebHashHistory();
  // router = createSubVueRouter(createWebHistory('/sub-vue'));
  router = createSubVueRouter(history);
  if (window.__POWERED_BY_QIANKUN__) {
    router.push(window.location.pathname || '/order/list');
  }
  // -=========================== 解决路由 -==================
  router.afterEach(() => (document.title = `子应用`));
  app = createApp(App);
  app.use(router);
  app.use(directives);
  app.use(createPinia());
  app.use(VueQueryPlugin);
  app.use(Antd as unknown as Plugin);
  await router.isReady();
  app.mount(mountNode);
}

// 独自运行兜底
if (!window.__POWERED_BY_QIANKUN__) {
  void render();
}

export async function bootstrap() {
  console.info('[app-micro-vue] bootstrap');
}

export async function mount(props: QiankunMountProps) {
  await render(props);
}

export async function unmount() {
  app?.unmount();
  app = null;
  router = null;
  mountNode = null;
}
