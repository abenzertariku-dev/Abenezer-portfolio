import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CVModal from './components/CVModal'

function App() {
  const [cvOpen, setCvOpen] = useState(false)
  const openCV = () => setCvOpen(true)

  return (
    <div className="relative min-h-screen">
      <div aria-hidden className="grid-backdrop pointer-events-none fixed inset-0 z-0" />
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-40 left-1/3 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[380px] w-[380px] rounded-full bg-sand-300/10 blur-[120px]" />
      </div>

      <div className="relative z-10">
        <Navbar onOpenCV={openCV} />
        <main>
          <Hero onOpenCV={openCV} />
          <About onOpenCV={openCV} />
          <Skills />
          <Experience onOpenCV={openCV} />
          <Contact />
        </main>
        <Footer />
      </div>

      <CVModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  )
}

export default App
