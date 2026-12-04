import { createApp, nextTick } from 'vue';
import App from './App';
import router from './router';
import { setupQiankun } from './micro-apps';

const app = createApp(App);
app.use(router);

router.isReady().then(async () => {
  app.mount('#app'); // 先挂载主应用的#app
  await nextTick();
  setupQiankun(); // 再挂载 子应用的#app
});
