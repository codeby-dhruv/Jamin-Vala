import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import type { Filters, Property, PropertyType, Route } from '../types'
import { fetchListings, saveListing } from './propertiesRepo'
import { translations, type Lang, type TKey } from './i18n'

const FAVORITES_KEY = 'propertyhub.favorites'
const LANG_KEY = 'propertyhub.lang'

function loadLang(): Lang {
  try {
    const raw = window.localStorage.getItem(LANG_KEY)
    if (raw === 'hi' || raw === 'gu' || raw === 'en') return raw
  } catch {
    return 'en'
  }
  return 'en'
}

interface Toast {
  id: number
  message: string
}

export const DEFAULT_FILTERS: Filters = {
  listingType: 'all',
  propertyType: 'all',
  minPrice: null,
  maxPrice: null,
  bedrooms: 0,
  sort: 'newest',
  query: '',
}

function parseHash(): Route {
  const hash = window.location.hash.replace(/^#\/?/, '')
  const [segment, id] = hash.split('/')
  switch (segment) {
    case 'search':
      return { name: 'search' }
    case 'property':
      return id ? { name: 'detail', id } : { name: 'home' }
    case 'favorites':
      return { name: 'favorites' }
    case 'add':
      return { name: 'add' }
    case 'profile':
      return { name: 'profile' }
    default:
      return { name: 'home' }
  }
}

function routeToHash(route: Route): string {
  switch (route.name) {
    case 'search':
      return '#/search'
    case 'detail':
      return `#/property/${route.id}`
    case 'favorites':
      return '#/favorites'
    case 'add':
      return '#/add'
    case 'profile':
      return '#/profile'
    default:
      return '#/'
  }
}

function loadFavorites(): string[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === 'string')
    return []
  } catch {
    return []
  }
}

interface AppStore {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: TKey) => string
  tType: (type: PropertyType) => string
  route: Route
  navigate: (route: Route) => void
  goBack: () => void
  listings: Property[]
  loading: boolean
  source: 'firestore' | 'demo'
  favorites: string[]
  toggleFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
  clearFavorites: () => void
  filters: Filters
  updateFilters: (patch: Partial<Filters>) => void
  resetFilters: () => void
  filteredListings: Property[]
  addListing: (property: Omit<Property, 'id'>) => Promise<Property>
  toast: Toast | null
  showToast: (message: string) => void
}

const StoreContext = createContext<AppStore | null>(null)

let toastCounter = 0

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>(() => parseHash())
  const [listings, setListings] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [source, setSource] = useState<'firestore' | 'demo'>('demo')
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites())
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS)
  const [toast, setToast] = useState<Toast | null>(null)
  const [lang, setLangState] = useState<Lang>(() => loadLang())

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    let cancelled = false
    fetchListings().then(({ items, source: src }) => {
      if (cancelled) return
      setListings(items)
      setSource(src)
      setLoading(false)
    })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
    } catch {
      return
    }
  }, [favorites])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(LANG_KEY, next)
    } catch {
      return
    }
  }, [])

  const t = useCallback((key: TKey) => translations[lang][key], [lang])

  const tType = useCallback(
    (type: PropertyType): string => {
      const key = (`type_${type}` as TKey)
      return translations[lang][key]
    },
    [lang],
  )

  const showToast = useCallback((message: string) => {
    const toastItem = { id: ++toastCounter, message }
    setToast(toastItem)
    window.setTimeout(() => {
      setToast((current) => (current && current.id === toastItem.id ? null : current))
    }, 2600)
  }, [])

  const navigate = useCallback((next: Route) => {
    window.location.hash = routeToHash(next)
  }, [])

  const goBack = useCallback(() => {
    if (window.history.length > 1) window.history.back()
    else navigate({ name: 'home' })
  }, [navigate])

  const toggleFavorite = useCallback(
    (id: string) => {
      setFavorites((current) => {
        const exists = current.includes(id)
        showToast(translations[langRef.current][exists ? 'toast_removed' : 'toast_saved'])
        return exists ? current.filter((x) => x !== id) : [...current, id]
      })
    },
    [],
  )

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites])

  const clearFavorites = useCallback(() => {
    setFavorites([])
    showToast(translations[langRef.current].toast_cleared)
  }, [])

  const updateFilters = useCallback((patch: Partial<Filters>) => {
    setFilters((current) => ({ ...current, ...patch }))
  }, [])

  const resetFilters = useCallback(() => setFilters(DEFAULT_FILTERS), [])

  const filteredListings = useMemo(() => {
    const query = filters.query.trim().toLowerCase()
    let result = listings.filter((p) => {
      if (filters.listingType !== 'all' && p.listingType !== filters.listingType) return false
      if (filters.propertyType !== 'all' && p.propertyType !== filters.propertyType) return false
      if (filters.minPrice != null && p.price < filters.minPrice) return false
      if (filters.maxPrice != null && p.price > filters.maxPrice) return false
      if (filters.bedrooms > 0 && p.bedrooms < filters.bedrooms) return false
      if (query) {
        const haystack = `${p.title} ${p.city} ${p.neighborhood ?? ''} ${p.address} ${p.propertyType}`.toLowerCase()
        if (!haystack.includes(query)) return false
      }
      return true
    })
    result = [...result].sort((a, b) => {
      switch (filters.sort) {
        case 'priceAsc':
          return a.price - b.price
        case 'priceDesc':
          return b.price - a.price
        default:
          return b.createdAt - a.createdAt
      }
    })
    return result
  }, [listings, filters])

  const addListing = useCallback(
    async (property: Omit<Property, 'id'>) => {
      const savedId = await saveListing(property)
      const created: Property = {
        ...property,
        id: savedId ?? `local-${Date.now()}`,
      }
      setListings((current) => [created, ...current])
      showToast(
        savedId
          ? translations[langRef.current].toast_published
          : translations[langRef.current].toast_local,
      )
      return created
    },
    [],
  )

  const langRef = useRef(lang)
  langRef.current = lang

  const value: AppStore = {
    lang,
    setLang,
    t,
    tType,
    route,
    navigate,
    goBack,
    listings,
    loading,
    source,
    favorites,
    toggleFavorite,
    isFavorite,
    clearFavorites,
    filters,
    updateFilters,
    resetFilters,
    filteredListings,
    addListing,
    toast,
    showToast,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useApp(): AppStore {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useApp must be used within AppStoreProvider')
  return ctx
}
