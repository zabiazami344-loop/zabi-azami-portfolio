<script setup>
import { onBeforeUnmount, watch } from 'vue'
import { X } from '@lucide/vue'

const props = defineProps({
  show: Boolean,
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  saving: { type: Boolean, default: false },
})
const emit = defineEmits(['close', 'submit'])

const onKeydown = (event) => {
  if (event.key === 'Escape' && props.show && !props.saving) emit('close')
}

watch(() => props.show, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
  if (open) window.addEventListener('keydown', onKeydown)
  else window.removeEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <teleport to="body">
    <div v-if="show" class="modal-layer" role="dialog" aria-modal="true" :aria-label="title">
      <div class="modal-backdrop" @click="!saving && $emit('close')" />
      <div class="modal-panel">
        <header class="modal-header">
          <div class="min-w-0">
            <h2>{{ title }}</h2>
            <p v-if="subtitle">{{ subtitle }}</p>
          </div>
          <button type="button" class="modal-close" aria-label="Close" :disabled="saving" @click="$emit('close')">
            <X :size="19" />
          </button>
        </header>

        <form class="modal-body" @submit.prevent="$emit('submit')">
          <div class="modal-content"><slot /></div>
          <footer class="modal-footer">
            <slot name="footer">
              <button type="button" class="modal-secondary" :disabled="saving" @click="$emit('close')">Cancel</button>
              <button type="submit" class="modal-primary" :disabled="saving">
                {{ saving ? 'Saving...' : 'Save' }}
              </button>
            </slot>
          </footer>
        </form>
      </div>
    </div>
  </teleport>
</template>

<style scoped>
.modal-layer {
  position: fixed;
  z-index: 120;
  inset: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 0;
}
.modal-backdrop { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.72); backdrop-filter: blur(4px); }
.modal-panel {
  position: relative;
  display: flex;
  width: min(100%, 640px);
  max-height: 92vh;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #262626;
  border-radius: 18px 18px 0 0;
  background: #101010;
  box-shadow: 0 32px 90px rgba(0, 0, 0, 0.7);
}
.modal-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  padding: 20px 22px;
  border-bottom: 1px solid #222;
}
.modal-header h2 { margin: 0; font-size: 17px; font-weight: 600; letter-spacing: -0.02em; color: #fff; }
.modal-header p { margin: 5px 0 0; font-size: 12px; color: #808080; }
.modal-close {
  display: grid;
  width: 34px;
  height: 34px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid #262626;
  border-radius: 9px;
  background: #080808;
  color: #a0a0a0;
  cursor: pointer;
}
.modal-close:hover { color: #fff; border-color: #3d3d3d; }
.modal-body { display: flex; min-height: 0; flex: 1; flex-direction: column; }
.modal-content { flex: 1; overflow-y: auto; padding: 22px; }
.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  padding: 16px 22px;
  border-top: 1px solid #222;
  background: #0c0c0c;
}
.modal-primary, .modal-secondary {
  display: inline-flex;
  min-height: 40px;
  align-items: center;
  justify-content: center;
  gap: 7px;
  border-radius: 9px;
  padding: 0 16px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}
.modal-primary { border: 1px solid #fff; background: #fff; color: #000; }
.modal-primary:hover:not(:disabled) { background: #dcdcdc; }
.modal-secondary { border: 1px solid #252525; background: #080808; color: #d4d4d4; }
.modal-secondary:hover:not(:disabled) { border-color: #3d3d3d; color: #fff; }
.modal-primary:disabled, .modal-secondary:disabled { opacity: 0.55; cursor: wait; }
.modal-content :deep(.field-label) { color: #a0a0a0; font-size: 9px; }
.modal-content :deep(.field-input) {
  height: 44px;
  min-height: 44px;
  padding: 10px 12px;
  border: 1px solid #252525;
  border-radius: 9px;
  background: #080808;
  color: #fff;
  font-size: 13px;
}
.modal-content :deep(textarea.field-input) { height: auto; min-height: 96px; }
.modal-content :deep(.field-input:focus) { border-color: #777; box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.05); }
.modal-content :deep(.field-input.invalid) { border-color: rgba(248, 113, 113, 0.55); }
@media (min-width: 640px) {
  .modal-layer { align-items: center; padding: 20px; }
  .modal-panel { max-height: 88vh; border-radius: 18px; }
}
</style>
