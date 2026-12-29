import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Architecture from './components/Architecture'
import Workflow from './components/Workflow'
import Certifications from './components/Certifications'
import Education from './components/Education'
import Achievements from './components/Achievements'
import EuropeOpportunities from './components/EuropeOpportunities'
import Resume from './components/Resume'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [architectureTab, setArchitectureTab] = useState('banking')
  const [toast, setToast] = useState(null)

  const handleNotify = useCallback((message, type = 'info') => {
    setToast({ id: Date.now(), message, type })
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 5000)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080D19] text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#0078D4] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar onNotify={handleNotify} />

        <main id="main-content">
          <Hero onNotify={handleNotify} />
          <div className="section-divider" />
          <About />
          <div className="section-divider" />
          <Skills />
          <div className="section-divider" />
          <Experience />
          <div className="section-divider" />
          <Projects onSelectArchitecture={setArchitectureTab} />
          <div className="section-divider" />
          <Architecture activeTab={architectureTab} onChangeTab={setArchitectureTab} />
          <div className="section-divider" />
          <Workflow />
          <div className="section-divider" />
          <Certifications />
          <div className="section-divider" />
          <Education />
          <div className="section-divider" />
          <Achievements />
          <div className="section-divider" />
          <EuropeOpportunities />
          <div className="section-divider" />
          <Resume onNotify={handleNotify} />
          <div className="section-divider" />
          <Contact onNotify={handleNotify} />
        </main>

        <Footer onNotify={handleNotify} />

        {/* Subtle Non-Intrusive Toast Notifications */}
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              role={toast.type === 'error' ? 'alert' : 'status'}
              className={`fixed bottom-5 right-5 z-[60] flex max-w-sm items-start gap-2.5 rounded-xl border p-3.5 text-xs shadow-2xl backdrop-blur-xl ${
                toast.type === 'error'
                  ? 'border-red-400/35 bg-[#1B1219]/95 text-red-100'
                  : toast.type === 'success'
                    ? 'border-emerald-400/35 bg-[#0F1E22]/95 text-emerald-100'
                    : 'border-[#0078D4]/40 bg-[#0D1A2E]/95 text-zinc-100'
              }`}
            >
              {toast.type === 'error' ? (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
              ) : toast.type === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
              ) : (
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
              )}
              <span className="flex-1 leading-relaxed">{toast.message}</span>
              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label="Dismiss notification"
                className="rounded p-0.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
