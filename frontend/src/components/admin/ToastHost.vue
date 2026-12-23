<script setup>
import { CheckCircle2, AlertCircle, Info, X } from '@lucide/vue'
import { useToast } from '@/composables/useToast'

const { toasts, dismiss } = useToast()
const icons = { success: CheckCircle2, error: AlertCircle, info: Info }
</script>

<template>
  <teleport to="body">
    <div class="toast-host" aria-live="polite" aria-atomic="false">
      <transition-group name="toast">
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="toast-item"
          :class="`toast-item--${toast.type}`"
          role="status"
        >
          <component :is="icons[toast.type] || Info" :size="17" class="shrink-0" aria-hidden="true" />
          <span class="min-w-0 flex-1">{{ toast.message }}</span>
          <button type="button" class="toast-close" aria-label="Dismiss notification" @click="dismiss(toast.id)">
            <X :size="15" />
          </button>
        </div>
      </transition-group>
    </div>
  </teleport>
</template>

<style scoped>
.toast-host {
  position: fixed;
  z-index: 200;
  right: 18px;
  bottom: 18px;
  display: grid;
  gap: 10px;
  width: min(380px, calc(100vw - 36px));
  pointer-events: none;
}
.toast-item {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  padding: 13px 14px;
  border: 1px solid #2a2a2a;
  border-radius: 12px;
  background: #131313;
  color: #e8e8e8;
  font-size: 13px;
  line-height: 1.5;
  box-shadow: 0 18px 46px rgba(0, 0, 0, 0.55);
  pointer-events: auto;
}
.toast-item--success { border-color: rgba(52, 211, 153, 0.28); color: #d1fae5; }
.toast-item--success > svg { color: #34d399; }
.toast-item--error { border-color: rgba(248, 113, 113, 0.28); color: #fecaca; }
.toast-item--error > svg { color: #f87171; }
.toast-item--info > svg { color: #a0a0a0; }
.toast-close {
  display: grid;
  width: 24px;
  height: 24px;
  flex: 0 0 auto;
  place-items: center;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: #707070;
  cursor: pointer;
}
.toast-close:hover { background: rgba(255, 255, 255, 0.06); color: #fff; }
.toast-enter-active, .toast-leave-active { transition: opacity 200ms ease, transform 200ms ease; }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(10px); }
@media (max-width: 640px) {
  .toast-host { right: 12px; bottom: 12px; width: calc(100vw - 24px); }
}
</style>
