import { useRef, useState } from 'react'
import type { MediaItem, Property } from '../types'
import { SmartImage } from './SmartImage'
import { resolveVideo } from '../lib/drive'

function VideoSlide({ mediaRef }: { mediaRef: string }) {
  const video = resolveVideo(mediaRef)
  if (video.kind === 'embed') {
    return (
      <iframe
        className="gallery-video"
        src={video.src}
        title="Property video"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    )
  }
  return (
    <video
      className="gallery-video"
      src={video.src}
      controls
      playsInline
      preload="metadata"
    />
  )
}

export function MediaCarousel({ property }: { property: Property }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const total = property.media.length

  const onScroll = () => {
    const el = trackRef.current
    if (!el || total === 0) return
    setIndex(Math.min(total - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth))))
  }

  const scrollTo = (i: number) => {
    const el = trackRef.current
    if (!el) return
    el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' })
  }

  return (
    <div className="gallery">
      <div className="gallery-track" ref={trackRef} onScroll={onScroll}>
        {property.media.map((item: MediaItem, i) => (
          <div className="gallery-slide" key={`${item.ref}-${i}`}>
            {item.kind === 'image' ? (
              <SmartImage src={item.ref} alt={`${property.title} ${i + 1}`} className="gallery-img" />
            ) : (
              <VideoSlide mediaRef={item.ref} />
            )}
          </div>
        ))}
      </div>

      <div className="gallery-caption">
        <h1>{property.title}</h1>
        <p>{[property.neighborhood, property.city].filter(Boolean).join(', ')}</p>
      </div>

      {total > 1 && (
        <div className="gallery-dots" role="tablist" aria-label="Gallery pages">
          {property.media.map((item, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-label={item.kind === 'video' ? 'Video' : `Photo ${i + 1}`}
              aria-selected={i === index}
              className={`dot${i === index ? ' dot-active' : ''}`}
              onClick={() => scrollTo(i)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
