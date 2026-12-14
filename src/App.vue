<script setup lang="ts"></script>

<template>
  <router-view class="page-container"></router-view>
</template>

<style scoped lang="scss">
.page-container {
  min-height: 100vh;
  background-image:
    linear-gradient(rgb(10 25 30 / 75%), rgb(10 25 30 / 75%)),
    url("@src/shared/assets/background_abstract.jpg");
  background-size: cover;
  background-repeat: no-repeat;
  background-position: center;
}
</style>
