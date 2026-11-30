import { ref } from 'vue';
import { RouterView } from 'vue-router';
import {
  VueQueryDevtools,
  VueQueryDevtoolsPanel,
} from '@tanstack/vue-query-devtools';

const isOpen = ref(true);
function setup() {
  return () => (
    <>
      <RouterView />
      <VueQueryDevtools />
      <button onClick={() => (isOpen.value = true)}>button</button>
      {isOpen.value && (
        <VueQueryDevtoolsPanel onClose={() => (isOpen.value = false)} />
      )}
    </>
  );
}
export default { setup };
