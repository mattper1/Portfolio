import Header from './components/Header'
import Hero from './components/Hero'
import FeaturedWork from './components/FeaturedWork'
import HardwareSkills from './components/HardwareSkills'
import About from './components/About'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <Header />
      <main>
        <Hero />
        <FeaturedWork />
        <HardwareSkills />
        <About />
        <Contact />
      </main>
    </div>
  )
}
