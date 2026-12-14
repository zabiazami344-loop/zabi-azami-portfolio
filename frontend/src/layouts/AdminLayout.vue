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
  <div class="admin-shell flex min-h-screen text-white">
    <aside class="admin-sidebar sticky top-0 hidden h-screen w-[268px] shrink-0 flex-col border-r border-white/[0.07] p-5 lg:flex">
      <div class="mb-10 flex items-center gap-3 px-1">
        <span class="grid h-11 w-11 place-items-center rounded-[14px] border border-violet-300/20 bg-gradient-to-br from-violet-500 to-indigo-600 text-sm font-bold text-white shadow-lg shadow-violet-950/40">ZA</span>
        <div>
          <p class="text-xs font-bold tracking-[0.16em] text-zinc-100">ZABIULLAH AZAMI</p>
          <p class="mt-1 text-[11px] text-zinc-500">Portfolio studio</p>
        </div>
      </div>

      <p class="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-600">Workspace</p>
      <nav class="flex-1 space-y-1.5" aria-label="Admin navigation">
        <RouterLink
          v-for="item in nav"
          :key="item.to"
          :to="item.to"
          class="group flex items-center gap-3 rounded-xl border px-3.5 py-3 text-[13px] font-medium transition duration-200"
          :class="isActive(item.to) ? 'border-violet-300/15 bg-gradient-to-r from-violet-500/[0.15] to-violet-500/[0.06] text-violet-100 shadow-[inset_2px_0_0_#a78bfa]' : 'border-transparent text-zinc-500 hover:border-white/[0.05] hover:bg-white/[0.035] hover:text-zinc-200'"
        >
          <component :is="item.icon" :size="17" :stroke-width="1.8" :class="isActive(item.to) ? 'text-violet-300' : 'text-zinc-500 group-hover:text-zinc-300'" />
          {{ item.name }}
        </RouterLink>
      </nav>

      <div class="space-y-1 border-t border-white/[0.07] pt-4">
        <a href="/" target="_blank" rel="noopener" class="flex items-center gap-3 rounded-xl px-3.5 py-3 text-xs font-medium text-zinc-500 transition hover:bg-white/[0.035] hover:text-zinc-200">
          <ExternalLink :size="18" /> View Website
        </a>
        <button @click="logout" class="flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-xs font-medium text-zinc-500 transition hover:bg-rose-400/[0.05] hover:text-rose-200">
          <LogOut :size="18" /> Logout
        </button>
      </div>
    </aside>

    <div class="min-w-0 flex-1">
      <div class="admin-mobile-bar sticky top-0 z-40 flex h-[68px] items-center justify-between border-b border-white/[0.07] px-5 backdrop-blur-xl lg:hidden">
        <div class="flex items-center gap-3">
          <span class="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-xs font-bold text-white">ZA</span>
          <div>
            <p class="text-xs font-bold tracking-[0.12em] text-zinc-100">ZABIULLAH AZAMI</p>
            <p class="mt-0.5 text-[10px] text-zinc-500">Admin workspace</p>
          </div>
        </div>
        <button @click="open = !open" :aria-expanded="open" aria-label="Toggle admin menu" class="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.08] text-zinc-300 transition hover:bg-white/[0.04]">
          <X v-if="open" :size="20" />
          <Menu v-else :size="20" />
        </button>
      </div>
      <div v-if="open" class="admin-mobile-menu space-y-1 border-b border-white/[0.07] px-4 py-3 lg:hidden">
        <RouterLink
          v-for="item in nav"
          :key="item.to"
          :to="item.to"
          @click="open = false"
          class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition"
          :class="isActive(item.to) ? 'bg-violet-400/10 text-violet-200' : 'text-zinc-400 hover:bg-white/[0.035] hover:text-white'"
        >
          <component :is="item.icon" :size="17" /> {{ item.name }}
        </RouterLink>
        <a href="/" target="_blank" rel="noopener" class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-zinc-400 hover:bg-white/[0.035] hover:text-white">
          <ExternalLink :size="17" /> View Website
        </a>
        <button @click="logout" class="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm text-zinc-400 hover:bg-rose-400/[0.05] hover:text-rose-200">
          <LogOut :size="17" /> Logout
        </button>
      </div>

      <main class="p-4 sm:p-7 lg:p-9">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style scoped>
.admin-shell {
  background:
    radial-gradient(ellipse at 78% 6%, rgba(109, 78, 171, 0.1), transparent 34rem),
    linear-gradient(135deg, #101018 0%, #111019 55%, #100f17 100%);
}
.admin-sidebar {
  background:
    radial-gradient(ellipse at 2% 0%, rgba(108, 73, 176, 0.1), transparent 19rem),
    rgba(12, 12, 19, 0.96);
}
.admin-mobile-bar,
.admin-mobile-menu {
  background: rgba(12, 12, 19, 0.94);
}
</style>
