import { NextResponse } from 'next/server'
import { dictionaries } from '@/i18n/dictionaries'

const { fr, en } = dictionaries
const projectTypes = [...fr.form.projectTypes, ...en.form.projectTypes]
const budgets = [...fr.form.budgets, ...en.form.budgets]
const timelines = [...fr.form.timelines, ...en.form.timelines]

const errors = {
  fr: {
    tooMany: 'Trop de demandes, réessayez dans quelques minutes.',
    invalid: 'Requête invalide.',
    missing: 'Merci de renseigner votre nom, un e-mail valide et quelques mots sur votre projet.',
    disabled: 'Le formulaire n’est pas encore activé. Écrivez-moi directement par e-mail ou WhatsApp.',
    failed: 'L’envoi a échoué. Réessayez ou écrivez-moi sur WhatsApp.',
  },
  en: {
    tooMany: 'Too many requests, please try again in a few minutes.',
    invalid: 'Invalid request.',
    missing: 'Please enter your name, a valid email and a few words about your project.',
    disabled: 'The form is not active yet. Please email me or message me on WhatsApp.',
    failed: 'Sending failed. Please try again or message me on WhatsApp.',
  },
}

/**
 * Envoi du formulaire de contact par e-mail via Resend (https://resend.com).
 * Variables à définir sur Vercel :
 *   RESEND_API_KEY      clé API Resend
 *   CONTACT_TO_EMAIL    adresse qui reçoit les demandes
 *   CONTACT_FROM_EMAIL  (facultatif) expéditeur technique de la notification. Par défaut,
 *                       l’adresse de test de Resend, qui livre au propriétaire du compte Resend.
 * Aucun e-mail n’est envoyé au visiteur : seul Ben reçoit la demande.
 */

const recent = new Map<string, number[]>()
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5

function rateLimited(ip: string) {
  const now = Date.now()
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  hits.push(now)
  recent.set(ip, hits)
  return hits.length > MAX_PER_WINDOW
}

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] as string)
const clean = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '')
const oneOf = (value: string, list: readonly string[]) => (list.includes(value) ? value : '')

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  const lang = request.headers.get('accept-language')?.toLowerCase().startsWith('en') ? 'en' : 'fr'
  if (rateLimited(ip)) return NextResponse.json({ error: errors[lang].tooMany }, { status: 429 })

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: errors[lang].invalid }, { status: 400 })
  }
  const msg = errors[body.locale === 'en' ? 'en' : 'fr']

  // champ invisible : seuls les robots le remplissent
  if (clean(body.website, 200)) return NextResponse.json({ ok: true })

  const name = clean(body.name, 120)
  const email = clean(body.email, 200)
  const message = clean(body.message, 5000)
  const projectType = oneOf(clean(body.projectType, 60), projectTypes)
  const budget = oneOf(clean(body.budget, 60), budgets)
  const timeline = oneOf(clean(body.timeline, 60), timelines)

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return NextResponse.json({ error: msg.missing }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL || 'BenDev <onboarding@resend.dev>'
  if (!apiKey || !to) {
    return NextResponse.json({ error: msg.disabled }, { status: 503 })
  }

  const rows = [['Nom', name], ['E-mail', email], ['Type de projet', projectType || '—'], ['Budget', budget || '—'], ['Délai', timeline || '—'], ['Langue', body.locale === 'en' ? 'Anglais' : 'Français']]
  const html = `<h2 style="font-family:Georgia,serif">Nouvelle demande depuis bendev.site</h2>
<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows.map(([k, v]) => `<tr><td style="color:#888">${k}</td><td><strong>${escapeHtml(v)}</strong></td></tr>`).join('')}</table>
<p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap;border-left:3px solid #E6572A;padding-left:12px">${escapeHtml(message)}</p>`

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Nouveau projet : ${projectType || 'demande'} — ${name}`,
      html,
      text: `${rows.map(([k, v]) => `${k} : ${v}`).join('\n')}\n\n${message}`,
    }),
  })

  if (!response.ok) {
    console.error('Resend error', response.status, await response.text())
    return NextResponse.json({ error: msg.failed }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
