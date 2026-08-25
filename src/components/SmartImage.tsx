import { useState } from 'react'
import { resolveImageSrc } from '../lib/drive'
import { PhotoIcon } from './Icons'

interface SmartImageProps {
  src: string
  alt: string
  className?: string
}

export function SmartImage({ src, alt, className }: SmartImageProps) {
  const [status, setStatus] = useState<'loading' | 'ok' | 'error'>('loading')
  return (
    <div className={`smart-img${className ? ` ${className}` : ''}`}>
      {status !== 'ok' && (
        <div className={`smart-img-ph${status === 'error' ? ' smart-img-err' : ''}`}>
          <PhotoIcon />
        </div>
      )}
      <img
        src={resolveImageSrc(src)}
        alt={alt}
        loading="lazy"
        draggable={false}
        onLoad={() => setStatus('ok')}
        onError={() => setStatus('error')}
        style={{ opacity: status === 'ok' ? 1 : 0 }}
      />
    </div>
  )
}
