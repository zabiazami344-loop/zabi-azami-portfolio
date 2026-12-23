<script setup>
import { onMounted, reactive, ref } from 'vue'
import { ArrowDown, ArrowUp, Pencil, Plus, Sparkles, Trash2 } from '@lucide/vue'
import api from '@/services/api'
import { useToast } from '@/composables/useToast'
import { invalidateSiteData } from '@/data/useSiteData'
import AdminAlert from '@/components/admin/AdminAlert.vue'
import EmptyState from '@/components/admin/EmptyState.vue'
import SkeletonList from '@/components/admin/SkeletonList.vue'
import FormModal from '@/components/admin/FormModal.vue'
import FieldError from '@/components/admin/FieldError.vue'
import ConfirmDialog from '@/components/admin/ConfirmDialog.vue'

const toast = useToast()
const categories = ref([])
const loading = ref(true)
const error = ref('')
const saving = ref(false)
const showCat = ref(false)
const showSkill = ref(false)
const confirmState = ref({ type: null, id: null })
const catErrors = ref({})
const skillErrors = ref({})

const emptyCatForm = () => ({ id: null, name: '', icon: '', sort_order: 0, is_visible: true })
const emptySkillForm = () => ({ id: null, skill_category_id: '', name: '', sort_order: 0, is_visible: true })
const catForm = reactive(emptyCatForm())
const skillForm = reactive(emptySkillForm())

const load = async () => {
  loading.value = true
  error.value = ''
  try {
    const { data } = await api.get('/admin/skill-categories')
    categories.value = data.data || []
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

const openCat = (c = null) => {
  Object.assign(catForm, c
    ? { id: c.id, name: c.name || '', icon: c.icon || '', sort_order: c.sort_order || 0, is_visible: !!c.is_visible }
    : emptyCatForm())
  catErrors.value = {}
  showCat.value = true
}

const saveCat = async () => {
  saving.value = true
  catErrors.value = {}
  try {
    const payload = { ...catForm }
    if (payload.id) {
      await api.put(`/admin/skill-categories/${payload.id}`, payload)
      toast.success('Category updated.')
    } else {
      await api.post('/admin/skill-categories', payload)
      toast.success('Category created.')
    }
    showCat.value = false
    invalidateSiteData()
    await load()
  } catch (e) {
    catErrors.value = e.errors || {}
    if (!e.errors) error.value = e.message
  } finally {
    saving.value = false
  }
}

const openSkill = (catId, s = null) => {
  Object.assign(skillForm, s
    ? { id: s.id, skill_category_id: s.skill_category_id, name: s.name || '', sort_order: s.sort_order || 0, is_visible: !!s.is_visible }
    : { ...emptySkillForm(), skill_category_id: catId, sort_order: (categories.value.find((c) => c.id === catId)?.skills || []).length + 1 })
  skillErrors.value = {}
  showSkill.value = true
}

const saveSkill = async () => {
  saving.value = true
  skillErrors.value = {}
  try {
    const payload = { ...skillForm }
    if (payload.id) {
      await api.put(`/admin/skills/${payload.id}`, payload)
      toast.success('Skill updated.')
    } else {
      await api.post('/admin/skills', payload)
      toast.success('Skill added.')
    }
    showSkill.value = false
    invalidateSiteData()
    await load()
  } catch (e) {
    skillErrors.value = e.errors || {}
    if (!e.errors) error.value = e.message
  } finally {
    saving.value = false
  }
}

const askDelCat = (id) => { confirmState.value = { type: 'category', id } }
const askDelSkill = (id) => { confirmState.value = { type: 'skill', id } }
const doDelete = async () => {
  const { type, id } = confirmState.value
  confirmState.value = { type: null, id: null }
  if (!id) return
  try {
    await api.delete(type === 'category' ? `/admin/skill-categories/${id}` : `/admin/skills/${id}`)
    invalidateSiteData()
    toast.success(type === 'category' ? 'Category deleted.' : 'Skill deleted.')
    await load()
  } catch (e) {
    toast.error(e.message)
  }
}

const moveCategory = async (index, direction) => {
  const target = index + direction
  if (target < 0 || target >= categories.value.length) return
  const ordered = [...categories.value]
  const [item] = ordered.splice(index, 1)
  ordered.splice(target, 0, item)
  const previous = categories.value
  categories.value = ordered.map((cat, i) => ({ ...cat, sort_order: i + 1 }))
  try {
    await api.post('/admin/skill-categories/reorder', {
      items: categories.value.map((c) => ({ id: c.id, sort_order: c.sort_order })),
    })
    invalidateSiteData()
    toast.success('Category order saved.')
  } catch (e) {
    categories.value = previous
    toast.error(e.message)
  }
}

const moveSkill = async (cat, index, direction) => {
  const skills = [...(cat.skills || [])]
  const target = index + direction
  if (target < 0 || target >= skills.length) return
  const [item] = skills.splice(index, 1)
  skills.splice(target, 0, item)
  const previous = cat.skills
  cat.skills = skills.map((s, i) => ({ ...s, sort_order: i + 1 }))
  try {
    await api.post('/admin/skills/reorder', {
      items: cat.skills.map((s) => ({ id: s.id, sort_order: s.sort_order })),
    })
    invalidateSiteData()
    toast.success('Skill order saved.')
  } catch (e) {
    cat.skills = previous
    toast.error(e.message)
  }
}

onMounted(load)
</script>

<template>
  <div class="admin-page">
    <div class="admin-page-header">
      <div>
        <p class="section-label">Manage</p>
        <h1 class="text-3xl font-bold">Skills</h1>
        <p class="text-zinc-400 mt-2">Organize skill categories and skills.</p>
      </div>
      <button class="btn-primary !py-3" @click="openCat()"><Plus :size="18" /> Add Category</button>
    </div>

    <AdminAlert :message="error" retry :loading="loading" @retry="load" />

    <SkeletonList v-if="loading" :rows="3" variant="cards" />
    <EmptyState
      v-else-if="categories.length === 0"
      title="No skill categories yet."
      description="Add a category to group and showcase your skills."
      :icon="Sparkles"
      action-label="Add Category"
      @action="openCat()"
    />
    <div v-else class="space-y-5">
      <div v-for="(cat, catIndex) in categories" :key="cat.id" class="card-surface p-6">
        <div class="flex items-start justify-between gap-4 mb-5">
          <div class="min-w-0">
            <div class="flex items-center gap-3 flex-wrap">
              <h2 class="text-xl font-semibold">{{ cat.name }}</h2>
              <span class="text-xs px-2 py-1 rounded-full border border-[#252525] bg-white/[0.04]" :class="cat.is_visible ? 'text-zinc-200' : 'text-zinc-500'">
                {{ cat.is_visible ? 'Visible' : 'Hidden' }}
              </span>
            </div>
            <p class="text-zinc-500 text-sm mt-1">{{ (cat.skills || []).length }} skills</p>
          </div>
          <div class="flex items-center gap-2 shrink-0 flex-wrap">
            <button class="p-2 rounded-lg border border-[#252525] text-zinc-400 hover:text-white disabled:opacity-30" :disabled="catIndex === 0" title="Move up" aria-label="Move category up" @click="moveCategory(catIndex, -1)"><ArrowUp :size="15" /></button>
            <button class="p-2 rounded-lg border border-[#252525] text-zinc-400 hover:text-white disabled:opacity-30" :disabled="catIndex === categories.length - 1" title="Move down" aria-label="Move category down" @click="moveCategory(catIndex, 1)"><ArrowDown :size="15" /></button>
            <button @click="openSkill(cat.id)" class="btn-secondary !py-2 !px-3 !text-sm"><Plus :size="15" /> Skill</button>
            <button @click="openCat(cat)" class="p-2 rounded-lg border border-[#252525] text-zinc-300 hover:text-white" aria-label="Edit category"><Pencil :size="16" /></button>
            <button @click="askDelCat(cat.id)" class="p-2 rounded-lg border border-[#252525] text-zinc-300 hover:text-white" aria-label="Delete category"><Trash2 :size="16" /></button>
          </div>
        </div>
        <div class="flex flex-wrap gap-3">
          <div v-for="(s, skillIndex) in (cat.skills || [])" :key="s.id" class="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white/[0.04] border border-[#252525] text-sm">
            <span :class="{ 'text-zinc-500 line-through': !s.is_visible }">{{ s.name }}</span>
            <button class="text-zinc-500 hover:text-white disabled:opacity-30" :disabled="skillIndex === 0" aria-label="Move skill up" @click="moveSkill(cat, skillIndex, -1)"><ArrowUp :size="13" /></button>
            <button class="text-zinc-500 hover:text-white disabled:opacity-30" :disabled="skillIndex === cat.skills.length - 1" aria-label="Move skill down" @click="moveSkill(cat, skillIndex, 1)"><ArrowDown :size="13" /></button>
            <button @click="openSkill(cat.id, s)" class="text-zinc-400 hover:text-white" aria-label="Edit skill"><Pencil :size="14" /></button>
            <button @click="askDelSkill(s.id)" class="text-zinc-400 hover:text-white" aria-label="Delete skill"><Trash2 :size="14" /></button>
          </div>
          <p v-if="!(cat.skills || []).length" class="text-zinc-500 text-sm">No skills in this category.</p>
        </div>
      </div>
    </div>

    <FormModal
      :show="showCat"
      :title="catForm.id ? 'Edit Category' : 'New Category'"
      :saving="saving"
      @close="showCat = false"
      @submit="saveCat"
    >
      <div class="grid sm:grid-cols-2 gap-4">
        <div class="sm:col-span-2">
          <label class="field-label">Name</label>
          <input v-model="catForm.name" class="field-input" :class="{ invalid: catErrors.name }" placeholder="Frontend" />
          <FieldError :errors="catErrors" name="name" />
        </div>
        <div>
          <label class="field-label">Icon key (optional)</label>
          <input v-model="catForm.icon" class="field-input" :class="{ invalid: catErrors.icon }" placeholder="monitor" />
          <FieldError :errors="catErrors" name="icon" />
        </div>
        <div>
          <label class="field-label">Sort order</label>
          <input v-model.number="catForm.sort_order" type="number" class="field-input" :class="{ invalid: catErrors.sort_order }" />
          <FieldError :errors="catErrors" name="sort_order" />
        </div>
        <div class="sm:col-span-2">
          <label class="flex items-center gap-2 text-sm text-zinc-300"><input type="checkbox" v-model="catForm.is_visible" /> Visible on website</label>
          <FieldError :errors="catErrors" name="is_visible" />
        </div>
      </div>
    </FormModal>

    <FormModal
      :show="showSkill"
      :title="skillForm.id ? 'Edit Skill' : 'New Skill'"
      :saving="saving"
      @close="showSkill = false"
      @submit="saveSkill"
    >
      <div class="grid sm:grid-cols-2 gap-4">
        <div class="sm:col-span-2">
          <label class="field-label">Category</label>
          <select v-model="skillForm.skill_category_id" class="field-input" :class="{ invalid: skillErrors.skill_category_id }">
            <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
          </select>
          <FieldError :errors="skillErrors" name="skill_category_id" />
        </div>
        <div class="sm:col-span-2">
          <label class="field-label">Name</label>
          <input v-model="skillForm.name" class="field-input" :class="{ invalid: skillErrors.name }" placeholder="Vue.js (Pinia, Vue Router)" />
          <FieldError :errors="skillErrors" name="name" />
        </div>
        <div>
          <label class="field-label">Sort order</label>
          <input v-model.number="skillForm.sort_order" type="number" class="field-input" :class="{ invalid: skillErrors.sort_order }" />
          <FieldError :errors="skillErrors" name="sort_order" />
        </div>
        <div class="flex items-end pb-2">
          <label class="flex items-center gap-2 text-sm text-zinc-300"><input type="checkbox" v-model="skillForm.is_visible" /> Visible on website</label>
        </div>
      </div>
    </FormModal>

    <ConfirmDialog
      :show="confirmState.id !== null"
      :title="confirmState.type === 'category' ? 'Delete category' : 'Delete skill'"
      :message="confirmState.type === 'category' ? 'This category and all its skills will be permanently removed.' : 'This skill will be permanently removed.'"
      :confirm-text="confirmState.type === 'category' ? 'Delete Category' : 'Delete Skill'"
      @cancel="confirmState = { type: null, id: null }"
      @confirm="doDelete"
    />
  </div>
</template>

<style scoped>
.field-input.invalid { border-color: rgba(248, 113, 113, 0.55); }
</style>
