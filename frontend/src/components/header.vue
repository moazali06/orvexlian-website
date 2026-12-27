<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
// import logoImg from '../assets/img/TechHyves-Logo.webp'
import logoImg from '../assets/img/logo.png'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const activeDropdown = ref(null)

const navLinks = [
  {
    name: 'Services',
    href: '/services',
    isDropdown: true,
    subServices: [
      { name: 'Software Development', href: '/services/software-development' },
      { name: 'Web Development', href: '/services/web-development' },
      { name: 'Mobile App Development', href: '/services/mobile-app-development' },
      { name: 'Ecommerce Solutions', href: '/services/ecommerce' },
      { name: 'Staff Augmentation', href: '/services/staff-augmentation' },
      { name: 'Graphic Designing', href: '/services/graphic-designing' },
      { name: 'Digital Marketing', href: '/services/digital-marketing' },
      { name: 'B2B', href: '/services/b2b' },
    ]
  },
  { name: 'Case Studies', href: '/casestudy' },
  { name: 'Careers', href: '/career' },
  { name: 'Blogs', href: '/blogs' },
  { name: 'About Us', href: '/about' },
]

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<template>
<header
  :class="[
    'fixed inset-x-0 top-0 z-[100] transition-all duration-300',
    isScrolled
      ? 'bg-[#050505]/80 backdrop-blur-xl border-b border-white/5 shadow-xl'
      : 'bg-transparent'
  ]"
>

  <!-- DESKTOP HEADER -->
  <div class="max-w-7xl mx-auto hidden md:flex items-center justify-between px-6 py-4">

    <!-- LOGO -->
    <RouterLink to="/" class="flex items-center gap-3">
      <img :src="logoImg" class="h-9 w-auto" />
    </RouterLink>

    <!-- NAV -->
    <nav class="flex items-center gap-8 text-sm text-gray-300">

      <div
        v-for="link in navLinks"
        :key="link.name"
        class="relative"
        @mouseenter="activeDropdown = link.name"
        @mouseleave="activeDropdown = null"
      >

        <RouterLink
          :to="link.href"
          class="hover:text-cyan-300 transition flex items-center gap-1"
        >
          {{ link.name }}
          <span v-if="link.isDropdown" class="text-[10px]">▾</span>
        </RouterLink>

        <!-- DROPDOWN -->
        <transition name="fade">
          <div
            v-if="link.isDropdown && activeDropdown === link.name"
            class="absolute top-full left-0 mt-3 w-64 rounded-2xl border border-white/10 bg-[#0a0a0a]/95 backdrop-blur-xl shadow-2xl p-3"
          >
            <RouterLink
              v-for="sub in link.subServices"
              :key="sub.name"
              :to="sub.href"
              class="block px-4 py-3 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition"
            >
              {{ sub.name }}
            </RouterLink>
          </div>
        </transition>

      </div>
    </nav>

    <!-- CTA -->

    <RouterLink
  to="/#contact"
  class="bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-2 rounded-full text-sm font-semibold text-white hover:scale-105 transition"
>
  Get a Quote
</RouterLink>
   

  </div>

  <!-- MOBILE HEADER -->
 <div class="mobile-header md:hidden">

    <!-- LEFT: MENU -->
    <button class="icon-btn" @click="isMobileMenuOpen = !isMobileMenuOpen">
      ☰
    </button>

    <!-- CENTER: LOGO -->
    <RouterLink to="/" class="mobile-logo">
      <img :src="logoImg" />
    </RouterLink>

    <!-- RIGHT: CTA -->
    <RouterLink
  to="/#contact"
  class="mobile-cta"
  
>
  Get a Quote
</RouterLink>

  </div>

  <!-- MOBILE MENU DROPDOWN -->
  <div
    v-if="isMobileMenuOpen"
    class="md:hidden bg-[#050505]/95 backdrop-blur-xl border-t border-white/10 px-6 py-4"
  >

    <div class="flex flex-col gap-4 text-gray-300">

      <div v-for="link in navLinks" :key="link.name">

        <RouterLink
          :to="link.href"
          class="block py-2 hover:text-cyan-300"
        >
          {{ link.name }}
        </RouterLink>

        <div v-if="link.isDropdown" class="pl-4 border-l border-white/10 mt-2">
          <RouterLink
            v-for="sub in link.subServices"
            :key="sub.name"
            :to="sub.href"
            class="block py-2 text-sm text-gray-400 hover:text-white"
          >
            {{ sub.name }}
          </RouterLink>
        </div>

      </div>

    </div>

  </div>

</header>
</template>

<style scoped>
.text-gradient {
  background: linear-gradient(90deg, #22d3ee, #3b82f6);
  -webkit-background-clip: text;
  color: transparent;
}

/* MOBILE HEADER GRID */
.mobile-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 64px;

  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;

  padding: 0 16px;

  background: rgba(5, 5, 5, 0.85);
  backdrop-filter: blur(14px);

  border-bottom: 1px solid rgba(255,255,255,0.06);
  z-index: 999;
}

.icon-btn {
  justify-self: start;
  color: white;
  font-size: 22px;

  width: 38px;
  height: 38px;

  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 10px;

  display: flex;
  align-items: center;
  justify-content: center;
}

.mobile-logo {
  justify-self: center;
}

.mobile-logo img {
  height: 32px;
}

.mobile-cta {
  justify-self: end;

  padding: 7px 12px;
  border-radius: 999px;

  font-size: 12px;
  font-weight: 700;

  background: linear-gradient(90deg, #22d3ee, #3b82f6);
  color: #ffffff;
  border: none;
}

@media (min-width: 768px) {
  .mobile-header {
    display: none !important;
  }
}
</style>