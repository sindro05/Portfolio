import { useEffect, useState } from 'react'
import { PROFILE } from '../data.js'
import Icon from './Icon.jsx'

const LINKS = [['projets', 'Projets'], ['competences', 'Compétences'], ['parcours', 'Parcours'], ['apropos', 'À propos'], ['contact', 'Contact']]
const THEMES = [['glace', 'Glace', 'snow'], ['soleil', 'Soleil', 'sun']]

function readTheme() {
  try { return localStorage.getItem('theme') || 'glace' } catch { return 'glace' }
}

export default function Header() {
  const [theme, setTheme] = useState(readTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* stockage indisponible */ }
  }, [theme])

  const [a, b] = PROFILE.handle.split('.')
  return (
    <header className="top">
      <div className="wrap nav">
        <a className="logo" href="#top" aria-label="Accueil">{a}<span>.</span>{b}</a>
        <nav className="pill" aria-label="Navigation principale">
          <ul>{LINKS.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
        </nav>
        <div className="nav-right">
          <div className="theme" role="group" aria-label="Thème">
            {THEMES.map(([id, label, icon]) => (
              <button key={id} type="button" aria-pressed={theme === id} onClick={() => setTheme(id)} title={label}>
                <Icon name={icon} size={16} /><span>{label}</span>
              </button>
            ))}
          </div>
          <a className="btn dark" href="#contact">Parlons-en <Icon name="arrow" size={16} /></a>
        </div>
      </div>
    </header>
  )
}
