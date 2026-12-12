import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import { Stats, Services, Marquee } from './components/Stats.jsx'
import { Projects, CaseStudy } from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Career from './components/Career.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import { PROFILE } from './data.js'
import { useMotion } from './hooks.js'

export default function App() {
  useMotion()
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Marquee />
        <Services />
        <Projects />
        <CaseStudy />
        <Skills />
        <Career />
        <About />
        <Contact />
      </main>
      <footer className="wrap foot">
        <span>© {new Date().getFullYear()} {PROFILE.first} {PROFILE.last}</span>
        <span>{PROFILE.city}</span>
      </footer>
    </>
  )
}
