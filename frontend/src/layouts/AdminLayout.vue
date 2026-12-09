<script setup>
import { ref } from 'vue'
import { useRoute, useRouter, RouterLink, RouterView } from 'vue-router'
import { LayoutDashboard, FolderKanban, Sparkles, Briefcase, User, Mail, LogOut, Menu, X, ExternalLink } from '@lucide/vue'
import { authService } from '@/services/auth.service'

const route = useRoute()
const router = useRouter()
const open = ref(false)

const nav = [
  { name: 'Dashboard', to: '/admin', icon: LayoutDashboard },
  { name: 'Projects', to: '/admin/projects', icon: FolderKanban },
  { name: 'Skills', to: '/admin/skills', icon: Sparkles },
  { name: 'Services', to: '/admin/services', icon: Briefcase },
  { name: 'Profile', to: '/admin/profile', icon: User },
  { name: 'Messages', to: '/admin/messages', icon: Mail },
]

const isActive = (to) => route.path === to

const logout = async () => {
  await authService.logout()
  router.push({ name: 'admin-login' })
}
</script>

<template>
  <div class="min-h-screen bg-[#07080b] text-white flex">
    <aside class="hidden lg:flex w-72 border-r border-white/8 bg-[#0b0d12] flex-col p-6 sticky top-0 h-screen">
      <div class="flex items-center gap-3 mb-10">
        <span class="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white font-bold text-sm">ZA</span>
        <div>
          <p class="font-bold tracking-[0.14em] text-sm">ZABI AZAMI</p>
          <p class="text-xs text-zinc-500">Admin Dashboard</p>
        </div>
      </div>

      <nav class="space-y-2 flex-1">
        <RouterLink v-for="item in nav" :key="item.to" :to="item.to" class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all" :class="isActive(item.to) ? 'bg-violet-500/15 text-violet-200 border border-violet-500/20' : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'">
          <component :is="item.icon" :size="18" />
          {{ item.name }}
        </RouterLink>
      </nav>

      <div class="space-y-2 pt-6 border-t border-white/8">
        <a href="/" target="_blank" class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-zinc-400 hover:text-white hover:bg-white/[0.04]">
          <ExternalLink :size="18" /> View Website
        </a>
        <button @click="logout" class="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-zinc-400 hover:text-white hover:bg-white/[0.04]">
          <LogOut :size="18" /> Logout
        </button>
      </div>
    </aside>

    <div class="flex-1 min-w-0">
      <div class="lg:hidden sticky top-0 z-40 bg-[#0b0d12]/95 backdrop-blur border-b border-white/8 px-5 h-16 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <span class="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white font-bold text-xs">ZA</span>
          <span class="font-semibold text-sm">Admin</span>
        </div>
        <button @click="open = !open" class="p-2 text-zinc-300"><X v-if="open" :size="22" /><Menu v-else :size="22" /></button>
      </div>
      <div v-if="open" class="lg:hidden border-b border-white/8 bg-[#0b0d12] px-5 py-4 space-y-2">
        <RouterLink v-for="item in nav" :key="item.to" :to="item.to" @click="open=false" class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm" :class="isActive(item.to) ? 'bg-violet-500/15 text-violet-200' : 'text-zinc-400'">
          <component :is="item.icon" :size="18" /> {{ item.name }}
        </RouterLink>
        <button @click="logout" class="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-zinc-400"><LogOut :size="18" /> Logout</button>
      </div>

      <main class="p-5 sm:p-8 lg:p-10">
        <RouterView />
      </main>
    </div>
  </div>
</template>
