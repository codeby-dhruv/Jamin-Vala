import { useApp } from '../lib/store'
import {
  ChevronLeftIcon,
  ChevronDownIcon,
  MenuIcon,
  BellIcon,
  LocationIcon,
} from './Icons'

interface TopBarProps {
  title?: string
  variant?: 'home'
}

export function TopBar({ title, variant }: TopBarProps) {
  const { navigate, goBack, showToast, t } = useApp()

  if (title) {
    return (
      <header className="topbar topbar-sub">
        <button type="button" className="icon-btn" aria-label="Go back" onClick={goBack}>
          <ChevronLeftIcon />
        </button>
        <h1 className="topbar-title">{title}</h1>
        <span className="topbar-spacer" />
      </header>
    )
  }

  if (variant === 'home') {
    return (
      <header className="topbar">
        <button
          type="button"
          className="icon-btn"
          aria-label="Menu"
          onClick={() => navigate({ name: 'profile' })}
        >
          <MenuIcon />
        </button>
        <button
          type="button"
          className="loc-pill"
          onClick={() => navigate({ name: 'search' })}
        >
          <LocationIcon size={14} />
          <span>United States</span>
          <ChevronDownIcon size={13} />
        </button>
        <button
          type="button"
          className="icon-btn"
          aria-label="Notifications"
          onClick={() => showToast(t('toast_caught_up'))}
        >
          <BellIcon />
        </button>
      </header>
    )
  }

  return (
    <header className="topbar">
      <button
        type="button"
        className="brand"
        onClick={() => navigate({ name: 'home' })}
        aria-label="PropertyHub home"
      >
        <span className="brand-mark">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m4 11 8-7 8 7" />
            <path d="M6.5 9.8V20h11V9.8" />
          </svg>
        </span>
        <span className="brand-name">
          Property<em>Hub</em>
        </span>
      </button>
      <button
        type="button"
        className="avatar-btn"
        aria-label="Open profile"
        onClick={() => navigate({ name: 'profile' })}
      >
        G
      </button>
    </header>
  )
}
