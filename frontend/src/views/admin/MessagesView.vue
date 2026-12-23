<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import {
  ArrowUpRight,
  Check,
  Inbox,
  Mail,
  MailOpen,
  RefreshCw,
  Reply,
  Search,
  Trash2,
} from '@lucide/vue'
import api from '@/services/api'
import { useToast } from '@/composables/useToast'
import AdminAlert from '@/components/admin/AdminAlert.vue'
import ConfirmDialog from '@/components/admin/ConfirmDialog.vue'

const toast = useToast()

const items = ref([])
const loading = ref(true)
const error = ref('')
const selected = ref(null)
const confirmId = ref(null)
const search = ref('')
const filter = ref('all')
const lastUpdated = ref(null)
let refreshTimer
let requestPending = false
let selectionRequest = 0

const unreadCount = computed(() => items.value.filter(message => !message.is_read).length)
const visibleItems = computed(() => {
  const query = search.value.trim().toLowerCase()
  return items.value.filter((message) => {
    if (filter.value === 'unread' && message.is_read) return false
    if (!query) return true
    return [message.name, message.email, message.subject, message.message]
      .some(value => value?.toLowerCase().includes(query))
  })
})
const replyHref = computed(() => {
  if (!selected.value) return '#'
  const subject = selected.value.subject?.trim() || 'Your message'
  const replySubject = /^re\s*:/i.test(subject) ? subject : `Re: ${subject}`
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: selected.value.email,
    su: replySubject,
  })
  return `https://mail.google.com/mail/?${params.toString()}`
})

const load = async (silent = false) => {
  if (requestPending) return
  requestPending = true
  if (!silent) loading.value = true
  error.value = ''
  try {
    const { data } = await api.get('/admin/messages')
    items.value = data.data
    if (selected.value) {
      const current = items.value.find(message => message.id === selected.value.id)
      selected.value = current ? { ...selected.value, ...current } : null
    }
    lastUpdated.value = new Date()
  } catch (e) {
    error.value = e.message
    if (!silent) toast.error(e.message)
  } finally {
    loading.value = false
    requestPending = false
  }
}

const openMsg = async (id) => {
  const request = ++selectionRequest
  selected.value = items.value.find(message => message.id === id) || null
  try {
    const { data } = await api.get(`/admin/messages/${id}`)
    if (request !== selectionRequest) return
    selected.value = data.data
    items.value = items.value.map(message => message.id === id ? { ...message, is_read: true } : message)
  } catch (e) {
    if (request === selectionRequest) {
      error.value = e.message
      toast.error(e.message)
    }
  }
}

const markRead = async (id) => {
  try {
    await api.patch(`/admin/messages/${id}/read`)
    items.value = items.value.map(message => message.id === id ? { ...message, is_read: true } : message)
    if (selected.value?.id === id) selected.value = { ...selected.value, is_read: true }
    toast.success('Message marked as read.')
    await load(true)
  } catch (e) {
    error.value = e.message
    toast.error(e.message)
  }
}

const askDelete = (id) => { confirmId.value = id }

const removeMsg = async () => {
  const id = confirmId.value
  confirmId.value = null
  if (!id) return
  try {
    await api.delete(`/admin/messages/${id}`)
    items.value = items.value.filter(message => message.id !== id)
    if (selected.value?.id === id) selected.value = null
    lastUpdated.value = new Date()
    toast.success('Message deleted.')
  } catch (e) {
    error.value = e.message
    toast.error(e.message)
  }
}

const initials = (name = '') => name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase() || '?'
const avatarStyle = (name = '') => {
  const hash = Array.from(name).reduce((total, character) => total + character.charCodeAt(0), 0)
  return { '--avatar-hue': `${252 + hash % 58}deg` }
}
const preview = (message) => message?.replace(/\s+/g, ' ').trim() || 'No message preview'
const formatDate = (value) => {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'Unknown date'
  const today = new Date()
  return date.toDateString() === today.toDateString()
    ? date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
    : date.toLocaleDateString([], { month: 'short', day: 'numeric' })
}
const formatFullDate = (value) => {
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? 'Unknown date' : date.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })
}

onMounted(() => {
  load()
  refreshTimer = window.setInterval(() => {
    if (document.visibilityState === 'visible') load(true)
  }, 5000)
})

onUnmounted(() => window.clearInterval(refreshTimer))
</script>

<template>
  <div class="messages-page admin-page space-y-6">
    <header class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p class="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white">
          <span class="h-px w-6 bg-white/[0.05]"></span> Inbox
        </p>
        <div class="flex flex-wrap items-center gap-3">
          <h1 class="text-3xl font-semibold tracking-tight text-white sm:text-4xl">Messages</h1>
          <span class="rounded-full border border-[#252525] bg-white/[0.05] px-2.5 py-1 text-xs font-medium text-white">{{ items.length }}</span>
        </div>
        <p class="mt-2 text-sm text-zinc-400">Contact form submissions from your website.</p>
      </div>
      <button
        type="button"
        @click="load()"
        :disabled="loading"
        class="inline-flex min-h-10 items-center justify-center gap-2 self-start rounded-xl border border-[#252525] bg-white/[0.03] px-3.5 text-sm font-medium text-zinc-300 transition hover:border-[#252525] hover:bg-white/[0.04] hover:text-white disabled:cursor-wait disabled:opacity-60 sm:self-auto"
      >
        <RefreshCw :size="15" :class="{ 'animate-spin': loading }" />
        Refresh
      </button>
    </header>

    <AdminAlert :message="error" retry :loading="loading" @retry="load()" />

    <div class="inbox-layout">
      <section class="inbox-panel min-w-0 overflow-hidden rounded-2xl" aria-label="Message inbox">
        <div class="border-b border-white/[0.07] p-4 sm:p-5">
          <label class="relative block">
            <Search :size="16" class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              v-model="search"
              type="search"
              placeholder="Search messages..."
              aria-label="Search messages"
              class="w-full rounded-xl border border-white/[0.08] bg-black/20 py-2.5 pl-10 pr-3 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-[#252525] focus:ring-0"
            />
          </label>
          <div class="mt-4 flex items-center gap-2">
            <button
              type="button"
              @click="filter = 'all'"
              class="rounded-lg px-3 py-1.5 text-xs font-medium transition"
              :class="filter === 'all' ? 'bg-white/[0.08] text-white' : 'text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-300'"
            >
              All <span class="ml-1 text-zinc-400">{{ items.length }}</span>
            </button>
            <button
              type="button"
              @click="filter = 'unread'"
              class="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition"
              :class="filter === 'unread' ? 'bg-white/[0.05] text-white' : 'text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-300'"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-white/[0.05]"></span>
              Unread <span class="text-white">{{ unreadCount }}</span>
            </button>
            <span v-if="lastUpdated" class="ml-auto hidden text-[10px] text-zinc-600 sm:inline">Live · {{ formatDate(lastUpdated) }}</span>
          </div>
        </div>

        <div class="message-list max-h-[min(68vh,720px)] overflow-y-auto">
          <div v-if="loading && items.length === 0" class="space-y-3 p-4" aria-label="Loading messages">
            <div v-for="row in 4" :key="row" class="flex animate-pulse items-center gap-3 rounded-xl p-3">
              <div class="h-10 w-10 rounded-full bg-white/[0.06]"></div>
              <div class="min-w-0 flex-1 space-y-2">
                <div class="h-3 w-1/3 rounded bg-white/[0.06]"></div>
                <div class="h-2.5 w-2/3 rounded bg-white/[0.04]"></div>
              </div>
            </div>
          </div>

          <div v-else-if="visibleItems.length === 0" class="inbox-empty px-6 py-12 text-center">
            <div class="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl border border-white/[0.08] bg-white/[0.025] text-zinc-500">
              <Inbox :size="21" />
            </div>
            <h2 class="text-sm font-semibold text-zinc-200">{{ items.length === 0 ? 'Your inbox is clear' : 'No matching messages' }}</h2>
            <p class="mx-auto mt-2 max-w-[230px] text-xs leading-5 text-zinc-500">
              {{ items.length === 0 ? 'New contact form submissions will show up here.' : 'Try a different search or switch back to all messages.' }}
            </p>
            <button v-if="filter === 'unread' || search" type="button" @click="filter = 'all'; search = ''" class="mt-4 text-xs font-medium text-white hover:text-white">
              Clear filters
            </button>
          </div>

          <div v-else class="space-y-1 p-2">
            <button
              v-for="message in visibleItems"
              :key="message.id"
              type="button"
              @click="openMsg(message.id)"
              :aria-current="selected?.id === message.id ? 'true' : undefined"
              class="message-row group w-full rounded-xl border p-3.5 text-left transition duration-200 sm:p-4"
              :class="selected?.id === message.id ? 'message-row-selected' : 'border-transparent hover:border-white/[0.06] hover:bg-white/[0.035]'"
            >
              <div class="flex items-start gap-3">
                <span class="sender-avatar mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full text-xs font-semibold" :style="avatarStyle(message.name)">
                  {{ initials(message.name) }}
                </span>
                <span class="min-w-0 flex-1">
                  <span class="flex items-center justify-between gap-2">
                    <span class="flex min-w-0 items-center gap-2">
                      <span class="truncate text-sm font-semibold" :class="message.is_read ? 'text-zinc-300' : 'text-white'">{{ message.name }}</span>
                      <span v-if="!message.is_read" class="h-1.5 w-1.5 shrink-0 rounded-full bg-white/[0.05] shadow-[0_0_8px_rgba(255,255,255,.7)]" aria-label="Unread"></span>
                    </span>
                    <time class="shrink-0 text-[10px] text-zinc-500" :datetime="message.created_at" :title="formatFullDate(message.created_at)">{{ formatDate(message.created_at) }}</time>
                  </span>
                  <span class="mt-1 block truncate text-xs" :class="message.is_read ? 'text-zinc-500' : 'font-medium text-white'">{{ message.subject || '(No subject)' }}</span>
                  <span class="mt-1.5 block truncate text-[11px] text-zinc-600">{{ message.email }}</span>
                  <span class="mt-2 block truncate text-[11px] leading-5 text-zinc-500">{{ preview(message.message) }}</span>
                </span>
              </div>
            </button>
          </div>
        </div>

        <div class="flex items-center justify-between border-t border-white/[0.07] px-4 py-3 text-[10px] text-zinc-600 sm:px-5">
          <span>{{ visibleItems.length }} {{ visibleItems.length === 1 ? 'message' : 'messages' }}</span>
          <span class="flex items-center gap-1.5"><i class="h-1.5 w-1.5 rounded-full bg-white"></i> Auto-updates every 5 seconds</span>
        </div>
      </section>

      <section class="detail-panel min-w-0 rounded-2xl" aria-label="Selected message details">
        <div v-if="!selected" class="flex min-h-[410px] flex-col items-center justify-center px-6 py-12 text-center">
          <div class="mb-5 grid h-16 w-16 place-items-center rounded-[22px] border border-[#252525] bg-white/[0.05] text-white">
            <MailOpen :size="26" />
          </div>
          <h2 class="text-base font-semibold text-zinc-200">Your messages, in one place</h2>
          <p class="mt-2 max-w-xs text-sm leading-6 text-zinc-500">Choose a conversation from the inbox to read the full message and reply.</p>
          <span class="mt-5 inline-flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.025] px-3 py-1.5 text-[10px] text-zinc-500">
            <Mail :size="12" /> {{ unreadCount }} unread
          </span>
        </div>

        <article v-else class="message-detail">
          <header class="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.07] px-5 py-5 sm:px-7 sm:py-6">
            <div class="min-w-0">
              <p class="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">Message details</p>
              <h2 class="break-words text-xl font-semibold leading-snug tracking-tight text-white sm:text-2xl">{{ selected.subject || '(No subject)' }}</h2>
            </div>
            <button
              type="button"
              @click="askDelete(selected.id)"
              class="inline-flex h-9 items-center gap-2 rounded-lg border border-[#252525] bg-[#141414] px-3 text-xs font-medium text-white transition hover:border-[#252525] hover:bg-[#1a1a1a] hover:text-white"
            >
              <Trash2 :size="14" /> Delete
            </button>
          </header>

          <div class="flex flex-wrap items-center gap-3 border-b border-white/[0.06] px-5 py-4 sm:px-7">
            <span class="sender-avatar grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-semibold" :style="avatarStyle(selected.name)">
              {{ initials(selected.name) }}
            </span>
            <div class="min-w-0 flex-1">
              <p class="truncate text-sm font-semibold text-zinc-100">{{ selected.name }}</p>
              <a :href="`mailto:${selected.email}`" class="mt-0.5 block truncate text-xs text-zinc-500 transition hover:text-white">{{ selected.email }}</a>
            </div>
            <time class="text-xs text-zinc-500" :datetime="selected.created_at" :title="formatFullDate(selected.created_at)">{{ formatFullDate(selected.created_at) }}</time>
          </div>

          <div class="message-content px-5 py-6 sm:px-7 sm:py-7">
            <p class="mb-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-zinc-500">Message</p>
            <div class="max-h-[min(50vh,520px)] overflow-y-auto rounded-xl border border-white/[0.06] bg-black/15 p-4 text-sm leading-7 text-zinc-300 whitespace-pre-wrap break-words sm:p-5">{{ selected.message }}</div>
          </div>

          <footer class="flex flex-wrap items-center gap-2 border-t border-white/[0.07] px-5 py-4 sm:px-7">
            <a :href="replyHref" target="_blank" rel="noopener noreferrer" aria-label="Reply in Gmail (opens in a new tab)" class="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-white px-4 text-xs font-semibold text-black transition hover:-translate-y-0.5 hover:bg-[#dcdcdc]">
              <Reply :size="15" /> Reply <ArrowUpRight :size="13" class="opacity-70" />
            </a>
            <button
              v-if="!selected.is_read"
              type="button"
              @click="markRead(selected.id)"
              class="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-white/[0.09] px-3.5 text-xs font-medium text-zinc-300 transition hover:border-[#252525] hover:bg-white/[0.05] hover:text-white"
            >
              <Check :size="14" /> Mark as read
            </button>
            <span v-else class="ml-1 inline-flex items-center gap-1.5 text-[11px] text-zinc-600"><Check :size="13" /> Read</span>
          </footer>
        </article>
      </section>
    </div>

    <ConfirmDialog
      :show="confirmId !== null"
      title="Delete message"
      message="This message will be permanently removed. This action cannot be undone."
      confirm-text="Delete Message"
      @cancel="confirmId = null"
      @confirm="removeMsg"
    />
  </div>
</template>

<style scoped>
.inbox-empty { min-height:220px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:32px 20px!important; }
.inbox-empty>div { margin:0 auto 14px!important; }
.inbox-empty h2,.inbox-empty p { width:100%; text-align:center; }
.messages-page { max-width:1180px; }
.messages-page header > div:first-child { min-width:0; }
.messages-page header button { height:40px; min-height:40px; }
.inbox-panel,.detail-panel { height:520px; border:1px solid #252525; background:#101010; box-shadow:none; }
.inbox-layout { display:grid; grid-template-columns:minmax(300px,.82fr) minmax(0,1.18fr); align-items:stretch; gap:18px; }
.inbox-panel { display:flex; flex-direction:column; }
.inbox-panel > div:first-child { flex:0 0 auto; }
.inbox-panel .message-list { min-height:0; flex:1; max-height:none!important; }
.inbox-panel > div:last-child { flex:0 0 auto; }
.detail-panel { display:flex; min-height:520px; overflow:hidden; }
.detail-panel > article { width:100%; }
.message-row { animation:inbox-enter 220ms ease both; }
.message-row-selected { border-color:#3d3d3d!important; background:#141414!important; box-shadow:inset 2px 0 0 #ffffff!important; }
.sender-avatar { border:1px solid #252525!important; background:#141414!important; color:#ffffff!important; }
.message-detail { animation:detail-enter 220ms ease both; }
.message-list,.message-content>div { scrollbar-color:#303030 transparent; scrollbar-width:thin; }
@keyframes inbox-enter { from{opacity:0;transform:translateY(4px)} to{opacity:1;transform:none} }
@keyframes detail-enter { from{opacity:.5;transform:translateY(4px)} to{opacity:1;transform:none} }
@media(max-width:1100px){.inbox-layout{grid-template-columns:minmax(280px,.9fr) minmax(0,1.1fr);gap:14px}}
@media(max-width:850px){.inbox-layout{grid-template-columns:minmax(0,1fr)}.inbox-panel,.detail-panel{height:auto;min-height:420px}.inbox-panel .message-list{max-height:55vh}.detail-panel{min-height:280px}.messages-page header{gap:12px}.messages-page header button{align-self:flex-start}}
@media(max-width:520px){.inbox-layout{gap:12px}.message-detail>header,.message-detail>div,.message-detail>footer{padding-inline:16px}}
@media(prefers-reduced-motion:reduce){.message-row,.message-detail{animation:none}}
</style>
