import { useApp } from '../lib/store'
import { TopBar } from '../components/TopBar'
import { firebaseReady } from '../lib/firebase'
import { HeartIcon } from '../components/Icons'
import { LANG_LABELS, LANG_ORDER, type Lang } from '../lib/i18n'

export function ProfileScreen() {
  const { source, favorites, clearFavorites, listings, lang, setLang, t } = useApp()
  const connected = firebaseReady()

  return (
    <div className="screen-inner">
      <TopBar title={t('profile')} />

      <section className="profile-card">
        <span className="profile-avatar">G</span>
        <div>
          <p className="profile-name">{t('guest')}</p>
          <p className="profile-sub">{t('guest_sub')}</p>
        </div>
      </section>

      <button type="button" className="btn btn-google" disabled aria-disabled>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>
          <path
            fill="#4285F4"
            d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.1h6.6c-.1 1.1-.8 2.8-2.4 3.9l-.02.15 3.5 2.7.24.03c2.2-2.05 3.58-5.06 3.58-8.68z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.2 0 5.9-1.07 7.9-2.9l-3.75-2.9c-1 .7-2.35 1.2-4.15 1.2a7.2 7.2 0 0 1-6.8-5l-.14.01-3.6 2.8-.05.13A12 12 0 0 0 12 24z"
          />
          <path
            fill="#FBBC05"
            d="M5.2 14.4a7.5 7.5 0 0 1 0-4.8l-.01-.16L1.53 6.6l-.12.06A12 12 0 0 0 0 12c0 1.92.46 3.74 1.4 5.34l3.8-2.94z"
          />
          <path
            fill="#EA4335"
            d="M12 4.6c2.25 0 3.77.97 4.64 1.79l3.38-3.3C17.9 1.13 15.2 0 12 0A12 12 0 0 0 1.4 6.66l3.8 2.94A7.2 7.2 0 0 1 12 4.6z"
          />
        </svg>
        {t('google')}
        <span className="coming-pill">{t('soon')}</span>
      </button>

      <section className="settings-card">
        <h3 className="settings-title">{t('language')}</h3>
        <div className="lang-row">
          {LANG_ORDER.map((code: Lang) => (
            <button
              key={code}
              type="button"
              className={`lang-btn${lang === code ? ' lang-active' : ''}`}
              onClick={() => setLang(code)}
            >
              {LANG_LABELS[code]}
            </button>
          ))}
        </div>
      </section>

      <section className="settings-card">
        <h3 className="settings-title">{t('app_section')}</h3>
        <div className="setting-row">
          <span>{t('data_source')}</span>
          <strong className={connected ? 'ok' : 'warn'}>
            {source === 'firestore' ? t('fs_connected') : t('demo_data')}
          </strong>
        </div>
        <div className="setting-row">
          <span>{t('listings_loaded')}</span>
          <strong>{listings.length}</strong>
        </div>
        <div className="setting-row">
          <span>{t('saved_label')}</span>
          <strong className="fav-count-cell">
            <HeartIcon size={14} filled className="heart-inline" /> {favorites.length}
          </strong>
        </div>
        <button
          type="button"
          className="setting-action"
          disabled={favorites.length === 0}
          onClick={clearFavorites}
        >
          {t('clear_saved')}
        </button>
      </section>

      <p className="version-note">PropertyHub · v1.0.0</p>
    </div>
  )
}
