<script setup>
import { onMounted, reactive, ref } from 'vue'
import { FolderKanban, Pencil, Plus, Star, Trash2, Eye, EyeOff } from '@lucide/vue'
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
const items = ref([])
const loading = ref(true)
const error = ref('')
const saving = ref(false)
const togglingId = ref(null)
const showForm = ref(false)
const editing = ref(null)
const imageFile = ref(null)
const confirmId = ref(null)
const errors = ref({})

const emptyForm = () => ({
  title: '',
  slug: '',
  short_description: '',
  description: '',
  github_url: '',
  live_url: '',
  is_featured: false,
  is_published: false,
  sort_order: 0,
  technologiesText: '',
})
const form = reactive(emptyForm())

const load = async () => {
  loading.value = true
  error.value = ''
  try {
    const { data } = await api.get('/admin/projects')
    items.value = data.data || []
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

const reset = () => {
  Object.assign(form, emptyForm())
  editing.value = null
  imageFile.value = null
  errors.value = {}
}

const openNew = () => {
  reset()
  showForm.value = true
}

const openEdit = (project) => {
  reset()
  editing.value = project.id
  Object.assign(form, {
    title: project.title || '',
    slug: project.slug || '',
    short_description: project.short_description || '',
    description: project.description || '',
    github_url: project.github_url || '',
    live_url: project.live_url || '',
    is_featured: !!project.is_featured,
    is_published: !!project.is_published,
    sort_order: project.sort_order || 0,
    technologiesText: (project.technologies || []).join(', '),
  })
  showForm.value = true
}

const onFile = (event) => {
  imageFile.value = event.target.files?.[0] || null
}

const save = async () => {
  saving.value = true
  errors.value = {}
  try {
    const payload = new FormData()
    const techs = form.technologiesText.split(',').map((item) => item.trim()).filter(Boolean)
    const fields = {
      title: form.title,
      slug: form.slug,
      short_description: form.short_description,
      description: form.description,
      github_url: form.github_url,
      live_url: form.live_url,
      is_featured: form.is_featured ? 1 : 0,
      is_published: form.is_published ? 1 : 0,
      sort_order: form.sort_order,
    }
    Object.entries(fields).forEach(([key, value]) => payload.append(key, value ?? ''))
    techs.forEach((tech, index) => payload.append(`technologies[${index}]`, tech))
    if (imageFile.value) payload.append('cover_image', imageFile.value)

    if (editing.value) {
      payload.append('_method', 'PUT')
      await api.post(`/admin/projects/${editing.value}`, payload)
      toast.success('Project updated.')
    } else {
      await api.post('/admin/projects', payload)
      toast.success('Project created.')
    }

    showForm.value = false
    reset()
    invalidateSiteData()
    await load()
  } catch (e) {
    errors.value = e.errors || {}
    error.value = e.errors ? '' : e.message
  } finally {
    saving.value = false
  }
}

const toggle = async (project, field) => {
  togglingId.value = project.id
  try {
    const endpoint = field === 'is_published' ? 'publish' : 'feature'
    const { data } = await api.patch(`/admin/projects/${project.id}/${endpoint}`)
    Object.assign(project, data.data)
    invalidateSiteData()
    toast.success(field === 'is_published' ? (project.is_published ? 'Project published.' : 'Moved to drafts.') : (project.is_featured ? 'Marked as featured.' : 'Removed from featured.'))
  } catch (e) {
    toast.error(e.message)
  } finally {
    togglingId.value = null
  }
}

const askDelete = (id) => { confirmId.value = id }
const removeItem = async () => {
  const id = confirmId.value
  confirmId.value = null
  if (!id) return
  try {
    await api.delete(`/admin/projects/${id}`)
    items.value = items.value.filter((item) => item.id !== id)
    invalidateSiteData()
    toast.success('Project deleted.')
  } catch (e) {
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
        <h1 class="text-3xl font-bold">Projects</h1>
        <p class="text-zinc-400 mt-2">Create, edit, publish, and feature portfolio projects.</p>
      </div>
      <button class="btn-primary !py-3" @click="openNew"><Plus :size="18" /> Add Project</button>
    </div>

    <AdminAlert :message="error" retry :loading="loading" @retry="load" />

    <div class="card-surface overflow-hidden">
      <SkeletonList v-if="loading" :rows="4" variant="rows" />
      <EmptyState
        v-else-if="items.length === 0"
        title="No projects yet."
        description="Publish your first project to showcase your work on the website."
        :icon="FolderKanban"
        action-label="Add Project"
        @action="openNew"
      />
      <div v-else class="divide-y divide-white/[0.06]">
        <div v-for="p in items" :key="p.id" class="p-5 flex items-start justify-between gap-4">
          <div class="flex gap-4 min-w-0">
            <div class="w-20 h-14 rounded-lg bg-white/[0.04] border border-[#252525] overflow-hidden shrink-0 flex items-center justify-center text-zinc-500 text-xs">
              <img v-if="p.cover_image_url" :src="p.cover_image_url" alt="" class="w-full h-full object-cover" />
              <FolderKanban v-else :size="18" class="text-zinc-600" />
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <h3 class="font-semibold">{{ p.title }}</h3>
                <button
                  type="button"
                  class="status-pill"
                  :disabled="togglingId === p.id"
                  :title="p.is_published ? 'Click to unpublish' : 'Click to publish'"
                  @click="toggle(p, 'is_published')"
                >
                  <Eye v-if="p.is_published" :size="12" />
                  <EyeOff v-else :size="12" />
                  {{ p.is_published ? 'Published' : 'Draft' }}
                </button>
                <button
                  type="button"
                  class="status-pill"
                  :class="{ 'status-pill--featured': p.is_featured }"
                  :disabled="togglingId === p.id"
                  :title="p.is_featured ? 'Click to unfeature' : 'Click to feature'"
                  @click="toggle(p, 'is_featured')"
                >
                  <Star :size="12" :fill="p.is_featured ? 'currentColor' : 'none'" />
                  Featured
                </button>
              </div>
              <p class="text-zinc-400 text-sm mt-1 truncate">{{ p.short_description }}</p>
              <p class="text-zinc-500 text-xs mt-2">{{ (p.technologies || []).join(', ') || 'No technologies' }}</p>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button @click="openEdit(p)" class="p-2 rounded-lg border border-[#252525] text-zinc-300 hover:text-white hover:border-[#3d3d3d]" aria-label="Edit project"><Pencil :size="16" /></button>
            <button @click="askDelete(p.id)" class="p-2 rounded-lg border border-[#252525] text-zinc-300 hover:text-white hover:border-[#3d3d3d]" aria-label="Delete project"><Trash2 :size="16" /></button>
          </div>
        </div>
      </div>
    </div>

    <FormModal
      :show="showForm"
      :title="editing ? 'Edit Project' : 'New Project'"
      :subtitle="editing ? 'Update project details and visibility.' : 'Add a new project to your portfolio.'"
      :saving="saving"
      @close="showForm = false"
      @submit="save"
    >
      <div class="grid sm:grid-cols-2 gap-4">
        <div>
          <label class="field-label">Title</label>
          <input v-model="form.title" class="field-input" :class="{ invalid: errors.title }" placeholder="My Project" />
          <FieldError :errors="errors" name="title" />
        </div>
        <div>
          <label class="field-label">Slug (optional)</label>
          <input v-model="form.slug" class="field-input" :class="{ invalid: errors.slug }" placeholder="auto from title" />
          <FieldError :errors="errors" name="slug" />
        </div>
        <div class="sm:col-span-2">
          <label class="field-label">Short description</label>
          <textarea v-model="form.short_description" rows="3" class="field-input" :class="{ invalid: errors.short_description }"></textarea>
          <FieldError :errors="errors" name="short_description" />
        </div>
        <div class="sm:col-span-2">
          <label class="field-label">Description (optional)</label>
          <textarea v-model="form.description" rows="4" class="field-input" :class="{ invalid: errors.description }"></textarea>
          <FieldError :errors="errors" name="description" />
        </div>
        <div>
          <label class="field-label">GitHub URL</label>
          <input v-model="form.github_url" class="field-input" :class="{ invalid: errors.github_url }" placeholder="https://github.com/..." />
          <FieldError :errors="errors" name="github_url" />
        </div>
        <div>
          <label class="field-label">Live URL</label>
          <input v-model="form.live_url" class="field-input" :class="{ invalid: errors.live_url }" placeholder="https://..." />
          <FieldError :errors="errors" name="live_url" />
        </div>
        <div>
          <label class="field-label">Technologies (comma separated)</label>
          <input v-model="form.technologiesText" class="field-input" :class="{ invalid: errors.technologies }" placeholder="Vue.js, Laravel, MySQL" />
          <FieldError :errors="errors" name="technologies" />
        </div>
        <div>
          <label class="field-label">Sort order</label>
          <input v-model.number="form.sort_order" type="number" class="field-input" :class="{ invalid: errors.sort_order }" />
          <FieldError :errors="errors" name="sort_order" />
        </div>
        <div class="sm:col-span-2">
          <label class="field-label">Cover image (jpg, png, webp — max 2 MB)</label>
          <input type="file" accept="image/*" @change="onFile" class="field-input !py-2.5" :class="{ invalid: errors.cover_image }" />
          <FieldError :errors="errors" name="cover_image" />
        </div>
        <div class="sm:col-span-2 flex flex-wrap items-center gap-6 pt-1">
          <label class="flex items-center gap-2 text-sm text-zinc-300"><input type="checkbox" v-model="form.is_featured" class="accent-white" /> Featured</label>
          <label class="flex items-center gap-2 text-sm text-zinc-300"><input type="checkbox" v-model="form.is_published" class="accent-white" /> Published</label>
        </div>
      </div>
    </FormModal>

    <ConfirmDialog :show="confirmId !== null" title="Delete project" message="This project and its details will be permanently removed." confirm-text="Delete Project" @cancel="confirmId = null" @confirm="removeItem" />
  </div>
</template>

<style scoped>
.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border: 1px solid #2c2c2c;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.04);
  color: #a0a0a0;
  font-size: 11px;
  cursor: pointer;
  transition: color 160ms ease, border-color 160ms ease;
}
.status-pill:hover { color: #fff; border-color: #3d3d3d; }
.status-pill:disabled { opacity: 0.5; cursor: wait; }
.status-pill--featured { color: #34d399; border-color: rgba(52, 211, 153, 0.3); background: rgba(52, 211, 153, 0.08); }
.field-input.invalid { border-color: rgba(248, 113, 113, 0.5); }
</style>
