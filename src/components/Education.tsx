
import { GraduationCap, Award, Building2 } from 'lucide-react'

function Education() {

  return (
    <section
      id="education"
      className="min-h-screen scroll-mt-24 flex items-center px-6 py-24"
    >

      <div className="max-w-5xl mx-auto w-full">

        <div className="flex items-center gap-4 mb-5">

          <span className="text-teal-300 text-xl">
            04.
          </span>

          <h2 className="text-3xl font-bold text-white">
            Education
          </h2>

          <div className="h-px bg-slate-700 flex-1"></div>

        </div>

        <p className="text-slate-400 mb-12">
          My academic journey and educational background.
        </p>

        <div className="relative border-l-2 border-slate-700 ml-3 pl-8">

          <div className="absolute -left-[9px] top-6 w-4 h-4 rounded-full bg-teal-300 border-4 border-[#0a101c]"></div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 hover:border-teal-300/50 transition duration-300">

            <div className="flex items-center gap-4 mb-6">

              <div className="bg-teal-300/10 p-4 rounded-xl">
                <GraduationCap
                  size={32}
                  className="text-teal-300"
                />
              </div>

              <div>
                <p className="text-teal-300 text-sm mb-2">
                  Currently Pursuing
                </p>

                <h3 className="text-2xl font-bold text-white">
                  Computer Engineering
                </h3>
              </div>

            </div>

            <div className="flex items-center gap-3 mb-3">

              <Building2
                size={20}
                className="text-teal-300 shrink-0"
              />

              <p className="text-slate-300 text-lg">
                NMIET
              </p>

            </div>

            <p className="text-slate-400 mb-6">
              Savitribai Phule Pune University
            </p>

            <p className="text-slate-400 leading-relaxed mb-8">
              Focused on software development, programming,
              database management, artificial intelligence
              and machine learning.
            </p>

            <div className="inline-flex items-center gap-3 bg-teal-300/10 border border-teal-300/20 rounded-lg px-5 py-3">

              <Award
                size={25}
                className="text-teal-300"
              />

              <div>
                <p className="text-slate-400 text-xs">
                  Academic Performance
                </p>

                <p className="text-teal-300 font-bold text-xl">
                  CGPA: 8.1
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Education
