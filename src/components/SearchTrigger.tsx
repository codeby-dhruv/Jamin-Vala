import { useApp } from '../lib/store'
import { SearchIcon } from './Icons'

export function SearchTrigger() {
  const { navigate, t } = useApp()
  return (
    <button
      type="button"
      className="home-search"
      onClick={() => navigate({ name: 'search' })}
    >
      <SearchIcon size={18} />
      <span>{t('search_ph')}</span>
    </button>
  )
}
