<script setup lang="ts">
import NavBar from './NavBar.vue';
import SearchBox from './SearchBox.vue';
import LogoSvg from './LogoSvg.vue';
import { handleError, onMounted } from 'vue';
import { useSearchStore } from '@/pages/search/model/search';

const searchStore = useSearchStore();

onMounted(() => {
  document.title = 'Google';
  searchStore.updateLinks();
});

function handleEnter() {
  searchStore.handleSearch(searchStore.keyword);
  searchStore.updateKeyword('');
}
</script>

<template>
  <div class="search">
    <NavBar />
    <LogoSvg />
    <SearchBox
      :keyword="searchStore.keyword"
      @update-keyword="v => searchStore.updateKeyword(v)"
      @handle-enter="handleEnter"
    />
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
</style>
