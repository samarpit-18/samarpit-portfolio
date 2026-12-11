
import { ArrowUpRight, ArrowDown, Mail } from 'lucide-react'

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-6 pt-32 pb-20"
    >
      <div className="max-w-7xl mx-auto w-full">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side - Introduction */}

          <div className="hero-animation">

            <div className="inline-flex items-center gap-3 bg-green-500/10 border border-green-500/20 rounded-full px-4 py-2 mb-8">

              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>

              <span className="text-green-400 text-sm">
                Open to opportunities
              </span>

            </div>

            <p className="text-teal-300 font-mono mb-4">
              Hi there, I'm
            </p>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-5">
              Samarpit Muley.
            </h1>

            <h2 className="text-3xl md:text-5xl font-bold leading-tight bg-linear-to-r from-teal-300 to-blue-400 bg-clip-text text-transparent mb-6">
              Software Engineer in the Making.
            </h2>

            <p className="text-slate-400 text-lg leading-relaxed max-w-xl mb-8">
              Computer Engineering student at NMIET,
              passionate about building meaningful software
              solutions, Java Full Stack Development,
              Artificial Intelligence and Machine Learning.
            </p>

            {/* Action Buttons */}

            <div className="flex flex-wrap gap-4">

              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-teal-300 text-slate-950 font-semibold px-6 py-4 rounded-lg hover:bg-teal-200 hover:-translate-y-1 transition-all duration-300"
              >
                Explore Projects
                <ArrowUpRight size={18} />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-slate-600 text-slate-200 px-6 py-4 rounded-lg hover:border-teal-300 hover:text-teal-300 transition-all duration-300"
              >
                <Mail size={18} />
                Contact Me
              </a>

            </div>

            {/* Social Links */}

            <div className="flex flex-wrap gap-6 mt-8">

              <a
                href="https://github.com/samarpit-18"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-teal-300 transition"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/samarpitmuley/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-400 hover:text-teal-300 transition"
              >
                LinkedIn ↗
              </a>

              <a
                href="mailto:samarpitmule010@gmail.com"
                className="text-slate-400 hover:text-teal-300 transition"
              >
                Email ↗
              </a>

            </div>

          </div>

          {/* Right Side - Developer Code Window */}

          <div className="hero-animation-delayed min-w-0">

            <div className="bg-slate-900/80 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl shadow-teal-500/5">

              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-700">

                <div className="flex gap-2">
                  <span className="w-3 h-3 bg-red-500 rounded-full"></span>
                  <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
                  <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                </div>

                <span className="text-slate-400 text-xs font-mono">
                  developer.ts
                </span>

              </div>

              <div className="p-6 md:p-8 font-mono text-sm leading-8 overflow-x-auto">

                <p>
                  <span className="text-purple-400">const </span>
                  <span className="text-blue-300">developer </span>
                  <span className="text-white">= {'{'}</span>
                </p>

                <p className="pl-5 text-slate-300">
                  name: <span className="text-green-300">"Samarpit Muley"</span>,
                </p>

                <p className="pl-5 text-slate-300">
                  education: <span className="text-green-300">"Computer Engineering"</span>,
                </p>

                <p className="pl-5 text-slate-300">
                  college: <span className="text-green-300">"NMIET"</span>,
                </p>

                <p className="pl-5 text-slate-300">
                  cgpa: <span className="text-yellow-300">8.1</span>,
                </p>

                <p className="pl-5 text-slate-300">
                  interests: [
                </p>

                <p className="pl-10 text-green-300">
                  "Java Full Stack",
                </p>

                <p className="pl-10 text-green-300">
                  "Artificial Intelligence",
                </p>

                <p className="pl-10 text-green-300">
                  "Machine Learning"
                </p>

                <p className="pl-5 text-slate-300">
                  ],
                </p>

                <p className="pl-5 text-slate-300">
                  learning: <span className="text-yellow-300">true</span>
                </p>

                <p className="text-white">
                  {'}'};
                </p>

                <p className="text-slate-500 mt-5">
                  // Always learning. Always building.
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Scroll Indicator */}

        <div className="flex justify-center mt-16">

          <a
            href="#about"
            aria-label="Scroll to About Me"
            className="text-slate-400 hover:text-teal-300 animate-bounce"
          >
            <ArrowDown size={25} />
          </a>

        </div>

      </div>
    </section>
  )
}

export default Hero
