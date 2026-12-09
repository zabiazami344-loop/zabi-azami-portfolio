<script setup>
import { ref, onMounted } from 'vue'
import { Plus, Pencil, Trash2, X } from '@lucide/vue'
import api from '@/services/api'
import ConfirmDialog from '@/components/admin/ConfirmDialog.vue'

const items = ref([])
const loading = ref(true)
const error = ref('')
const saving = ref(false)
const showForm = ref(false)
const editing = ref(null)
const imageFile = ref(null)
const confirmId = ref(null)
const form = ref({ title:'', slug:'', short_description:'', description:'', github_url:'', live_url:'', is_featured:false, is_published:false, sort_order:0, technologiesText:'' })

const reset = () => { form.value = { title:'', slug:'', short_description:'', description:'', github_url:'', live_url:'', is_featured:false, is_published:false, sort_order:0, technologiesText:'' }; editing.value=null; imageFile.value=null }
const load = async () => { loading.value=true; error.value=''; try { const {data}=await api.get('/admin/projects'); items.value=data.data } catch(e){ error.value=e.message } finally { loading.value=false } }
const openNew = () => { reset(); showForm.value=true }
const openEdit = (p) => { editing.value=p.id; form.value={ title:p.title, slug:p.slug, short_description:p.short_description||'', description:p.description||'', github_url:p.github_url||'', live_url:p.live_url||'', is_featured:!!p.is_featured, is_published:!!p.is_published, sort_order:p.sort_order||0, technologiesText:(p.technologies||[]).join(', ') }; imageFile.value=null; showForm.value=true }
const onFile = (e) => { imageFile.value = e.target.files?.[0] || null }

const save = async () => {
  saving.value=true; error.value=''
  try {
    const fd = new FormData()
    const techs = form.value.technologiesText.split(',').map(s=>s.trim()).filter(Boolean)
    Object.entries({ title:form.value.title, slug:form.value.slug, short_description:form.value.short_description, description:form.value.description, github_url:form.value.github_url, live_url:form.value.live_url, is_featured: form.value.is_featured ? 1 : 0, is_published: form.value.is_published ? 1 : 0, sort_order: form.value.sort_order }).forEach(([k,v]) => fd.append(k, v ?? ''))
    techs.forEach((t,i)=>fd.append(`technologies[${i}]`, t))
    if (imageFile.value) fd.append('cover_image', imageFile.value)
    if (editing.value) { fd.append('_method', 'PUT'); await api.post(`/admin/projects/${editing.value}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } }) }
    else { await api.post('/admin/projects', fd, { headers: { 'Content-Type': 'multipart/form-data' } }) }
    showForm.value=false; reset(); await load()
  } catch(e) { error.value = e.errors ? Object.values(e.errors).flat().join(' ') : e.message } finally { saving.value=false }
}
const askDelete = (id) => { confirmId.value = id }
const removeItem = async () => { const id = confirmId.value; confirmId.value = null; if(!id) return; try { await api.delete(`/admin/projects/${id}`); await load() } catch(e){ error.value=e.message } }
onMounted(load)
</script>

<template>
  <div>
    <div class="flex items-start justify-between gap-4 mb-8">
      <div>
        <p class="section-label">Manage</p>
        <h1 class="text-3xl font-bold">Projects</h1>
        <p class="text-zinc-400 mt-2">Create, edit, publish, and feature portfolio projects.</p>
      </div>
      <button class="btn-primary !py-3" @click="openNew"><Plus :size="18" /> Add Project</button>
    </div>

    <p v-if="error" class="mb-4 text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 text-sm">{{ error }}</p>

    <div v-if="showForm" class="card-surface p-6 mb-6">
      <div class="flex items-center justify-between mb-5"><h2 class="text-lg font-semibold">{{ editing ? 'Edit Project' : 'New Project' }}</h2><button @click="showForm=false" class="text-zinc-400 hover:text-white"><X :size="20" /></button></div>
      <div class="grid md:grid-cols-2 gap-4">
        <div><label class="field-label">Title</label><input v-model="form.title" class="field-input" /></div>
        <div><label class="field-label">Slug (optional)</label><input v-model="form.slug" class="field-input" placeholder="auto from title" /></div>
        <div class="md:col-span-2"><label class="field-label">Short description</label><textarea v-model="form.short_description" rows="3" class="field-input"></textarea></div>
        <div class="md:col-span-2"><label class="field-label">Description (optional)</label><textarea v-model="form.description" rows="5" class="field-input"></textarea></div>
        <div><label class="field-label">GitHub URL</label><input v-model="form.github_url" class="field-input" placeholder="https://github.com/..." /></div>
        <div><label class="field-label">Live URL</label><input v-model="form.live_url" class="field-input" placeholder="https://..." /></div>
        <div><label class="field-label">Technologies (comma separated)</label><input v-model="form.technologiesText" class="field-input" placeholder="Vue.js, Laravel, MySQL" /></div>
        <div><label class="field-label">Sort order</label><input v-model.number="form.sort_order" type="number" class="field-input" /></div>
        <div><label class="field-label">Cover image</label><input type="file" accept="image/*" @change="onFile" class="field-input !py-2.5" /></div>
        <div class="flex items-center gap-6 pt-7">
          <label class="flex items-center gap-2 text-sm text-zinc-300"><input type="checkbox" v-model="form.is_featured" class="accent-violet-500" /> Featured</label>
          <label class="flex items-center gap-2 text-sm text-zinc-300"><input type="checkbox" v-model="form.is_published" class="accent-violet-500" /> Published</label>
        </div>
      </div>
      <div class="mt-5 flex gap-3"><button class="btn-primary !py-3" @click="save" :disabled="saving">{{ saving ? 'Saving...' : 'Save Project' }}</button><button class="btn-secondary !py-3" @click="showForm=false">Cancel</button></div>
    </div>

    <div class="card-surface overflow-hidden">
      <div v-if="loading" class="p-6 text-zinc-400">Loading...</div>
      <div v-else-if="items.length===0" class="p-6 text-zinc-500">No projects yet.</div>
      <div v-else class="divide-y divide-white/6">
        <div v-for="p in items" :key="p.id" class="p-5 flex items-start justify-between gap-4">
          <div class="flex gap-4 min-w-0">
            <div class="w-20 h-14 rounded-lg bg-white/[0.04] border border-white/8 overflow-hidden shrink-0 flex items-center justify-center text-zinc-500 text-xs">
              <img v-if="p.cover_image_url" :src="p.cover_image_url" alt="" class="w-full h-full object-cover" />
              <span v-else>No image</span>
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <h3 class="font-semibold">{{ p.title }}</h3>
                <span class="text-xs px-2 py-1 rounded-full" :class="p.is_published ? 'bg-emerald-500/10 text-emerald-300' : 'bg-white/5 text-zinc-400'">{{ p.is_published ? 'Published' : 'Draft' }}</span>
                <span v-if="p.is_featured" class="text-xs px-2 py-1 rounded-full bg-violet-500/10 text-violet-300">Featured</span>
              </div>
              <p class="text-zinc-400 text-sm mt-1 truncate">{{ p.short_description }}</p>
              <p class="text-zinc-500 text-xs mt-2">{{ (p.technologies||[]).join(', ') || 'No technologies' }}</p>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button @click="openEdit(p)" class="p-2 rounded-lg border border-white/10 text-zinc-300 hover:text-white hover:border-violet-500/40"><Pencil :size="16" /></button>
            <button @click="askDelete(p.id)" class="p-2 rounded-lg border border-white/10 text-zinc-300 hover:text-red-300 hover:border-red-500/40"><Trash2 :size="16" /></button>
          </div>
        </div>
      </div>
    </div>

    <ConfirmDialog :show="confirmId !== null" title="Delete project" message="This project and its details will be permanently removed." confirm-text="Delete Project" @cancel="confirmId = null" @confirm="removeItem" />
  </div>
</template>