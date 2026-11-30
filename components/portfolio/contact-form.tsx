'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Loader2 } from 'lucide-react'
import { useState } from 'react'
import { budgets, projectTypes, timelines } from '@/data/services'
import { siteContact } from '@/data/site'

type Status = 'idle' | 'sending' | 'sent' | 'error'

function ChoiceGroup({ legend, name, options, value, onChange }: { legend: string; name: string; options: readonly string[]; value: string; onChange: (value: string) => void }) {
  return (
    <fieldset>
      <legend className="font-mono text-label uppercase text-secondary">{legend}</legend>
      <div className="mt-4 flex flex-wrap gap-2">
        {options.map((option) => {
          const active = value === option
          return (
            <label key={option} className={`relative cursor-pointer rounded-full border px-4 py-2.5 text-sm transition-all duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent ${active ? 'border-accent bg-accent text-primary' : 'border-white/15 text-secondary hover:border-white/40 hover:text-text-primary'}`}>
              <input type="radio" name={name} value={option} checked={active} onChange={() => onChange(option)} className="sr-only" />
              {active && <motion.span layoutId={`${name}-check`} className="mr-1.5 inline-block"><Check aria-hidden="true" size={14} className="inline" /></motion.span>}
              {option}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return (
    <div className="group relative">
      <label htmlFor={id} className="font-mono text-label uppercase text-secondary transition-colors group-focus-within:text-accent">{label}</label>
      {children}
      <span aria-hidden="true" className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-focus-within:scale-x-100" />
    </div>
  )
}

const inputClass = 'mt-3 w-full border-b border-white/15 bg-transparent pb-3 text-lg text-text-primary outline-none placeholder:text-tertiary'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')
  const [projectType, setProjectType] = useState('')
  const [budget, setBudget] = useState('')
  const [timeline, setTimeline] = useState('')

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setStatus('sending')
    setError('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(form.entries()), projectType, budget, timeline }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.error || 'L’envoi a échoué.')
      setStatus('sent')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'L’envoi a échoué.')
      setStatus('error')
    }
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === 'sent' ? (
          <motion.div key="sent" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-[420px] flex-col items-start justify-center gap-6" role="status">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }} className="grid size-16 place-items-center rounded-full bg-accent text-primary">
              <Check aria-hidden="true" size={28} />
            </motion.span>
            <h3 className="font-serif text-4xl">Message bien reçu.</h3>
            <p className="max-w-md leading-relaxed text-secondary">Merci ! Je vous réponds sous 24 à 48 heures. Pour aller plus vite, vous pouvez aussi m’écrire sur WhatsApp.</p>
            <a href={siteContact.whatsapp} target="_blank" rel="noreferrer" className="link-underline font-mono text-nav uppercase text-accent">Continuer sur WhatsApp</a>
          </motion.div>
        ) : (
          <motion.form key="form" exit={{ opacity: 0, y: -20 }} onSubmit={onSubmit} className="flex flex-col gap-10" noValidate={false}>
            <div className="grid gap-10 md:grid-cols-2">
              <Field label="Votre nom" id="name"><input id="name" name="name" required minLength={2} maxLength={120} autoComplete="name" placeholder="Aya Koné" className={inputClass} /></Field>
              <Field label="Votre e-mail" id="email"><input id="email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder="vous@entreprise.com" className={inputClass} /></Field>
            </div>
            <ChoiceGroup legend="Type de projet" name="projectType" options={projectTypes} value={projectType} onChange={setProjectType} />
            <ChoiceGroup legend="Budget indicatif (facultatif)" name="budget" options={budgets} value={budget} onChange={setBudget} />
            <ChoiceGroup legend="Délai souhaité" name="timeline" options={timelines} value={timeline} onChange={setTimeline} />
            <Field label="Votre projet" id="message"><textarea id="message" name="message" required minLength={10} maxLength={5000} rows={4} placeholder="Quelques mots sur votre idée, vos objectifs, ce qui existe déjà…" className={`${inputClass} resize-none`} /></Field>
            {/* champ piège pour les robots, invisible pour les humains */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden"><label>Site web<input name="website" tabIndex={-1} autoComplete="off" /></label></div>

            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <button type="submit" disabled={status === 'sending'} className="group inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-5 font-mono text-nav uppercase text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-accent-hover hover:shadow-[0_14px_40px_rgba(230,87,42,0.35)] disabled:opacity-60">
                {status === 'sending' ? <><Loader2 aria-hidden="true" size={18} className="animate-spin" /> Envoi…</> : <>Envoyer ma demande <ArrowUpRight aria-hidden="true" size={18} className="transition-transform duration-300 group-hover:rotate-45" /></>}
              </button>
              <p className="max-w-xs text-sm text-tertiary">Réponse sous 24 à 48 h. Vos informations servent uniquement à vous répondre.</p>
            </div>
            <AnimatePresence>
              {status === 'error' && (
                <motion.p role="alert" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="border-l-2 border-accent pl-4 text-text-primary">
                  {error} <a href={`mailto:${siteContact.email}`} className="text-accent underline">{siteContact.email}</a>
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
