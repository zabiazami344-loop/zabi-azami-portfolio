<script setup>
import { ref, onMounted } from 'vue'
import { Plus, Pencil, Trash2, X } from '@lucide/vue'
import api from '@/services/api'
import ConfirmDialog from '@/components/admin/ConfirmDialog.vue'

const categories = ref([])
const loading = ref(true)
const error = ref('')
const catForm = ref({ id: null, name: '', sort_order: 0, is_visible: true })
const skillForm = ref({ id: null, skill_category_id: '', name: '', sort_order: 0, is_visible: true })
const showCat = ref(false)
const showSkill = ref(false)
const confirmState = ref({ type: null, id: null })

const load = async () => {
  loading.value = true; error.value = ''
  try { const { data } = await api.get('/admin/skill-categories'); categories.value = data.data } catch (e) { error.value = e.message } finally { loading.value = false }
}
const openCat = (c = null) => { catForm.value = c ? { id: c.id, name: c.name, sort_order: c.sort_order||0, is_visible: !!c.is_visible } : { id:null, name:'', sort_order:0, is_visible:true }; showCat.value = true }
const saveCat = async () => {
  try {
    if (catForm.value.id) await api.put(`/admin/skill-categories/${catForm.value.id}`, catForm.value)
    else await api.post('/admin/skill-categories', catForm.value)
    showCat.value=false; await load()
  } catch (e) { error.value = e.errors ? Object.values(e.errors).flat().join(' ') : e.message }
}
const askDelCat = (id) => { confirmState.value = { type: 'category', id } }
const askDelSkill = (id) => { confirmState.value = { type: 'skill', id } }
const doDelete = async () => {
  const { type, id } = confirmState.value; confirmState.value = { type: null, id: null }; if(!id) return
  try { await api.delete(type === 'category' ? `/admin/skill-categories/${id}` : `/admin/skills/${id}`); await load() } catch(e){ error.value=e.message }
}

const openSkill = (catId, s = null) => { skillForm.value = s ? { id:s.id, skill_category_id:s.skill_category_id, name:s.name, sort_order:s.sort_order||0, is_visible:!!s.is_visible } : { id:null, skill_category_id:catId, name:'', sort_order:0, is_visible:true }; showSkill.value = true }
const saveSkill = async () => {
  try {
    if (skillForm.value.id) await api.put(`/admin/skills/${skillForm.value.id}`, skillForm.value)
    else await api.post('/admin/skills', skillForm.value)
    showSkill.value=false; await load()
  } catch (e) { error.value = e.errors ? Object.values(e.errors).flat().join(' ') : e.message }
}
onMounted(load)
</script>

<template>
  <div>
    <div class="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <p class="section-label">Manage</p>
        <h1 class="text-3xl font-bold">Skills</h1>
        <p class="mt-2 text-zinc-400">Organize skill categories and skills.</p>
      </div>
      <button class="btn-primary w-full !py-3 sm:w-auto" @click="openCat()"><Plus :size="18" /> Add Category</button>
    </div>

    <p v-if="error" class="mb-4 text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 text-sm">{{ error }}</p>

    <div v-if="showCat" class="card-surface p-6 mb-6">
      <div class="flex items-center justify-between mb-5"><h2 class="text-lg font-semibold">{{ catForm.id ? 'Edit Category' : 'New Category' }}</h2><button @click="showCat=false" class="text-zinc-400 hover:text-white"><X :size="20" /></button></div>
      <div class="grid md:grid-cols-3 gap-4">
        <div class="md:col-span-1"><label class="field-label">Name</label><input v-model="catForm.name" class="field-input" /></div>
        <div><label class="field-label">Sort order</label><input v-model.number="catForm.sort_order" type="number" class="field-input" /></div>
        <label class="flex items-center gap-3 text-sm text-zinc-300 mt-7"><input type="checkbox" v-model="catForm.is_visible" class="accent-violet-500" /> Visible</label>
      </div>
      <div class="mt-5 flex gap-3"><button class="btn-primary !py-3" @click="saveCat">Save</button><button class="btn-secondary !py-3" @click="showCat=false">Cancel</button></div>
    </div>

    <div v-if="showSkill" class="card-surface p-6 mb-6">
      <div class="flex items-center justify-between mb-5"><h2 class="text-lg font-semibold">{{ skillForm.id ? 'Edit Skill' : 'New Skill' }}</h2><button @click="showSkill=false" class="text-zinc-400 hover:text-white"><X :size="20" /></button></div>
      <div class="grid md:grid-cols-4 gap-4">
        <div><label class="field-label">Category</label>
          <select v-model="skillForm.skill_category_id" class="field-input">
            <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
          </select>
        </div>
        <div><label class="field-label">Name</label><input v-model="skillForm.name" class="field-input" /></div>
        <div><label class="field-label">Sort order</label><input v-model.number="skillForm.sort_order" type="number" class="field-input" /></div>
        <label class="flex items-center gap-3 text-sm text-zinc-300 mt-7"><input type="checkbox" v-model="skillForm.is_visible" class="accent-violet-500" /> Visible</label>
      </div>
      <div class="mt-5 flex gap-3"><button class="btn-primary !py-3" @click="saveSkill">Save</button><button class="btn-secondary !py-3" @click="showSkill=false">Cancel</button></div>
    </div>

    <div v-if="loading" class="text-zinc-400">Loading...</div>
    <div v-else class="space-y-5">
      <div v-for="cat in categories" :key="cat.id" class="card-surface p-6">
        <div class="mb-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div class="min-w-0">
            <div class="flex flex-wrap items-center gap-3">
              <h2 class="text-xl font-semibold">{{ cat.name }}</h2>
              <span class="text-xs px-2 py-1 rounded-full" :class="cat.is_visible ? 'bg-emerald-500/10 text-emerald-300' : 'bg-white/5 text-zinc-400'">{{ cat.is_visible ? 'Visible' : 'Hidden' }}</span>
            </div>
            <p class="text-zinc-500 text-sm mt-1">{{ (cat.skills || []).length }} skills</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button @click="openSkill(cat.id)" class="btn-secondary !py-2 !px-3 !text-sm"><Plus :size="15" /> Skill</button>
            <button @click="openCat(cat)" class="p-2 rounded-lg border border-white/10 text-zinc-300 hover:text-white"><Pencil :size="16" /></button>
            <button @click="askDelCat(cat.id)" class="p-2 rounded-lg border border-white/10 text-zinc-300 hover:text-red-300"><Trash2 :size="16" /></button>
          </div>
        </div>
        <div class="flex flex-wrap gap-3">
          <div v-for="s in (cat.skills || [])" :key="s.id" class="inline-flex max-w-full items-center gap-2 rounded-lg border border-white/8 bg-white/[0.04] px-3 py-2 text-sm">
            <span class="min-w-0 break-words [overflow-wrap:anywhere]">{{ s.name }}</span>
            <button @click="openSkill(cat.id, s)" class="text-zinc-400 hover:text-white"><Pencil :size="14" /></button>
            <button @click="askDelSkill(s.id)" class="text-zinc-400 hover:text-red-300"><Trash2 :size="14" /></button>
          </div>
          <p v-if="!(cat.skills || []).length" class="text-zinc-500 text-sm">No skills in this category.</p>
        </div>
      </div>
    </div>

    <ConfirmDialog :show="confirmState.id !== null" :title="confirmState.type === 'category' ? 'Delete category' : 'Delete skill'" :message="confirmState.type === 'category' ? 'This category and all its skills will be permanently removed.' : 'This skill will be permanently removed.'" :confirm-text="confirmState.type === 'category' ? 'Delete Category' : 'Delete Skill'" @cancel="confirmState = { type: null, id: null }" @confirm="doDelete" />
  </div>
</template>