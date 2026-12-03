import { useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import { Copy, Mail, MapPin, Phone, Send } from 'lucide-react'
import { contact, profile, sections, socials } from '@/data/data'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { GradientHeading } from '@/components/ui/GradientHeading'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/button'
import { Input, Label, Textarea } from '@/components/ui/input'
import { BrandIcon } from '@/components/ui/Icon'
import { copyToClipboard, formatPhone } from '@/lib/utils'

type Field = 'name' | 'email' | 'message'
type Values = Record<Field, string>
type Errors = Partial<Record<Field, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = contact.form.errors.name
  if (!EMAIL_RE.test(v.email.trim())) e.email = contact.form.errors.email
  if (v.message.trim().length < 10) e.message = contact.form.errors.message
  return e
}

const EMPTY: Values = { name: '', email: '', message: '' }

export function Contact() {
  const s = sections.contact
  const f = contact.form
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({})
  const [sending, setSending] = useState(false)

  const update = (field: Field, value: string) => {
    const next = { ...values, [field]: value }
    setValues(next)
    if (touched[field]) setErrors(validate(next))
  }

  const onBlur = (field: Field) => {
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors(validate(values))
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setTouched({ name: true, email: true, message: true })
    const firstInvalid = (Object.keys(errs) as Field[])[0]
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }

    setSending(true)
    try {
      if (contact.endpoint) {
        const res = await fetch(contact.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
      } else {
        // No backend configured: hand the message to the visitor's mail app
        const subject = encodeURIComponent(`Portfolio enquiry from ${values.name.trim()}`)
        const body = encodeURIComponent(`${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`)
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
        // Nothing is sent yet, so keep what they typed
        toast.info(f.mailTitle, { description: f.mailBody })
        return
      }
      toast.success(f.successTitle, { description: f.successBody })
      setValues(EMPTY)
      setTouched({})
      setErrors({})
    } catch {
      toast.error(f.errorTitle)
    } finally {
      setSending(false)
    }
  }

  const onCopy = async () => {
    const ok = await copyToClipboard(profile.email)
    if (ok) toast.success(contact.copiedToast)
  }

  const fieldError = (field: Field) =>
    touched[field] && errors[field] ? (
      <p id={`contact-${field}-error`} className="mt-1.5 text-sm text-danger" role="alert">
        {errors[field]}
      </p>
    ) : null

  const ariaFor = (field: Field) => ({
    'aria-invalid': Boolean(touched[field] && errors[field]),
    'aria-describedby': touched[field] && errors[field] ? `contact-${field}-error` : undefined,
  })

  return (
    <section id={s.id} aria-labelledby="contact-title" className="section">
      <div className="container">
        <Reveal>
          <SectionLabel index={s.index} label={s.label} />
          <GradientHeading id="contact-title" parts={contact.heading} className="mt-6 max-w-4xl" />
          <p className="mt-6 text-lg text-muted">{contact.intro}</p>
        </Reveal>

        <div className="mt-10 grid md:mt-16 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left: details */}
          <Reveal className="space-y-4">
            <div className="glow-card p-6">
              <p className="mono-label text-[0.65rem]">{contact.emailLabel}</p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex min-h-11 min-w-0 items-center gap-3 break-all text-base sm:text-lg font-medium text-heading hover:underline md:text-xl"
                >
                  <Mail className="h-5 w-5 shrink-0 text-muted" aria-hidden />
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={onCopy}
                  aria-label={contact.copyLabel}
                  title={contact.copyLabel}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-heading transition-colors hover:bg-card-hover"
                >
                  <Copy className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="glow-card p-6">
                <p className="mono-label text-[0.65rem]">{contact.phoneLabel}</p>
                <a href={`tel:${profile.phone}`} className="mt-1 flex min-h-11 items-center gap-3 font-medium text-heading hover:underline">
                  <Phone className="h-4 w-4 text-muted" aria-hidden />
                  {formatPhone(profile.phone)}
                </a>
              </div>
              <div className="glow-card p-6">
                <p className="mono-label text-[0.65rem]">{contact.locationLabel}</p>
                <p className="mt-2 flex items-center gap-3 font-medium text-heading">
                  <MapPin className="h-4 w-4 shrink-0 text-muted" aria-hidden />
                  {profile.city}
                </p>
              </div>
            </div>

            <ul className="flex flex-wrap gap-3 pt-2">
              {socials
                .filter((so) => so.href)
                .map((so) => (
                  <li key={so.label}>
                    <a
                      href={so.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-medium text-heading transition-colors hover:bg-card-hover"
                    >
                      <BrandIcon name={so.icon} className="h-4 w-4" />
                      {so.label}
                    </a>
                  </li>
                ))}
            </ul>
          </Reveal>

          {/* Right: form */}
          <Reveal>
            <form noValidate onSubmit={onSubmit} className="glow-card space-y-5 p-6 md:p-8" aria-label="Contact form">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <Label htmlFor="contact-name">{f.nameLabel}</Label>
                  <Input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    placeholder={f.namePlaceholder}
                    className="mt-2"
                    value={values.name}
                    onChange={(e) => update('name', e.target.value)}
                    onBlur={() => onBlur('name')}
                    required
                    {...ariaFor('name')}
                  />
                  {fieldError('name')}
                </div>
                <div>
                  <Label htmlFor="contact-email">{f.emailLabel}</Label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder={f.emailPlaceholder}
                    className="mt-2"
                    value={values.email}
                    onChange={(e) => update('email', e.target.value)}
                    onBlur={() => onBlur('email')}
                    required
                    {...ariaFor('email')}
                  />
                  {fieldError('email')}
                </div>
              </div>
              <div>
                <Label htmlFor="contact-message">{f.messageLabel}</Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  placeholder={f.messagePlaceholder}
                  className="mt-2"
                  rows={6}
                  value={values.message}
                  onChange={(e) => update('message', e.target.value)}
                  onBlur={() => onBlur('message')}
                  required
                  {...ariaFor('message')}
                />
                {fieldError('message')}
              </div>
              <Button type="submit" size="lg" disabled={sending} className="w-full sm:w-auto">
                {sending ? f.sending : f.submit}
                <Send aria-hidden />
              </Button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
