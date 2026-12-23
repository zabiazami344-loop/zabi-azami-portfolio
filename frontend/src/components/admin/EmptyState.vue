<script setup>
import { Plus } from '@lucide/vue'

defineProps({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  icon: { type: [Object, Function], default: null },
  actionLabel: { type: String, default: '' },
})
defineEmits(['action'])
</script>

<template>
  <div class="empty-state">
    <span v-if="icon" class="empty-state-icon">
      <component :is="icon" :size="24" :stroke-width="1.6" aria-hidden="true" />
    </span>
    <h3>{{ title }}</h3>
    <p v-if="description">{{ description }}</p>
    <button v-if="actionLabel" type="button" class="empty-state-action" @click="$emit('action')">
      <Plus :size="16" />
      {{ actionLabel }}
    </button>
    <slot />
  </div>
</template>

<style scoped>
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 220px;
  margin: 18px;
  padding: 44px 24px;
  border: 1px dashed #2a2a2a;
  border-radius: 14px;
  background: #0c0c0c;
  text-align: center;
}
.empty-state-icon {
  display: grid;
  width: 54px;
  height: 54px;
  margin-bottom: 16px;
  place-items: center;
  border: 1px solid #2c2c2c;
  border-radius: 14px;
  background: #141414;
  color: #a0a0a0;
}
.empty-state h3 { margin: 0; font-size: 15px; font-weight: 600; color: #f0f0f0; }
.empty-state p { margin: 8px 0 0; max-width: 340px; color: #808080; font-size: 13px; line-height: 1.6; }
.empty-state-action {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 18px;
  padding: 0 16px;
  height: 38px;
  border: 1px solid #fff;
  border-radius: 9px;
  background: #fff;
  color: #000;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: background 180ms ease;
}
.empty-state-action:hover { background: #dcdcdc; }
:global(.card-surface) .empty-state { margin: 0; }
</style>
