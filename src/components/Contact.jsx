import { useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { PROFILE } from '../data.js'

const IDLE = 'Copier l’e-mail'

export default function Contact() {
  const [label, setLabel] = useState(IDLE)
  const ref = useRef(null)

  const select = () => {
    const r = document.createRange()
    r.selectNodeContents(ref.current)
    const s = window.getSelection()
    s.removeAllRanges()
    s.addRange(r)
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setLabel('Copié !')
      setTimeout(() => setLabel(IDLE), 1800)
    } catch {
      select()
    }
  }

  return (
    <section id="contact">
      <div className="wrap">
        <div className="panel cta-band">
          <div>
            <span className="eyebrow">Travaillons ensemble</span>
            <h2>Un projet <em>en tête ?</em></h2>
            <p>Travail, stage ou idée à construire : écrivez-moi, je réponds rapidement.</p>
          </div>
          <div className="contact-list">
            <div className="row"><Icon name="mail" size={18} /><code ref={ref}>{PROFILE.email}</code></div>
            <div className="row"><Icon name="phone" size={18} /><span>{PROFILE.phone}</span></div>
            <div className="row"><Icon name="github" size={18} /><a href={PROFILE.github} rel="noopener">github.com/sindro05</a></div>
            <div className="cta">
              <a className="btn primary" href={`mailto:${PROFILE.email}`}>Écrire un e-mail <Icon name="arrow" size={16} /></a>
              <button className="btn ghost" type="button" onClick={copy}>{label}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
