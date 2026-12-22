import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="overflow-x-clip bg-ink font-sans text-white">
      <Hero />
      <main>
        <Marquee />
        <About />
        <Skills />
        <Projects />
      </main>
      <Footer />
    </div>
  )
}
