import profileImage from '../assets/profile.jpg'

function About() {
  return (
    <section
      id="about"
      className="min-h-screen scroll-mt-24 flex items-center px-6 py-24"
    >
      <div className="max-w-5xl mx-auto w-full">

        <div className="flex items-center gap-4 mb-10">
          <span className="text-teal-300 text-xl">01.</span>
          <h2 className="text-3xl font-bold text-white">
            About Me
          </h2>
          <div className="h-px bg-slate-700 flex-1"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">

          <div className="text-slate-400 text-lg leading-relaxed space-y-5">

            <p>
              Hello! I'm Samarpit Muley, a Computer Engineering
              student at NMIET, affiliated with Savitribai
              Phule Pune University.
            </p>

            <p>
              I'm passionate about software development,
              Java Full Stack Development, Artificial
              Intelligence and Machine Learning.
            </p>

            <p>
              My goal is to become a skilled software engineer
              and develop efficient, scalable and meaningful
              software applications.
            </p>

            <div className="flex flex-wrap gap-6 pt-4">

              <a
                href="https://github.com/samarpit-18"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-300 hover:underline"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/samarpitmuley/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-300 hover:underline"
              >
                LinkedIn ↗
              </a>

              <a
                href="mailto:samarpitmule010@gmail.com"
                className="text-teal-300 hover:underline"
              >
                Email ↗
              </a>

            </div>

          </div>

          <div className="flex justify-center">
            <div className="relative group">

              <div className="absolute inset-0 translate-x-4 translate-y-4 border-2 border-teal-300 rounded-xl group-hover:translate-x-2 group-hover:translate-y-2 transition duration-300"></div>

              <div className="relative w-72 h-80 rounded-xl overflow-hidden border border-slate-700 bg-slate-900">
                <img
                  src={profileImage}
                  alt="Samarpit Muley"
                  className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition duration-300"
                />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About