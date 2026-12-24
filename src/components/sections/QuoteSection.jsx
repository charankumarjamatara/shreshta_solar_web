import { useEffect, useRef, useState } from 'react'
import { AlertCircle, ArrowRight, Info, Mail, Phone } from 'lucide-react'
import { company } from '../../data/index.js'
import { Container } from '../layout/index.js'
import { PrimaryButton } from '../ui/index.js'

const PROPERTY_TYPES = [
  'Residential',
  'Commercial',
  'Industrial',
  'Agricultural',
  'Other',
]

const SOLAR_REQUIREMENTS = [
  'Solar Rooftop',
  'Megawatt Project',
  'Solar Street Lights',
  'Solar Pump-Set',
  'Solar Fencing',
  'Solar Water Heaters',
  'Not Sure Yet',
]

const INITIAL_VALUES = {
  fullName: '',
  phone: '',
  email: '',
  location: '',
  propertyType: '',
  solarRequirement: '',
  message: '',
}

const INDIAN_PHONE_REGEX = /^(?:\+?91|0)?[6-9]\d{9}$/
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validateForm(values) {
  const errors = {}

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.'
  }

  const normalizedPhone = values.phone.replace(/[\s\-()]/g, '')
  if (!normalizedPhone) {
    errors.phone = 'Please enter your phone number.'
  } else if (!INDIAN_PHONE_REGEX.test(normalizedPhone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number (with or without +91).'
  }

  if (values.email.trim() && !EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.location.trim()) {
    errors.location = 'Please enter your location or city.'
  }

  if (!values.propertyType) {
    errors.propertyType = 'Please select a property type.'
  }

  if (!values.solarRequirement) {
    errors.solarRequirement = 'Please select a solar requirement.'
  }

  return errors
}

function buildMailtoUrl(values) {
  const subject = `Solar Consultation Enquiry — ${values.solarRequirement} (${values.location.trim()})`
  const lines = [
    `Hello ${company.brandName},`,
    '',
    'I would like to request a solar consultation with the following details:',
    '',
    `Full Name: ${values.fullName.trim()}`,
    `Phone Number: ${values.phone.trim()}`,
    `Email Address: ${values.email.trim() || 'Not provided'}`,
    `Location / City: ${values.location.trim()}`,
    `Property Type: ${values.propertyType}`,
    `Solar Requirement: ${values.solarRequirement}`,
    `Message: ${values.message.trim() || 'None'}`,
    '',
    'Thank you.',
  ]

  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
}

export default function QuoteSection() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [preparedMailto, setPreparedMailto] = useState('')
  const [isOpening, setIsOpening] = useState(false)
  const submittingRef = useRef(false)
  const cooldownRef = useRef(null)
  const fieldRefs = useRef({})

  useEffect(() => {
    return () => {
      if (cooldownRef.current) {
        window.clearTimeout(cooldownRef.current)
      }
    }
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setPreparedMailto('')

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (submittingRef.current) return

    const validationErrors = validateForm(values)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setPreparedMailto('')
      const firstInvalidField = Object.keys(validationErrors)[0]
      fieldRefs.current[firstInvalidField]?.focus()
      return
    }

    submittingRef.current = true
    setIsOpening(true)
    setErrors({})

    const mailtoUrl = buildMailtoUrl(values)
    setPreparedMailto(mailtoUrl)

    // Open visitor's configured email client transparently without logging or storing data
    const tempLink = document.createElement('a')
    tempLink.href = mailtoUrl
    tempLink.style.display = 'none'
    document.body.appendChild(tempLink)
    tempLink.click()
    document.body.removeChild(tempLink)

    cooldownRef.current = window.setTimeout(() => {
      submittingRef.current = false
      setIsOpening(false)
    }, 1500)
  }

  return (
    <section
      id="quote"
      className="home-quote"
      aria-labelledby="quote-heading"
    >
      <Container width="wide">
        <div className="home-quote__grid">
          <div className="home-quote__info">
            <p className="home-pill-eyebrow home-pill-eyebrow--orange">
              Request a Quote
            </p>
            <h2 id="quote-heading" className="home-quote__title">
              Get a Free{' '}
              <span className="home-heading-accent">Solar Consultation</span>
            </h2>
            <p className="home-quote__description">
              Share your property type, location and solar requirement below. We will
              prepare an email draft with your details addressed to our team so you can
              send your enquiry directly.
            </p>

            <div className="quote-direct">
              <p className="quote-direct__heading">Prefer to reach us directly?</p>
              <ul className="quote-direct__list">
                <li>
                  <a href={company.phoneHref} className="quote-direct__link">
                    <span className="quote-direct__icon" aria-hidden="true">
                      <Phone size={15} />
                    </span>
                    <span>{company.phone}</span>
                  </a>
                </li>
                <li>
                  <a href={company.emailHref} className="quote-direct__link">
                    <span className="quote-direct__icon" aria-hidden="true">
                      <Mail size={15} />
                    </span>
                    <span className="quote-direct__email">{company.email}</span>
                  </a>
                </li>
              </ul>
            </div>

            <p className="quote-privacy-note">
              <Info size={16} className="quote-privacy-note__icon" aria-hidden="true" />
              <span>
                This site does not store your personal enquiry details or send them
                automatically to a server. Submitting opens a pre-filled draft in your
                email application for you to review and send.
              </span>
            </p>
          </div>

          <div className="home-quote__form-card">
            <form className="quote-form" onSubmit={handleSubmit} noValidate>
              <p className="quote-form__legend">
                Fields marked <span className="quote-form__req" aria-hidden="true">*</span>{' '}
                are required.
              </p>

              <div className="quote-form__row">
                <div className="form-field">
                  <label htmlFor="quote-fullName" className="form-label">
                    Full Name <span className="quote-form__req" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={(el) => {
                      fieldRefs.current.fullName = el
                    }}
                    id="quote-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.fullName}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'quote-fullName-error' : undefined}
                    className={['form-control', errors.fullName ? 'form-control--error' : '']
                      .filter(Boolean)
                      .join(' ')}
                    placeholder="Enter your full name"
                  />
                  {errors.fullName && (
                    <p id="quote-fullName-error" className="form-error" role="alert">
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="quote-phone" className="form-label">
                    Phone Number <span className="quote-form__req" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={(el) => {
                      fieldRefs.current.phone = el
                    }}
                    id="quote-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    value={values.phone}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'quote-phone-error' : undefined}
                    className={['form-control', errors.phone ? 'form-control--error' : '']
                      .filter(Boolean)
                      .join(' ')}
                    placeholder="+91 9XXXXXXXXX"
                  />
                  {errors.phone && (
                    <p id="quote-phone-error" className="form-error" role="alert">
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="quote-form__row">
                <div className="form-field">
                  <label htmlFor="quote-email" className="form-label">
                    Email Address <span className="form-optional">(optional)</span>
                  </label>
                  <input
                    ref={(el) => {
                      fieldRefs.current.email = el
                    }}
                    id="quote-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'quote-email-error' : undefined}
                    className={['form-control', errors.email ? 'form-control--error' : '']
                      .filter(Boolean)
                      .join(' ')}
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p id="quote-email-error" className="form-error" role="alert">
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="quote-location" className="form-label">
                    Location / City <span className="quote-form__req" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={(el) => {
                      fieldRefs.current.location = el
                    }}
                    id="quote-location"
                    name="location"
                    type="text"
                    autoComplete="address-level2"
                    required
                    value={values.location}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.location)}
                    aria-describedby={errors.location ? 'quote-location-error' : undefined}
                    className={['form-control', errors.location ? 'form-control--error' : '']
                      .filter(Boolean)
                      .join(' ')}
                    placeholder="e.g. Rajamahendravaram"
                  />
                  {errors.location && (
                    <p id="quote-location-error" className="form-error" role="alert">
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{errors.location}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="quote-form__row">
                <div className="form-field">
                  <label htmlFor="quote-propertyType" className="form-label">
                    Property Type <span className="quote-form__req" aria-hidden="true">*</span>
                  </label>
                  <select
                    ref={(el) => {
                      fieldRefs.current.propertyType = el
                    }}
                    id="quote-propertyType"
                    name="propertyType"
                    required
                    value={values.propertyType}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.propertyType)}
                    aria-describedby={
                      errors.propertyType ? 'quote-propertyType-error' : undefined
                    }
                    className={['form-control', errors.propertyType ? 'form-control--error' : '']
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <option value="">Select property type</option>
                    {PROPERTY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.propertyType && (
                    <p id="quote-propertyType-error" className="form-error" role="alert">
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{errors.propertyType}</span>
                    </p>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="quote-solarRequirement" className="form-label">
                    Solar Requirement{' '}
                    <span className="quote-form__req" aria-hidden="true">*</span>
                  </label>
                  <select
                    ref={(el) => {
                      fieldRefs.current.solarRequirement = el
                    }}
                    id="quote-solarRequirement"
                    name="solarRequirement"
                    required
                    value={values.solarRequirement}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.solarRequirement)}
                    aria-describedby={
                      errors.solarRequirement ? 'quote-solarRequirement-error' : undefined
                    }
                    className={[
                      'form-control',
                      errors.solarRequirement ? 'form-control--error' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    <option value="">Select solar requirement</option>
                    {SOLAR_REQUIREMENTS.map((req) => (
                      <option key={req} value={req}>
                        {req}
                      </option>
                    ))}
                  </select>
                  {errors.solarRequirement && (
                    <p id="quote-solarRequirement-error" className="form-error" role="alert">
                      <AlertCircle size={14} aria-hidden="true" />
                      <span>{errors.solarRequirement}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="quote-message" className="form-label">
                  Message <span className="form-optional">(optional)</span>
                </label>
                <textarea
                  id="quote-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={handleChange}
                  className="form-control form-control--textarea"
                  placeholder="Share any helpful details about your roof, site or electricity usage"
                />
              </div>

              <div className="quote-form__actions">
                <PrimaryButton
                  type="submit"
                  size="lg"
                  fullWidth
                  disabled={isOpening}
                  className="quote-form__submit"
                >
                  <span>{isOpening ? 'Preparing Email Draft…' : 'Submit Enquiry'}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </PrimaryButton>
              </div>

              {preparedMailto && (
                <div className="quote-handoff" role="status" aria-live="polite">
                  <p className="quote-handoff__title">
                    Email draft prepared — please send it to complete your enquiry
                  </p>
                  <p className="quote-handoff__text">
                    Your email application should open with your details addressed to{' '}
                    <strong>{company.email}</strong>. This website has not transmitted your
                    enquiry yet — please press <strong>Send</strong> inside your email app.
                  </p>
                  <p className="quote-handoff__fallback">
                    No email app configured?{' '}
                    <a href={preparedMailto} className="quote-handoff__link">
                      Open draft again
                    </a>
                    , email{' '}
                    <a href={company.emailHref} className="quote-handoff__link break-all">
                      {company.email}
                    </a>
                    , or call{' '}
                    <a href={company.phoneHref} className="quote-handoff__link">
                      {company.phone}
                    </a>
                    .
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </Container>
    </section>
  )
}
