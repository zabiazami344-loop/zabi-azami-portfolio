<script setup>
defineProps({
  rows: { type: Number, default: 4 },
  variant: { type: String, default: 'rows' }, // rows | cards | stats
})
</script>

<template>
  <div :class="['skeleton-wrap', `skeleton-wrap--${variant}`]" aria-hidden="true">
    <div v-for="row in rows" :key="row" class="skeleton-item">
      <template v-if="variant === 'rows'">
        <div class="skeleton-box skeleton-thumb" />
        <div class="skeleton-lines">
          <div class="skeleton-box h-3 w-2/5" />
          <div class="skeleton-box h-2.5 w-4/5" />
        </div>
        <div class="skeleton-box skeleton-actions" />
      </template>
      <template v-else-if="variant === 'stats'">
        <div class="skeleton-box h-3 w-1/3" />
        <div class="skeleton-box h-10 w-1/2" />
        <div class="skeleton-box h-2.5 w-3/4" />
      </template>
      <template v-else>
        <div class="skeleton-box h-4 w-1/3" />
        <div class="skeleton-box h-2.5 w-full" />
        <div class="skeleton-box h-2.5 w-4/5" />
      </template>
    </div>
  </div>
</template>

<style scoped>
.skeleton-wrap { display: grid; gap: 12px; padding: 18px; }
.skeleton-wrap--rows { gap: 0; padding: 0; }
.skeleton-wrap--stats { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; padding: 0; }
.skeleton-item { display: flex; align-items: center; gap: 16px; padding: 18px 20px; border-bottom: 1px solid #1c1c1c; }
.skeleton-item:last-child { border-bottom: 0; }
.skeleton-wrap--stats .skeleton-item { display: grid; gap: 18px; padding: 26px; border: 1px solid #252525; border-radius: 14px; background: #101010; }
.skeleton-wrap--cards .skeleton-item { display: grid; gap: 12px; padding: 20px; border: 1px solid #252525; border-radius: 14px; background: #101010; }
.skeleton-box { border-radius: 6px; background: linear-gradient(90deg, #161616 25%, #202020 50%, #161616 75%); background-size: 200% 100%; animation: shimmer 1.5s infinite linear; }
.skeleton-thumb { width: 84px; height: 58px; flex: 0 0 auto; border-radius: 8px; }
.skeleton-lines { display: grid; gap: 10px; flex: 1; min-width: 0; }
.skeleton-actions { width: 74px; height: 34px; flex: 0 0 auto; border-radius: 8px; }
@keyframes shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
@media (max-width: 1120px) { .skeleton-wrap--stats { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 640px) {
  .skeleton-wrap--stats { grid-template-columns: minmax(0, 1fr); }
  .skeleton-thumb { width: 64px; height: 46px; }
  .skeleton-actions { display: none; }
}
@media (prefers-reduced-motion: reduce) { .skeleton-box { animation: none; } }
:global(.card-surface) .skeleton-wrap { padding: 0; }
</style>
