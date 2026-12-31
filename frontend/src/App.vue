<script setup>
import { RouterView } from 'vue-router'
import Header from './components/Header.vue'
import Footer from './components/footer.vue'
</script>

<template>
  <div class="app-wrapper min-h-screen bg-[#0A192F] text-white">
    <div class="min-h-[72px]">
      <Header />
    </div>
    <main class="min-h-[calc(100vh-72px)]">
      <RouterView />
    </main>
    <Footer />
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