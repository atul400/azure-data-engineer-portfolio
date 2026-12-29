import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { profile } from '../data/profile'

const initialForm = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function Contact({ onNotify }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState(null)

  const validate = (values) => {
    const nextErrors = {}
    if (!values.fullName.trim()) {
      nextErrors.fullName = 'Full name is required.'
    } else if (values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter at least 2 characters.'
    }

    if (!values.email.trim()) {
      nextErrors.email = 'Email address is required.'
    } else if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!values.subject.trim()) {
      nextErrors.subject = 'Subject is required.'
    }

    if (!values.message.trim()) {
      nextErrors.message = 'Message is required.'
    } else if (values.message.trim().length < 10) {
      nextErrors.message = 'Please enter at least 10 characters.'
    }

    return nextErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
    if (status) setStatus(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      })
      return
    }

    setErrors({})
    setSubmitting(true)
    setStatus(null)

    try {
      if (profile.contactEndpoint) {
        const response = await fetch(profile.contactEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.fullName.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        })

        if (!response.ok) {
          throw new Error('Email service returned an error. Please try again or email directly.')
        }

        setForm(initialForm)
        const successMsg = 'Thank you! Your message has been sent successfully.'
        setStatus({ type: 'success', message: successMsg })
        onNotify?.(successMsg, 'success')
      } else {
        // Honest mailto fallback when no external email endpoint is configured.
        const mailtoSubject = encodeURIComponent(form.subject.trim())
        const mailtoBody = encodeURIComponent(
          `Hello Atul,\n\n${form.message.trim()}\n\nBest regards,\n${form.fullName.trim()}\n${form.email.trim()}`
        )
        const mailtoUrl = `mailto:${profile.email}?subject=${mailtoSubject}&body=${mailtoBody}`
        window.location.href = mailtoUrl

        const fallbackMsg = `Email client opened with your message drafted to ${profile.email}. Click send in your mail app to complete delivery.`
        setStatus({ type: 'success', message: fallbackMsg })
        onNotify?.('Opening your default email client to send the message.', 'info')
        setForm(initialForm)
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err.message || `Could not send your message. Please email ${profile.email} directly.`,
      })
    } finally {
      setSubmitting(false)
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

  const contactItems = [
    { icon: User, label: 'Name', value: profile.name, href: null },
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
    { icon: MapPin, label: 'Location', value: profile.location, href: null },
  ]

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#101827]/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#22D3EE]">
            Get in Touch
          </p>
          <h2
            id="contact-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Let&apos;s Connect and Build Something Great.
          </h2>
          <p className="mt-3 text-[15px] text-[#A1A1AA]">
            Open to Azure Data Engineer and Cloud Data Engineer conversations across Europe and
            enterprise cloud initiatives.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                Contact Information
              </h3>
              <p className="mt-1 text-xs text-[#A1A1AA]">
                Reach out directly via email, phone, or LinkedIn.
              </p>

              <div className="mt-6 space-y-4">
                {contactItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.label} className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#0078D4]/12 text-[#22D3EE]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#71717A]">
                          {item.label}
                        </div>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="mt-0.5 block break-all text-sm font-medium text-zinc-100 transition-colors hover:text-[#22D3EE]"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <div className="mt-0.5 text-sm font-medium text-zinc-100">
                            {item.value}
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="mt-8 border-t border-white/[0.07] pt-6">
              <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#71717A]">
                Social Profiles
              </div>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary px-4 py-2 text-xs"
                >
                  <FaLinkedin className="h-4 w-4 text-[#38BDF8]" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.github || profile.githubPlaceholder}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleGithubClick}
                  className="btn-secondary px-4 py-2 text-xs"
                >
                  <FaGithub className="h-4 w-4 text-zinc-300" />
                  <span>{profile.github ? 'GitHub' : 'GitHub (Placeholder)'}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Validated Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-fullName"
                  className="mb-1.5 block text-xs font-medium text-zinc-200"
                >
                  Full Name <span className="text-[#22D3EE]">*</span>
                </label>
                <input
                  id="contact-fullName"
                  name="fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                  className={`w-full rounded-lg border bg-[#0A101F] px-3.5 py-2.5 text-sm text-white placeholder:text-[#71717A] transition-colors focus:outline-none ${
                    errors.fullName
                      ? 'border-red-400/70 focus:border-red-400'
                      : 'border-white/[0.1] focus:border-[#22D3EE]'
                  }`}
                />
                {errors.fullName && (
                  <p id="fullName-error" className="mt-1.5 text-xs text-red-300">
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-zinc-200"
                >
                  Email Address <span className="text-[#22D3EE]">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={`w-full rounded-lg border bg-[#0A101F] px-3.5 py-2.5 text-sm text-white placeholder:text-[#71717A] transition-colors focus:outline-none ${
                    errors.email
                      ? 'border-red-400/70 focus:border-red-400'
                      : 'border-white/[0.1] focus:border-[#22D3EE]'
                  }`}
                />
                {errors.email && (
                  <p id="email-error" className="mt-1.5 text-xs text-red-300">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-medium text-zinc-200"
              >
                Subject <span className="text-[#22D3EE]">*</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={handleChange}
                placeholder="Role opportunity or project inquiry"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'subject-error' : undefined}
                className={`w-full rounded-lg border bg-[#0A101F] px-3.5 py-2.5 text-sm text-white placeholder:text-[#71717A] transition-colors focus:outline-none ${
                  errors.subject
                    ? 'border-red-400/70 focus:border-red-400'
                    : 'border-white/[0.1] focus:border-[#22D3EE]'
                }`}
              />
              {errors.subject && (
                <p id="subject-error" className="mt-1.5 text-xs text-red-300">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-zinc-200"
              >
                Message <span className="text-[#22D3EE]">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the role, team, or data engineering challenge..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                className={`w-full resize-y rounded-lg border bg-[#0A101F] px-3.5 py-2.5 text-sm text-white placeholder:text-[#71717A] transition-colors focus:outline-none ${
                  errors.message
                    ? 'border-red-400/70 focus:border-red-400'
                    : 'border-white/[0.1] focus:border-[#22D3EE]'
                }`}
              />
              {errors.message && (
                <p id="message-error" className="mt-1.5 text-xs text-red-300">
                  {errors.message}
                </p>
              )}
            </div>

            {status && (
              <div
                role={status.type === 'error' ? 'alert' : 'status'}
                className={`mt-5 flex items-start gap-2.5 rounded-lg border p-3 text-xs leading-relaxed ${
                  status.type === 'error'
                    ? 'border-red-400/30 bg-red-500/10 text-red-200'
                    : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                }`}
              >
                {status.type === 'error' ? (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11.5px] text-[#71717A]">
                {profile.contactEndpoint
                  ? 'Connected to configured email endpoint.'
                  : `Uses your email app (mailto fallback) to message ${profile.email}.`}
              </p>

              <button
                type="submit"
                id="contact-submit-btn"
                disabled={submitting}
                className="btn-primary px-6 py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
