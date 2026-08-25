import type { Property } from '../types'
import { useApp } from '../lib/store'
import { formatArea } from '../lib/format'
import { SmartImage } from './SmartImage'
import { PriceTag } from './PriceTag'
import { HeartIcon, ArrowUpRightIcon, PlayBadgeIcon } from './Icons'

export function FavoriteButton({ id, floating }: { id: string; floating?: boolean }) {
  const { toggleFavorite, isFavorite } = useApp()
  const active = isFavorite(id)
  return (
    <button
      type="button"
      className={`fav-btn${floating ? ' fav-btn-floating' : ''}${active ? ' fav-active' : ''}`}
      aria-label={active ? 'Remove from saved homes' : 'Save home'}
      onClick={(event) => {
        event.stopPropagation()
        toggleFavorite(id)
      }}
    >
      <HeartIcon size={17} filled={active} className={active ? 'heart-pop' : undefined} />
    </button>
  )
}

function SpecChips({ property }: { property: Property }) {
  const chips: string[] = []
  if (property.areaSqft > 0) chips.push(`${formatArea(property.areaSqft)} sqft`)
  if (property.bedrooms > 0) chips.push(`${property.bedrooms} Beds`)
  if (property.bathrooms > 0) chips.push(`${property.bathrooms} Baths`)
  if (chips.length === 0) return null
  return (
    <div className="prop-chips">
      {chips.map((chip) => (
        <span key={chip}>{chip}</span>
      ))}
    </div>
  )
}

interface PropertyCardProps {
  property: Property
}

export function PropertyCard({ property }: PropertyCardProps) {
  const { navigate } = useApp()
  const cover = property.media.find((item) => item.kind === 'image')
  const hasVideo = property.media.some((item) => item.kind === 'video')
  const address = [property.address, property.neighborhood, property.city]
    .filter(Boolean)
    .join(', ')
  return (
    <article
      className="prop-card"
      onClick={() => navigate({ name: 'detail', id: property.id })}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter') navigate({ name: 'detail', id: property.id })
      }}
    >
      <div className="prop-card-media">
        {cover ? (
          <SmartImage src={cover.ref} alt={property.title} className="prop-card-img" />
        ) : (
          <div className="video-cover">
            <PlayBadgeIcon size={36} />
          </div>
        )}
        {hasVideo && (
          <span className="video-chip">
            <PlayBadgeIcon size={16} />
          </span>
        )}
        <div className="prop-card-actions">
          <FavoriteButton id={property.id} />
          <button
            type="button"
            className="mini-round"
            aria-label={`Open ${property.title}`}
            onClick={(event) => {
              event.stopPropagation()
              navigate({ name: 'detail', id: property.id })
            }}
          >
            <ArrowUpRightIcon size={13} />
          </button>
        </div>
      </div>
      <div className="prop-card-body">
        <div className="prop-card-toprow">
          <h3 className="prop-card-title">{property.title}</h3>
          <PriceTag property={property} />
        </div>
        {address && <p className="prop-card-location">{address}</p>}
        <SpecChips property={property} />
      </div>
    </article>
  )
}
