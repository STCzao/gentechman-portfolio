import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Media from './components/Media'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  return (
    <>
      <div className="bg-scene" aria-hidden="true">
        <div className="bg-scene__blob bg-scene__blob--1" />
        <div className="bg-scene__blob bg-scene__blob--2" />
      </div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Media />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
