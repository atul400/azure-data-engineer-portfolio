import { useEffect, useState } from 'react'

export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] || 'home')

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140
      let current = sectionIds[0]

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= scrollPosition) {
          current = id
        }
      }

      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 60) {
        current = sectionIds[sectionIds.length - 1]
      }

      setActiveId(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [sectionIds])

  return activeId
}
