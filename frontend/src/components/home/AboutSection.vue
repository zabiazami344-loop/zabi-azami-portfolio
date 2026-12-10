<script setup>
import { Code2, Layers, Sparkles } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'
const { profile } = useSiteData()

const icons = { 'What I Build': Code2, 'How I Work': Layers, 'What Drives Me': Sparkles }
</script>

<template>
  <section id="about" class="section-pad site-section relative">
    <div class="container-shell grid lg:grid-cols-2 gap-14 items-start">
      <div class="reveal-on-scroll">
        <p class="section-label">About Me</p>
        <h2 class="section-title">Turning ideas into <span class="text-violet-400">real digital products</span>.</h2>
        <p class="section-desc mb-6">{{ profile.bio }}</p>
        <p class="text-zinc-400 leading-8 mb-6">
          I work across the full development stack, from crafting responsive user interfaces to building backend systems, APIs, and database-driven applications.
        </p>
        <p class="text-zinc-400 leading-8 mb-8">
          My interests include web development, app development, and exploring how AI can be integrated into practical digital solutions.
        </p>
        <div class="grid grid-cols-3 gap-4 mb-8">
          <div class="about-stat">
            <strong>03</strong>
            <span>Focus areas<br />Web · Apps · AI</span>
          </div>
          <div class="about-stat">
            <strong>Full stack</strong>
            <span>Interface to API</span>
          </div>
          <div class="about-stat">
            <strong>Purpose</strong>
            <span>Build with intent</span>
          </div>
        </div>
        <div class="flex flex-wrap gap-3">
          <span class="px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-sm text-zinc-300">Vue 3</span>
          <span class="px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-sm text-zinc-300">Laravel</span>
          <span class="px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-sm text-zinc-300">MySQL</span>
          <span class="px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-sm text-zinc-300">REST APIs</span>
          <span class="px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-sm text-zinc-300">AI Integration</span>
        </div>
      </div>

      <div class="space-y-5">
        <div
          v-for="(point, index) in profile.aboutPoints"
          :key="point.title"
          class="card-surface p-6 flex gap-5 reveal-on-scroll"
          :style="{ '--reveal-delay': `${index * 90}ms` }"
        >
          <div class="w-12 h-12 shrink-0 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
            <component :is="icons[point.title] || Sparkles" :size="22" />
          </div>
          <div>
            <h3 class="text-lg font-semibold text-white mb-2">{{ point.title }}</h3>
            <p class="text-zinc-400 leading-7 text-[15px]">{{ point.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
