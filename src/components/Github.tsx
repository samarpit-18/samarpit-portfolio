
import { useEffect, useState } from 'react'
import {
  FolderGit2,
  Users,
  UserPlus,
  Star,
  ArrowUpRight
} from 'lucide-react'

interface GithubProfile {
  name: string | null
  login: string
  avatar_url: string
  public_repos: number
  followers: number
  following: number
}

interface Repository {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  fork: boolean
}

function Github() {

  const username = "samarpit-18"

  const [profile, setProfile] = useState<GithubProfile | null>(null)

  const [repositories, setRepositories] = useState<Repository[]>([])

  const [loading, setLoading] = useState(true)

  const [error, setError] = useState("")

  useEffect(() => {

    const controller = new AbortController()

    async function fetchGithubData() {

      try {

        const [profileResponse, repoResponse] = await Promise.all([

          fetch(
            `https://api.github.com/users/${username}`,
            { signal: controller.signal }
          ),

          fetch(
            `https://api.github.com/users/${username}/repos?sort=updated&direction=desc&per_page=30`,
            { signal: controller.signal }
          )

        ])

        if (!profileResponse.ok || !repoResponse.ok) {
          throw new Error("Unable to load GitHub data.")
        }

        const profileData: GithubProfile =
          await profileResponse.json()

        const repoData: Repository[] =
          await repoResponse.json()

        setProfile(profileData)

        setRepositories(
          repoData.filter(repo => !repo.fork).slice(0, 6)
        )

      } catch {

        if (!controller.signal.aborted) {
          setError("GitHub data is temporarily unavailable.")
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false)
        }

      }

    }

    fetchGithubData()

    return () => controller.abort()

  }, [])

  return (
    <section
      id="github"
      className="min-h-screen scroll-mt-24 flex items-center px-6 py-24"
    >

      <div className="max-w-6xl mx-auto w-full">

        {/* Section Heading */}

        <div className="flex items-center gap-4 mb-5">

          <span className="text-teal-300 font-mono text-xl">
            05.
          </span>

          <h2 className="text-3xl md:text-4xl font-bold">
            GitHub Activity
          </h2>

          <div className="h-px bg-slate-700 flex-1"></div>

        </div>

        <p className="text-slate-400 mb-10">
          Explore my public repositories and development journey.
        </p>

        {/* Loading State */}

        {loading && (
          <div className="text-center py-16 text-teal-300 animate-pulse">
            Loading GitHub activity...
          </div>
        )}

        {/* Error State */}

        {error && (
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 text-center">

            <p className="text-slate-400 mb-4">
              {error}
            </p>

            <a
              href={`https://github.com/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-300 hover:underline"
            >
              Visit my GitHub profile ↗
            </a>

          </div>
        )}

        {profile && (

          <>

            {/* GitHub Profile */}

            <div className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 md:p-8 mb-6 flex flex-wrap items-center justify-between gap-6">

              <div className="flex items-center gap-5">

                <img
                  src={profile.avatar_url}
                  alt="GitHub profile"
                  className="w-20 h-20 rounded-full border-2 border-teal-300"
                />

                <div>

                  <h3 className="text-2xl font-bold">
                    {profile.name || "Samarpit Muley"}
                  </h3>

                  <p className="text-teal-300 mt-2">
                    @{profile.login}
                  </p>

                </div>

              </div>

              <a
                href={`https://github.com/${username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-teal-300 text-teal-300 rounded-lg px-5 py-3 hover:bg-teal-300/10 transition"
              >
                View Profile
                <ArrowUpRight size={18} />
              </a>

            </div>

            {/* GitHub Statistics */}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">

              {[
                {
                  label: "Repositories",
                  value: profile.public_repos,
                  icon: FolderGit2
                },
                {
                  label: "Followers",
                  value: profile.followers,
                  icon: Users
                },
                {
                  label: "Following",
                  value: profile.following,
                  icon: UserPlus
                }
              ].map(stat => {

                const Icon = stat.icon

                return (
                  <div
                    key={stat.label}
                    className="bg-slate-900/70 border border-slate-800 rounded-xl p-7 text-center hover:border-teal-300/50 transition"
                  >

                    <Icon
                      size={30}
                      className="text-teal-300 mx-auto mb-4"
                    />

                    <p className="text-4xl font-bold mb-2">
                      {stat.value}
                    </p>

                    <p className="text-slate-400 text-sm">
                      {stat.label}
                    </p>

                  </div>
                )

              })}

            </div>

            {/* Repositories */}

            <h3 className="text-2xl font-semibold mb-6">
              Recently Updated Repositories
            </h3>

            {repositories.length === 0 && (
              <p className="text-slate-400">
                No public original repositories available yet.
              </p>
            )}

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

              {repositories.map(repo => (

                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-slate-900/70 border border-slate-800 rounded-xl p-6 flex flex-col hover:-translate-y-1 hover:border-teal-300/50 transition-all duration-300"
                >

                  <div className="flex justify-between items-center mb-5">

                    <FolderGit2
                      size={30}
                      className="text-teal-300"
                    />

                    <ArrowUpRight
                      size={20}
                      className="text-slate-500 group-hover:text-teal-300"
                    />

                  </div>

                  <h4 className="text-lg font-bold break-words mb-3 group-hover:text-teal-300 transition">

                    {repo.name}

                  </h4>

                  <p className="text-slate-400 text-sm leading-relaxed mb-6">

                    {repo.description || "Explore this repository on GitHub."}

                  </p>

                  <div className="mt-auto flex justify-between items-center">

                    <div className="flex items-center gap-2">

                      <span className="w-2 h-2 bg-teal-300 rounded-full"></span>

                      <span className="text-slate-400 text-xs">
                        {repo.language || "Not specified"}
                      </span>

                    </div>

                    <div className="flex items-center gap-2 text-slate-400 text-sm">

                      <Star size={15} />

                      {repo.stargazers_count}

                    </div>

                  </div>

                </a>

              ))}

            </div>

          </>

        )}

      </div>

    </section>
  )
}

export default Github

