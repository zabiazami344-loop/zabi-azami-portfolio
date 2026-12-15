<script setup>
import { ref, onMounted } from 'vue'
import { Plus, Trash2, Save } from '@lucide/vue'
import api from '@/services/api'

const loading = ref(true)
const saving = ref(false)
const error = ref('')
const success = ref('')
const form = ref({ first_name:'', last_name:'', full_name:'', title:'', tagline:'', intro:'', bio:'', about_approach:'', email_public:'', location:'', social_links:[] })

const load = async () => {
  loading.value = true; error.value = ''
  try {
    const { data } = await api.get('/admin/profile')
    if (data.data) form.value = { ...form.value, ...data.data, social_links: data.data.social_links || [] }
  } catch (e) { error.value = e.message } finally { loading.value = false }
}
const addLink = () => form.value.social_links.push({ platform:'', url:'', icon:'', is_visible:true })
const removeLink = (i) => form.value.social_links.splice(i,1)
const save = async () => {
  saving.value = true; error.value = ''; success.value = ''
  try {
    await api.put('/admin/profile', form.value)
    success.value = 'Profile updated successfully.'
    await load()
  } catch (e) { error.value = e.errors ? Object.values(e.errors).flat().join(' ') : e.message } finally { saving.value = false }
}
onMounted(load)
</script>

<template>
  <div class="admin-page">
    <div class="admin-page-header">
      <p class="section-label">Manage</p>
      <h1 class="text-3xl font-bold">Profile</h1>
      <p class="text-zinc-400 mt-2">Update your public portfolio information.</p>
    </div>

    <p v-if="loading" class="text-zinc-400">Loading...</p>
    <div v-else class="space-y-6">
      <p v-if="error" class="text-white bg-[#141414] border border-[#252525] rounded-lg px-4 py-3 text-sm">{{ error }}</p>
      <p v-if="success" class="text-white bg-[#141414] border border-[#252525] rounded-lg px-4 py-3 text-sm">{{ success }}</p>

      <div class="card-surface p-6">
        <h2 class="text-lg font-semibold mb-5">Basic Information</h2>
        <div class="grid md:grid-cols-2 gap-4">
          <div><label class="field-label">First name</label><input v-model="form.first_name" class="field-input" /></div>
          <div><label class="field-label">Last name</label><input v-model="form.last_name" class="field-input" /></div>
          <div class="md:col-span-2"><label class="field-label">Full name</label><input v-model="form.full_name" class="field-input" /></div>
          <div class="md:col-span-2"><label class="field-label">Professional title</label><input v-model="form.title" class="field-input" /></div>
          <div class="md:col-span-2"><label class="field-label">Tagline</label><input v-model="form.tagline" class="field-input" /></div>
          <div class="md:col-span-2"><label class="field-label">Hero intro</label><textarea v-model="form.intro" rows="3" class="field-input"></textarea></div>
          <div class="md:col-span-2"><label class="field-label">Bio</label><textarea v-model="form.bio" rows="5" class="field-input"></textarea></div>
          <div class="md:col-span-2"><label class="field-label">Approach / work style</label><textarea v-model="form.about_approach" rows="4" class="field-input"></textarea></div>
          <div><label class="field-label">Public email (optional)</label><input v-model="form.email_public" class="field-input" /></div>
          <div><label class="field-label">Location (optional)</label><input v-model="form.location" class="field-input" /></div>
        </div>
      </div>

      <div class="card-surface p-6">
        <div class="flex items-center justify-between mb-5">
          <h2 class="text-lg font-semibold">Social Links</h2>
          <button @click="addLink" class="btn-secondary !py-2 !px-4 !text-sm"><Plus :size="16" /> Add Link</button>
        </div>
        <div class="space-y-4">
          <div v-for="(link, i) in form.social_links" :key="i" class="grid md:grid-cols-12 gap-3 items-end">
            <div class="md:col-span-3"><label class="field-label">Platform</label><input v-model="link.platform" class="field-input" placeholder="GitHub" /></div>
            <div class="md:col-span-5"><label class="field-label">URL</label><input v-model="link.url" class="field-input" placeholder="https://..." /></div>
            <div class="md:col-span-2"><label class="field-label">Icon key</label><input v-model="link.icon" class="field-input" placeholder="github" /></div>
            <div class="md:col-span-2 flex gap-2">
              <label class="flex items-center gap-2 text-sm text-zinc-300 pb-3"><input type="checkbox" v-model="link.is_visible" class="accent-white" /> Visible</label>
              <button @click="removeLink(i)" class="p-3 rounded-lg border border-[#252525] text-zinc-400 hover:text-white ml-auto"><Trash2 :size="16" /></button>
            </div>
          </div>
          <p v-if="!form.social_links.length" class="text-zinc-500 text-sm">No social links added.</p>
        </div>
      </div>

      <button @click="save" class="btn-primary" :disabled="saving"><Save :size="18" /> {{ saving ? 'Saving...' : 'Save Profile' }}</button>
    </div>
  </div>
</template>
