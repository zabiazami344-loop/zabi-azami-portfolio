<script setup>
import { AlertTriangle } from '@lucide/vue'

defineProps({
  show: Boolean,
  title: { type: String, default: 'Confirm deletion' },
  message: { type: String, required: true },
  confirmText: { type: String, default: 'Delete' },
  busy: Boolean,
})
defineEmits(['cancel', 'confirm'])
</script>

<template>
  <teleport to="body">
    <div v-if="show" class="confirm-layer" role="dialog" aria-modal="true" :aria-label="title">
      <div class="confirm-backdrop" @click="!busy && $emit('cancel')" />
      <div class="confirm-panel">
        <div class="confirm-icon"><AlertTriangle :size="20" /></div>
        <h2>{{ title }}</h2>
        <p>{{ message }}</p>
        <div class="confirm-actions">
          <button type="button" class="confirm-cancel" :disabled="busy" @click="$emit('cancel')">Cancel</button>
          <button type="button" class="confirm-delete" :disabled="busy" @click="$emit('confirm')">
            {{ busy ? 'Deleting...' : confirmText }}
          </button>
        </div>
      </div>
    </div>
  </teleport>
</template>

<style scoped>
.confirm-layer {
  position: fixed;
  z-index: 150;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 18px;
}
.confirm-backdrop { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.74); backdrop-filter: blur(4px); }
.confirm-panel {
  position: relative;
  width: min(100%, 410px);
  padding: 26px;
  border: 1px solid #292929;
  border-radius: 16px;
  background: #111;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.7);
}
.confirm-icon {
  display: grid;
  width: 44px;
  height: 44px;
  margin-bottom: 16px;
  place-items: center;
  border: 1px solid rgba(248, 113, 113, 0.28);
  border-radius: 12px;
  background: rgba(127, 29, 29, 0.18);
  color: #f87171;
}
.confirm-panel h2 { margin: 0; font-size: 17px; font-weight: 600; color: #fff; }
.confirm-panel p { margin: 9px 0 0; font-size: 13px; line-height: 1.6; color: #909090; }
.confirm-actions { display: flex; justify-content: flex-end; gap: 10px; margin-top: 24px; }
.confirm-cancel, .confirm-delete {
  min-height: 38px;
  padding: 0 15px;
  border-radius: 9px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}
.confirm-cancel { border: 1px solid #2a2a2a; background: #080808; color: #d4d4d4; }
.confirm-cancel:hover { border-color: #3d3d3d; color: #fff; }
.confirm-delete { border: 1px solid rgba(248, 113, 113, 0.45); background: rgba(185, 28, 28, 0.28); color: #fecaca; }
.confirm-delete:hover:not(:disabled) { background: rgba(185, 28, 28, 0.45); }
.confirm-delete:disabled, .confirm-cancel:disabled { opacity: 0.55; cursor: wait; }
</style>
