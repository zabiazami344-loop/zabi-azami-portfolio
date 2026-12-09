<script setup>
import { computed } from 'vue'
import { ArrowUp } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'

const { profile } = useSiteData()
const year = new Date().getFullYear()
const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
const github = computed(() => profile.value.socials?.find(s => s.icon === 'github')?.url || '#')
const linkedin = computed(() => profile.value.socials?.find(s => s.icon === 'linkedin')?.url || '#')
</script>

<template>
  <footer class="border-t border-white/8 bg-[#08090c]">
    <div class="container-shell py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
      <div>
        <div class="flex items-center gap-3 mb-3">
          <span class="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white font-bold text-sm">ZA</span>
          <span class="text-white font-bold tracking-[0.18em]">ZABI AZAMI</span>
        </div>
        <p class="text-zinc-400 text-sm max-w-md">{{ profile.title }}</p>
        <p class="text-zinc-500 text-sm mt-1">{{ profile.tagline }}</p>
      </div>

      <div class="flex items-center gap-4">
        <a :href="github" class="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-violet-500/50 hover:bg-violet-500/10 transition-all" aria-label="GitHub" target="_blank" rel="noopener">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
        </a>
        <a :href="linkedin" class="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-violet-500/50 hover:bg-violet-500/10 transition-all" aria-label="LinkedIn" target="_blank" rel="noopener">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.28 2.37 4.28 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM3.56 20.45h3.56V9H3.56v11.45Z"/></svg>
        </a>
        <button @click="scrollTop" class="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-violet-500/50 hover:bg-violet-500/10 transition-all ml-2" aria-label="Back to top">
          <ArrowUp :size="18" />
        </button>
      </div>
    </div>
    <div class="border-t border-white/6">
      <div class="container-shell py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-zinc-500">
        <p>© {{ year }} {{ profile.name }}. All rights reserved.</p>
        <p>Built with Vue, Laravel & MySQL.</p>
      </div>
    </div>
  </footer>
</template>
