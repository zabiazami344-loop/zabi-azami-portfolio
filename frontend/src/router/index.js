import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('@/views/public/HomeView.vue'), meta: { title: 'Zabi Azami | Full-Stack Developer' } },
  { path: '/projects/:slug', name: 'project-detail', component: () => import('@/views/public/ProjectDetailView.vue'), meta: { title: 'Project | Zabi Azami' } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  document.title = to.meta.title || 'Zabi Azami'
})

export default router
