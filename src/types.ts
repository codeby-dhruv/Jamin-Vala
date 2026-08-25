export type ListingType = 'sale' | 'rent'

export type PropertyType =
  | 'apartment'
  | 'house'
  | 'villa'
  | 'condo'
  | 'land'
  | 'commercial'

export type ListingStatus = 'available' | 'sold' | 'rented'

export interface Agent {
  name: string
  phone: string
}

export interface MediaItem {
  kind: 'image' | 'video'
  ref: string
}

export interface Property {
  id: string
  title: string
  description: string
  price: number
  currency: string
  listingType: ListingType
  propertyType: PropertyType
  bedrooms: number
  bathrooms: number
  areaSqft: number
  address: string
  city: string
  neighborhood?: string
  media: MediaItem[]
  amenities: string[]
  featured: boolean
  status: ListingStatus
  agent: Agent
  createdAt: number
}

export type SortOption = 'newest' | 'priceAsc' | 'priceDesc'

export interface Filters {
  listingType: 'all' | ListingType
  propertyType: 'all' | PropertyType
  minPrice: number | null
  maxPrice: number | null
  bedrooms: number
  sort: SortOption
  query: string
}

export type Route =
  | { name: 'home' }
  | { name: 'search' }
  | { name: 'detail'; id: string }
  | { name: 'favorites' }
  | { name: 'add' }
  | { name: 'profile' }
