import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import Photo from './Photo.jsx'

/*
  Votre portrait reste de face. Des anneaux lumineux et de petits satellites tournent autour de vous,
  passent devant puis derrière. On peut accélérer leur rotation en glissant, ils reviennent ensuite en douceur à leur rythme.
*/
const cssVar = (name, fallback) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback
const TAU = Math.PI * 2

// [rayon, inclinaison, roulis, vitesse de précession, vitesse du satellite]
const ORBITS = [
  [2.15, 1.25, 0.0, 0.55, 1.6],
  [2.5, 1.0, 0.7, -0.4, -1.1],
  [1.85, 1.4, -0.6, 0.7, 2.1],
]

export default function Hero3D({ src, alt }) {
  const host = useRef(null)
  const [failed, setFailed] = useState(false)
  const [touched, setTouched] = useState(false)

  useEffect(() => {
    const el = host.current
    if (!el) return
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      setFailed(true)
      return
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.domElement.setAttribute('aria-hidden', 'true')
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50)

    // portrait fixe, recadré sur la silhouette
    const tex = new THREE.TextureLoader().load(new URL(src, document.baseURI).href)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 8
    tex.repeat.set(0.45, 1)
    tex.offset.set(0.5, 0)
    const photoGeo = new THREE.PlaneGeometry(1.08, 3.6)
    const photoMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.5 })
    const photo = new THREE.Mesh(photoGeo, photoMat)
    photo.scale.setScalar(1.2)
    scene.add(photo)

    // anneaux qui tournent autour de la silhouette
    const accent = cssVar('--accent', '#3355F0')
    const accent2 = cssVar('--accent2', '#7BA2FF')
    const ringMats = [], satMats = [], disposables = []
    const orbits = ORBITS.map(([R, tilt, roll, spin, sat], i) => {
      const pivot = new THREE.Group()
      pivot.rotation.z = roll
      const plane = new THREE.Group()
      plane.rotation.x = tilt
      const geo = new THREE.TorusGeometry(R, 0.014 + i * 0.002, 10, 200)
      const mat = new THREE.MeshBasicMaterial({ color: i === 1 ? accent2 : accent, transparent: true, opacity: i === 1 ? 0.65 : 0.9 })
      plane.add(new THREE.Mesh(geo, mat))
      // satellite lumineux (halo + coeur)
      const satGeo = new THREE.SphereGeometry(0.075, 20, 20)
      const satMat = new THREE.MeshBasicMaterial({ color: '#ffffff' })
      const haloGeo = new THREE.SphereGeometry(0.16, 20, 20)
      const haloMat = new THREE.MeshBasicMaterial({ color: accent2, transparent: true, opacity: 0.35, depthWrite: false })
      const satellite = new THREE.Group()
      satellite.add(new THREE.Mesh(satGeo, satMat), new THREE.Mesh(haloGeo, haloMat))
      plane.add(satellite)
      pivot.add(plane)
      scene.add(pivot)
      ringMats.push([mat, i === 1])
      satMats.push(haloMat)
      disposables.push(geo, mat, satGeo, satMat, haloGeo, haloMat)
      return { pivot, satellite, R, spin, sat, a: (i * TAU) / 3 }
    })

    // particules autour
    const N = 140
    const pos = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      const r = 2.3 + Math.random() * 1.8
      const a = Math.random() * TAU
      const b = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = r * Math.sin(b) * Math.cos(a)
      pos[i * 3 + 1] = r * Math.cos(b) * 0.9
      pos[i * 3 + 2] = r * Math.sin(b) * Math.sin(a)
    }
    const dotGeo = new THREE.BufferGeometry()
    dotGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const dotMat = new THREE.PointsMaterial({ color: accent2, size: 0.045, transparent: true, opacity: 0.85, sizeAttenuation: true })
    const dots = new THREE.Points(dotGeo, dotMat)
    scene.add(dots)

    const recolor = () => {
      const a = cssVar('--accent', '#3355F0'), a2 = cssVar('--accent2', '#7BA2FF')
      ringMats.forEach(([m, second]) => m.color.set(second ? a2 : a))
      satMats.forEach((m) => m.color.set(a2))
      dotMat.color.set(a2)
    }
    const themeObs = new MutationObserver(recolor)
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    const resize = () => {
      const w = el.clientWidth || 300, h = el.clientHeight || 400
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.position.set(0, 0.1, Math.max(10, 9.2 / camera.aspect))
      camera.updateProjectionMatrix()
    }
    const sizeObs = new ResizeObserver(resize)
    sizeObs.observe(el)
    resize()

    // glisser = accélérer les anneaux, retour progressif à la vitesse normale
    let boost = 0, dragging = false, lastX = 0
    const canvas = renderer.domElement
    canvas.style.touchAction = 'pan-y'
    canvas.style.cursor = 'grab'
    canvas.style.display = 'block'
    const down = (e) => { dragging = true; lastX = e.clientX; canvas.setPointerCapture?.(e.pointerId); canvas.style.cursor = 'grabbing'; setTouched(true) }
    const move = (e) => { if (!dragging) return; boost = Math.max(-12, Math.min(12, boost + (e.clientX - lastX) * 0.06)); lastX = e.clientX }
    const up = (e) => { dragging = false; canvas.style.cursor = 'grab'; canvas.releasePointerCapture?.(e.pointerId) }
    canvas.addEventListener('pointerdown', down)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerup', up)
    canvas.addEventListener('pointercancel', up)

    let raf = 0, visible = true, last = performance.now(), appear = 0
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting })
    io.observe(el)
    const base = reduce ? 0 : 1
    const frame = (now) => {
      raf = requestAnimationFrame(frame)
      if (!visible) { last = now; return }
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      appear = Math.min(appear + dt / 0.9, 1)
      const k = 1 - Math.pow(1 - appear, 3)
      boost += (0 - boost) * Math.min(dt * 1.6, 1) // retour doux
      const speed = base + boost
      photo.scale.setScalar(1.2 * (0.92 + 0.08 * k))
      photoMat.opacity = k
      photo.position.y = Math.sin(now / 900) * 0.05
      orbits.forEach((o) => {
        o.pivot.rotation.y += dt * o.spin * speed
        o.a += dt * o.sat * speed
        o.satellite.position.set(Math.cos(o.a) * o.R, Math.sin(o.a) * o.R, 0)
      })
      dots.rotation.y += dt * 0.08 * speed
      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect(); sizeObs.disconnect(); themeObs.disconnect()
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
      photoGeo.dispose(); photoMat.dispose(); tex.dispose()
      disposables.forEach((d) => d.dispose())
      dotGeo.dispose(); dotMat.dispose(); renderer.dispose()
      if (canvas.parentNode === el) el.removeChild(canvas)
    }
  }, [src])

  if (failed) return <Photo src={src} alt={alt} className="hero-photo" />
  return (
    <div className="stage" ref={host} role="img" aria-label={alt}>
      {!touched && <span className="hint">Glissez pour accélérer les anneaux</span>}
    </div>
  )
}
