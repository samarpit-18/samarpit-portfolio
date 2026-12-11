
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Spotlight from './components/Spotlight'
import Reveal from './components/Reveal'
import Github from './components/Github'

function App() {
  return (
    <main className="bg-[#0a101c] text-white">

      {/* Interactive Background */}
      <Spotlight />

      {/* Navigation */}
      <Navbar />

      {/* Homepage */}
      <Hero />

      {/* About Me */}
      <Reveal>
        <About />
      </Reveal>

      {/* Technical Skills */}
      <Reveal>
        <Skills />
      </Reveal>

      {/* Featured Projects */}
      <Reveal>
        <Projects />
      </Reveal>

      {/* Education */}
      <Reveal>
        <Education />
      </Reveal>

      {/* GitHub Activity */}
      <Reveal>
        <Github />
      </Reveal>

      {/* Contact */}
      <Reveal>
        <Contact />
      </Reveal>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-6 text-center">

        <p className="text-slate-400 text-sm">
          Designed & Developed by Samarpit Muley
        </p>

        <p className="text-slate-500 text-xs mt-3">
          © {new Date().getFullYear()} Samarpit Muley
        </p>

        <p className="text-slate-500 text-xs mt-2">
          Built with React, TypeScript & Tailwind CSS
        </p>

      </footer>

    </main>
  )
}

export default App
