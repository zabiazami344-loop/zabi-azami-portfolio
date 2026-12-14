<script setup>
defineProps({
  index: { type: String, default: '01' },
  label: { type: String, required: true },
  description: { type: String, default: '' },
})
</script>

<template>
  <div class="section-heading reveal-on-scroll">
    <p class="section-label">
      <span class="section-index">{{ index }}</span>
      <span>{{ label }}</span>
    </p>
    <h2 class="section-title"><slot /></h2>
    <p v-if="description" class="section-desc">{{ description }}</p>
  </div>
</template>
