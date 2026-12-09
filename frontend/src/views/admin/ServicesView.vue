<script setup>
import { ref, onMounted } from 'vue'
import { Plus, Pencil, Trash2, X } from '@lucide/vue'
import api from '@/services/api'
import ConfirmDialog from '@/components/admin/ConfirmDialog.vue'

const items = ref([])
const loading = ref(true)
const error = ref('')
const saving = ref(false)
const editing = ref(null)
const form = ref({ title: '', description: '', icon: 'globe', sort_order: 0, is_visible: true })
const showForm = ref(false)
const confirmId = ref(null)

const reset = () => { form.value = { title: '', description: '', icon: 'globe', sort_order: 0, is_visible: true }; editing.value = null }
const load = async () => {
  loading.value = true; error.value = ''
  try { const { data } = await api.get('/admin/services'); items.value = data.data } catch (e) { error.value = e.message } finally { loading.value = false }
}
const openNew = () => { reset(); showForm.value = true }
const openEdit = (item) => { editing.value = item.id; form.value = { title: item.title, description: item.description, icon: item.icon || 'globe', sort_order: item.sort_order || 0, is_visible: !!item.is_visible }; showForm.value = true }
const save = async () => {
  saving.value = true; error.value = ''
  try {
    if (editing.value) await api.put(`/admin/services/${editing.value}`, form.value)
    else await api.post('/admin/services', form.value)
    showForm.value = false; reset(); await load()
  } catch (e) { error.value = e.errors ? Object.values(e.errors).flat().join(' ') : e.message } finally { saving.value = false }
}
const askDelete = (id) => { confirmId.value = id }
const removeItem = async () => {
  const id = confirmId.value; confirmId.value = null; if (!id) return
  try { await api.delete(`/admin/services/${id}`); await load() } catch (e) { error.value = e.message }
}
onMounted(load)
</script>

<template>
  <div>
    <div class="flex items-start justify-between gap-4 mb-8">
      <div>
        <p class="section-label">Manage</p>
        <h1 class="text-3xl font-bold">Services</h1>
        <p class="text-zinc-400 mt-2">Add, edit, or remove services shown on the website.</p>
      </div>
      <button class="btn-primary !py-3" @click="openNew"><Plus :size="18" /> Add Service</button>
    </div>

    <p v-if="error" class="mb-4 text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 text-sm">{{ error }}</p>

    <div v-if="showForm" class="card-surface p-6 mb-6">
      <div class="flex items-center justify-between mb-5">
        <h2 class="text-lg font-semibold">{{ editing ? 'Edit Service' : 'New Service' }}</h2>
        <button @click="showForm=false" class="text-zinc-400 hover:text-white"><X :size="20" /></button>
      </div>
      <div class="grid md:grid-cols-2 gap-4">
        <div><label class="field-label">Title</label><input v-model="form.title" class="field-input" /></div>
        <div><label class="field-label">Icon key</label><input v-model="form.icon" class="field-input" placeholder="globe / server / bot..." /></div>
        <div class="md:col-span-2"><label class="field-label">Description</label><textarea v-model="form.description" rows="4" class="field-input"></textarea></div>
        <div><label class="field-label">Sort order</label><input v-model.number="form.sort_order" type="number" class="field-input" /></div>
        <label class="flex items-center gap-3 text-sm text-zinc-300 mt-7"><input type="checkbox" v-model="form.is_visible" class="accent-violet-500" /> Visible on website</label>
      </div>
      <div class="mt-5 flex gap-3"><button class="btn-primary !py-3" @click="save" :disabled="saving">{{ saving ? 'Saving...' : 'Save' }}</button><button class="btn-secondary !py-3" @click="showForm=false">Cancel</button></div>
    </div>

    <div class="card-surface overflow-hidden">
      <div v-if="loading" class="p-6 text-zinc-400">Loading...</div>
      <div v-else-if="items.length===0" class="p-6 text-zinc-500">No services yet.</div>
      <div v-else class="divide-y divide-white/6">
        <div v-for="item in items" :key="item.id" class="p-5 flex items-start justify-between gap-4">
          <div>
            <div class="flex items-center gap-3">
              <h3 class="font-semibold">{{ item.title }}</h3>
              <span class="text-xs px-2 py-1 rounded-full" :class="item.is_visible ? 'bg-emerald-500/10 text-emerald-300' : 'bg-white/5 text-zinc-400'">{{ item.is_visible ? 'Visible' : 'Hidden' }}</span>
            </div>
            <p class="text-zinc-400 text-sm mt-2 max-w-3xl">{{ item.description }}</p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button @click="openEdit(item)" class="p-2 rounded-lg border border-white/10 text-zinc-300 hover:text-white hover:border-violet-500/40"><Pencil :size="16" /></button>
            <button @click="askDelete(item.id)" class="p-2 rounded-lg border border-white/10 text-zinc-300 hover:text-red-300 hover:border-red-500/40"><Trash2 :size="16" /></button>
          </div>
        </div>
      </div>
    </div>

    <ConfirmDialog :show="confirmId !== null" title="Delete service" message="This service will be permanently removed from your portfolio." confirm-text="Delete Service" @cancel="confirmId = null" @confirm="removeItem" />
  </div>
</template>