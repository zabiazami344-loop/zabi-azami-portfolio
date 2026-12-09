<script setup>
import { ArrowRight, Mail, ChevronDown } from '@lucide/vue'
import { useSiteData } from '@/data/useSiteData'
const { profile } = useSiteData()

const scrollTo = (id) => {
  const el = document.querySelector(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section id="home" class="relative min-h-screen flex items-center overflow-hidden pt-20">
    <div class="absolute inset-0 bg-[#07080b]"></div>
    <div class="absolute top-[-10%] left-[-5%] w-[520px] h-[520px] rounded-full bg-violet-600/20 blur-[120px] pointer-events-none"></div>
    <div class="absolute bottom-[5%] right-[-5%] w-[420px] h-[420px] rounded-full bg-blue-600/15 blur-[120px] pointer-events-none"></div>
    <div class="absolute top-[25%] right-[15%] w-[260px] h-[260px] rounded-full bg-indigo-500/10 blur-[90px] pointer-events-none"></div>
    <div class="absolute inset-0 opacity-[0.08]" style="background-image: linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px); background-size: 72px 72px;"></div>

    <div class="container-shell relative z-10 grid lg:grid-cols-2 gap-14 items-center py-16">
      <div>
        <p class="section-label">Full-Stack Developer</p>
        <h1 class="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.04em] leading-[0.95] mb-6">
          <span class="block text-white">ZABI</span>
          <span class="block bg-gradient-to-r from-violet-400 via-indigo-400 to-blue-400 bg-clip-text text-transparent">AZAMI</span>
        </h1>
        <p class="text-lg sm:text-xl text-zinc-300 font-medium mb-5 max-w-xl">{{ profile.title }}</p>
        <p class="text-base sm:text-lg text-zinc-400 leading-8 max-w-xl mb-10">{{ profile.intro }}</p>

        <div class="flex flex-wrap items-center gap-4 mb-12">
          <button class="btn-primary" @click="scrollTo('#projects')">
            Explore My Work
            <ArrowRight :size="18" />
          </button>
          <button class="btn-secondary" @click="scrollTo('#contact')">
            <Mail :size="18" />
            Contact Me
          </button>
        </div>

        <div class="flex flex-wrap gap-8">
          <div>
            <p class="text-2xl font-bold text-white">Web</p>
            <p class="text-sm text-zinc-500 mt-1">Modern websites</p>
          </div>
          <div class="w-px bg-white/10 hidden sm:block"></div>
          <div>
            <p class="text-2xl font-bold text-white">Apps</p>
            <p class="text-sm text-zinc-500 mt-1">Web & mobile solutions</p>
          </div>
          <div class="w-px bg-white/10 hidden sm:block"></div>
          <div>
            <p class="text-2xl font-bold text-white">AI</p>
            <p class="text-sm text-zinc-500 mt-1">Intelligent integrations</p>
          </div>
        </div>
      </div>

      <div class="relative hidden lg:block">
        <div class="relative mx-auto max-w-[520px]">
          <div class="absolute -inset-4 bg-gradient-to-r from-violet-600/20 to-blue-600/20 rounded-[32px] blur-2xl"></div>
          <div class="relative glass rounded-[28px] p-6 shadow-2xl">
            <div class="flex items-center justify-between mb-5 pb-4 border-b border-white/8">
              <div class="flex items-center gap-2">
                <span class="w-3 h-3 rounded-full bg-red-400/80"></span>
                <span class="w-3 h-3 rounded-full bg-yellow-400/80"></span>
                <span class="w-3 h-3 rounded-full bg-green-400/80"></span>
              </div>
              <span class="text-xs text-zinc-500 font-mono">portfolio.js</span>
            </div>
            <div class="font-mono text-sm leading-7 space-y-1">
              <p><span class="text-violet-400">const</span> <span class="text-blue-300">developer</span> <span class="text-zinc-400">=</span> <span class="text-zinc-400">{</span></p>
              <p class="pl-5"><span class="text-zinc-400">name:</span> <span class="text-emerald-300">'Zabi Azami'</span><span class="text-zinc-500">,</span></p>
              <p class="pl-5"><span class="text-zinc-400">role:</span> <span class="text-emerald-300">'Full-Stack Developer'</span><span class="text-zinc-500">,</span></p>
              <p class="pl-5"><span class="text-zinc-400">focus:</span> <span class="text-zinc-400">[</span><span class="text-emerald-300">'Web'</span><span class="text-zinc-500">,</span> <span class="text-emerald-300">'Apps'</span><span class="text-zinc-500">,</span> <span class="text-emerald-300">'AI'</span><span class="text-zinc-400">]</span><span class="text-zinc-500">,</span></p>
              <p class="pl-5"><span class="text-zinc-400">mindset:</span> <span class="text-emerald-300">'Build with purpose'</span></p>
              <p><span class="text-zinc-400">}</span></p>
              <p class="mt-4"><span class="text-violet-400">function</span> <span class="text-blue-300">buildIdea</span><span class="text-zinc-400">(</span><span class="text-orange-300">idea</span><span class="text-zinc-400">) {</span></p>
              <p class="pl-5"><span class="text-violet-400">return</span> <span class="text-emerald-300">`Digital Reality: ${idea}`</span></p>
              <p><span class="text-zinc-400">}</span></p>
            </div>
            <div class="mt-6 pt-5 border-t border-white/8 flex items-center justify-between">
              <div class="flex gap-2">
                <span class="px-3 py-1 rounded-full bg-violet-500/10 text-violet-300 text-xs border border-violet-500/20">Vue 3</span>
                <span class="px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 text-xs border border-blue-500/20">Laravel</span>
                <span class="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs border border-indigo-500/20">MySQL</span>
              </div>
              <span class="flex items-center gap-2 text-xs text-emerald-400">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Available for projects
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <button @click="scrollTo('#about')" class="absolute bottom-8 left-1/2 -translate-x-1/2 text-zinc-500 hover:text-white transition-colors hidden md:flex flex-col items-center gap-2" aria-label="Scroll down">
      <span class="text-xs tracking-[0.2em] uppercase">Scroll</span>
      <ChevronDown :size="18" class="animate-bounce" />
    </button>
  </section>
</template>
