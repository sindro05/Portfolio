import { lazy, Suspense } from 'react'
import Photo from './Photo.jsx'
import Icon from './Icon.jsx'
import { PROFILE } from '../data.js'

const Hero3D = lazy(() => import('./Hero3D.jsx'))

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <ul className="roles" aria-label="Spécialités">
            {PROFILE.roles.map((r) => <li key={r}><i></i>{r}</li>)}
          </ul>
          <h1>
            <span>{PROFILE.first}</span>
            <span className="outline">{PROFILE.last}</span>
          </h1>
          <p className="headline">{PROFILE.headline}</p>
          <p className="lead">{PROFILE.intro}</p>
          <div className="cta">
            <a className="btn primary" href="#projets">Voir mes projets <Icon name="arrow" size={16} /></a>
            <a className="btn ghost" href={PROFILE.cv} download>Télécharger le CV <Icon name="down" size={16} /></a>
          </div>
          <div className="social">
            <a href={PROFILE.github} rel="noopener" aria-label="GitHub"><Icon name="github" /></a>
            <a href={`mailto:${PROFILE.email}`} aria-label="E-mail"><Icon name="mail" /></a>
            <span className="loc"><Icon name="pin" size={16} />{PROFILE.city}</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="glow" aria-hidden="true"></div>
          <Suspense fallback={<Photo src={PROFILE.portrait} alt={`Portrait de ${PROFILE.first} ${PROFILE.last}`} className="hero-photo" />}>
            <Hero3D src={PROFILE.portrait} alt={`Portrait de ${PROFILE.first} ${PROFILE.last}`} />
          </Suspense>
          <div className="float avail"><small>Disponible pour</small><b>des travaux et stages</b><i aria-hidden="true"></i></div>
          <a className="float idea" href="#projets"><span>Transformer des idées en produits réels</span><Icon name="up" size={18} /></a>
        </div>
      </div>
    </section>
  )
}
