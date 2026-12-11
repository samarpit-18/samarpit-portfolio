
import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'

function ThemeToggle() {

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {

    return localStorage.getItem('portfolio-theme') === 'light'
      ? 'light'
      : 'dark'

  })

  useEffect(() => {

    document.documentElement.setAttribute(
      'data-theme',
      theme
    )

    localStorage.setItem('portfolio-theme', theme)

  }, [theme])

  function toggleTheme() {

    setTheme(current =>
      current === 'dark' ? 'light' : 'dark'
    )

  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        theme === 'dark'
          ? 'Switch to light mode'
          : 'Switch to dark mode'
      }
      title={
        theme === 'dark'
          ? 'Switch to light mode'
          : 'Switch to dark mode'
      }
      className="p-3 rounded-lg border border-slate-700 text-teal-300 hover:bg-teal-300/10 transition-all duration-300"
    >

      {theme === 'dark' ? (
        <Sun size={21} />
      ) : (
        <Moon size={21} />
      )}

    </button>
  )
}

export default ThemeToggle
