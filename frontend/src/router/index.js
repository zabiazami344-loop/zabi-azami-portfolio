import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('@/views/public/HomeView.vue'), meta: { title: 'Zabiullah Azami' } },
  { path: '/projects/:slug', name: 'project-detail', component: () => import('@/views/public/ProjectDetailView.vue'), meta: { title: 'Project | Zabiullah Azami' } },
  {
    path: '/admin/login',
    name: 'admin-login',
    component: () => import('@/views/admin/AdminLoginView.vue'),
    meta: { title: 'Admin Login | Zabiullah Azami' },
  },
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    children: [
      { path: '', name: 'admin-dashboard', component: () => import('@/views/admin/DashboardView.vue'), meta: { title: 'Dashboard | Zabiullah Azami' } },
      { path: 'projects', name: 'admin-projects', component: () => import('@/views/admin/ProjectsView.vue'), meta: { title: 'Projects | Admin' } },
      { path: 'skills', name: 'admin-skills', component: () => import('@/views/admin/SkillsView.vue'), meta: { title: 'Skills | Admin' } },
      { path: 'services', name: 'admin-services', component: () => import('@/views/admin/ServicesView.vue'), meta: { title: 'Services | Admin' } },
      { path: 'profile', name: 'admin-profile', component: () => import('@/views/admin/ProfileView.vue'), meta: { title: 'Profile | Admin' } },
      { path: 'messages', name: 'admin-messages', component: () => import('@/views/admin/MessagesView.vue'), meta: { title: 'Messages | Admin' } },
    ],
  },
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
