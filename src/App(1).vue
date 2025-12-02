<template>
  <v-app>
    <router-view />
  </v-app>
</template>

<script setup>
import { onMounted } from 'vue';

onMounted(() => {
});
</script>

<style>
@import "@/assets/theme.css";

#app {
  min-height: 100vh;
}
</style>