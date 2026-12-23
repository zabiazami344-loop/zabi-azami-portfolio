import { clearSession, getToken } from '@/services/session'

const BASE_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '')

export class ApiError extends Error {
  constructor(message, status = 0, errors = null) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.errors = errors
  }
}

async function request(method, path, body, options = {}) {
  const { skipAuthRedirect = false, headers: extraHeaders = {}, ...fetchOptions } = options
  const headers = { Accept: 'application/json', ...extraHeaders }

  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`

  let payload
  if (body instanceof FormData) {
    payload = body
  } else if (body !== undefined && body !== null) {
    headers['Content-Type'] = 'application/json'
    payload = JSON.stringify(body)
  }

  const url = `${BASE_URL}${path.startsWith('/') ? path : `/${path}`}`
  let response

  try {
    response = await fetch(url, { method, headers, body: payload, ...fetchOptions })
  } catch {
    throw new ApiError('Unable to reach the server. Check your connection and try again.', 0)
  }

  let data = null
  const text = await response.text()
  try {
    data = text ? JSON.parse(text) : null
  } catch {
    data = null
  }

  if (!response.ok) {
    if (response.status === 401 && !skipAuthRedirect) {
      clearSession()
      window.dispatchEvent(new CustomEvent('admin:unauthorized'))
    }

    const message = data?.message || (response.status === 429
      ? 'Too many requests. Please wait a moment and try again.'
      : `Request failed (${response.status})`)

    throw new ApiError(message, response.status, data?.errors || null)
  }

  return data ?? {}
}

const api = {
  get: (path, options) => request('GET', path, undefined, options),
  post: (path, body, options) => request('POST', path, body, options),
  put: (path, body, options) => request('PUT', path, body, options),
  patch: (path, body, options) => request('PATCH', path, body, options),
  delete: (path, options) => request('DELETE', path, undefined, options),
}

export default api
