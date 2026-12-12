import { useState } from 'react'
import { TECH } from '../data.js'

const TABS = Object.keys(TECH)

export default function Skills() {
  const [tab, setTab] = useState(TABS[0])
  return (
    <section id="competences">
      <div className="wrap split">
        <div className="side">
          <span className="eyebrow">Compétences</span>
          <h2>Technologies <em>et outils.</em></h2>
          <p>Ce que j’utilise pour construire des applications fiables et évolutives.</p>
        </div>
        <div className="panel tech">
          <div className="tabs" role="tablist" aria-label="Catégories">
            {TABS.map((t) => (
              <button key={t} role="tab" type="button" aria-selected={t === tab} onClick={() => setTab(t)}>{t}</button>
            ))}
          </div>
          <ul className="tiles" role="tabpanel">
            {TECH[tab].map(([name, icon]) => (
              <li key={name}><span className="logo-tile"><img src={`icons/${icon}.svg`} alt="" width="30" height="30" loading="lazy" /></span><b>{name}</b></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
