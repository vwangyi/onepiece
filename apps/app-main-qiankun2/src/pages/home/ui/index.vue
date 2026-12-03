<script setup>
import { onMounted, nextTick } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

onMounted(async () => {
  await nextTick();
  console.log('home mounted');
  // router.push('/datav/list'); // 进入 datav 子应用, 子应用将挂载 subapp-viewport 上
});
</script>

<template>
  <div>我是home</div>
  <RouterLink to="/datav/list">进入 datav 子应用</RouterLink>
  <!-- qiankun 子应用挂载点 -->
  <div id="subapp-viewport"></div>
</template>
