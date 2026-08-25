import { useApp } from '../lib/store'
import { HomeTabIcon, SearchTabIcon, PlusIcon, HeartIcon, UserTabIcon } from './Icons'
import type { Route } from '../types'
import type { TKey } from '../lib/i18n'

const TABS: {
  route: Route
  label: TKey | ''
  icon: (active: boolean) => React.ReactNode
}[] = [
  {
    route: { name: 'home' },
    label: 'nav_home',
    icon: (active) => <HomeTabIcon filled={active} />,
  },
  {
    route: { name: 'search' },
    label: 'nav_search',
    icon: (active) => <SearchTabIcon filled={active} />,
  },
  {
    route: { name: 'add' },
    label: '',
    icon: () => null,
  },
  {
    route: { name: 'favorites' },
    label: 'nav_saved',
    icon: (active) => <HeartIcon size={22} filled={active} />,
  },
  {
    route: { name: 'profile' },
    label: 'nav_profile',
    icon: (active) => <UserTabIcon filled={active} />,
  },
]

export function BottomNav() {
  const { route, navigate, favorites, t } = useApp()
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {TABS.map((tab) => {
        if (tab.route.name === 'add') {
          return (
            <button
              key="add"
              type="button"
              className="fab-slot"
              onClick={() => navigate({ name: 'add' })}
              aria-label="Post a listing"
            >
              <span className={`fab${route.name === 'add' ? ' fab-active' : ''}`}>
                <PlusIcon size={24} />
              </span>
            </button>
          )
        }
        const active = tab.route.name === route.name
        return (
          <button
            key={tab.route.name}
            type="button"
            className={`tab${active ? ' tab-active' : ''}`}
            onClick={() => navigate(tab.route)}
          >
            {active ? <span className="tab-pill">{tab.icon(true)}</span> : tab.icon(active)}
            {tab.label && <span>{t(tab.label)}</span>}
            {tab.route.name === 'favorites' && favorites.length > 0 && (
              <span className="tab-count">{favorites.length}</span>
            )}
          </button>
        )
      })}
    </nav>
  )
}
