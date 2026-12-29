import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { profile } from '../data/profile'

const footerLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export default function Footer({ onNotify }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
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

  return (
    <footer className="border-t border-white/[0.08] bg-[#060A14]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-display text-lg font-bold tracking-[0.06em] text-white">
              ATUL SURYAVANSHI
            </div>
            <p className="mt-1 text-xs text-[#A1A1AA]">{profile.footerTagline}</p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-5">
            {footerLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo(link.id)
                }}
                className="text-sm text-[#A1A1AA] transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#A1A1AA] transition-colors hover:border-white/20 hover:text-white"
            >
              <FaLinkedin className="h-4 w-4" />
            </a>
            <a
              href={profile.github || profile.githubPlaceholder}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleGithubClick}
              aria-label={profile.github ? 'GitHub' : 'GitHub (Placeholder)'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#A1A1AA] transition-colors hover:border-white/20 hover:text-white"
            >
              <FaGithub className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Atul Suryavanshi"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-[#A1A1AA] transition-colors hover:border-white/20 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-white/[0.06] pt-6 text-center text-xs text-[#71717A] sm:text-left">
          © 2026 Atul Suryavanshi. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
