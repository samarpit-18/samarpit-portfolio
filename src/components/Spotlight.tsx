
import { useEffect, useRef } from 'react'

function Spotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const spotlight = spotlightRef.current

      if (spotlight) {
        spotlight.style.background = `
          radial-gradient(
            600px circle at ${event.clientX}px ${event.clientY}px,
            rgba(45, 212, 191, 0.12),
            transparent 80%
          )
        `
      }
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <div
      ref={spotlightRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-40 hidden md:block"
    />
  )
}

export default Spotlight

