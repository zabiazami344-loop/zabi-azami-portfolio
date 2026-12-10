<script setup>
import { computed } from 'vue'
import { ArrowUp, Phone } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'

const { profile } = useSiteData()
const year = new Date().getFullYear()
const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })
const github = computed(() => profile.value.socials?.find(s => s.icon === 'github')?.url || '#')
const linkedin = computed(() => profile.value.socials?.find(s => s.icon === 'linkedin')?.url || '#')
const phoneHref = 'tel:+93786314450'
const whatsappHref = 'https://wa.me/93786314450'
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
          <img src="/images/social/github.png" alt="" width="24" height="24" class="brightness-0 invert" />
        </a>
        <a :href="linkedin" class="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-violet-500/50 hover:bg-violet-500/10 transition-all" aria-label="LinkedIn" target="_blank" rel="noopener">
          <img src="/images/social/linkedin.png" alt="" width="24" height="24" />
        </a>
        <a :href="phoneHref" class="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:border-violet-500/50 hover:bg-violet-500/10 transition-all" aria-label="Call +93 786 314450" title="Call +93 786 314450">
          <Phone :size="19" :stroke-width="1.8" />
        </a>
        <a :href="whatsappHref" class="w-11 h-11 rounded-xl border border-emerald-400/20 flex items-center justify-center text-emerald-300 hover:text-emerald-200 hover:border-emerald-400/50 hover:bg-emerald-400/10 transition-all" aria-label="Message +93 786 314450 on WhatsApp" title="Message +93 786 314450 on WhatsApp" target="_blank" rel="noopener noreferrer">
          <img src="/images/social/whatsapp.png" alt="" width="24" height="24" />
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
