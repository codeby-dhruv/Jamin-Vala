import { useEffect, useState } from 'react'
import type { Filters, PropertyType, SortOption } from '../types'
import { Sheet } from './Sheet'
import { useApp } from '../lib/store'

const PROPERTY_TYPES: { value: PropertyType; label: 'type_apartment' | 'type_house' | 'type_villa' | 'type_condo' | 'type_land' | 'type_commercial' }[] = [
  { value: 'apartment', label: 'type_apartment' },
  { value: 'house', label: 'type_house' },
  { value: 'villa', label: 'type_villa' },
  { value: 'condo', label: 'type_condo' },
  { value: 'land', label: 'type_land' },
  { value: 'commercial', label: 'type_commercial' },
]

interface FilterSheetProps {
  open: boolean
  filters: Filters
  onClose: () => void
  onApply: (filters: Partial<Filters>) => void
  onReset: () => void
}

export function FilterSheet({ open, filters, onClose, onApply, onReset }: FilterSheetProps) {
  const { t } = useApp()
  const [draft, setDraft] = useState<Filters>(filters)

  useEffect(() => {
    if (open) setDraft(filters)
  }, [open, filters])

  const patchDraft = (patch: Partial<Filters>) => setDraft((current) => ({ ...current, ...patch }))

  const apply = () => {
    onApply(draft)
    onClose()
  }

  const resetAndClose = () => {
    onReset()
    onClose()
  }

  return (
    <Sheet
      open={open}
      title={t('filters')}
      onClose={onClose}
      footer={
        <div className="sheet-actions">
          <button type="button" className="btn btn-ghost" onClick={resetAndClose}>
            {t('reset')}
          </button>
          <button type="button" className="btn btn-primary" onClick={apply}>
            {t('show_results')}
          </button>
        </div>
      }
    >
      <div className="filter-group">
        <label className="filter-label">{t('listing_type')}</label>
        <div className="segmented">
          {(['all', 'sale', 'rent'] as const).map((value) => (
            <button
              key={value}
              type="button"
              className={draft.listingType === value ? 'seg-active' : undefined}
              onClick={() => patchDraft({ listingType: value })}
            >
              {value === 'all' ? t('any') : value === 'sale' ? t('for_sale') : t('for_rent')}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label">{t('prop_type')}</label>
        <select
          className="input select"
          value={draft.propertyType}
          onChange={(event) =>
            patchDraft({ propertyType: event.target.value as Filters['propertyType'] })
          }
        >
          <option value="all">{t('all_types')}</option>
          {PROPERTY_TYPES.map((type) => (
            <option key={type.value} value={type.value}>
              {t(type.label)}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group filter-row">
        <div>
          <label className="filter-label" htmlFor="min-price">
            {t('min_price')}
          </label>
          <input
            id="min-price"
            className="input"
            inputMode="numeric"
            placeholder="0"
            value={draft.minPrice ?? ''}
            onChange={(event) => {
              const num = Number(event.target.value.replace(/[^\d]/g, ''))
              patchDraft({ minPrice: event.target.value === '' ? null : num || 0 })
            }}
          />
        </div>
        <span className="filter-dash">–</span>
        <div>
          <label className="filter-label" htmlFor="max-price">
            {t('max_price')}
          </label>
          <input
            id="max-price"
            className="input"
            inputMode="numeric"
            placeholder="Any"
            value={draft.maxPrice ?? ''}
            onChange={(event) => {
              const num = Number(event.target.value.replace(/[^\d]/g, ''))
              patchDraft({ maxPrice: event.target.value === '' ? null : num || 0 })
            }}
          />
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label">{t('bedrooms_min')}</label>
        <div className="stepper-row">
          {[0, 1, 2, 3, 4].map((count) => (
            <button
              key={count}
              type="button"
              className={`stepper${draft.bedrooms === count ? ' stepper-active' : ''}`}
              onClick={() => patchDraft({ bedrooms: count })}
            >
              {count === 0 ? t('beds_any') : `${count}+`}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label">{t('sort_by')}</label>
        <select
          className="input select"
          value={draft.sort}
          onChange={(event) => patchDraft({ sort: event.target.value as SortOption })}
        >
          <option value="newest">{t('sort_newest')}</option>
          <option value="priceAsc">{t('sort_price_asc')}</option>
          <option value="priceDesc">{t('sort_price_desc')}</option>
        </select>
      </div>
    </Sheet>
  )
}
