import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('@/views/public/HomeView.vue'), meta: { title: 'Zabiullah Azami' } },
  { path: '/projects/:slug', name: 'project-detail', component: () => import('@/views/public/ProjectDetailView.vue'), meta: { title: 'Project | Zabiullah Azami' } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  document.title = to.meta.title || 'Zabiullah Azami'
})

export default router
