import { registerMicroApps, start } from 'qiankun';
import { manifest } from './manifest';

let started = false; // 是否启动乾坤的标识
const microApps = [
  {
    name: 'app-micro-vue',
    label: 'sub-vue子应用',
    entry: '//localhost:1234', // 子应用的入口地址
    activeRule: '/sub-vue', // 路由前缀
    defaultPath: '/sub-vue/list', // 子应用的默认路由 完整路由
    // container: '#subapp-viewport',
    // container: document.getElementById('#subapp-viewport'),
  },
  {
    name: 'app-micro-react',
    label: 'sub-react子应用',
    entry: '//localhost:7101', // vite dev server（需开启 CORS，由 @qiankunjs/bundler-plugin/vite 提供）
    activeRule: '/sub-react', // 路由前缀
    defaultPath: '/sub-react/list', // 子应用的默认路由 完整路由
  },
];

export function getMicroApps() {
  return microApps;
}

export function setupQiankun() {
  if (started) return;

  const container = document.getElementById('subapp-viewport');
  if (!container) {
    return new Error('容器元素尚未渲染');
  }
  registerMicroApps(
    microApps.map(app => ({
      name: app.name,
      entry: app.entry,
      activeRule: app.activeRule,
      container: container,
    })),
  );
  start();
  started = true;
}
