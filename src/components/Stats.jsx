import Icon from './Icon.jsx'
import { STATS, SERVICES, TECH } from '../data.js'
import { useCountUp } from '../hooks.js'

function Stat({ s }) {
  const [ref, text] = useCountUp(s.n)
  return (
    <div className="stat">
      <Icon name={s.icon} size={22} />
      <b ref={ref}>{text}</b>
      <span>{s.label}</span>
    </div>
  )
}

export function Marquee() {
  const logos = Object.values(TECH).flat()
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {[...logos, ...logos].map(([name, icon], i) => (
          <span className="logo-tile sm" key={i} title={name}><img src={`icons/${icon}.svg`} alt="" width="26" height="26" loading="lazy" /></span>
        ))}
      </div>
    </div>
  )
}

export function Stats() {
  return (
    <div className="wrap">
      <div className="panel stats">
        {STATS.map((s) => <Stat key={s.label} s={s} />)}
        <blockquote>Je cherche à créer des produits utiles, avec la technologie et de la curiosité.</blockquote>
      </div>
    </div>
  )
}

export function Services() {
  return (
    <section id="services">
      <div className="wrap split">
        <div className="side">
          <span className="eyebrow">Ce que je fais</span>
          <h2>Des idées <em>aux produits.</em></h2>
          <p>Des applications centrées sur l’utilisateur, du premier écran à la mise en ligne.</p>
          <a className="link" href="#competences">Voir les technologies <Icon name="arrow" size={16} /></a>
        </div>
        <div className="cards4">
          {SERVICES.map((s, i) => (
            <article key={s.title} className="panel mini">
              <span className="ico"><Icon name={s.icon} size={22} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <small>{String(i + 1).padStart(2, '0')}</small>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
