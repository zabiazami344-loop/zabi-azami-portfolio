<script setup>
import { computed } from 'vue'

const props = defineProps({
  errors: { type: Object, default: () => ({}) },
  name: { type: [String, Array], required: true },
})

const messages = computed(() => {
  const names = Array.isArray(props.name) ? props.name : [props.name]
  const found = names.flatMap((key) => {
    const entry = props.errors?.[key]
    if (!entry) return []
    return Array.isArray(entry) ? entry : [String(entry)]
  })
  return [...new Set(found)]
})
</script>

<template>
  <p v-for="(message, index) in messages" :key="index" class="field-error-text">{{ message }}</p>
</template>

<style scoped>
.field-error-text {
  margin: 6px 0 0;
  color: #f87171;
  font-size: 11px;
  line-height: 1.4;
}
</style>
