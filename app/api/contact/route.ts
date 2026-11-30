import { NextResponse } from 'next/server'
import { budgets, projectTypes, timelines } from '@/data/services'

/**
 * Envoi du formulaire de contact par e-mail via Resend (https://resend.com).
 * Variables à définir sur Vercel :
 *   RESEND_API_KEY      clé API Resend
 *   CONTACT_TO_EMAIL    adresse qui reçoit les demandes
 *   CONTACT_FROM_EMAIL  expéditeur vérifié sur Resend, ex. "BenDev <contact@bendev.site>"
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
const oneOf = <T extends readonly string[]>(value: string, list: T) => (list as readonly string[]).includes(value) ? value : ''

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (rateLimited(ip)) return NextResponse.json({ error: 'Trop de demandes, réessayez dans quelques minutes.' }, { status: 429 })

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Requête invalide.' }, { status: 400 })
  }

  // champ invisible : seuls les robots le remplissent
  if (clean(body.website, 200)) return NextResponse.json({ ok: true })

  const name = clean(body.name, 120)
  const email = clean(body.email, 200)
  const message = clean(body.message, 5000)
  const projectType = oneOf(clean(body.projectType, 60), projectTypes)
  const budget = oneOf(clean(body.budget, 60), budgets)
  const timeline = oneOf(clean(body.timeline, 60), timelines)

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return NextResponse.json({ error: 'Merci de renseigner votre nom, un e-mail valide et quelques mots sur votre projet.' }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.CONTACT_TO_EMAIL
  const from = process.env.CONTACT_FROM_EMAIL
  if (!apiKey || !to || !from) {
    return NextResponse.json({ error: 'Le formulaire n’est pas encore activé. Écrivez-moi directement par e-mail ou WhatsApp.' }, { status: 503 })
  }

  const rows = [['Nom', name], ['E-mail', email], ['Type de projet', projectType || '—'], ['Budget', budget || '—'], ['Délai', timeline || '—']]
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
    return NextResponse.json({ error: 'L’envoi a échoué. Réessayez ou écrivez-moi sur WhatsApp.' }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
