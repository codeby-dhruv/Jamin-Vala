import type { ReactNode } from 'react'

export function EmptyState({
  icon,
  title,
  message,
}: {
  icon?: ReactNode
  title: string
  message?: string
}) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon ?? '?'}</div>
      <h3>{title}</h3>
      {message && <p>{message}</p>}
    </div>
  )
}
