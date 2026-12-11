
import 'devicon/devicon.min.css'

function Skills() {

  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "Java", icon: "java" },
        { name: "Python", icon: "python" },
        { name: "C++", icon: "cplusplus" },
        { name: "JavaScript", icon: "javascript" },
        { name: "TypeScript", icon: "typescript" }
      ]
    },
    {
      title: "Frontend Development",
      skills: [
        { name: "HTML5", icon: "html5" },
        { name: "CSS3", icon: "css3" },
        { name: "React", icon: "react" },
        { name: "Tailwind CSS", icon: "tailwindcss" }
      ]
    },
    {
      title: "Backend & Database",
      skills: [
        { name: "Spring Boot", icon: "spring" },
        { name: "MySQL", icon: "mysql" },
        { name: "Node.js", icon: "nodejs" }
      ]
    },
    {
      title: "Developer Tools",
      skills: [
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
        { name: "VS Code", icon: "vscode" },
        { name: "Vite", icon: "vitejs" }
      ]
    }
  ]

  return (
    <section
      id="skills"
      className="min-h-screen scroll-mt-24 px-6 py-24 flex items-center"
    >

      <div className="max-w-6xl mx-auto w-full">

        {/* Section Heading */}

        <div className="flex items-center gap-4 mb-5">

          <span className="text-teal-300 font-mono text-xl">
            02.
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Technical Skills
          </h2>

          <div className="h-px bg-slate-700 flex-1"></div>

        </div>

        <p className="text-slate-400 text-lg mb-12">
          My technical toolkit and technologies
          I'm currently exploring.
        </p>

        {/* Skill Categories */}

        <div className="grid lg:grid-cols-2 gap-6">

          {skillCategories.map((category) => (

            <article
              key={category.title}
              className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 md:p-8 hover:border-teal-300/40 transition-all duration-300"
            >

              <h3 className="text-xl font-semibold text-white mb-7">

                {category.title}

              </h3>

              {/* Technology Cards */}

              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">

                {category.skills.map((skill) => (

                  <div
                    key={skill.name}
                    className="group flex flex-col items-center justify-center gap-4 bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 min-h-28 hover:border-teal-300/50 hover:bg-teal-300/5 hover:-translate-y-2 hover:shadow-lg hover:shadow-teal-500/10 transition-all duration-300"
                  >

                    <i
                      aria-hidden="true"
                      className={`devicon-${skill.icon}-plain ${skill.icon === 'github' ? 'text-white' : 'colored'} text-4xl group-hover:scale-110 transition-transform duration-300`}
                    />

                    <span className="text-slate-300 text-xs text-center group-hover:text-teal-300 transition-colors">

                      {skill.name}

                    </span>

                  </div>

                ))}

              </div>

            </article>

          ))}

        </div>

        {/* Learning Statement */}

        <div className="mt-12 text-center">

          <p className="text-teal-300 font-mono text-sm">
            // Always learning. Always improving.
          </p>

        </div>

      </div>

    </section>
  )
}

export default Skills
