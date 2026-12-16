<script>
import Vue from 'vue';

export default {
  name: '',
  data() {
    return {
      version: Vue.version,
      a: '1',
    };
  },
  computed: {},
};
</script>
<template>
  <div class="page">
    <div>vue版本： {{ version }}</div>
    <div>{{ a }}</div>
    <input
      v-model="a"
      type="text"
    />
  </div>
</template>

<style scoped></style>
