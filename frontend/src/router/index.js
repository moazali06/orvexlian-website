import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('../pages/home.vue')
  },
  {
    path: '/blogs',
    name: 'blogs',
    component: () => import('../pages/blog.vue')
  },
  // {
  //   path: '/singleblog/:slug',
  //   name: 'singleBlog',
  //   component: () => import('../pages/SingleBlogPost.vue'),
  //   props: true
  // },
  {
    path: '/blog/:slug',
    name: 'blog-single',
    component: () => import('../pages/SingleBlogPost.vue'),
    props: true
  },
  {
    path: '/casestudy',
    name: 'casestudy',
    component: () => import('../pages/case-study.vue')
  },
  {
    path: '/services',
    name: 'services',
    component: () => import('../pages/Services.vue')
  },
  {
    path: '/services/:slug',
    name: 'service-detail',
    component: () => import('../pages/SingleServicePage.vue'),
    props: true
  },
  {
    path: '/career',
    name: 'career',
    component: () => import('../pages/careers.vue')
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../pages/about.vue')
  },
  {
  path: '/privacy-policy',
  name: 'PrivacyPolicy',
  component: () => import('../pages/PrivacyPolicyView.vue'),
},
{
  path: '/terms-of-service',
  name: 'TermsOfService',
  component: () => import('../pages/TermsView.vue'),
}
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