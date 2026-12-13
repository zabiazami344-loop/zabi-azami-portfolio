const unavailable = () => Promise.reject(new Error('Admin features are disabled in this frontend-only build.'))

export default {
  get: unavailable,
  post: unavailable,
  put: unavailable,
  patch: unavailable,
  delete: unavailable,
}
