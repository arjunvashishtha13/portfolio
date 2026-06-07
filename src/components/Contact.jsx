import { motion } from 'framer-motion'
import { useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { HiEnvelope } from 'react-icons/hi2'
import { socialLinks } from '../data/contact'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] } }),
}

const iconMap = { email: HiEnvelope, github: FaGithub, linkedin: FaLinkedin }

function validateForm({ name, email, message }) {
  const errors = {}
  if (!name.trim()) errors.name = 'Name is required'
  if (!email.trim()) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Please enter a valid email'
  if (!message.trim()) errors.message = 'Message is required'
  else if (message.trim().length < 10) errors.message = 'Message must be at least 10 characters'
  return errors
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateForm(form)
    if (Object.keys(validationErrors).length > 0) { setErrors(validationErrors); return }
    setSubmitted(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="contact" className="section-spacing section-padding" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-7xl">
        <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeUp} className="mb-4 text-sm font-medium tracking-[0.3em] text-accent uppercase">Get in Touch</motion.p>
        <motion.h2 id="contact-heading" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={fadeUp} custom={1}
          className="font-display text-[clamp(2rem,5vw,4.5rem)] leading-[1.1] font-semibold tracking-tight">
          Let&apos;s Build Something<br /><span className="text-gradient">Great Together.</span>
        </motion.h2>
        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={fadeUp} custom={2}>
            <p className="text-lg leading-relaxed text-text-dark/60">Have a project in mind or want to collaborate? I&apos;d love to hear from you.</p>
            <ul className="mt-10 space-y-4" role="list">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.type]
                return (
                  <li key={link.label}>
                    <a href={link.href} target={link.type !== 'email' ? '_blank' : undefined} rel={link.type !== 'email' ? 'noopener noreferrer' : undefined}
                      className="group flex items-center gap-4 rounded-xl border border-text-dark/8 p-4 transition-all hover:border-accent/30 hover:bg-accent/5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-bg-dark">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs tracking-wide text-text-dark/40 uppercase">{link.label}</p>
                        <p className="font-medium">{link.value}</p>
                      </div>
                    </a>
                  </li>
                )
              })}
            </ul>
          </motion.div>
          <motion.form initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={fadeUp} custom={3}
            onSubmit={handleSubmit} noValidate className="rounded-2xl border border-text-dark/8 bg-accent-secondary-dark/20 p-8" aria-label="Contact form">
            <div className="space-y-6">
              {['name', 'email'].map((field) => (
                <div key={field}>
                  <label htmlFor={field} className="mb-2 block text-sm font-medium capitalize">{field}</label>
                  <input type={field === 'email' ? 'email' : 'text'} id={field} name={field} value={form[field]} onChange={handleChange}
                    className={`w-full rounded-xl border bg-transparent px-4 py-3 transition-colors outline-none focus:border-accent ${errors[field] ? 'border-red-400' : 'border-text-dark/15'}`}
                    aria-invalid={!!errors[field]} />
                  {errors[field] && <p className="mt-1.5 text-sm text-red-400" role="alert">{errors[field]}</p>}
                </div>
              ))}
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium">Message</label>
                <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange}
                  className={`w-full resize-none rounded-xl border bg-transparent px-4 py-3 transition-colors outline-none focus:border-accent ${errors.message ? 'border-red-400' : 'border-text-dark/15'}`}
                  aria-invalid={!!errors.message} />
                {errors.message && <p className="mt-1.5 text-sm text-red-400" role="alert">{errors.message}</p>}
              </div>
            </div>
            <motion.button type="submit" whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}
              className="mt-8 w-full rounded-full bg-accent py-4 text-sm font-semibold tracking-wide text-bg-dark hover:shadow-lg hover:shadow-accent/30">
              {submitted ? 'Message Sent!' : 'Send Message'}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
