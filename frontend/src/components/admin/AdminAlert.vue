<script setup>
import { AlertCircle, RefreshCw } from '@lucide/vue'

defineProps({
  message: { type: String, default: '' },
  retry: { type: Boolean, default: false },
  loading: { type: Boolean, default: false },
})
defineEmits(['retry'])
</script>

<template>
  <div v-if="message" role="alert" class="admin-alert">
    <AlertCircle :size="17" class="shrink-0 mt-0.5" aria-hidden="true" />
    <div class="min-w-0 flex-1">
      <p>{{ message }}</p>
      <button v-if="retry" type="button" class="retry-button" :disabled="loading" @click="$emit('retry')">
        <RefreshCw :size="13" :class="{ 'animate-spin': loading }" />
        Retry
      </button>
    </div>
  </div>
</template>

<style scoped>
.admin-alert {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 20px;
  padding: 14px 16px;
  border: 1px solid rgba(248, 113, 113, 0.2);
  border-radius: 12px;
  background: rgba(127, 29, 29, 0.14);
  color: #fca5a5;
  font-size: 13px;
  line-height: 1.55;
}
.retry-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 8px;
  padding: 5px 10px;
  border: 1px solid rgba(248, 113, 113, 0.25);
  border-radius: 8px;
  background: rgba(248, 113, 113, 0.08);
  color: #fecaca;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 180ms ease;
}
.retry-button:hover { background: rgba(248, 113, 113, 0.16); }
.retry-button:disabled { opacity: 0.55; cursor: wait; }
</style>
