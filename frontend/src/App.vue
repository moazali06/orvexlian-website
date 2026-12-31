<script setup>
import { RouterView } from 'vue-router'
import Header from './components/Header.vue' 
import Footer from './components/footer.vue' 
import Preloader from './components/Preloader.vue'
</script>

<template>
  <div class="app-wrapper">
    <main>
    <Header />
    <Preloader :show="isLoading" />
      <RouterView />
      <Footer />
    </main>
  </div>
</template>

<style scoped>
.app-wrapper {
  min-height: 100vh;
  background: radial-gradient(
    circle at top,
    var(--primary),
    var(--bg)
  );
}
</style>