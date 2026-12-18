<script setup lang="ts">
import NavBar from './NavBar.vue';
import HInput from './h-input.vue';
import SearchBox from './SearchBox.vue';
import LogoSvg from './LogoSvg.vue';
import { ref, onMounted, useTemplateRef } from 'vue';
import { useSearchStore } from '@/pages/search/model/search';
import { bgc } from 'onepiece-utils';

console.log('SearchBox', SearchBox);
const searchStore = useSearchStore();

const navBarRef = useTemplateRef('navBarRef');

onMounted(() => {
  document.title = 'Google';
  searchStore.updateLinks();

  console.log('navBarRef', navBarRef.value!.getData());
});

function handleEnter() {
  searchStore.handleSearch(searchStore.keyword);
  searchStore.updateKeyword('');
}
const a = ref('bj');
</script>

<template>
  <div class="search">
    {{ a }}
    <!-- <input
      v-model="a"
      type="text"
    /> -->
    <select
      id="city"
      v-model="a"
      name="city"
    >
      <option value="">请选择城市</option>
      <option value="bj">北京</option>
      <option value="sh">上海</option>
      <option value="gz">广州</option>
    </select>
    <NavBar ref="navBarRef" />
    <div
      class="content"
      :style="{}"
    >
      <LogoSvg />
      <SearchBox
        :keyword="searchStore.keyword"
        @update-keyword="v => searchStore.updateKeyword(v)"
        @handle-enter="handleEnter"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.search {
  position: relative;
  width: 100vw;
  height: 100vh;
  background-color: #22242a; /* 暗色背景色 */
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
}

.content {
  width: 100%;
  height: auto;
  margin-bottom: 0; //  calc((100vh - 50vh)); // - (92px + 16px + 50px)
  margin-top: calc((100vh - 50vh - 60px - (92px + 16px + 50px) * 1.2));
  background-color: v-bind('bgc().backgroundColor');
}
</style>
