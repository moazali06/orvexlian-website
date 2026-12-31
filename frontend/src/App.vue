<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterView } from 'vue-router'
import Header from './components/Header.vue'
import Footer from './components/footer.vue'
import Preloader from './components/Preloader.vue'

const isLoading = ref(true)
let hideTimeout = null
let fallbackTimeout = null

const finishLoading = () => {
  if (hideTimeout) clearTimeout(hideTimeout)
  hideTimeout = setTimeout(() => {
    isLoading.value = false
  }, 350)
}

onMounted(() => {
  if (document.readyState === 'complete') {
    finishLoading()
  } else {
    window.addEventListener('load', finishLoading, { once: true })
    fallbackTimeout = setTimeout(finishLoading, 2000)
  }
})

onUnmounted(() => {
  window.removeEventListener('load', finishLoading)
  if (hideTimeout) clearTimeout(hideTimeout)
  if (fallbackTimeout) clearTimeout(fallbackTimeout)
})
</script>

<template>
  <div class="app-wrapper">
    <Preloader :show="isLoading" />
    <Header />
    <main>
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