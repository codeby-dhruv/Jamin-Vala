import type { Property } from '../types'
import { formatPrice } from '../lib/format'

export function PriceTag({
  property,
  className = 'prop-card-price',
}: {
  property: Property
  className?: string
}) {
  return (
    <p className={className}>
      {formatPrice(property)}
      {property.listingType === 'rent' && <span className="price-per">/mo</span>}
    </p>
  )
}
