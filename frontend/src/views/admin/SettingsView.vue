<script setup>
import { onMounted, reactive, ref } from 'vue'
import { Save, ShieldCheck } from '@lucide/vue'
import api from '@/services/api'
import { authService } from '@/services/auth.service'
import { useToast } from '@/composables/useToast'
import { invalidateSiteData } from '@/data/useSiteData'
import AdminAlert from '@/components/admin/AdminAlert.vue'
import SkeletonList from '@/components/admin/SkeletonList.vue'
import FieldError from '@/components/admin/FieldError.vue'

const toast = useToast()
const loading = ref(true)
const saving = ref(false)
const error = ref('')
const errors = ref({})
const admin = ref(authService.getUser() || {})
const form = reactive({
  site_name: '',
  site_tagline: '',
  contact_email: '',
  footer_note: '',
  meta_description: '',
})

const load = async () => {
  loading.value = true
  error.value = ''
  try {
    const { data } = await api.get('/admin/settings')
    Object.assign(form, {
      site_name: '', site_tagline: '', contact_email: '', footer_note: '', meta_description: '',
      ...(data.data || {}),
    })
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

const save = async () => {
  saving.value = true
  errors.value = {}
  error.value = ''
  try {
    await api.put('/admin/settings', { ...form })
    toast.success('Settings saved successfully.')
    invalidateSiteData()
    await load()
  } catch (e) {
    errors.value = e.errors || {}
    if (!e.errors) error.value = e.message
    toast.error(e.errors ? 'Please fix the highlighted fields.' : (e.message || 'Could not save settings.'))
  } finally {
    saving.value = false
  }
}

onMounted(load)
</script>

<template>
  <div class="admin-page">
    <div class="admin-page-header">
      <div>
        <p class="section-label">Configure</p>
        <h1 class="text-3xl font-bold">Settings</h1>
        <p class="text-zinc-400 mt-2">Manage site-wide configuration and your admin session.</p>
      </div>
      <button @click="save" class="btn-primary" :disabled="saving || loading">
        <Save :size="18" /> {{ saving ? 'Saving...' : 'Save Settings' }}
      </button>
    </div>

    <AdminAlert :message="error" retry :loading="loading" @retry="load" />

    <SkeletonList v-if="loading" :rows="1" variant="cards" />
    <div v-else class="space-y-6">
      <div class="card-surface p-6">
        <h2 class="text-lg font-semibold mb-5">General</h2>
        <div class="grid sm:grid-cols-2 gap-4">
          <div class="sm:col-span-2">
            <label class="field-label">Site name</label>
            <input v-model="form.site_name" class="field-input" :class="{ invalid: errors.site_name }" />
            <FieldError :errors="errors" name="site_name" />
          </div>
          <div class="sm:col-span-2">
            <label class="field-label">Site tagline</label>
            <input v-model="form.site_tagline" class="field-input" :class="{ invalid: errors.site_tagline }" />
            <FieldError :errors="errors" name="site_tagline" />
          </div>
          <div class="sm:col-span-2">
            <label class="field-label">Contact email (optional)</label>
            <input v-model="form.contact_email" type="email" class="field-input" :class="{ invalid: errors.contact_email }" />
            <FieldError :errors="errors" name="contact_email" />
          </div>
          <div class="sm:col-span-2">
            <label class="field-label">Footer note (optional)</label>
            <input v-model="form.footer_note" class="field-input" :class="{ invalid: errors.footer_note }" />
            <FieldError :errors="errors" name="footer_note" />
          </div>
          <div class="sm:col-span-2">
            <label class="field-label">Meta description (optional)</label>
            <textarea v-model="form.meta_description" rows="3" class="field-input" :class="{ invalid: errors.meta_description }"></textarea>
            <FieldError :errors="errors" name="meta_description" />
          </div>
        </div>
      </div>

      <div class="card-surface p-6">
        <div class="flex items-center gap-3 mb-4">
          <span class="grid h-10 w-10 place-items-center rounded-xl border border-[#252525] bg-white/[0.04] text-zinc-300"><ShieldCheck :size="19" /></span>
          <div>
            <h2 class="text-lg font-semibold">Administrator</h2>
            <p class="text-zinc-500 text-xs mt-0.5">Credentials are configured in the backend .env file.</p>
          </div>
        </div>
        <dl class="grid sm:grid-cols-2 gap-4 text-sm">
          <div class="rounded-xl border border-[#252525] bg-[#0b0b0b] p-4">
            <dt class="text-xs text-zinc-500 uppercase tracking-wider">Name</dt>
            <dd class="mt-1.5 text-zinc-200">{{ admin.name || 'Administrator' }}</dd>
          </div>
          <div class="rounded-xl border border-[#252525] bg-[#0b0b0b] p-4">
            <dt class="text-xs text-zinc-500 uppercase tracking-wider">Email</dt>
            <dd class="mt-1.5 text-zinc-200 break-all">{{ admin.email || '—' }}</dd>
          </div>
        </dl>
      </div>

      <button type="button" @click="save" class="btn-primary" :disabled="saving">
        <Save :size="18" /> {{ saving ? 'Saving...' : 'Save Settings' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.field-input.invalid { border-color: rgba(248, 113, 113, 0.55); }
</style>
