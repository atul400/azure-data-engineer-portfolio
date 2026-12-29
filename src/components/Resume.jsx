import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Download, ExternalLink, FileText } from 'lucide-react'
import { profile } from '../data/profile'
import { checkResumeExists, handleResumeAction } from '../utils/resume'

export default function Resume({ onNotify }) {
  const [resumeAvailable, setResumeAvailable] = useState(null)
  const [feedback, setFeedback] = useState(null)

  useEffect(() => {
    let active = true
    checkResumeExists(profile.resumePath).then((exists) => {
      if (active) setResumeAvailable(exists)
    })
    return () => {
      active = false
    }
  }, [])

  const onAction = async (mode) => {
    setFeedback(null)
    await handleResumeAction({
      path: profile.resumePath,
      mode,
      onMissing: (msg) => {
        setResumeAvailable(false)
        setFeedback({ type: 'error', message: msg })
        onNotify?.(msg, 'error')
      },
      onSuccess: (msg) => {
        setResumeAvailable(true)
        setFeedback({ type: 'success', message: msg })
        onNotify?.(msg, 'success')
      },
    })
  }

  return (
    <section id="resume" aria-labelledby="resume-heading" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="surface-card relative overflow-hidden rounded-2xl p-8 text-center sm:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(0,120,212,0.18),transparent_72%)]"
          />

          <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#0078D4]/35 bg-[#0078D4]/15 text-[#22D3EE]">
            <FileText className="h-6 w-6" />
          </div>

          <h2
            id="resume-heading"
            className="relative mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Interested in My Professional Journey?
          </h2>
          <p className="relative mx-auto mt-3 max-w-2xl text-[15.5px] leading-relaxed text-[#A1A1AA]">
            Download my resume to explore my professional experience, technical expertise,
            projects, and achievements in Azure Data Engineering.
          </p>

          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              id="resume-download-btn"
              onClick={() => onAction('download')}
              className="btn-primary px-6 py-3 text-sm"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </button>

            <button
              type="button"
              id="resume-view-btn"
              onClick={() => onAction('view')}
              className="btn-secondary px-6 py-3 text-sm"
            >
              <ExternalLink className="h-4 w-4 text-[#22D3EE]" />
              <span>View Resume</span>
            </button>
          </div>

          {resumeAvailable === false && (
            <div
              role="alert"
              className="relative mx-auto mt-6 flex max-w-xl items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3.5 text-left text-xs text-amber-200"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Resume file was not found at <code className="font-mono">public/resume.pdf</code>.
                Please place your PDF resume at that path to enable direct download and preview.
              </span>
            </div>
          )}

          {feedback && (
            <div
              role="status"
              className={`relative mx-auto mt-4 inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium ${
                feedback.type === 'error'
                  ? 'border border-red-400/30 bg-red-500/10 text-red-200'
                  : 'border border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
              }`}
            >
              {feedback.type === 'error' ? (
                <AlertCircle className="h-3.5 w-3.5" />
              ) : (
                <CheckCircle2 className="h-3.5 w-3.5" />
              )}
              <span>{feedback.message}</span>
            </div>
          )}

          <p className="relative mt-5 font-mono text-[11px] text-[#71717A]">
            Source file: public/resume.pdf
          </p>
        </motion.div>
      </div>
    </section>
  )
}
