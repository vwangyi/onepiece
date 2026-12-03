<script setup>
import gSvg from './g-svg.svg';
import { onMounted, nextTick } from 'vue';
import { useRouter } from 'vue-router';
import { setFavicon } from 'onepiece-utils';

const router = useRouter();

onMounted(async () => {
  await nextTick();
  setFavicon(gSvg);
  console.log('home mounted');
  router.push('/sub-vue/list'); // 进入 sub-vue 子应用, 子应用将挂载 subapp-viewport 上
});
</script>

<template>
  <!-- <div>我是home</div> -->
  <!-- <RouterLink to="/sub-vue/list">进入 sub-vue 子应用</RouterLink> -->
  <!-- qiankun 子应用挂载点 -->
  <div id="subapp-viewport"></div>
</template>
