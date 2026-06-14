import { X } from 'lucide-react'
import type { ToastMessage } from '../types/models'

interface ToastStackProps {
  toasts: ToastMessage[]
  onDismiss: (id: string) => void
}

export function ToastStack({ toasts, onDismiss }: ToastStackProps) {
  if (!toasts.length) {
    return null
  }

  const visibleToasts = toasts.slice(0, 2)

  return (
    <div className="toast-stack" aria-live="polite">
      {visibleToasts.map((toast) => (
        <article key={toast.id} className="toast-item">
          <div>
            <strong>{toast.title}</strong>
            <p>{toast.body}</p>
          </div>
          <button type="button" title={toast.actionLabel ?? 'Dismiss'} onClick={() => onDismiss(toast.id)}>
            <X aria-hidden="true" size={16} />
          </button>
        </article>
      ))}
    </div>
  )
}
