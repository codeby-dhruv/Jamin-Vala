import { useMemo } from 'react'
import { useApp } from '../lib/store'
import { MediaCarousel } from '../components/MediaCarousel'
import { Description } from '../components/DetailParts'
import { EmptyState } from '../components/EmptyState'
import { SkeletonList } from '../components/Skeleton'
import { PriceTag } from '../components/PriceTag'
import {
  ShareIcon,
  BookmarkIcon,
  DotsIcon,
  HeartIcon,
  ChevronLeftIcon,
  PhoneIcon,
} from '../components/Icons'

export function DetailScreen({ id }: { id: string }) {
  const { listings, loading, showToast, goBack, toggleFavorite, isFavorite, t, tType } = useApp()
  const property = useMemo(() => listings.find((p) => p.id === id), [listings, id])
  const fav = property ? isFavorite(property.id) : false

  if (loading) {
    return (
      <div className="screen-inner">
        <SkeletonList count={3} tall />
      </div>
    )
  }

  if (!property) {
    return (
      <div className="screen-inner detail-missing">
        <EmptyState title={t('not_found')} message={t('not_found_sub')} />
      </div>
    )
  }

  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({ title: property.title, url: window.location.href })
      } else {
        await navigator.clipboard.writeText(window.location.href)
        showToast(t('toast_link'))
      }
    } catch {
      return
    }
  }

  return (
    <div className="detail-screen">
      <div className="detail-topbar">
        <button type="button" className="g-back" onClick={goBack}>
          <ChevronLeftIcon size={15} />
          <span>Go Back</span>
        </button>
        <div className="detail-top-actions">
          <button
            type="button"
            className={`top-circle${fav ? ' fav-active' : ''}`}
            aria-label={fav ? 'Remove from saved homes' : 'Save home'}
            onClick={() => toggleFavorite(property.id)}
          >
            <HeartIcon size={17} filled={fav} className={fav ? 'heart-pop' : undefined} />
          </button>
          <button
            type="button"
            className="top-circle"
            aria-label="More options"
            onClick={() => void share()}
          >
            <DotsIcon size={16} />
          </button>
        </div>
      </div>

      <MediaCarousel property={property} />

      <div className="detail-body">
        <div className="price-row">
          <PriceTag property={property} className="detail-price" />
          <div className="price-actions">
            <button
              type="button"
              className={`round-btn${fav ? ' fav-active' : ''}`}
              aria-label="Bookmark"
              onClick={() => toggleFavorite(property.id)}
            >
              <BookmarkIcon size={17} filled={fav} />
            </button>
            <button
              type="button"
              className="round-btn"
              aria-label="Share"
              onClick={() => void share()}
            >
              <ShareIcon size={17} />
            </button>
          </div>
        </div>

        <p className="type-line">
          {t('category')} · {tType(property.propertyType)}
        </p>

        <section className="dsec">
          <h2>{t('about')}</h2>
          <Description text={property.description} />
        </section>
      </div>

      <div className="action-bar">
        <a className="btn btn-primary btn-block" href={`tel:${property.agent.phone}`}>
          <PhoneIcon size={18} />
          {t('call_dealer')}
        </a>
      </div>
    </div>
  )
}
