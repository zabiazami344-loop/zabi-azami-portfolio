<script setup>
defineProps({
  show: Boolean,
  title: { type: String, default: 'Confirm action' },
  message: { type: String, default: 'Are you sure you want to continue?' },
  confirmText: { type: String, default: 'Delete' },
  cancelText: { type: String, default: 'Cancel' },
  danger: { type: Boolean, default: true },
})
defineEmits(['confirm', 'cancel'])
</script>

<template>
  <teleport to="body">
    <div v-if="show" class="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="$emit('cancel')"></div>
      <div class="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#14161d] p-6 shadow-2xl">
        <div class="flex items-start gap-4">
          <div class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" :class="danger ? 'bg-red-500/10 text-red-300 border border-red-500/20' : 'bg-violet-500/10 text-violet-300 border border-violet-500/20'">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4"/><path d="M12 17h.01"/><path d="M3.86 16.77 9.18 3.86a2 2 0 0 1 3.64 0l5.32 12.91A2 2 0 0 1 16.3 20H5.7a2 2 0 0 1-1.84-3.23Z"/></svg>
          </div>
          <div>
            <h3 class="text-lg font-semibold text-white">{{ title }}</h3>
            <p class="text-sm text-zinc-400 mt-2 leading-6">{{ message }}</p>
          </div>
        </div>
        <div class="mt-6 flex items-center justify-end gap-3">
          <button @click="$emit('cancel')" class="px-4 py-2.5 rounded-lg border border-white/10 text-zinc-300 hover:text-white hover:bg-white/[0.04] transition-colors text-sm font-medium">{{ cancelText }}</button>
          <button @click="$emit('confirm')" class="px-4 py-2.5 rounded-lg text-sm font-medium transition-colors" :class="danger ? 'bg-red-500/15 text-red-200 border border-red-500/30 hover:bg-red-500/25' : 'bg-violet-500/15 text-violet-200 border border-violet-500/30 hover:bg-violet-500/25'">{{ confirmText }}</button>
        </div>
      </div>
    </div>
  </teleport>
</template>
