<script setup>
defineProps({
  variant: {
    type: String,
    default: 'expert' // 'expert' | 'card'
  }
})
</script>

<template>
  <div class="skeleton-card hive-card-float" aria-hidden="true">
    <template v-if="variant === 'expert'">
      <div class="skeleton-avatar"></div>
      <div class="skeleton-line w-3/4 mx-auto mt-6"></div>
      <div class="skeleton-line w-1/2 mx-auto mt-3"></div>
      <div class="flex justify-center gap-2 mt-4">
        <span class="skeleton-dot"></span>
        <span class="skeleton-dot"></span>
        <span class="skeleton-dot"></span>
      </div>
    </template>

    <template v-else>
      <div class="skeleton-media"></div>
      <div class="skeleton-line w-4/5 mt-4"></div>
      <div class="skeleton-line w-3/5 mt-2"></div>
    </template>
  </div>
</template>

<style scoped>
.skeleton-card {
  width: 100%;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(139, 92, 246, 0.18);
  border-radius: 24px;
  padding: 40px 20px;
  text-align: center;
}

.skeleton-avatar {
  width: 130px;
  height: 130px;
  margin: 0 auto;
  border-radius: 50%;
  background: linear-gradient(90deg, #111827 25%, #1e293b 50%, #111827 75%);
  background-size: 200% 100%;
  animation: shimmer 1.25s ease-in-out infinite;
}

.skeleton-media {
  width: 100%;
  height: 180px;
  border-radius: 16px;
  background: linear-gradient(90deg, #111827 25%, #1e293b 50%, #111827 75%);
  background-size: 200% 100%;
  animation: shimmer 1.25s ease-in-out infinite;
}

.skeleton-line {
  height: 14px;
  border-radius: 999px;
  background: linear-gradient(90deg, #111827 25%, #1e293b 50%, #111827 75%);
  background-size: 200% 100%;
  animation: shimmer 1.25s ease-in-out infinite;
}

.skeleton-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(139, 92, 246, 0.35);
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
</style>