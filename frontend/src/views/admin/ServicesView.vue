<script setup>
import { onMounted, reactive, ref } from 'vue'
import { ArrowDown, ArrowUp, Briefcase, Pencil, Plus, Trash2 } from '@lucide/vue'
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
const editing = ref(null)
const showForm = ref(false)
const confirmId = ref(null)
const errors = ref({})

const emptyForm = () => ({ title: '', description: '', icon: 'globe', sort_order: 0, is_visible: true })
const form = reactive(emptyForm())

const load = async () => {
  loading.value = true
  error.value = ''
  try {
    const { data } = await api.get('/admin/services')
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
  errors.value = {}
}
const openNew = () => {
  reset()
  form.sort_order = items.value.length + 1
  showForm.value = true
}
const openEdit = (item) => {
  reset()
  editing.value = item.id
  Object.assign(form, {
    title: item.title || '',
    description: item.description || '',
    icon: item.icon || 'globe',
    sort_order: item.sort_order || 0,
    is_visible: !!item.is_visible,
  })
  showForm.value = true
}

const save = async () => {
  saving.value = true
  errors.value = {}
  try {
    const payload = { ...form }
    if (editing.value) {
      await api.put(`/admin/services/${editing.value}`, payload)
      toast.success('Service updated.')
    } else {
      await api.post('/admin/services', payload)
      toast.success('Service created.')
    }
    showForm.value = false
    reset()
    invalidateSiteData()
    await load()
  } catch (e) {
    errors.value = e.errors || {}
    if (!e.errors) error.value = e.message
  } finally {
    saving.value = false
  }
}

const askDelete = (id) => { confirmId.value = id }
const removeItem = async () => {
  const id = confirmId.value
  confirmId.value = null
  if (!id) return
  try {
    await api.delete(`/admin/services/${id}`)
    invalidateSiteData()
    toast.success('Service deleted.')
    await load()
  } catch (e) {
    toast.error(e.message)
  }
}

const move = async (index, direction) => {
  const target = index + direction
  if (target < 0 || target >= items.value.length) return
  const previous = items.value
  const ordered = [...items.value]
  const [item] = ordered.splice(index, 1)
  ordered.splice(target, 0, item)
  items.value = ordered.map((service, i) => ({ ...service, sort_order: i + 1 }))
  try {
    await api.post('/admin/services/reorder', {
      items: items.value.map((service) => ({ id: service.id, sort_order: service.sort_order })),
    })
    invalidateSiteData()
    toast.success('Service order saved.')
  } catch (e) {
    items.value = previous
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
        <h1 class="text-3xl font-bold">Services</h1>
        <p class="text-zinc-400 mt-2">Add, edit, or remove services shown on the website.</p>
      </div>
      <button class="btn-primary !py-3" @click="openNew"><Plus :size="18" /> Add Service</button>
    </div>

    <AdminAlert :message="error" retry :loading="loading" @retry="load" />

    <div class="card-surface overflow-hidden">
      <SkeletonList v-if="loading" :rows="4" variant="rows" />
      <EmptyState
        v-else-if="items.length === 0"
        title="No services yet."
        description="Add services to show visitors what you can build for them."
        :icon="Briefcase"
        action-label="Add Service"
        @action="openNew"
      />
      <div v-else class="divide-y divide-white/[0.06]">
        <div v-for="(item, index) in items" :key="item.id" class="p-5 flex items-start justify-between gap-4">
          <div class="min-w-0">
            <div class="flex items-center gap-3 flex-wrap">
              <h3 class="font-semibold">{{ item.title }}</h3>
              <span class="text-xs px-2 py-1 rounded-full border border-[#252525] bg-white/[0.04]" :class="item.is_visible ? 'text-zinc-200' : 'text-zinc-500'">
                {{ item.is_visible ? 'Visible' : 'Hidden' }}
              </span>
            </div>
            <p class="text-zinc-400 text-sm mt-2 max-w-3xl">{{ item.description }}</p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button class="p-2 rounded-lg border border-[#252525] text-zinc-400 hover:text-white disabled:opacity-30" :disabled="index === 0" aria-label="Move service up" @click="move(index, -1)"><ArrowUp :size="15" /></button>
            <button class="p-2 rounded-lg border border-[#252525] text-zinc-400 hover:text-white disabled:opacity-30" :disabled="index === items.length - 1" aria-label="Move service down" @click="move(index, 1)"><ArrowDown :size="15" /></button>
            <button @click="openEdit(item)" class="p-2 rounded-lg border border-[#252525] text-zinc-300 hover:text-white hover:border-[#3d3d3d]" aria-label="Edit service"><Pencil :size="16" /></button>
            <button @click="askDelete(item.id)" class="p-2 rounded-lg border border-[#252525] text-zinc-300 hover:text-white hover:border-[#3d3d3d]" aria-label="Delete service"><Trash2 :size="16" /></button>
          </div>
        </div>
      </div>
    </div>

    <FormModal
      :show="showForm"
      :title="editing ? 'Edit Service' : 'New Service'"
      :saving="saving"
      @close="showForm = false"
      @submit="save"
    >
      <div class="grid sm:grid-cols-2 gap-4">
        <div class="sm:col-span-2">
          <label class="field-label">Title</label>
          <input v-model="form.title" class="field-input" :class="{ invalid: errors.title }" placeholder="Website Development" />
          <FieldError :errors="errors" name="title" />
        </div>
        <div>
          <label class="field-label">Icon key</label>
          <input v-model="form.icon" class="field-input" :class="{ invalid: errors.icon }" placeholder="globe / server / bot..." />
          <FieldError :errors="errors" name="icon" />
        </div>
        <div>
          <label class="field-label">Sort order</label>
          <input v-model.number="form.sort_order" type="number" class="field-input" :class="{ invalid: errors.sort_order }" />
          <FieldError :errors="errors" name="sort_order" />
        </div>
        <div class="sm:col-span-2">
          <label class="field-label">Description</label>
          <textarea v-model="form.description" rows="4" class="field-input" :class="{ invalid: errors.description }"></textarea>
          <FieldError :errors="errors" name="description" />
        </div>
        <div class="sm:col-span-2">
          <label class="flex items-center gap-2 text-sm text-zinc-300"><input type="checkbox" v-model="form.is_visible" /> Visible on website</label>
          <FieldError :errors="errors" name="is_visible" />
        </div>
      </div>
    </FormModal>

    <ConfirmDialog
      :show="confirmId !== null"
      title="Delete service"
      message="This service will be permanently removed from your portfolio."
      confirm-text="Delete Service"
      @cancel="confirmId = null"
      @confirm="removeItem"
    />
  </div>
</template>

<style scoped>
.field-input.invalid { border-color: rgba(248, 113, 113, 0.55); }
</style>
