import type { Directive } from 'vue';

const autoFocus: Directive<HTMLElement> = {
  mounted(el) {
    el.focus();
  },
};
export default autoFocus;
