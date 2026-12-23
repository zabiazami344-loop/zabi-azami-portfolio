<script setup>
import { onMounted, reactive, ref } from 'vue'
import { Plus, Save, Trash2 } from '@lucide/vue'
import api from '@/services/api'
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

const form = reactive({
  first_name: '',
  last_name: '',
  full_name: '',
  title: '',
  tagline: '',
  intro: '',
  bio: '',
  about_approach: '',
  email_public: '',
  location: '',
  about_points: [],
  social_links: [],
})

const load = async () => {
  loading.value = true
  error.value = ''
  try {
    const { data } = await api.get('/admin/profile')
    const profile = data.data || {}
    Object.assign(form, {
      first_name: '', last_name: '', full_name: '', title: '', tagline: '',
      intro: '', bio: '', about_approach: '', email_public: '', location: '',
      about_points: [], social_links: [],
      ...profile,
      about_points: Array.isArray(profile.about_points) ? profile.about_points.map((p) => ({ ...p })) : [],
      social_links: Array.isArray(profile.social_links) ? profile.social_links.map((link) => ({ ...link })) : [],
    })
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

const addLink = () => form.social_links.push({ platform: '', url: '', icon: '', is_visible: true })
const removeLink = (i) => form.social_links.splice(i, 1)
const addPoint = () => form.about_points.push({ title: '', text: '' })
const removePoint = (i) => form.about_points.splice(i, 1)

const save = async () => {
  saving.value = true
  errors.value = {}
  error.value = ''
  try {
    await api.put('/admin/profile', { ...form })
    toast.success('Profile updated successfully.')
    invalidateSiteData()
    await load()
  } catch (e) {
    errors.value = e.errors || {}
    if (!e.errors) error.value = e.message
    toast.error(e.errors ? 'Please fix the highlighted fields.' : (e.message || 'Could not save profile.'))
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
        <p class="section-label">Manage</p>
        <h1 class="text-3xl font-bold">Profile</h1>
        <p class="text-zinc-400 mt-2">Update your public portfolio information.</p>
      </div>
      <button @click="save" class="btn-primary" :disabled="saving || loading">
        <Save :size="18" /> {{ saving ? 'Saving...' : 'Save Profile' }}
      </button>
    </div>

    <AdminAlert :message="error" retry :loading="loading" @retry="load" />

    <SkeletonList v-if="loading" :rows="2" variant="cards" />
    <div v-else class="space-y-6">
      <div class="card-surface p-6">
        <h2 class="text-lg font-semibold mb-5">Basic Information</h2>
        <div class="grid md:grid-cols-2 gap-4">
          <div>
            <label class="field-label">First name</label>
            <input v-model="form.first_name" class="field-input" :class="{ invalid: errors.first_name }" />
            <FieldError :errors="errors" name="first_name" />
          </div>
          <div>
            <label class="field-label">Last name</label>
            <input v-model="form.last_name" class="field-input" :class="{ invalid: errors.last_name }" />
            <FieldError :errors="errors" name="last_name" />
          </div>
          <div class="md:col-span-2">
            <label class="field-label">Full name</label>
            <input v-model="form.full_name" class="field-input" :class="{ invalid: errors.full_name }" />
            <FieldError :errors="errors" name="full_name" />
          </div>
          <div class="md:col-span-2">
            <label class="field-label">Professional title</label>
            <input v-model="form.title" class="field-input" :class="{ invalid: errors.title }" />
            <FieldError :errors="errors" name="title" />
          </div>
          <div class="md:col-span-2">
            <label class="field-label">Tagline</label>
            <input v-model="form.tagline" class="field-input" :class="{ invalid: errors.tagline }" />
            <FieldError :errors="errors" name="tagline" />
          </div>
          <div class="md:col-span-2">
            <label class="field-label">Hero intro</label>
            <textarea v-model="form.intro" rows="3" class="field-input" :class="{ invalid: errors.intro }"></textarea>
            <FieldError :errors="errors" name="intro" />
          </div>
          <div class="md:col-span-2">
            <label class="field-label">Bio</label>
            <textarea v-model="form.bio" rows="5" class="field-input" :class="{ invalid: errors.bio }"></textarea>
            <FieldError :errors="errors" name="bio" />
          </div>
          <div class="md:col-span-2">
            <label class="field-label">Approach / work style</label>
            <textarea v-model="form.about_approach" rows="4" class="field-input" :class="{ invalid: errors.about_approach }"></textarea>
            <FieldError :errors="errors" name="about_approach" />
          </div>
          <div>
            <label class="field-label">Public email (optional)</label>
            <input v-model="form.email_public" type="email" class="field-input" :class="{ invalid: errors.email_public }" />
            <FieldError :errors="errors" name="email_public" />
          </div>
          <div>
            <label class="field-label">Location (optional)</label>
            <input v-model="form.location" class="field-input" :class="{ invalid: errors.location }" />
            <FieldError :errors="errors" name="location" />
          </div>
        </div>
      </div>

      <div class="card-surface p-6">
        <div class="flex items-center justify-between mb-5 gap-3">
          <h2 class="text-lg font-semibold">About Points</h2>
          <button type="button" @click="addPoint" class="btn-secondary !py-2 !px-4 !text-sm"><Plus :size="16" /> Add Point</button>
        </div>
        <div class="space-y-4">
          <div v-for="(point, i) in form.about_points" :key="i" class="rounded-xl border border-[#252525] bg-[#0b0b0b] p-4 space-y-3">
            <div class="flex items-center justify-between gap-3">
              <span class="text-xs text-zinc-500">Point {{ i + 1 }}</span>
              <button type="button" @click="removePoint(i)" class="p-2 rounded-lg border border-[#252525] text-zinc-400 hover:text-white" aria-label="Remove point"><Trash2 :size="15" /></button>
            </div>
            <div>
              <label class="field-label">Title</label>
              <input v-model="point.title" class="field-input" :class="{ invalid: errors[`about_points.${i}.title`] }" placeholder="What I Build" />
              <FieldError :errors="errors" :name="`about_points.${i}.title`" />
            </div>
            <div>
              <label class="field-label">Text</label>
              <textarea v-model="point.text" rows="3" class="field-input" :class="{ invalid: errors[`about_points.${i}.text`] }"></textarea>
              <FieldError :errors="errors" :name="`about_points.${i}.text`" />
            </div>
          </div>
          <p v-if="!form.about_points.length" class="text-zinc-500 text-sm">No about points added.</p>
        </div>
      </div>

      <div class="card-surface p-6">
        <div class="flex items-center justify-between mb-5 gap-3">
          <h2 class="text-lg font-semibold">Social Links</h2>
          <button type="button" @click="addLink" class="btn-secondary !py-2 !px-4 !text-sm"><Plus :size="16" /> Add Link</button>
        </div>
        <div class="space-y-4">
          <div v-for="(link, i) in form.social_links" :key="i" class="grid md:grid-cols-12 gap-3 items-end">
            <div class="md:col-span-3">
              <label class="field-label">Platform</label>
              <input v-model="link.platform" class="field-input" :class="{ invalid: errors[`social_links.${i}.platform`] }" placeholder="GitHub" />
              <FieldError :errors="errors" :name="`social_links.${i}.platform`" />
            </div>
            <div class="md:col-span-5">
              <label class="field-label">URL</label>
              <input v-model="link.url" class="field-input" :class="{ invalid: errors[`social_links.${i}.url`] }" placeholder="https://..." />
              <FieldError :errors="errors" :name="`social_links.${i}.url`" />
            </div>
            <div class="md:col-span-2">
              <label class="field-label">Icon key</label>
              <input v-model="link.icon" class="field-input" :class="{ invalid: errors[`social_links.${i}.icon`] }" placeholder="github" />
            </div>
            <div class="md:col-span-2 flex gap-2">
              <label class="flex items-center gap-2 text-sm text-zinc-300 pb-3"><input type="checkbox" v-model="link.is_visible" /> Visible</label>
              <button type="button" @click="removeLink(i)" class="p-3 rounded-lg border border-[#252525] text-zinc-400 hover:text-white ml-auto" aria-label="Remove link"><Trash2 :size="16" /></button>
            </div>
          </div>
          <p v-if="!form.social_links.length" class="text-zinc-500 text-sm">No social links added.</p>
        </div>
      </div>

      <button type="button" @click="save" class="btn-primary" :disabled="saving">
        <Save :size="18" /> {{ saving ? 'Saving...' : 'Save Profile' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.field-input.invalid { border-color: rgba(248, 113, 113, 0.55); }
</style>
