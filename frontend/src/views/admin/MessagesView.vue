<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { Mail, MailOpen, Trash2, X } from '@lucide/vue'
import api from '@/services/api'
import ConfirmDialog from '@/components/admin/ConfirmDialog.vue'

const items = ref([])
const loading = ref(true)
const error = ref('')
const selected = ref(null)
const confirmId = ref(null)
let refreshTimer
let requestPending = false

const load = async (silent = false) => {
  if (requestPending) return
  requestPending = true
  if (!silent) loading.value = true
  error.value = ''
  try { const { data } = await api.get('/admin/messages'); items.value = data.data } catch (e) { error.value = e.message } finally {
    loading.value = false
    requestPending = false
  }
}
const openMsg = async (id) => {
  try { const { data } = await api.get(`/admin/messages/${id}`); selected.value = data.data; await load() } catch (e) { error.value = e.message }
}
const markRead = async (id) => {
  try { await api.patch(`/admin/messages/${id}/read`); await load(); if (selected.value?.id===id) selected.value.is_read = true } catch (e) { error.value = e.message }
}
const askDelete = (id) => { confirmId.value = id }
const removeMsg = async () => {
  const id = confirmId.value
  confirmId.value = null
  if (!id) return
  try { await api.delete(`/admin/messages/${id}`); if (selected.value?.id===id) selected.value=null; await load() } catch (e) { error.value = e.message }
}
onMounted(() => {
  load()
  refreshTimer = setInterval(() => {
    if (document.visibilityState === 'visible') load(true)
  }, 5000)
})
onUnmounted(() => clearInterval(refreshTimer))
</script>

<template>
  <div>
    <div class="mb-8">
      <p class="section-label">Inbox</p>
      <h1 class="text-3xl font-bold">Messages</h1>
      <p class="text-zinc-400 mt-2">Contact form submissions from your website. New messages appear automatically.</p>
    </div>

    <p v-if="error" class="mb-4 text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 text-sm">{{ error }}</p>

    <div class="grid xl:grid-cols-2 gap-6">
      <div class="card-surface overflow-hidden">
        <div v-if="loading" class="p-6 text-zinc-400">Loading...</div>
        <div v-else-if="items.length===0" class="p-6 text-zinc-500">No messages yet.</div>
        <div v-else class="divide-y divide-white/6">
          <button v-for="msg in items" :key="msg.id" @click="openMsg(msg.id)" class="w-full text-left p-5 hover:bg-white/[0.02] transition-colors">
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0">
                <div class="flex items-center gap-2 mb-1">
                  <component :is="msg.is_read ? MailOpen : Mail" :size="16" :class="msg.is_read ? 'text-zinc-500' : 'text-violet-400'" />
                  <p class="font-medium truncate">{{ msg.name }}</p>
                  <span v-if="!msg.is_read" class="text-[11px] px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300">New</span>
                </div>
                <p class="text-sm text-zinc-400 truncate">{{ msg.subject || '(No subject)' }}</p>
                <p class="text-xs text-zinc-500 mt-1 truncate">{{ msg.email }}</p>
              </div>
              <span class="text-xs text-zinc-500 shrink-0">{{ new Date(msg.created_at).toLocaleDateString() }}</span>
            </div>
          </button>
        </div>
      </div>

      <div class="card-surface p-6 min-h-[220px]">
        <div v-if="!selected" class="h-full flex items-center justify-center text-zinc-500 text-sm">Select a message to read it.</div>
        <div v-else>
          <div class="flex items-start justify-between gap-4 mb-5">
            <div>
              <p class="section-label mb-2">Message details</p>
              <h2 class="text-xl font-semibold">{{ selected.subject || '(No subject)' }}</h2>
              <p class="text-zinc-400 text-sm mt-2">
                From <span class="text-white">{{ selected.name }}</span>
                &lt;<a :href="`mailto:${selected.email}`" class="text-violet-300 hover:text-violet-200">{{ selected.email }}</a>&gt;
              </p>
              <p class="text-zinc-500 text-xs mt-1">Received {{ new Date(selected.created_at).toLocaleString() }}</p>
            </div>
            <button @click="selected=null" class="text-zinc-400 hover:text-white"><X :size="20" /></button>
          </div>
          <div class="mb-5">
            <p class="text-xs uppercase tracking-wider text-zinc-500 mb-2">Submitted message · plain text</p>
            <pre class="bg-white/[0.03] border border-white/6 rounded-xl p-5 text-zinc-300 leading-7 whitespace-pre-wrap break-words overflow-wrap-anywhere font-mono text-sm max-h-96 overflow-y-auto">{{ selected.message }}</pre>
          </div>
          <div class="flex gap-3">
            <button v-if="!selected.is_read" @click="markRead(selected.id)" class="btn-secondary !py-2 !px-4 !text-sm">Mark as read</button>
            <button @click="askDelete(selected.id)" class="btn-secondary !py-2 !px-4 !text-sm !border-red-500/30 !text-red-300 hover:!bg-red-500/10">Delete</button>
          </div>
        </div>
      </div>
    </div>

    <ConfirmDialog :show="confirmId !== null" title="Delete message" message="This message will be permanently removed. This action cannot be undone." confirm-text="Delete Message" @cancel="confirmId = null" @confirm="removeMsg" />
  </div>
</template>