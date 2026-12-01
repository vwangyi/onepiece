<script setup lang="ts">
import GoogleSvg from './google-svg.svg';
</script>
<template>
  <div class="google-logo">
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
</style>
