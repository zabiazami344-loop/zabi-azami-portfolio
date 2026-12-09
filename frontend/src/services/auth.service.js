import api from './api'

const TOKEN_KEY = 'zabi_admin_token'

export const authService = {
  getToken() {
    return localStorage.getItem(TOKEN_KEY)
  },
  setToken(token) {
    localStorage.setItem(TOKEN_KEY, token)
  },
  clearToken() {
    localStorage.removeItem(TOKEN_KEY)
  },
  async login(payload) {
    const { data } = await api.post('/admin/login', payload)
    if (data?.data?.token) this.setToken(data.data.token)
    return data
  },
  async logout() {
    try { await api.post('/admin/logout') } catch {}
    this.clearToken()
  },
  async me() {
    const { data } = await api.get('/admin/me')
    return data
  },
}
