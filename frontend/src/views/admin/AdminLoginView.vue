<script setup>
import { ref } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { ArrowLeft, Eye, EyeOff, LockKeyhole, ShieldCheck } from '@lucide/vue'
import { authService } from '@/services/auth.service'

const router = useRouter()
const route = useRoute()
const form = ref({ email: localStorage.getItem('admin_remembered_email') || '', password: '' })
const remember = ref(Boolean(localStorage.getItem('admin_remembered_email')))
const error = ref('')
const errors = ref({})
const loading = ref(false)
const showPassword = ref(false)

const submit = async () => {
  error.value = ''
  errors.value = {}
  loading.value = true
  try {
    await authService.login(form.value)
    if (remember.value) localStorage.setItem('admin_remembered_email', form.value.email)
    else localStorage.removeItem('admin_remembered_email')
    const redirect = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/admin')
      ? route.query.redirect
      : '/admin'
    router.push(redirect)
  } catch (err) {
    errors.value = err.errors || {}
    error.value = err.message || 'Login failed.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <main class="admin-login">
    <div class="login-orb login-orb-one" aria-hidden="true"></div>
    <div class="login-orb login-orb-two" aria-hidden="true"></div>

    <RouterLink to="/" class="back-link">
      <ArrowLeft :size="16" /> Back to website
    </RouterLink>

    <section class="login-panel" aria-labelledby="login-title">
      <div class="login-brand">
        <div class="login-mark">ZA</div>
        <div>
          <p>Portfolio studio</p>
          <span>Administration</span>
        </div>
      </div>

      <div class="login-heading">
        <div class="login-icon"><ShieldCheck :size="22" /></div>
        <p class="login-kicker">Secure access</p>
        <h1 id="login-title">Welcome back</h1>
        <p>Sign in to manage your portfolio.</p>
      </div>

      <form @submit.prevent="submit" class="login-form">
        <div class="login-field">
          <label for="email">Email address</label>
          <input id="email" v-model="form.email" type="email" autocomplete="email" placeholder="admin@example.com" :class="{ invalid: errors.email }" required />
          <p v-if="errors.email" class="login-field-error">{{ errors.email[0] }}</p>
        </div>

        <div class="login-field">
          <label for="password">Password</label>
          <div class="password-wrap">
            <LockKeyhole :size="17" class="password-icon" aria-hidden="true" />
            <input
              id="password"
              v-model="form.password"
              :type="showPassword ? 'text' : 'password'"
              autocomplete="current-password"
              placeholder="Enter your password"
              required
            />
            <button type="button" class="password-toggle" :aria-label="showPassword ? 'Hide password' : 'Show password'" @click="showPassword = !showPassword">
              <EyeOff v-if="showPassword" :size="17" />
              <Eye v-else :size="17" />
            </button>
          </div>
        </div>

        <div class="login-options">
          <label><input v-model="remember" type="checkbox" /> <span>Remember email</span></label>
        </div>

        <div v-if="error" role="alert" class="login-error">
          <span>{{ error }}</span>
        </div>

        <button type="submit" class="login-submit" :disabled="loading">
          <span>{{ loading ? 'Signing in...' : 'Sign in' }}</span>
          <ArrowLeft v-if="loading" :size="17" class="loading-arrow" />
          <ShieldCheck v-else :size="17" />
        </button>
      </form>

      <p class="login-footer">Protected portfolio management</p>
    </section>
  </main>
</template>

<style scoped>
.admin-login { position:relative;display:grid;min-height:100vh;place-items:center;overflow:hidden;padding:88px 20px 40px;color:#fff;background:#000; }
.admin-login::before { position:absolute;width:520px;height:520px;right:-260px;top:-260px;border:1px solid #1e1e1e;border-radius:50%;content:"" }.admin-login::after { position:absolute;width:260px;height:260px;left:-130px;bottom:-130px;border:1px solid #181818;border-radius:50%;content:"" }
.login-orb { display:none }.back-link { position:absolute;z-index:2;top:28px;left:32px;display:inline-flex;align-items:center;gap:8px;color:#707070;font-size:12px;text-decoration:none;transition:color .2s ease }.back-link:hover{color:#fff}
.login-panel { position:relative;z-index:1;width:min(100%,430px);padding:28px;border:1px solid #252525;border-radius:18px;background:#101010;box-shadow:0 32px 90px rgba(0,0,0,.7) }
.login-brand { display:flex;align-items:center;gap:12px;padding-bottom:22px;border-bottom:1px solid #252525 }.login-mark{display:grid;width:42px;height:42px;place-items:center;border:1px solid #333;border-radius:12px;background:#141414;font-family:var(--font-mono);font-size:11px;font-weight:700}.login-brand p{margin:0;color:#fff;font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}.login-brand span{display:block;margin-top:4px;color:#707070;font-size:10px}
.login-heading{text-align:center;padding:26px 0 22px}.login-icon{display:grid;width:46px;height:46px;margin:0 auto 14px;place-items:center;border:1px solid #2c2c2c;border-radius:999px;color:#fff}.login-kicker{margin:0 0 8px!important;color:#707070!important;font-family:var(--font-mono);font-size:9px!important;letter-spacing:.18em;text-transform:uppercase}.login-heading h1{margin:0;font-family:var(--font-heading);font-size:34px;line-height:1.1;letter-spacing:-.04em}.login-heading>p:last-child{margin:9px 0 0;color:#707070;font-size:12px}
.login-form{display:grid;gap:16px}.login-field label{display:block;margin-bottom:8px;color:#a0a0a0;font-family:var(--font-mono);font-size:9px;letter-spacing:.12em;text-transform:uppercase}.login-field input{width:100%;height:48px;box-sizing:border-box;border:1px solid #252525;border-radius:10px;outline:none;background:#080808;color:#fff;font:inherit;font-size:13px;padding:0 14px;transition:border-color .2s ease,box-shadow .2s ease}.login-field input::placeholder{color:#555}.login-field input:focus{border-color:#777;box-shadow:0 0 0 3px rgba(255,255,255,.04)}
.password-wrap{position:relative}.password-wrap input{padding-left:42px;padding-right:44px}.password-icon{position:absolute;z-index:1;top:16px;left:14px;color:#707070}.password-toggle{position:absolute;top:7px;right:7px;display:grid;width:34px;height:34px;place-items:center;border:0;border-radius:8px;background:transparent;color:#707070;cursor:pointer}.password-toggle:hover{background:#141414;color:#fff}
.login-options{display:flex;align-items:center;justify-content:space-between;font-size:11px}.login-options label{display:flex;align-items:center;gap:7px;color:#a0a0a0}.login-options input{accent-color:#fff}.login-field-error{margin:6px 0 0;color:#f87171;font-size:11px}.login-field input.invalid{border-color:rgba(248,113,113,.45)}.login-error{margin:0;padding:12px 14px;border:1px solid rgba(248,113,113,.22);border-radius:10px;background:rgba(127,29,29,.14);color:#fca5a5;font-size:12px;line-height:1.5}
.login-submit{display:flex;width:100%;height:48px;align-items:center;justify-content:center;gap:9px;border:1px solid #fff;border-radius:10px;background:#fff;color:#000;font:inherit;font-size:13px;font-weight:700;cursor:pointer;transition:transform .2s ease,background .2s ease}.login-submit:hover:not(:disabled){transform:translateY(-1px);background:#dcdcdc}.login-submit:disabled{opacity:.55;cursor:wait}.loading-arrow{transform:rotate(180deg)}.login-footer{margin:18px 0 0;color:#555;font-size:9px;text-align:center;letter-spacing:.12em;text-transform:uppercase}
@media(max-width:520px){.admin-login{align-items:start;padding:78px 14px 24px}.back-link{top:24px;left:18px}.login-panel{margin-top:12px;padding:22px 18px;border-radius:16px}.login-heading h1{font-size:30px}}
@media(prefers-reduced-motion:reduce){.back-link,.login-submit{transition:none}}
</style>
