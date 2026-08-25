import { useMemo } from 'react'
import type { PropertyType } from '../types'
import { useApp } from '../lib/store'
import { TopBar } from '../components/TopBar'
import { PropertyCard } from '../components/PropertyCard'
import { SkeletonList } from '../components/Skeleton'
import { EmptyState } from '../components/EmptyState'
import { SmartImage } from '../components/SmartImage'
import type { TKey } from '../lib/i18n'

const u = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=500&h=500&q=70`

const CATEGORIES: {
  label: TKey
  image: string
  type: PropertyType
}[] = [
  { label: 'cat_home', image: u('1568605114967-8130f3a36994'), type: 'house' },
  { label: 'cat_plot', image: u('1500382017468-9049fed747ef'), type: 'land' },
  { label: 'cat_farmhouse', image: u('1449844908441-8829872d2607'), type: 'villa' },
  { label: 'cat_bungalow', image: u('1600585154340-be6161a56a0c'), type: 'villa' },
  { label: 'cat_farm_land', image: u('1464226184884-fa280b87c399'), type: 'land' },
  { label: 'cat_road_touch', image: u('1469854523086-cc02fe5d8800'), type: 'land' },
  { label: 'cat_shop', image: u('1441986300917-64674bd600d8'), type: 'commercial' },
  { label: 'cat_vehicle', image: u('1494976388531-d1058494cdd8'), type: 'commercial' },
]

export function HomeScreen() {
  const { listings, loading, filters, updateFilters, t, navigate, source } = useApp()

  const discover = useMemo(
    () =>
      listings.filter((p) => filters.listingType === 'all' || p.listingType === filters.listingType),
    [listings, filters.listingType],
  )

  const openCategory = (type: PropertyType) => {
    updateFilters({ propertyType: type, listingType: 'all', query: '' })
    navigate({ name: 'search' })
  }

  return (
    <div className="screen-inner">
      <TopBar variant="home" />

      <img src="/banner.png" alt={t('banner_alt')} className="home-banner" />

      <section className="cat-section">
        <section className="section-header">
          <div>
            <h2>{t('cat_title')}</h2>
          </div>
        </section>
        <div className="cat-track">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.label}
              type="button"
              className="cat-card"
              onClick={() => openCategory(cat.type)}
            >
              <SmartImage src={cat.image} alt={t(cat.label)} className="cat-img" />
              <span className="cat-label">{t(cat.label)}</span>
            </button>
          ))}
        </div>
      </section>

      {loading ? (
        <SkeletonList count={3} tall />
      ) : (
        <>
          <section className="section-header">
            <div>
              <h2>{filters.listingType === 'rent' ? t('rentals') : t('discover')}</h2>
              <p className="section-sub">
                {discover.length} {t('available')} {source === 'demo' ? t('demo_suffix') : ''}
              </p>
            </div>
          </section>

          {discover.length === 0 ? (
            <EmptyState title={t('no_homes')} message={t('no_homes_sub')} />
          ) : (
            <div className="prop-list">
              {discover.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}
