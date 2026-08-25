import { useRef, useState } from 'react'
import { useApp } from '../lib/store'
import { TopBar } from '../components/TopBar'
import { PropertyCard } from '../components/PropertyCard'
import { SkeletonList } from '../components/Skeleton'
import { EmptyState } from '../components/EmptyState'
import { FilterSheet } from '../components/FilterSheet'
import { SearchIcon, CloseIcon, SlidersIcon } from '../components/Icons'

export function SearchScreen() {
  const { filteredListings, loading, filters, updateFilters, resetFilters, t } = useApp()
  const [sheetOpen, setSheetOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const activeFilterCount =
    (filters.propertyType !== 'all' ? 1 : 0) +
    (filters.minPrice != null ? 1 : 0) +
    (filters.maxPrice != null ? 1 : 0) +
    (filters.bedrooms > 0 ? 1 : 0)

  return (
    <div className="screen-inner">
      <TopBar title={t('search')} />

      <div className="search-controls">
        <div className="search-input-wrap">
          <SearchIcon size={17} />
          <input
            ref={inputRef}
            type="search"
            className="search-input"
            placeholder={t('search_ph')}
            value={filters.query}
            onChange={(event) => updateFilters({ query: event.target.value })}
            autoFocus
          />
          {filters.query && (
            <button
              type="button"
              className="icon-btn icon-btn-sm"
              aria-label="Clear search"
              onClick={() => {
                updateFilters({ query: '' })
                inputRef.current?.focus()
              }}
            >
              <CloseIcon size={15} />
            </button>
          )}
        </div>
        <button
          type="button"
          className={`filter-btn${activeFilterCount > 0 ? ' filter-btn-active' : ''}`}
          aria-label={t('filters')}
          onClick={() => setSheetOpen(true)}
        >
          <SlidersIcon />
          {activeFilterCount > 0 && <span className="filter-dot">{activeFilterCount}</span>}
        </button>
      </div>

      <p className="result-count">
        {loading
          ? t('loading')
          : `${filteredListings.length} ${
              filteredListings.length === 1 ? t('result_one') : t('result_many')
            }`}
      </p>

      {loading ? (
        <SkeletonList count={3} tall />
      ) : filteredListings.length === 0 ? (
        <EmptyState title={t('no_matches')} message={t('no_matches_sub')} />
      ) : (
        <div className="prop-list">
          {filteredListings.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}

      <FilterSheet
        open={sheetOpen}
        filters={filters}
        onClose={() => setSheetOpen(false)}
        onApply={updateFilters}
        onReset={resetFilters}
      />
    </div>
  )
}
