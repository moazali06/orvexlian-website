import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../pages/home.vue'
import Blogs from '../pages/blog.vue'
import SingleBlog from '../pages/SingleBlogPost.vue'
import CaseStudy from '../pages/case-study.vue'
import Services from '../pages/Services.vue'
import ServicePage from '../pages/SingleServicePage.vue'
import CareerPage from '../pages/careers.vue'
import AboutUS from '../pages/about.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
   {
    path: '/blogs',
    name: 'blogs',
    component: Blogs
  },
  // {
  //   path: '/singleblog/:slug',
  //   name: 'singleBlog',
  //   component: SingleBlog,
  //   props: true
  // },
  {
  path: '/blog/:slug',
  name: 'blog-single',
  component: SingleBlog,
  props: true
},
   {
    path: '/casestudy',
    name: 'casestudy',
    component: CaseStudy
  },
  {
  path: '/services',
  name: 'services',
  component: Services
},
{
  path: '/services/:slug',
  name: 'service-detail',
  component: ServicePage,
  props: true
},
  {
    path: '/career',
    name: 'career',
    component: CareerPage
  },
   {
    path: '/about',
    name: 'about',
    component: AboutUS
  },
 

]

const router = createRouter({
  history: createWebHistory(),
  routes,
  // Page change hone par hamesha top par scroll kare
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition

    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth'
      }
    }

    return { top: 0 }
  }
})

export default router