const unavailable = () => Promise.reject(new Error('Admin features are disabled in this frontend-only build.'))

export const authService = {
  getToken: () => null,
  setToken: unavailable,
  clearToken: unavailable,
  login: unavailable,
  logout: unavailable,
  me: unavailable,
}
