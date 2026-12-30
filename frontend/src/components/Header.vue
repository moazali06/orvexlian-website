<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
// import logoImg from '../assets/img/ORVEXLIAN-Logo.webp'
import logoImg from '../assets/img/Logo-white.webp'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const activeDropdown = ref(null)
const mobileActiveDropdown = ref(null)
let closeTimeout = null

const navLinks = [
  {
    name: 'Services',
    isDropdown: true,
    subServices: [
      { name: 'Software Development', href: '/services/software-development' },
      { name: 'Web Development', href: '/services/web-development' },
      { name: 'Mobile App Development', href: '/services/mobile-app-development' },
      { name: 'Ecommerce Solutions', href: '/services/ecommerce' },
      { name: 'Staff Augmentation', href: '/services/staff-augmentation' },
      { name: 'Graphic Designing', href: '/services/graphic-designing' },
      { name: 'B2B', href: '/services/b2b' },
    ]
  },
  { name: 'Case Studies', href: '/casestudy' },
  { name: 'Careers', href: '/career' },
  { name: 'Blogs', href: '/blogs' },
  { name: 'About Us', href: '/about' },
]

const openDropdown = (name) => {
  if (closeTimeout) {
    clearTimeout(closeTimeout)
    closeTimeout = null
  }
  activeDropdown.value = name
}

const closeDropdown = () => {
  if (closeTimeout) clearTimeout(closeTimeout)
  closeTimeout = setTimeout(() => {
    activeDropdown.value = null
  }, 250)
}

const toggleDesktopDropdown = (name) => {
  if (closeTimeout) {
    clearTimeout(closeTimeout)
    closeTimeout = null
  }
  activeDropdown.value = activeDropdown.value === name ? null : name
}

const toggleMobileDropdown = (name) => {
  mobileActiveDropdown.value = mobileActiveDropdown.value === name ? null : name
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
  mobileActiveDropdown.value = null
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  if (closeTimeout) clearTimeout(closeTimeout)
})
</script>

<template>
<header
  :class="[
    'header-root fixed inset-x-0 top-0 z-[100] transition-all duration-300',
    isScrolled
      ? 'bg-[#0B1020]/85 backdrop-blur-xl border-b border-white/5 shadow-xl'
      : 'bg-transparent'
  ]"
>
  <!-- DESKTOP HEADER -->
  <div class="max-w-7xl mx-auto hidden md:flex items-center justify-between px-6 py-4">
    <!-- LOGO -->
    <RouterLink to="/" class="flex items-center gap-3">
      <img :src="logoImg" alt="ORVEXLIAN Logo" class="h-9 w-auto" />
    </RouterLink>

    <!-- NAV -->
    <nav class="flex items-center gap-8 text-sm text-gray-300">
      <div
        v-for="link in navLinks"
        :key="link.name"
        class="relative"
        @mouseenter="link.isDropdown && openDropdown(link.name)"
        @mouseleave="link.isDropdown && closeDropdown()"
      >
        <!-- DROPDOWN TRIGGER (NO NAVIGATION) -->
        <button
          v-if="link.isDropdown"
          type="button"
          class="nav-link transition flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0 text-inherit"
          @click="toggleDesktopDropdown(link.name)"
        >
          {{ link.name }}
          <span
            class="text-[10px] transition-transform duration-200"
            :class="{ 'rotate-180': activeDropdown === link.name }"
          >
            ▾
          </span>
        </button>

        <!-- NORMAL LINK -->
        <RouterLink
          v-else
          :to="link.href"
          class="nav-link transition flex items-center gap-1"
        >
          {{ link.name }}
        </RouterLink>

        <!-- DROPDOWN -->
        <transition name="fade">
          <div
            v-if="link.isDropdown && activeDropdown === link.name"
            class="absolute top-full left-0 pt-3 w-64"
          >
            <div class="rounded-2xl border border-[#8B5CF6]/30 bg-[#0B1020]/95 backdrop-blur-xl shadow-2xl p-3">
              <RouterLink
                v-for="sub in link.subServices"
                :key="sub.name"
                :to="sub.href"
                class="dropdown-item block px-4 py-3 rounded-xl text-sm text-gray-400 transition"
                @click="activeDropdown = null"
              >
                {{ sub.name }}
              </RouterLink>
            </div>
          </div>
        </transition>
      </div>
    </nav>

    <!-- CTA -->
    <RouterLink
      to="/#contact"
      class="btn-primary rounded-full px-6 py-2 text-sm font-semibold hover:scale-105 transition"
    >
      Get a Quote
    </RouterLink>
  </div>

  <!-- MOBILE HEADER -->
  <div class="mobile-header md:hidden">
    <!-- LEFT: MENU / CLOSE -->
    <button
      type="button"
      class="icon-btn"
      :aria-label="isMobileMenuOpen ? 'Close menu' : 'Open menu'"
      :aria-expanded="isMobileMenuOpen"
      @click="isMobileMenuOpen = !isMobileMenuOpen"
    >
      {{ isMobileMenuOpen ? '✕' : '☰' }}
    </button>

    <!-- CENTER: LOGO -->
    <RouterLink to="/" class="mobile-logo" @click="closeMobileMenu">
      <img :src="logoImg" alt="ORVEXLIAN Logo" />
    </RouterLink>

    <!-- RIGHT: CTA -->
    <RouterLink
      to="/#contact"
      class="mobile-cta"
      @click="closeMobileMenu"
    >
      Get a Quote
    </RouterLink>
  </div>

  <!-- MOBILE MENU DROPDOWN -->
  <div
    v-if="isMobileMenuOpen"
    class="md:hidden bg-[#0B1020]/95 backdrop-blur-xl border-t border-white/10 px-6 py-4 mt-16 max-h-[calc(100vh-4rem)] overflow-y-auto"
  >
    <div class="flex flex-col gap-4 text-gray-300">
      <div v-for="link in navLinks" :key="link.name">
        <!-- DROPDOWN TRIGGER (NO NAVIGATION) -->
        <template v-if="link.isDropdown">
          <button
            type="button"
            class="nav-link w-full flex items-center justify-between py-2 bg-transparent border-0 text-left text-inherit cursor-pointer"
            @click="toggleMobileDropdown(link.name)"
          >
            <span>{{ link.name }}</span>
            <span
              class="text-xs transition-transform duration-200"
              :class="{ 'rotate-180': mobileActiveDropdown === link.name }"
            >
              ▾
            </span>
          </button>

          <transition name="fade">
            <div
              v-if="mobileActiveDropdown === link.name"
              class="pl-4 border-l border-[#8B5CF6]/30 mt-2"
            >
              <RouterLink
                v-for="sub in link.subServices"
                :key="sub.name"
                :to="sub.href"
                class="dropdown-item block py-2 text-sm text-gray-400"
                @click="closeMobileMenu"
              >
                {{ sub.name }}
              </RouterLink>
            </div>
          </transition>
        </template>

        <!-- NORMAL LINK -->
        <RouterLink
          v-else
          :to="link.href"
          class="nav-link block py-2"
          @click="closeMobileMenu"
        >
          {{ link.name }}
        </RouterLink>
      </div>
    </div>
  </div>
</header>
</template>

<style scoped>
.header-root {
  --brand-gradient: linear-gradient(135deg, #22D3EE 0%, #8B5CF6 100%);
  --brand-glow: 0 0 22px rgba(139, 92, 246, 0.45);
}

.text-gradient {
  background: var(--brand-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.nav-link:hover {
  color: #22D3EE;
}

.dropdown-item:hover {
  color: #FFFFFF;
  background: linear-gradient(135deg, rgba(34, 211, 238, 0.14), rgba(139, 92, 246, 0.22));
}

.btn-primary {
  background: var(--brand-gradient);
  color: #FFFFFF;
  border: none;
  box-shadow: 0 0 14px rgba(139, 92, 246, 0.28);
}

.btn-primary:hover {
  box-shadow: var(--brand-glow);
  filter: brightness(1.08);
}

/* DROPDOWN FADE ANIMATION */
.fade-enter-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.fade-leave-active {
  transition: opacity 0.35s ease, transform 0.35s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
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

  background: rgba(11, 16, 32, 0.88);
  backdrop-filter: blur(14px);

  border-bottom: 1px solid rgba(139, 92, 246, 0.18);
  z-index: 999;
}

.icon-btn {
  justify-self: start;
  color: #FFFFFF;
  font-size: 18px;
  line-height: 1;

  width: 38px;
  height: 38px;

  border: 1px solid rgba(139, 92, 246, 0.28);
  border-radius: 10px;

  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background: transparent;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.icon-btn:hover {
  border-color: #22D3EE;
  box-shadow: 0 0 12px rgba(34, 211, 238, 0.25);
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

  background: var(--brand-gradient);
  color: #FFFFFF;
  border: 1px solid rgba(255, 255, 255, 0.16);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}

.mobile-cta:hover {
  transform: translateY(-1px);
  box-shadow: var(--brand-glow);
  filter: brightness(1.08);
}

@media (min-width: 768px) {
  .mobile-header {
    display: none !important;
  }
}
</style>