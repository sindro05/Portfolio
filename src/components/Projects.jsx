import Icon from './Icon.jsx'
import { PROJECTS, OTHERS, CASE } from '../data.js'

/* Aperçu dessiné en SVG. Pour une vraie capture : ajoutez "image: 'photos/archimind.png'" au projet dans data.js. */
export function Art({ tone, title, host, image }) {
  if (image) return <img className="shot" src={image} alt={`Capture de ${title}`} loading="lazy" />
  return (
    <div className={`art tone-${tone}`} role="img" aria-label={`Aperçu de ${title}`}>
      <div className="bar"><i></i><i></i><i></i><span>{host}</span></div>
      <div className="screen">
        <div className="l1"></div><div className="l2"></div><div className="l3"></div>
        <div className="blk"></div><div className="blk b2"></div>
      </div>
      <b className="name">{title}</b>
    </div>
  )
}

export function Projects() {
  return (
    <section id="projets">
      <div className="wrap split">
        <div className="side">
          <span className="eyebrow">Projets</span>
          <h2>Réalisations <em>choisies.</em></h2>
          <p>Trois projets en ligne que vous pouvez ouvrir et essayer.</p>
          <a className="link" href="https://github.com/sindro05" rel="noopener">Tout le code sur GitHub <Icon name="arrow" size={16} /></a>
        </div>
        <div className="cards3">
          {PROJECTS.map((p) => (
            <article key={p.id} className="panel proj">
              <span className="num">{p.n}</span>
              <Art tone={p.tone} title={p.title} host={p.host} image={p.image} />
              <div className="pbody">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                <a className="open" href={p.url} rel="noopener" target="_blank" aria-label={`Ouvrir ${p.title}`}>
                  Voir le site <Icon name="up" size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="wrap others">
        <h3 className="sub">Autres projets</h3>
        <div className="cards3 flat">
          {OTHERS.map((o) => (
            <article key={o.title} className="panel other">
              <small>{o.kind}</small>
              <h4>{o.title}</h4>
              <p>{o.text}</p>
              <div className="chips">{o.stack.map((s) => <span key={s}>{s}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CaseStudy() {
  const p = PROJECTS[0]
  return (
    <section id="etude">
      <div className="wrap split">
        <div className="side">
          <span className="eyebrow">Étude de cas</span>
          <h2>Construire <em>{CASE.title}.</em></h2>
          <p>{CASE.lead}</p>
          <a className="link" href={p.url} rel="noopener" target="_blank">Ouvrir la démo <Icon name="up" size={16} /></a>
        </div>
        <div className="panel case">
          <Art tone={p.tone} title={p.title} host={p.host} image={p.image} />
          <div className="case-body">
            <span className="eyebrow">Aperçu du projet</span>
            <p>{CASE.text}</p>
            <ul>{CASE.points.map(([label, icon]) => <li key={label}><Icon name={icon} size={18} />{label}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  )
}
