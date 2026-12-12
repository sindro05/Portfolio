import { useEffect, useRef, useState } from 'react'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Apparition douce des blocs au défilement, et inclinaison 3D des cartes sous la souris. */
export function useMotion() {
  useEffect(() => {
    if (reduced()) return
    const found = new Set(document.querySelectorAll('.side, .panel, .stat, .sub, .foot'))
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return
        const el = en.target
        io.unobserve(el)
        el.classList.add('in')
        setTimeout(() => el.classList.remove('reveal', 'in'), 1100)
      })
    }, { threshold: 0.12 })
    found.forEach((el) => {
      const siblings = el.parentElement ? [...el.parentElement.children] : []
      el.style.setProperty('--d', `${Math.min(siblings.indexOf(el), 5) * 90}ms`)
      el.classList.add('reveal')
      io.observe(el)
    })

    let current = null
    const reset = (el) => { if (!el) return; el.style.transition = 'transform .45s ease'; el.style.transform = '' }
    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return
      const card = e.target.closest?.('.proj, .mini, .other')
      if (current && current !== card) reset(current)
      current = card
      if (!card) return
      const r = card.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      card.style.transition = 'transform .08s linear'
      card.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateY(-4px)`
    }
    const onLeave = () => { reset(current); current = null }
    document.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)
    return () => {
      io.disconnect()
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])
}

/* Compteur animé quand le chiffre devient visible : "15+" compte de 0 à 15. */
export function useCountUp(value) {
  const m = String(value).match(/^(\d+)(.*)$/)
  const target = m ? Number(m[1]) : 0
  const suffix = m ? m[2] : ''
  const [n, setN] = useState(target)
  const ref = useRef(null)
  useEffect(() => {
    if (!m || reduced() || !ref.current) return
    setN(0)
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const step = (now) => {
        const k = Math.min((now - t0) / 1200, 1)
        setN(Math.round(target * (1 - Math.pow(1 - k, 3))))
        if (k < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [value])
  return [ref, `${n}${suffix}`]
}
