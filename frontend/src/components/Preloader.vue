<script setup>
import logoImg from '../assets/img/fav-icon.webp'

defineProps({
  show: { type: Boolean, required: true }
})
</script>

<template>
  <transition name="preloader-fade">
    <div v-if="show" class="preloader">
      <div class="logo-wrap">
        <div class="ring"></div>
        <img :src="logoImg" alt="ORVEXLIAN" class="preloader-logo" />
      </div>
    </div>
  </transition>
</template>

<style scoped>
.preloader {
  position: fixed;
  inset: 0;
  z-index: 99999;
  background: #0B1020;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-wrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 120px;
  height: 120px;
}

.ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid transparent;
  border-top-color: #22D3EE;
  border-right-color: #8B5CF6;
  animation: spin 1s linear infinite;
}

.preloader-logo {
  width: 108px;
  height: auto;
  animation: pulse 1.4s ease-in-out infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(0.95); }
}

.preloader-fade-leave-active {
  transition: opacity 0.45s ease;
}
.preloader-fade-leave-to {
  opacity: 0;
}
</style>