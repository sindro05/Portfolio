import Photo from './Photo.jsx'
import Icon from './Icon.jsx'
import { PROFILE, ABOUT } from '../data.js'

export default function About() {
  return (
    <section id="apropos">
      <div className="wrap">
        <div className="panel about">
          <div className="about-photo">
            <div className="glow" aria-hidden="true"></div>
            <Photo src={PROFILE.about} alt={`${PROFILE.first} ${PROFILE.last}`} />
          </div>
          <div className="about-text">
            <span className="eyebrow">À propos</span>
            <h2>{ABOUT.title}</h2>
            <p>{ABOUT.text}</p>
            <ul className="traits">
              {ABOUT.traits.map(([t, d, icon]) => (
                <li key={t}><span className="ico"><Icon name={icon} size={20} /></span><b>{t}</b><small>{d}</small></li>
              ))}
            </ul>
            <ul className="chips langs" aria-label="Langues">{ABOUT.langs.map((l) => <li key={l}>{l}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}
