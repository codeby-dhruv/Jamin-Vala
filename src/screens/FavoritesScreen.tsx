import { useMemo } from 'react'
import { useApp } from '../lib/store'
import { TopBar } from '../components/TopBar'
import { PropertyCard } from '../components/PropertyCard'
import { EmptyState } from '../components/EmptyState'
import { SkeletonList } from '../components/Skeleton'
import { HeartIcon } from '../components/Icons'

export function FavoritesScreen() {
  const { favorites, listings, loading, t } = useApp()
  const saved = useMemo(
    () => favorites.map((id) => listings.find((p) => p.id === id)).filter((p) => p != null),
    [favorites, listings],
  )

  return (
    <div className="screen-inner">
      <TopBar title={t('saved_homes')} />

      {loading ? (
        <SkeletonList count={3} tall />
      ) : saved.length === 0 ? (
        <div className="empty-wrap">
          <EmptyState
            icon={<HeartIcon size={26} />}
            title={t('nothing_saved')}
            message={t('nothing_saved_sub')}
          />
        </div>
      ) : (
        <>
          <p className="result-count">
            {saved.length} {saved.length === 1 ? t('saved_one') : t('saved_many')}
          </p>
          <div className="prop-list">
            {saved.map((property) => (
              <PropertyCard key={property!.id} property={property!} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
