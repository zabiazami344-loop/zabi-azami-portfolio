import api from '@/services/api'
import { clearSession, getToken, getUser, setToken, setUser } from '@/services/session'

export const authService = {
  getToken,
  getUser,
  clearSession,

  async login(credentials) {
    const { data } = await api.post('/auth/login', credentials, { skipAuthRedirect: true })
    setToken(data.token)
    setUser(data.user)
    return data.user
  },

  async me() {
    const { data } = await api.get('/auth/me', { skipAuthRedirect: true })
    setUser(data)
    return data
  },

  async logout() {
    try {
      if (getToken()) {
        await api.post('/auth/logout', {}, { skipAuthRedirect: true })
      }
    } finally {
      clearSession()
    }
  },
}
