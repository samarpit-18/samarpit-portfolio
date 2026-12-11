
function Projects() {

  const projects = [
    {
      title: "Clinexa",
      category: "Final Year Project",
      description:
        "A healthcare-focused software project designed to explore how technology can improve access to healthcare services.",
      technologies: ["Healthcare", "Full Stack"],
      github: "",
      demo: ""
    },
    {
      title: "Smart City Traffic Monitoring",
      category: "AI / ML Project",
      description:
        "A video analytics project focused on real-time traffic monitoring, vehicle analysis and intelligent traffic management.",
      technologies: ["Python", "AI/ML", "Computer Vision"],
      github: "",
      demo: ""
    },
    {
      title: "Campus Event Management System",
      category: "Software Development",
      description:
        "A centralized platform designed to manage college events, student registrations and event information efficiently.",
      technologies: ["Web Development", "Database"],
      github: "",
      demo: ""
    }
  ]

  return (
    <section
      id="projects"
      className="min-h-screen scroll-mt-24 flex items-center px-6 py-24"
    >

      <div className="max-w-6xl mx-auto w-full">

        <div className="flex items-center gap-4 mb-5">

          <span className="text-teal-300 text-xl">
            03.
          </span>

          <h2 className="text-3xl font-bold text-white">
            Featured Projects
          </h2>

          <div className="h-px bg-slate-700 flex-1"></div>

        </div>

        <p className="text-slate-400 mb-12">
          A selection of my software development
          and academic projects.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {projects.map((project) => (

            <article
              key={project.title}
              className="bg-slate-900 border border-slate-800 rounded-xl p-7 flex flex-col hover:-translate-y-2 hover:border-teal-300/50 transition-all duration-300"
            >

              <div className="flex justify-between items-center mb-8">

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-teal-300"
                >
                  <path d="M3 7V5a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
                </svg>

                <span className="text-slate-500 text-xs">
                  PROJECT
                </span>

              </div>

              <p className="text-teal-300 text-xs uppercase tracking-wider mb-3">
                {project.category}
              </p>

              <h3 className="text-2xl font-bold text-white mb-4">
                {project.title}
              </h3>

              <p className="text-slate-400 leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">

                {project.technologies.map((tech) => (

                  <span
                    key={tech}
                    className="bg-teal-300/10 text-teal-300 px-3 py-1 rounded-md text-xs"
                  >
                    {tech}
                  </span>

                ))}

              </div>

              <div className="mt-auto flex gap-4 pt-5 border-t border-slate-800">

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-teal-300 text-sm"
                  >
                    GitHub ↗
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-teal-300 text-sm"
                  >
                    Live Demo ↗
                  </a>
                )}

                {!project.github && !project.demo && (
                  <span className="text-slate-500 text-xs">
                    Project links coming soon
                  </span>
                )}

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Projects
