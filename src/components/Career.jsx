import { PATH } from '../data.js'

export default function Career() {
  return (
    <section id="parcours">
      <div className="wrap split">
        <div className="side">
          <span className="eyebrow">Parcours</span>
          <h2>Expérience <em>et formation.</em></h2>
          <p>Du développement web à la 3D, puis au freelance et au Master.</p>
        </div>
        <ol className="panel timeline">
          {PATH.map((j) => (
            <li key={j.title}>
              <span className="when">{j.when}</span>
              <div><h3>{j.title}</h3><p>{j.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
