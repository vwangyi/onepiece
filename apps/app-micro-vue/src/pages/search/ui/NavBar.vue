<script setup lang="ts">
import { backgroundColor } from 'onepiece-utils';
const data = [
  { title: '简历', path: '/resume' },
  { title: '消息', path: '/messages' },
  { title: '游戏', path: '/games' },
  { title: '商城', path: '/store' },
  { title: '代办', path: '/tasks' },
  { title: '登录', path: '/login' },
  { title: '后台', path: '/admin' },
  { title: 'ERP', path: '/erp' },
];
</script>
<template>
  <div
    class="header"
    :style="{/* ...backgroundColor() */}"
  >
    <a-button
      v-for="item in data"
      :key="item.title"
      style="margin: 0 8px"
      @click="$router.push(item.path)"
    >
      {{ item.title }}
    </a-button>
  </div>
</template>

<style lang="scss" scoped>
.header {
  width: 100%;
  height: 60px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}
</style>
