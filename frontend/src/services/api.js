import axios from 'axios'

const TOKEN_KEY = 'zabi_admin_token'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
  timeout: 15000,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY)
    }
    const normalized = {
      message: error.response?.data?.message || 'Something went wrong. Please try again.',
      status: error.response?.status || 0,
      errors: error.response?.data?.errors || null,
    }
    return Promise.reject(normalized)
  },
)

export default api
