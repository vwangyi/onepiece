<script>
import Vue from 'vue';

export default {
  name: '',
  data() {
    return {
      version: Vue.version,
      a: '1',
      b: 'bj',
    };
  },
  beforeCreate() {
    console.log('beforeCreate', this.a, this.b);
  },
  created() {
    console.log('beforeCreate', this.a, this.b);
  },
  computed: {
    vueVersion() {
      return this.version;
    },
  },
};
</script>
<template>
  <div class="page">
    <div>vue版本: {{ vueVersion }}</div>
    <div>{{ a }}</div>
    <div>{{ b }}</div>
    <input
      v-model="a"
      type="text"
    />
    <select
      id="city"
      v-model="b"
      name="city"
    >
      <option value="">请选择城市</option>
      <option value="bj">北京</option>
      <option value="sh">上海</option>
      <option value="gz">广州</option>
    </select>
  </div>
</template>

<style scoped></style>
