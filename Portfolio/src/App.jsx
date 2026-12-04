import Contact from './components/Contact.jsx'
import Experience from './components/Experience.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import Projects from './components/Projects.jsx'
import Services from './components/Services.jsx'
import Skills from './components/Skills.jsx'
import Testimonials from './components/Testimonials.jsx'

function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-slate-950 font-sans text-slate-200 antialiased selection:bg-indigo-500/30">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <Experience />
        <Testimonials />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
