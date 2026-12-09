<script setup>
import { ref, onMounted } from 'vue'
import { FolderKanban, Sparkles, Briefcase, Mail, CircleAlert } from '@lucide/vue'
import api from '@/services/api'

const stats = ref(null)
const recentMessages = ref([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const { data } = await api.get('/admin/dashboard')
    stats.value = data.data.stats
    recentMessages.value = data.data.recent_messages || []
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <div class="mb-8">
      <p class="section-label">Overview</p>
      <h1 class="text-3xl font-bold">Dashboard</h1>
      <p class="text-zinc-400 mt-2">Manage your portfolio content and messages.</p>
    </div>

    <p v-if="loading" class="text-zinc-400">Loading dashboard...</p>
    <p v-else-if="error" class="text-red-400">{{ error }}</p>

    <div v-else>
      <div class="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
        <div class="card-surface p-6">
          <div class="flex items-center justify-between mb-4"><span class="text-zinc-400 text-sm">Projects</span><FolderKanban :size="18" class="text-violet-400" /></div>
          <p class="text-3xl font-bold">{{ stats.projects }}</p>
        </div>
        <div class="card-surface p-6">
          <div class="flex items-center justify-between mb-4"><span class="text-zinc-400 text-sm">Skills</span><Sparkles :size="18" class="text-violet-400" /></div>
          <p class="text-3xl font-bold">{{ stats.skills }}</p>
        </div>
        <div class="card-surface p-6">
          <div class="flex items-center justify-between mb-4"><span class="text-zinc-400 text-sm">Services</span><Briefcase :size="18" class="text-violet-400" /></div>
          <p class="text-3xl font-bold">{{ stats.services }}</p>
        </div>
        <div class="card-surface p-6">
          <div class="flex items-center justify-between mb-4"><span class="text-zinc-400 text-sm">Messages</span><Mail :size="18" class="text-violet-400" /></div>
          <p class="text-3xl font-bold">{{ stats.messages }}</p>
          <p class="text-xs text-amber-300 mt-2 flex items-center gap-1" v-if="stats.unread_messages > 0"><CircleAlert :size="14" /> {{ stats.unread_messages }} unread</p>
        </div>
      </div>

      <div class="card-surface p-6">
        <div class="flex items-center justify-between mb-5">
          <h2 class="text-lg font-semibold">Recent Messages</h2>
          <RouterLink to="/admin/messages" class="text-sm text-violet-300 hover:text-violet-200">View all</RouterLink>
        </div>
        <div v-if="recentMessages.length === 0" class="text-zinc-500 text-sm">No messages yet.</div>
        <div v-else class="space-y-3">
          <div v-for="msg in recentMessages" :key="msg.id" class="flex items-start justify-between gap-4 py-3 border-b border-white/6 last:border-0">
            <div>
              <p class="font-medium text-sm">{{ msg.name }} <span class="text-zinc-500 font-normal">· {{ msg.email }}</span></p>
              <p class="text-zinc-400 text-sm mt-1">{{ msg.subject || '(No subject)' }}</p>
            </div>
            <span class="text-xs px-2 py-1 rounded-full" :class="msg.is_read ? 'bg-white/5 text-zinc-400' : 'bg-violet-500/15 text-violet-300'">{{ msg.is_read ? 'Read' : 'New' }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
