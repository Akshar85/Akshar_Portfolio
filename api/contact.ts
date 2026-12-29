import type { IncomingMessage, ServerResponse } from 'node:http'
import nodemailer from 'nodemailer'
import { normalizeContactValues, validateContactValues, type ContactValues } from '../src/contactValidation.ts'

export interface ContactRequest extends IncomingMessage {
  body?: unknown
}

export interface ContactResponse extends ServerResponse {
  status(code: number): ContactResponse
  json(payload: unknown): void
}

const recipient = 'aksharratanapara@gmail.com'
const maxBodyBytes = 12_000

function respond(res: ContactResponse, status: number, payload: unknown) {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.status(status).json(payload)
}

function isSameOrigin(req: ContactRequest) {
  const origin = req.headers.origin
  const host = req.headers.host
  if (typeof origin !== 'string' || typeof host !== 'string') return false
  try {
    const parsedOrigin = new URL(origin)
    return (parsedOrigin.protocol === 'https:' || parsedOrigin.protocol === 'http:') && parsedOrigin.host.toLowerCase() === host.toLowerCase()
  } catch {
    return false
  }
}

function getText(body: Record<string, unknown>, key: string) {
  return typeof body[key] === 'string' ? body[key] as string : ''
}

export default async function handler(req: ContactRequest, res: ContactResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return respond(res, 405, { error: 'Method not allowed.' })
  }
  if (!isSameOrigin(req)) return respond(res, 403, { error: 'Request origin was not accepted.' })
  if (req.headers['content-type']?.split(';', 1)[0]?.trim().toLowerCase() !== 'application/json') {
    return respond(res, 415, { error: 'Send the contact form as JSON.' })
  }
  const rawContentLength = req.headers['content-length']
  if (rawContentLength !== undefined) {
    const contentLength = Number(rawContentLength)
    if (!Number.isSafeInteger(contentLength) || contentLength < 0) return respond(res, 400, { error: 'Invalid request size.' })
    if (contentLength > maxBodyBytes) return respond(res, 413, { error: 'Message is too large.' })
  }

  const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body)
    ? req.body as Record<string, unknown>
    : {}
  if (getText(body, 'website').trim()) return respond(res, 200, { ok: true })

  const formStartedAt = body.formStartedAt
  if (typeof formStartedAt !== 'number' || !Number.isFinite(formStartedAt) || Date.now() - formStartedAt < 1800) {
    return respond(res, 400, { error: 'Please wait a moment and try again.' })
  }

  const values: ContactValues = {
    name: getText(body, 'name'),
    phone: getText(body, 'phone'),
    email: getText(body, 'email'),
    message: getText(body, 'message'),
  }
  const normalized = normalizeContactValues(values)
  const errors = validateContactValues(normalized)
  if (Object.values(errors).some(Boolean)) return respond(res, 400, { error: 'Please check the highlighted fields.', errors })

  const smtpUser = process.env.SMTP_USER?.trim()
  const smtpPassword = process.env.SMTP_PASS?.replace(/\s/g, '')
  if (!smtpUser || !smtpPassword) return respond(res, 503, { error: 'Email delivery is not configured yet. Please email Akshar directly.' })

  const transport = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: smtpUser, pass: smtpPassword },
    tls: { minVersion: 'TLSv1.2', rejectUnauthorized: true },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  })

  try {
    await transport.sendMail({
      from: { name: 'Akshar', address: smtpUser },
      to: recipient,
      replyTo: normalized.email,
      subject: 'Portfolio contact form message',
      text: [
        `Name: ${normalized.name}`,
        `Phone: ${normalized.phone || 'Not provided'}`,
        `Email: ${normalized.email}`,
        '',
        'Message:',
        normalized.message,
      ].join('\n'),
    })
    return respond(res, 200, { ok: true })
  } catch (error) {
    const code = error && typeof error === 'object' && 'code' in error && typeof error.code === 'string' ? error.code : 'SMTP_ERROR'
    console.error('Contact email delivery failed', { code })
    return respond(res, 502, { error: 'The message could not be delivered. Please try again or email Akshar directly.' })
  } finally {
    transport.close()
  }
}
