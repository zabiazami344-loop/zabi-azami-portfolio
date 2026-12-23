import { createRouter, createWebHistory } from 'vue-router'
import { authService } from '@/services/auth.service'

const routes = [
  { path: '/', name: 'home', component: () => import('@/views/public/HomeView.vue'), meta: { title: 'Zabiullah Azami' } },
  { path: '/projects/:slug', name: 'project-detail', component: () => import('@/views/public/ProjectDetailView.vue'), meta: { title: 'Project | Zabiullah Azami' } },
  {
    path: '/admin/login',
    name: 'admin-login',
    component: () => import('@/views/admin/AdminLoginView.vue'),
    meta: { title: 'Admin Login | Zabiullah Azami', guestOnly: true },
  },
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: '', name: 'admin-dashboard', component: () => import('@/views/admin/DashboardView.vue'), meta: { title: 'Dashboard | Zabiullah Azami' } },
      { path: 'projects', name: 'admin-projects', component: () => import('@/views/admin/ProjectsView.vue'), meta: { title: 'Projects | Admin' } },
      { path: 'skills', name: 'admin-skills', component: () => import('@/views/admin/SkillsView.vue'), meta: { title: 'Skills | Admin' } },
      { path: 'services', name: 'admin-services', component: () => import('@/views/admin/ServicesView.vue'), meta: { title: 'Services | Admin' } },
      { path: 'messages', name: 'admin-messages', component: () => import('@/views/admin/MessagesView.vue'), meta: { title: 'Messages | Admin' } },
      { path: 'profile', name: 'admin-profile', component: () => import('@/views/admin/ProfileView.vue'), meta: { title: 'Profile | Admin' } },
      { path: 'settings', name: 'admin-settings', component: () => import('@/views/admin/SettingsView.vue'), meta: { title: 'Settings | Admin' } },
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

router.beforeEach(async (to) => {
  document.title = to.meta.title || 'Zabiullah Azami'

  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth)
  const guestOnly = to.matched.some((record) => record.meta.guestOnly)
  if (!requiresAuth && !guestOnly) return true

  if (authService.getToken() && !authService.getUser()) {
    try {
      await authService.me()
    } catch {
      authService.clearSession()
    }
  }

  if (requiresAuth) {
    if (!authService.getToken()) {
      return { name: 'admin-login', query: to.fullPath === '/admin' ? undefined : { redirect: to.fullPath } }
    }
    return true
  }

  if (authService.getToken() && authService.getUser()) {
    const redirect = typeof to.query.redirect === 'string' && to.query.redirect.startsWith('/admin')
      ? to.query.redirect
      : '/admin'
    return redirect
  }

  return true
})

window.addEventListener('admin:unauthorized', () => {
  const current = router.currentRoute.value
  if (current.matched.some((record) => record.meta.requiresAuth)) {
    router.push({ name: 'admin-login', query: current.fullPath === '/admin' ? undefined : { redirect: current.fullPath } })
  }
})

export default router
