<script setup lang="ts">
import GoogleSvg from './google-svg.svg';
import { backgroundColor } from 'onepiece-utils';
</script>
<template>
  <div
    class="google-logo"
    :style="{/* ...backgroundColor() */}"
  >
    <div class="img">
      <img
        :src="GoogleSvg"
        alt="google"
      />
    </div>
  </div>
</template>
<style lang="scss" scoped>
.google-logo {
  width: 100%;
  height: 92px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 16px;
  .img {
    width: 272px;
    height: 92px;

    > img {
      width: 100%;
      height: 100%;
    }
  }
}
</style>
