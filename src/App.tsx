import { useState } from 'react'
import './fonts.css'
import './App.css'
import { APP_NAME, APP_TAGLINE, NAV_CATEGORY, NAV_CONVERT, NAV_SETTINGS } from './copy'
import ConverterScreen from './screens/ConverterScreen'
import CategoryScreen from './screens/CategoryScreen'
import SettingsScreen from './screens/SettingsScreen'
import { useConverter } from './state/useConverter'

type Tab = 'convert' | 'category' | 'settings'

const TABS: { id: Tab; label: string }[] = [
  { id: 'convert', label: NAV_CONVERT },
  { id: 'category', label: NAV_CATEGORY },
  { id: 'settings', label: NAV_SETTINGS },
]

export default function App() {
  const converter = useConverter()
  const [tab, setTab] = useState<Tab>('convert')

  return (
    <div className="app">
      <header className="app-bar">
        <div className="app-wordmark">
          <span className="app-name">{APP_NAME}</span>
          <span className="app-tagline">{APP_TAGLINE}</span>
        </div>
        <span className="app-rule" aria-hidden="true" />
      </header>

      <main className="app-main">
        {tab === 'convert' ? (
          <ConverterScreen
            converter={converter}
            onChangeCategory={() => setTab('category')}
            onRemoveAds={() => setTab('settings')}
          />
        ) : null}
        {tab === 'category' ? (
          <CategoryScreen converter={converter} onSelect={() => setTab('convert')} />
        ) : null}
        {tab === 'settings' ? <SettingsScreen converter={converter} /> : null}
      </main>

      <nav className="tab-bar">
        {TABS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={tab === item.id ? 'tab tab-active' : 'tab'}
            aria-pressed={tab === item.id}
            onClick={() => setTab(item.id)}
          >
            <span className="tab-label">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  )
}
