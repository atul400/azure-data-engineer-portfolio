import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { handleResumeAction } from '../utils/resume'

export default function Navbar({ onNotify }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const sectionIds = useMemo(() => profile.navLinks.map((item) => item.id), [])
  const activeSection = useActiveSection(sectionIds)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleNavClick = (id) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleGithubClick = (e) => {
    if (!profile.github) {
      e.preventDefault()
      onNotify?.(
        'GitHub URL is currently a placeholder. Update profile.github in src/data/profile.js once ready.',
        'info'
      )
    }
  }

  const onDownloadResume = () => {
    handleResumeAction({
      path: profile.resumePath,
      mode: 'download',
      onMissing: (msg) => onNotify?.(msg, 'error'),
      onSuccess: (msg) => onNotify?.(msg, 'success'),
    })
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080D19]/88 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_12px_36px_-18px_rgba(0,0,0,0.85)]'
          : 'bg-[#080D19]/55 backdrop-blur-md border-b border-white/[0.04]'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
      >
        {/* Brand Logo / Initials */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            handleNavClick('home')
          }}
          className="flex shrink-0 items-center gap-2.5 group"
          aria-label="Atul Suryavanshi - Back to top"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-gradient-to-br from-[#0E1E38] to-[#0A1324] font-display text-sm font-bold tracking-tight text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] transition-colors group-hover:border-[#22D3EE]/50">
            A<span className="text-[#22D3EE]">S</span>
          </span>
          <span className="hidden sm:flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-tight text-white">
              Atul Suryavanshi
            </span>
            <span className="mt-0.5 font-mono text-[10px] tracking-wider text-[#A1A1AA] uppercase">
              Azure Data Engineer
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden xl:flex items-center gap-0.5 rounded-full border border-white/[0.07] bg-white/[0.025] p-1">
          {profile.navLinks.map((link) => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(link.id)
                }}
                className={`relative whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#0078D4]/25 border border-[#0078D4]/45"
                  />
                )}
                {link.label}
              </a>
            )
          })}
        </div>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#A1A1AA] transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
          >
            <FaLinkedin className="h-4 w-4" />
          </a>

          <a
            href={profile.github || profile.githubPlaceholder}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleGithubClick}
            aria-label={profile.github ? 'GitHub Profile' : 'GitHub Profile (Placeholder)'}
            title={profile.github ? 'GitHub' : 'GitHub (Placeholder — update in profile.js)'}
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#A1A1AA] transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
          >
            <FaGithub className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onDownloadResume}
            className="btn-primary hidden sm:inline-flex whitespace-nowrap px-3.5 py-2 text-xs font-medium"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Resume</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            id="mobile-menu-button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex xl:hidden h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-200 transition-colors hover:bg-white/[0.08]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX, transformOrigin: '0% 50%' }}
        className="h-[1.5px] w-full bg-gradient-to-r from-[#0078D4] via-[#22D3EE] to-[#0078D4]"
      />

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden overflow-hidden border-b border-white/[0.08] bg-[#0B1222]/98 backdrop-blur-xl"
          >
            <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {profile.navLinks.map((link) => {
                  const isActive = activeSection === link.id
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        handleNavClick(link.id)
                      }}
                      className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#0078D4]/20 text-white border border-[#0078D4]/40'
                          : 'text-[#A1A1AA] border border-transparent hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      {link.label}
                    </a>
                  )
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-white/[0.07] pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onDownloadResume()
                  }}
                  className="btn-primary flex-1 min-w-[160px] px-4 py-2.5 text-sm"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </button>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-3.5 py-2.5 text-sm"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.github || profile.githubPlaceholder}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    setMobileOpen(false)
                    handleGithubClick(e)
                  }}
                  className="btn-secondary px-3.5 py-2.5 text-sm"
                  aria-label="GitHub"
                >
                  <FaGithub className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
