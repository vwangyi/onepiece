<script setup>
import gSvg from './g-svg.svg';
import { onMounted, nextTick } from 'vue';
import { useRouter } from 'vue-router';
import { setFavicon } from 'onepiece-utils';

const router = useRouter();

onMounted(async () => {
  await nextTick();
  setFavicon(gSvg);
  // 只有停在主应用根路径时才默认进入 sub-vue，
  // 否则刷新 /sub-react/xxx 会被强制跳到 vue 子应用
  console.log('router', router);
  if (router.currentRoute.value.path === '/') {
    router.push('/sub-vue/list');
  }
});
</script>

<template>
  <!-- <div class="micro-nav">
    <button
      type="button"
      @click="$router.push('/sub-vue/list')"
    >
      进入 sub-vue 子应用
    </button>
    <button
      type="button"
      @click="$router.push('/sub-react/list')"
    >
      进入 sub-react 子应用
    </button>
  </div> -->

  <div :style="{ width: '100vw', height: '100vh', backgroundColor: '#22242a' }">
    <!-- qiankun 子应用挂载点：子应用将挂载到这里 -->
    <div
      id="subapp-viewport"
      :style="{ width: '100vw', height: '100vh', backgroundColor: '#22242a' }"
    ></div>
  </div>
</template>
