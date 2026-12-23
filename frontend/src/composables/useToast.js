import { reactive } from 'vue'

const state = reactive({ items: [] })
let nextId = 0

export function useToast() {
  const dismiss = (id) => {
    const index = state.items.findIndex((item) => item.id === id)
    if (index !== -1) state.items.splice(index, 1)
  }

  const push = (type, message, duration = 4200) => {
    const id = ++nextId
    state.items.push({ id, type, message })
    if (duration > 0) window.setTimeout(() => dismiss(id), duration)
    return id
  }

  return {
    toasts: state.items,
    dismiss,
    success: (message) => push('success', message),
    error: (message) => push('error', message, 5500),
    info: (message) => push('info', message),
  }
}
