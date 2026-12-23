<script setup>
import { ref, onMounted } from 'vue'
import { FolderKanban, Sparkles, Briefcase, Mail, ArrowRight } from '@lucide/vue'
import api from '@/services/api'
import AdminAlert from '@/components/admin/AdminAlert.vue'
import SkeletonList from '@/components/admin/SkeletonList.vue'

const stats = ref({ projects: 0, skills: 0, services: 0, messages: 0, unread_messages: 0 })
const recentMessages = ref([])
const loading = ref(true)
const error = ref('')

const load = async () => {
  loading.value = true
  error.value = ''
  try {
    const { data } = await api.get('/admin/dashboard')
    stats.value = data.data.stats
    recentMessages.value = data.data.recent_messages || []
  } catch (err) {
    error.value = err.message || 'Could not load dashboard.'
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<template>
  <div class="dashboard-page">
    <header class="dashboard-header">
      <div>
        <p class="section-label">Overview</p>
        <h1>Dashboard</h1>
        <p>Manage your portfolio content and messages.</p>
      </div>
      <div class="dashboard-status"><span></span> Workspace online</div>
    </header>

    <AdminAlert :message="error" retry :loading="loading" @retry="load" />

    <SkeletonList v-if="loading" class="mb-[18px]" :rows="4" variant="stats" />

    <div v-else>
      <section class="dashboard-stats" aria-label="Portfolio statistics">
        <RouterLink to="/admin/projects" class="stat-card">
          <div class="stat-card-top"><span>Projects</span><span class="stat-icon "><FolderKanban :size="18" /></span></div>
          <strong>{{ stats.projects }}</strong>
          <small>Portfolio projects <ArrowRight :size="14" /></small>
        </RouterLink>

        <RouterLink to="/admin/skills" class="stat-card">
          <div class="stat-card-top"><span>Skills</span><span class="stat-icon "><Sparkles :size="18" /></span></div>
          <strong>{{ stats.skills }}</strong>
          <small>Skill categories <ArrowRight :size="14" /></small>
        </RouterLink>

        <RouterLink to="/admin/services" class="stat-card">
          <div class="stat-card-top"><span>Services</span><span class="stat-icon "><Briefcase :size="18" /></span></div>
          <strong>{{ stats.services }}</strong>
          <small>Active services <ArrowRight :size="14" /></small>
        </RouterLink>

        <RouterLink to="/admin/messages" class="stat-card">
          <div class="stat-card-top"><span>Messages</span><span class="stat-icon "><Mail :size="18" /></span></div>
          <strong>{{ stats.messages }}</strong>
          <small v-if="stats.unread_messages > 0" class="unread"><span></span>{{ stats.unread_messages }} unread</small>
          <small v-else>Inbox messages <ArrowRight :size="14" /></small>
        </RouterLink>
      </section>

      <section class="messages-panel">
        <header>
          <div><p>Inbox</p><h2>Recent Messages</h2></div>
          <RouterLink to="/admin/messages">View all <ArrowRight :size="15" /></RouterLink>
        </header>

        <div v-if="recentMessages.length === 0" class="empty-messages">
          <span class="empty-icon"><Mail :size="21" /></span>
          <div><strong>No messages yet</strong><p>New contact messages will appear here.</p></div>
        </div>

        <div v-else class="message-list">
          <div v-for="msg in recentMessages" :key="msg.id" class="message-row">
            <div class="message-avatar">{{ (msg.name || '?').charAt(0).toUpperCase() }}</div>
            <div class="message-copy">
              <p>{{ msg.name }} <span>{{ msg.email }}</span></p>
              <small>{{ msg.subject || '(No subject)' }}</small>
            </div>
            <span class="message-state" :class="{ unread: !msg.is_read }">{{ msg.is_read ? 'Read' : 'New' }}</span>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.dashboard-page { max-width: 1180px; margin: 0 auto; }
.dashboard-header { display: flex; align-items: flex-end; justify-content: space-between; gap: 20px; margin-bottom: 46px; }
.dashboard-header .section-label { margin-bottom: 18px; color: #ffffff; }
.dashboard-header .section-label::before { background: #ffffff; }
.dashboard-header h1 { margin: 0; font-family: var(--font-heading); font-size: clamp(38px,5vw,64px); line-height: .98; letter-spacing: -.055em; }
.dashboard-header > div > p:last-child { margin: 12px 0 0; color: #707070; font-size: 15px; }
.dashboard-status { display: inline-flex; align-items: center; gap: 9px; margin-bottom: 4px; color: #707070; font-family: var(--font-mono); font-size: 9px; letter-spacing: .16em; text-transform: uppercase; }
.dashboard-status span { width: 7px; height: 7px; border-radius: 50%; background: #ffffff; box-shadow: 0 0 14px rgba(255,255,255,.55); }
.dashboard-stats { display: grid; grid-template-columns: repeat(4,minmax(0,1fr)); gap: 18px; margin-bottom: 18px; }
.stat-card { min-width: 0; padding: 28px; border: 1px solid #252525; border-radius: 18px; background: #101010; color: inherit; text-decoration: none; transition: transform 280ms cubic-bezier(.22,.7,.2,1),border-color 280ms ease,background 280ms ease,box-shadow 280ms ease; }
.stat-card:hover { transform: translateY(-4px); border-color: #3d3d3d; background: #141414; box-shadow: 0 26px 64px rgba(0,0,0,.55); }
.stat-card-top { display: flex; align-items: center; justify-content: space-between; color: #a0a0a0; font-family: var(--font-mono); font-size: 10px; letter-spacing: .08em; text-transform: uppercase; }
.stat-icon { display: grid; width: 46px; height: 46px; place-items: center; border: 1px solid #2c2c2c; border-radius: 999px; color: #ffffff; }
.stat-card:hover .stat-icon { border-color: rgba(255,255,255,.55); background: rgba(255,255,255,.10); }
.stat-icon { background: transparent; }
.stat-card > strong { display: block; margin: 34px 0 22px; font-family: var(--font-heading); font-size: 44px; line-height: 1; letter-spacing: -.05em; }
.stat-card > small { display: flex; align-items: center; justify-content: space-between; color: #707070; font-family: var(--font-mono); font-size: 9px; letter-spacing: .04em; }
.stat-card > small svg { transition: transform 220ms ease; }.stat-card:hover > small svg { transform: translateX(4px); }
.stat-card > small.unread { justify-content:flex-start;gap:7px;color:#ffffff }.unread > span { width:6px;height:6px;border-radius:50%;background:#ffffff }
.messages-panel { overflow: hidden; border: 1px solid #252525; border-radius: 18px; background: #101010; }
.messages-panel header { display:flex;align-items:center;justify-content:space-between;padding:22px 28px;border-bottom:1px solid #252525 }
.messages-panel header p { margin:0 0 6px;color:#707070;font-family:var(--font-mono);font-size:9px;font-weight:700;letter-spacing:.18em;text-transform:uppercase }.messages-panel header h2 { margin:0;font-size:18px;letter-spacing:-.025em }.messages-panel header a { display:flex;align-items:center;gap:7px;color:#ffffff;font-size:12px;text-decoration:none }.messages-panel header a:hover { color:#ecfdf7 }
.empty-messages { display:flex;align-items:center;gap:14px;padding:32px 28px }.empty-icon { display:grid;width:46px;height:46px;place-items:center;border:1px solid #2c2c2c;border-radius:999px;color:#707070 }.empty-messages strong { display:block;font-size:14px }.empty-messages p { margin:5px 0 0;color:#707070;font-size:12px }
.message-list { padding:0 28px }.message-row { display:flex;align-items:center;gap:14px;padding:16px 0;border-bottom:1px solid #202020 }.message-row:last-child { border-bottom:0 }.message-avatar { display:grid;width:42px;height:42px;flex:0 0 auto;place-items:center;border:1px solid #2c2c2c;border-radius:999px;background:#0a0a0a;color:#ffffff;font-size:12px;font-weight:700 }.message-copy { min-width:0;flex:1 }.message-copy p { margin:0;font-size:13px;font-weight:600 }.message-copy p span { color:#707070;font-weight:400 }.message-copy small { display:block;margin-top:5px;color:#a0a0a0;font-size:12px }.message-state { padding:6px 9px;border:1px solid #252525;border-radius:999px;color:#707070;font-size:9px }.message-state.unread { border-color:rgba(255,255,255,.35);background:rgba(255,255,255,.08);color:#ffffff }
@media (max-width:1120px){.dashboard-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.dashboard-header{align-items:flex-start;margin-bottom:32px}.dashboard-status{display:none}.dashboard-header h1{font-size:42px}.dashboard-stats{grid-template-columns:minmax(0,1fr);gap:12px}.stat-card{padding:24px}.stat-card>strong{margin:24px 0 18px}.messages-panel header{padding:18px}.message-list{padding:0 18px}.message-copy p span{display:none}.empty-messages{padding:26px 18px}}
</style>
