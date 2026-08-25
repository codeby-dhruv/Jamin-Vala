import { AppStoreProvider, useApp } from './lib/store'
import { BottomNav } from './components/BottomNav'
import { Toast } from './components/Toast'
import { HomeScreen } from './screens/HomeScreen'
import { SearchScreen } from './screens/SearchScreen'
import { DetailScreen } from './screens/DetailScreen'
import { FavoritesScreen } from './screens/FavoritesScreen'
import { AddListingScreen } from './screens/AddListingScreen'
import { ProfileScreen } from './screens/ProfileScreen'

function CurrentScreen() {
  const { route } = useApp()
  switch (route.name) {
    case 'search':
      return <SearchScreen />
    case 'detail':
      return <DetailScreen id={route.id} />
    case 'favorites':
      return <FavoritesScreen />
    case 'add':
      return <AddListingScreen />
    case 'profile':
      return <ProfileScreen />
    default:
      return <HomeScreen />
  }
}

function Shell() {
  const { route } = useApp()
  const screenKey = route.name === 'detail' ? `detail-${route.id}` : route.name
  const showNav = route.name !== 'detail' && route.name !== 'add'
  return (
    <div className="shell">
      <main className="screen" key={screenKey}>
        <CurrentScreen />
      </main>
      {showNav && <BottomNav />}
      <Toast />
    </div>
  )
}

export default function App() {
  return (
    <AppStoreProvider>
      <Shell />
    </AppStoreProvider>
  )
}
