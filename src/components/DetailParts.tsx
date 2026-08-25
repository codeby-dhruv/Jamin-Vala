import { useState } from 'react'
import { useApp } from '../lib/store'

export function Description({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false)
  const { t } = useApp()
  const isLong = text.length > 200
  return (
    <>
      <p className={`description${!expanded && isLong ? ' description-clamp' : ''}`}>{text}</p>
      {isLong && (
        <button type="button" className="link-btn" onClick={() => setExpanded((v) => !v)}>
          {expanded ? t('show_less') : t('read_more')}
        </button>
      )}
    </>
  )
}
