
import { useEffect, useState } from 'react'
import { Menu, X, Download } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

function Navbar() {

  const [isOpen, setIsOpen] = useState(false)

  const links = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Education",
    "GitHub",
    "Contact"
  ]

  const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`

  useEffect(() => {

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }

  }, [])

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0a101c]/90 backdrop-blur-lg border-b border-slate-800">

      <div className="max-w-7xl mx-auto px-5 md:px-10 py-4 flex items-center justify-between gap-4">

        {/* Personal Logo */}

        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="text-teal-300 border-2 border-teal-300 rounded-lg px-3 py-2 text-xl font-bold"
        >
          SM
        </a>

        {/* Desktop Navigation */}

        <div className="hidden lg:flex items-center gap-5 xl:gap-8">

          {links.map(link => (

            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-slate-300 text-sm hover:text-teal-300 transition-colors duration-300"
            >
              {link}
            </a>

          ))}

        </div>

        {/* Right Side Buttons */}

        <div className="flex items-center gap-3">

          <ThemeToggle />

          {/* Desktop Resume Download */}

          <a
            href={resumeUrl}
            download="Samarpit_Muley_Resume.pdf"
            className="hidden lg:inline-flex items-center gap-2 border border-teal-300 text-teal-300 px-5 py-2 rounded-md text-sm hover:bg-teal-300/10 transition"
          >
            <Download size={17} />
            Resume
          </a>

          {/* Mobile Menu Button */}

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            className="lg:hidden p-3 border border-slate-700 rounded-lg text-teal-300 hover:bg-teal-300/10 transition"
          >

            {isOpen ? (
              <X size={24} />
            ) : (
              <Menu size={24} />
            )}

          </button>

        </div>

      </div>

      {/* Mobile Navigation */}

      {isOpen && (

        <div
          id="mobile-menu"
          className="lg:hidden bg-slate-900 border-t border-slate-800 px-6 py-6 hero-animation max-h-[75vh] overflow-y-auto"
        >

          <div className="flex flex-col gap-5">

            {links.map((link, index) => (

              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-4 text-slate-300 hover:text-teal-300 transition-colors py-2"
              >

                <span className="text-teal-300 font-mono text-sm">
                  {String(index + 1).padStart(2, '0')}.
                </span>

                <span className="text-lg">
                  {link}
                </span>

              </a>

            ))}

            {/* Mobile Resume Download */}

            <a
              href={resumeUrl}
              download="Samarpit_Muley_Resume.pdf"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-3 border border-teal-300 text-teal-300 rounded-lg px-6 py-3 mt-2 hover:bg-teal-300/10 transition"
            >

              <Download size={20} />
              Download Resume

            </a>

          </div>

        </div>

      )}

    </nav>
  )
}

export default Navbar
