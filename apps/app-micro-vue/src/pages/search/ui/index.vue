<script setup lang="ts">
import gSvg from './g-svg.svg';
import GoogleSvg from './google-svg.svg';
import { computed, reactive, ref, watch, onMounted, useTemplateRef } from 'vue';
import {
  setFavicon,
  randomRGB,
  randomLightColor,
  randomDarkColor,
  backgroundColor,
} from 'onepiece-utils';
import { useSearchStore } from '@/pages/search/model/search';

const searchStore = useSearchStore();

const inputRef = useTemplateRef('inputRef');

onMounted(() => {
  document.title = 'Google';
  setFavicon(gSvg);
  searchStore.updateLinks();
  inputRef.value?.focus();
});

function handleEnter() {
  searchStore.handleSearch(searchStore.keyword);
  searchStore.updateKeyword('');
}
</script>

<template>
  <div class="search">
    <div class="header">
      <a-button
        v-for="value in ['消息', '游戏', '商城', '代办', '登录', '后台', 'ERP']"
        :key="value"
        style="margin: 0 8px"
        @click="$router.push('/tasks')"
      >
        {{ value }}
      </a-button>
    </div>
    <div class="google-logo">
      <div class="img">
        <img
          :src="GoogleSvg"
          alt="google"
        />
      </div>
    </div>
    <div class="google-search">
      <div
        class="google-add"
        title="添加常用链接"
        @click="$router.push('/links')"
      >
        <div class="img iconfont icon-jiahao1"></div>
      </div>
      <input
        ref="inputRef"
        class="google-inp"
        type="text"
        :value="searchStore.keyword"
        @input="
          e => searchStore.updateKeyword((e.target as HTMLInputElement).value)
        "
        @keyup.enter="handleEnter"
      />
      <div class="google-enter">
        <div
          class="img iconfont icon-Machuichejian"
          :style="{ opacity: searchStore.keyword.length ? 1 : 0.4 }"
        ></div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.search {
  width: 100vw;
  height: 100vh;
  background-color: #22242a; /* 暗色背景色 */
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
}

.header {
  width: 100%;
  height: 60px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
}

.google-logo {
  width: 100%;
  height: 92px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 80px 0 16px 0;
  .img {
    width: 272px;
    height: 92px;

    > img {
      width: 100%;
      height: 100%;
    }
  }
}

.google-search {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  width: 688px;
  height: 50px;
  box-sizing: border-box;
  min-height: 50px;
  border: 1px solid #4d5156;
  box-shadow: none;
  border-radius: 26px;
  margin: 0 auto;
  background-color: #363840;
  /* 临时用这个来控制上下距离 */
  margin-bottom: 300px;
}

.google-inp {
  flex: 1;
  height: 100%;
  font-size: 16px;
  color: #fff;
}

%btn-base {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  .img {
    width: 34px;
    height: 34px;
    line-height: 34px;
    text-align: center;
    border-radius: 50%;
    font-size: 24px;
    color: white;
  }
}
.google-add {
  cursor: pointer;
  opacity: 0.7;
  @extend %btn-base;
}
.google-add:hover .img {
  background-color: #22242a;
}
.google-enter {
  @extend %btn-base;
}
</style>
