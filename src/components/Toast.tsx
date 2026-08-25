import { useApp } from '../lib/store'
import { CheckIcon } from './Icons'

export function Toast() {
  const { toast } = useApp()
  if (!toast) return null
  return (
    <div className="toast" role="status">
      <span className="toast-icon">
        <CheckIcon size={14} />
      </span>
      {toast.message}
    </div>
  )
}
