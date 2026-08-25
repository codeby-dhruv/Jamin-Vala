import type { Property } from '../types'

export function formatPrice(property: Pick<Property, 'price' | 'currency'>): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: property.currency || 'USD',
    maximumFractionDigits: 0,
  }).format(property.price)
}

export function priceLabel(property: Property): string {
  return property.listingType === 'rent'
    ? `${formatPrice(property)}/mo`
    : formatPrice(property)
}

export function formatArea(areaSqft: number): string {
  return new Intl.NumberFormat('en-US').format(areaSqft)
}

export function timeAgo(timestamp: number): string {
  const seconds = Math.floor((Date.now() - timestamp) / 1000)
  const days = Math.floor(seconds / 86400)
  if (days > 30) {
    const months = Math.floor(days / 30)
    return `${months}mo ago`
  }
  if (days >= 1) return `${days}d ago`
  const hours = Math.floor(seconds / 3600)
  if (hours >= 1) return `${hours}h ago`
  return 'just now'
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join('')
}
