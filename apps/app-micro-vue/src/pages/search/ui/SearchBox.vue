<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue';
import { backgroundColor } from 'onepiece-utils';
const inputRef = useTemplateRef('inputRef');

const props = defineProps<{
  keyword: string;
}>();

const emit = defineEmits(['updateKeyword', 'handleEnter']);

onMounted(() => {
  inputRef.value?.focus();
});
</script>
<template>
  <div
    class="google-search-container"
    :style="{/* ...backgroundColor() */}"
  >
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
        :value="keyword"
        @input="
          e => emit('updateKeyword', (e.target as HTMLInputElement).value)
        "
        @keyup.enter="() => emit('handleEnter')"
      />
      <div class="google-enter">
        <div
          class="img iconfont icon-Machuichejian"
          :style="{ opacity: keyword.length ? 1 : 0.4 }"
        ></div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.google-search-container {
  width: 100%;
  height: auto;
  margin: 0 auto;
}
.google-search {
  position: relative;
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
