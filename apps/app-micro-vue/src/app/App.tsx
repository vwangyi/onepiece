import { ref } from 'vue';
import { RouterView } from 'vue-router';
import {
  VueQueryDevtools,
  VueQueryDevtoolsPanel,
} from '@tanstack/vue-query-devtools';

function setup() {
  return () => (
    <>
      {/* <VueQueryDevtools /> */}
      <RouterView />
    </>
  );
}
export default { setup };
