import type { App, Directive } from 'vue';
import autoFocus from './auto-focus';

export default {
  install(app: App) {
    app.directive('auto-focus', autoFocus);
  },
};
