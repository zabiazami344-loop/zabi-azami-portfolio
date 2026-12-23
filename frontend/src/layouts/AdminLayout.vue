<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter, RouterLink, RouterView } from 'vue-router'
import { LayoutDashboard, FolderKanban, Sparkles, Briefcase, User, Mail, LogOut, Menu, X, ExternalLink, Settings, Search, Bell, ChevronLeft, ChevronRight } from '@lucide/vue'
import { authService } from '@/services/auth.service'
import { useToast } from '@/composables/useToast'
import ToastHost from '@/components/admin/ToastHost.vue'

const route = useRoute()
const router = useRouter()
const toast = useToast()
const open = ref(false)
const collapsed = ref(false)
const profileOpen = ref(false)
const search = ref('')
const loggingOut = ref(false)

const nav = [
  { name: 'Dashboard', to: '/admin', icon: LayoutDashboard },
  { name: 'Projects', to: '/admin/projects', icon: FolderKanban },
  { name: 'Skills', to: '/admin/skills', icon: Sparkles },
  { name: 'Services', to: '/admin/services', icon: Briefcase },
  { name: 'Messages', to: '/admin/messages', icon: Mail },
  { name: 'Profile', to: '/admin/profile', icon: User },
  { name: 'Settings', to: '/admin/settings', icon: Settings },
]

const adminUser = computed(() => authService.getUser() || { name: 'Administrator' })
const adminInitials = computed(() => adminUser.value.name?.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase() || 'ZA')

const isActive = (to) => route.path === to
const pageTitle = computed(() => {
  const match = nav.find(item => isActive(item.to))
  return match ? match.name : 'Dashboard'
})

const submitSearch = () => {
  const query = search.value.trim().toLowerCase()
  if (!query) return
  const match = nav.find(item => item.name.toLowerCase().includes(query))
  if (match) router.push(match.to)
}

const logout = async () => {
  if (loggingOut.value) return
  loggingOut.value = true
  try {
    await authService.logout()
    toast.success('Signed out successfully.')
    router.push({ name: 'admin-login' })
  } catch (err) {
    toast.error(err.message || 'Could not sign out.')
  } finally {
    loggingOut.value = false
  }
}
</script>

<template>
  <div class="admin-shell" :class="{ 'is-collapsed': collapsed }">
    <aside class="admin-sidebar">
      <div class="sidebar-brand">
        <RouterLink to="/admin" class="brand-lockup" aria-label="Admin dashboard">
          <span class="brand-mark">ZA</span>
          <div class="brand-copy"><strong>ZABIULLAH AZAMI</strong><span>ADMIN PORTFOLIO</span></div>
        </RouterLink>
        <button class="collapse-button desktop-only" type="button" :aria-label="collapsed ? 'Expand sidebar' : 'Collapse sidebar'" @click="collapsed = !collapsed">
          <ChevronLeft v-if="!collapsed" :size="16" /><ChevronRight v-else :size="16" />
        </button>
      </div>

      <p class="nav-label">Workspace</p>
      <nav class="sidebar-nav" aria-label="Admin navigation">
        <RouterLink v-for="item in nav" :key="item.name" :to="item.to" class="nav-item" :class="{ active: isActive(item.to) }" :title="collapsed ? item.name : undefined">
          <component :is="item.icon" :size="18" :stroke-width="1.7" />
          <span>{{ item.name }}</span>
        </RouterLink>
      </nav>

      <div class="sidebar-footer">
        <a href="/" target="_blank" rel="noopener" class="nav-item"><ExternalLink :size="18" /><span>View website</span></a>
        <button type="button" class="nav-item logout" :disabled="loggingOut" @click="logout"><LogOut :size="18" /><span>Logout</span></button>
      </div>
    </aside>

    <div class="admin-workspace">
      <header class="admin-topbar">
        <button class="mobile-menu-button" type="button" :aria-expanded="open" aria-label="Toggle admin menu" @click="open = !open">
          <X v-if="open" :size="20" /><Menu v-else :size="20" />
        </button>

        <div class="page-context">
          <div class="breadcrumbs"><RouterLink to="/admin">Admin</RouterLink><span>/</span><strong>{{ pageTitle }}</strong></div>
          <h2>{{ pageTitle }}</h2>
        </div>

        <form class="top-search" role="search" @submit.prevent="submitSearch">
          <Search :size="16" />
          <input v-model="search" type="search" aria-label="Search admin pages" placeholder="Search" />
          <kbd>⌘ K</kbd>
        </form>

        <button class="icon-button" type="button" aria-label="Messages" @click="router.push('/admin/messages')"><Bell :size="18" /></button>

        <div class="profile-menu-wrap">
          <button class="profile-button" type="button" :aria-expanded="profileOpen" @click="profileOpen = !profileOpen">
            <span class="profile-avatar">{{ adminInitials }}</span><span class="profile-name">{{ adminUser.name }}</span>
          </button>
          <div v-if="profileOpen" class="profile-menu">
            <RouterLink to="/admin/profile" @click="profileOpen=false"><User :size="16" /> Profile</RouterLink>
            <RouterLink to="/admin/settings" @click="profileOpen=false"><Settings :size="16" /> Settings</RouterLink>
            <button type="button" :disabled="loggingOut" @click="logout"><LogOut :size="16" /> Logout</button>
          </div>
        </div>
      </header>

      <div v-if="open" class="mobile-drawer">
        <RouterLink v-for="item in nav" :key="item.name" :to="item.to" class="nav-item" :class="{ active: isActive(item.to) }" @click="open=false"><component :is="item.icon" :size="18" /><span>{{ item.name }}</span></RouterLink>
        <a href="/" target="_blank" rel="noopener" class="nav-item" @click="open=false"><ExternalLink :size="18" /><span>View website</span></a>
        <button type="button" class="nav-item logout" :disabled="loggingOut" @click="logout"><LogOut :size="18" /><span>Logout</span></button>
      </div>

      <main class="admin-main"><RouterView /></main>
    </div>
    <ToastHost />
  </div>
</template>

<style scoped>
.admin-shell { --sidebar-width: 260px; display:flex; min-height:100vh; background:#000; color:#fff; }
.admin-shell.is-collapsed { --sidebar-width:78px; }
.admin-sidebar { position:sticky; top:0; z-index:50; display:flex; width:var(--sidebar-width); height:100vh; flex-direction:column; flex-shrink:0; border-right:1px solid #252525; background:#080808; transition:width 220ms ease; }
.sidebar-brand { position:relative; display:flex; height:82px; align-items:center; border-bottom:1px solid #252525; padding:0 18px; }
.brand-lockup { display:flex; min-width:0; align-items:center; gap:12px; color:#fff; text-decoration:none; }
.brand-mark { display:grid; width:42px; height:42px; flex:0 0 auto; place-items:center; border:1px solid #333; border-radius:12px; background:#101010; font-family:var(--font-mono); font-size:11px; font-weight:700; }
.brand-copy { display:grid; gap:4px; white-space:nowrap; }
.brand-copy strong { font-size:10px; letter-spacing:.13em; }.brand-copy span { color:#707070;font-size:9px;letter-spacing:.16em }
.collapse-button { position:absolute; right:-13px; display:grid; width:26px; height:26px; place-items:center; border:1px solid #252525; border-radius:999px; background:#101010; color:#a0a0a0; cursor:pointer; }
.nav-label { margin:24px 18px 10px; color:#707070;font-family:var(--font-mono);font-size:9px;letter-spacing:.18em;text-transform:uppercase }
.sidebar-nav { display:grid; gap:4px; padding:0 12px; }.sidebar-footer { display:grid; gap:4px; margin-top:auto; border-top:1px solid #252525; padding:12px }
.nav-item { display:flex; height:44px; align-items:center; gap:12px; border:1px solid transparent; border-radius:10px; padding:0 12px; color:#707070; font-size:13px; text-decoration:none; transition:all 180ms ease; cursor:pointer; background:transparent; width:100%; }
.nav-item:hover { border-color:#252525; background:#101010; color:#fff }.nav-item.active { border-color:#303030; background:#141414; color:#fff; box-shadow:inset 2px 0 0 #fff }.nav-item.logout:hover { color:#fff }
.admin-workspace { min-width:0; flex:1; }
.admin-topbar { position:sticky; top:0; z-index:40; display:flex;height:82px;align-items:center;gap:12px;border-bottom:1px solid #252525;background:rgba(0,0,0,.92);padding:0 32px;backdrop-filter:blur(16px) }
.page-context { min-width:150px }.breadcrumbs { display:flex;align-items:center;gap:6px;color:#707070;font-family:var(--font-mono);font-size:8px;text-transform:uppercase;letter-spacing:.12em }.breadcrumbs a{color:#707070;text-decoration:none}.breadcrumbs strong{color:#a0a0a0;font-weight:500}.page-context h2{margin:5px 0 0;font-size:16px;letter-spacing:-.02em}
.top-search { display:flex;height:40px;min-width:180px;max-width:300px;flex:1;align-items:center;gap:9px;margin-left:auto;border:1px solid #252525;border-radius:10px;background:#080808;padding:0 11px;color:#707070 }.top-search input{min-width:0;flex:1;border:0;outline:0;background:transparent;color:#fff;font:inherit;font-size:12px}.top-search input::placeholder{color:#707070}.top-search kbd{border:1px solid #252525;border-radius:5px;padding:2px 5px;color:#707070;font-family:var(--font-mono);font-size:8px}
.icon-button,.mobile-menu-button { display:grid;width:40px;height:40px;flex:0 0 auto;place-items:center;border:1px solid #252525;border-radius:10px;background:#080808;color:#a0a0a0;cursor:pointer }.icon-button:hover,.mobile-menu-button:hover{color:#fff;border-color:#3d3d3d}.mobile-menu-button{display:none}
.profile-menu-wrap { position:relative }.profile-button{display:flex;height:42px;align-items:center;gap:9px;border:0;background:transparent;color:#fff;cursor:pointer}.profile-avatar{display:grid;width:34px;height:34px;place-items:center;border:1px solid #333;border-radius:999px;background:#141414;font-family:var(--font-mono);font-size:9px}.profile-name{font-size:12px}.profile-menu{position:absolute;top:48px;right:0;width:180px;border:1px solid #252525;border-radius:12px;background:#101010;padding:6px;box-shadow:0 18px 50px rgba(0,0,0,.5)}.profile-menu a,.profile-menu button{display:flex;width:100%;height:38px;align-items:center;gap:9px;border:0;border-radius:8px;background:transparent;padding:0 10px;color:#a0a0a0;font:inherit;font-size:12px;text-decoration:none;cursor:pointer}.profile-menu a:hover,.profile-menu button:hover{background:#141414;color:#fff}
.admin-main { min-height:calc(100vh - 82px); padding:32px 36px 48px; }.mobile-drawer{display:none}
.is-collapsed .brand-copy,.is-collapsed .nav-label,.is-collapsed .nav-item span{display:none}.is-collapsed .sidebar-brand{justify-content:center;padding:0}.is-collapsed .brand-lockup{gap:0}.is-collapsed .nav-item{justify-content:center;padding:0}.is-collapsed .collapse-button{right:-13px}
@media(max-width:1024px){.admin-sidebar{display:none}.admin-shell{--sidebar-width:0}.admin-topbar{height:68px;padding:0 18px}.mobile-menu-button{display:grid}.page-context{min-width:0}.page-context h2{display:none}.top-search{max-width:none}.admin-main{min-height:calc(100vh - 68px);padding:24px 18px 40px}.mobile-drawer{position:fixed;z-index:45;top:68px;left:0;display:grid;width:min(300px,calc(100vw - 32px));height:calc(100vh - 68px);align-content:start;gap:4px;border-right:1px solid #252525;background:#080808;padding:14px;box-shadow:20px 0 60px rgba(0,0,0,.6)}}
@media(max-width:640px){.profile-name,.top-search kbd,.icon-button{display:none}.top-search{min-width:100px}.admin-topbar{gap:8px}.breadcrumbs{display:none}.page-context{flex:1}.admin-main{padding:20px 14px 32px}.profile-button{width:34px;padding:0}.profile-avatar{width:34px}}
</style>
