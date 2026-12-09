import { createRouter, createWebHistory } from 'vue-router'
import { authService } from '@/services/auth.service'

const routes = [
  { path: '/', name: 'home', component: () => import('@/views/public/HomeView.vue'), meta: { title: 'Zabi Azami | Full-Stack Developer' } },
  { path: '/projects/:slug', name: 'project-detail', component: () => import('@/views/public/ProjectDetailView.vue'), meta: { title: 'Project | Zabi Azami' } },
  { path: '/admin/login', name: 'admin-login', component: () => import('@/views/admin/AdminLoginView.vue'), meta: { title: 'Admin Login | Zabi Azami', guestOnly: true } },
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: '', name: 'admin-dashboard', component: () => import('@/views/admin/DashboardView.vue'), meta: { title: 'Dashboard | Admin' } },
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
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  document.title = to.meta.title || 'Zabi Azami'
  const token = authService.getToken()
  if (to.meta.requiresAuth && !token) return { name: 'admin-login' }
  if (to.meta.guestOnly && token) return { name: 'admin-dashboard' }
})

export default router
