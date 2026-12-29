<script setup>
import { ref, onMounted } from 'vue'
import Team from '../assets/img/TH-team.webp'
import Mission from '../assets/img/Mission.webp'
import Office from '../assets/img/orvexlian-building.webp'
import { aboutserviceData } from '../data/servicesData'
import API from '../services/api'
import AOS from 'aos'
import 'aos/dist/aos.css'

// Component Imports
import ContactForm from '../components/ContactForm.vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'

// Import Swiper styles
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const modules = [Autoplay, Navigation, Pagination]

// WHY SECTION
const whyVisible = ref(false)
const whyRef = ref(null)

// SERVICES
const serviceRefs = ref([])

// STATS
const stats = ref([
  { target: 10, suffix: '+', label: 'YEARS OF', sub: 'EXPERIENCE', value: 0 },
  { target: 215, suffix: '+', label: 'SATISFIED', sub: 'CLIENTS', value: 0 },
  { target: 11, suffix: '+', label: 'CHOICE OF', sub: 'SERVICES', value: 0 },
  { target: 10, suffix: '+', label: 'PROFESSIONAL', sub: 'GUIDES', value: 0 }
])

// EXPERTS — from API (Cloudinary URLs) with initials fallback
const experts = ref([])

const makeInitialsAvatar = (name = 'Expert') => {
  const initials =
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('') || 'OX'

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#22D3EE"/>
          <stop offset="100%" stop-color="#8B5CF6"/>
        </linearGradient>
      </defs>
      <rect width="240" height="240" rx="120" fill="#0F172A"/>
      <circle cx="120" cy="120" r="112" fill="none" stroke="url(#g)" stroke-width="6"/>
      <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle"
        fill="#FFFFFF" font-family="Arial, sans-serif" font-size="72" font-weight="700">
        ${initials}
      </text>
    </svg>
  `.trim()

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

const resolveMediaUrl = (url) => {
  if (!url) return ''
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url
  }
  const apiBase = API?.defaults?.baseURL || ''
  const origin = apiBase.replace(/\/api\/?$/, '')
  if (!origin) return url
  return `${origin}${url.startsWith('/') ? '' : '/'}${url}`
}

const resolveExpertImage = (expert) => {
  const remoteUrl = resolveMediaUrl(expert?.image)
  return remoteUrl || makeInitialsAvatar(expert?.name)
}

const onExpertImgError = (e, expert) => {
  if (e?.target?.dataset?.fallbackApplied) return
  e.target.dataset.fallbackApplied = '1'
  e.target.src = makeInitialsAvatar(expert?.name)
}

// COUNTER
const animateCounter = () => {
  stats.value.forEach((stat) => {
    let current = 0
    const step = Math.ceil(stat.target / 60)
    const timer = setInterval(() => {
      current += step
      if (current >= stat.target) {
        stat.value = stat.target
        clearInterval(timer)
      } else {
        stat.value = current
      }
    }, 16)
  })
}

// ANIMATION TYPE
const getAnimationClass = (index) => {
  const animations = ['from-left', 'from-right', 'from-bottom', 'from-top', 'scale-up']
  return animations[index % animations.length]
}

// OBSERVER + API
onMounted(async () => {
  window.scrollTo(0, 0)
  AOS.init({ duration: 800, once: true })

  try {
    const res = await API.get('experts/')
    const list = Array.isArray(res.data) ? res.data : res.data?.results || []
    experts.value = list.map((item) => ({
      ...item,
      image: resolveExpertImage(item)
    }))
  } catch (error) {
    console.error('Failed to load experts:', error)
    experts.value = []
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.target === whyRef.value && entry.isIntersecting) {
          whyVisible.value = true
          animateCounter()
        }
        if (entry.isIntersecting && entry.target.classList.contains('service-card')) {
          entry.target.classList.add('show')
        }
      })
    },
    { threshold: 0.25 }
  )

  if (whyRef.value) observer.observe(whyRef.value)

  serviceRefs.value.forEach((el) => {
    if (el) observer.observe(el)
  })
})
</script>