<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '@/services/auth.service'

const router = useRouter()
const form = ref({ email: '', password: '' })
const error = ref('')
const loading = ref(false)

const submit = async () => {
  error.value = ''
  loading.value = true
  try {
    await authService.login(form.value)
    router.push({ name: 'admin-dashboard' })
  } catch (err) {
    error.value = err.message || 'Login failed.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="min-h-screen bg-[#07080b] text-white flex items-center justify-center px-6">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <div class="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white font-bold mb-5">ZA</div>
        <p class="text-sm tracking-[0.25em] uppercase text-violet-400 mb-3">Admin</p>
        <h1 class="text-3xl font-bold">Welcome back</h1>
        <p class="text-zinc-400 mt-2 text-sm">Sign in to manage your portfolio.</p>
      </div>

      <form @submit.prevent="submit" class="card-surface p-7 space-y-5">
        <div>
          <label class="field-label" for="email">Email</label>
          <input id="email" v-model="form.email" type="email" class="field-input" placeholder="admin@example.com" required />
        </div>
        <div>
          <label class="field-label" for="password">Password</label>
          <input id="password" v-model="form.password" type="password" class="field-input" placeholder="Enter password" required />
        </div>
        <p v-if="error" class="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">{{ error }}</p>
        <button type="submit" class="btn-primary w-full justify-center" :disabled="loading">{{ loading ? 'Signing in...' : 'Sign In' }}</button>
      </form>
      <p class="text-center text-zinc-500 text-sm mt-6"><a href="/" class="hover:text-zinc-300">← Back to website</a></p>
    </div>
  </main>
</template>
