export type ContactField = 'name' | 'phone' | 'email' | 'message'
export type ContactValues = Record<ContactField, string>
export type ContactErrors = Partial<Record<ContactField, string>>

export const normalizeContactField = (field: ContactField, value: string) => {
  const trimmed = value.trim()
  return field === 'email' ? trimmed.replace(/\.+$/, '') : trimmed
}

export function validateContactField(field: ContactField, rawValue: string): string | undefined {
  const value = normalizeContactField(field, rawValue)
  if (field === 'name') {
    if (!value) return 'Enter your name.'
    if (value.length < 2) return 'Name must be at least 2 characters.'
    if (value.length > 100) return 'Name must be 100 characters or fewer.'
    if (!/^[\p{L}\p{M} .’'-]+$/u.test(value)) return 'Use letters, spaces, hyphens, apostrophes, or periods only.'
  }
  if (field === 'phone' && value) {
    if (!/^\+?[\d\s()-]+$/.test(value)) return 'Use digits, spaces, hyphens, parentheses, and an optional leading +.'
    const digits = value.replace(/\D/g, '')
    if (digits.length < 7 || digits.length > 15) return 'Enter 7–15 digits.'
    if (/^(\d)\1+$/.test(digits)) return 'Enter a phone number with more than one distinct digit.'
  }
  if (field === 'email') {
    if (!value) return 'Enter your email address.'
    if (value.length > 254) return 'Email must be 254 characters or fewer.'
    if (/\s/.test(value) || (value.match(/@/g) ?? []).length !== 1 || value.includes('..')) return 'Enter a valid email address.'
    const [local, domain] = value.split('@')
    if (!local || local.length > 64 || local.startsWith('.') || local.endsWith('.') || !domain?.includes('.')) return 'Enter a valid email address.'
    const labels = domain.split('.')
    if (labels.some(label => !label || label.length > 63 || !/^[a-z\d](?:[a-z\d-]*[a-z\d])?$/i.test(label))) return 'Enter a valid email address.'
  }
  if (field === 'message') {
    if (!value) return 'Add a short message.'
    if (value.length > 5000) return 'Message must be 5,000 characters or fewer.'
  }
  return undefined
}

export function normalizeContactValues(values: ContactValues): ContactValues {
  return {
    name: normalizeContactField('name', values.name),
    phone: normalizeContactField('phone', values.phone),
    email: normalizeContactField('email', values.email),
    message: normalizeContactField('message', values.message),
  }
}

export function validateContactValues(values: ContactValues): ContactErrors {
  return {
    name: validateContactField('name', values.name),
    phone: validateContactField('phone', values.phone),
    email: validateContactField('email', values.email),
    message: validateContactField('message', values.message),
  }
}
