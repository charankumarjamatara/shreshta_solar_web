import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Mail, Menu, Phone, X } from 'lucide-react'
import logoImg from '../../assets/logos/shreshta-associates-logo.jpg'
import { company, quoteLink } from '../../data/index.js'
import { handleAnchorClick } from '../../utils/scrollToSection.js'
import Navigation from './Navigation.jsx'
import { PrimaryButton } from '../ui/index.js'

export default function Header({ activeSection = 'home' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const toggleBtnRef = useRef(null)
  const closeBtnRef = useRef(null)

  // Track subtle scroll elevation for sticky header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close drawer automatically if resized up to desktop breakpoint
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const handleChange = (event) => {
      if (event.matches) {
        setMenuOpen(false)
      }
    }

    mq.addEventListener('change', handleChange)
    return () => mq.removeEventListener('change', handleChange)
  }, [])

  // Lock body scroll, handle Escape key, and manage focus while drawer is open
  useEffect(() => {
    if (!menuOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus()
    })

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleBtnRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.cancelAnimationFrame(focusTimer)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  const closeMenu = () => {
    setMenuOpen(false)
    toggleBtnRef.current?.focus()
  }

  return (
    <>
      <header
        className={['site-header', isScrolled ? 'site-header--scrolled' : '']
          .filter(Boolean)
          .join(' ')}
      >
        <div className="site-header__shell">
          <div className="site-header__bar">
            <a
              href="#home"
              className="site-header__brand"
              aria-label={`${company.brandName} — Back to top`}
              onClick={(event) => handleAnchorClick(event, '#home')}
            >
              <img
                src={logoImg}
                alt={`${company.brandName} logo`}
                className="site-header__logo"
              />
            </a>

            <Navigation variant="desktop" activeSection={activeSection} />

            <div className="site-header__actions">
              <PrimaryButton
                href={quoteLink.href}
                aria-current={activeSection === quoteLink.id ? 'location' : undefined}
                className={[
                  'site-header__cta',
                  activeSection === quoteLink.id ? 'site-header__cta--active' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <span>{quoteLink.label}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </PrimaryButton>
            </div>

            <button
              ref={toggleBtnRef}
              type="button"
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? (
                <X size={21} strokeWidth={2} aria-hidden="true" />
              ) : (
                <Menu size={21} strokeWidth={2} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="nav-drawer-overlay"
          onClick={closeMenu}
          aria-hidden="false"
        >
          <div
            id="mobile-nav-drawer"
            className="nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="nav-drawer__header">
              <a
                href="#home"
                className="site-header__brand"
                aria-label={`${company.brandName} — Back to top`}
                onClick={(event) =>
                  handleAnchorClick(event, '#home', () => setMenuOpen(false))
                }
              >
                <img
                  src={logoImg}
                  alt={`${company.brandName} logo`}
                  className="nav-drawer__logo"
                />
              </a>
              <button
                ref={closeBtnRef}
                type="button"
                className="nav-toggle"
                aria-label="Close navigation menu"
                onClick={closeMenu}
              >
                <X size={22} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <div className="nav-drawer__body">
              <Navigation
                variant="mobile"
                activeSection={activeSection}
                onNavigate={() => setMenuOpen(false)}
              />

              <div className="nav-drawer__cta">
                <PrimaryButton
                  href={quoteLink.href}
                  fullWidth
                  size="lg"
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{quoteLink.label}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </PrimaryButton>
              </div>
            </div>

            <div className="nav-drawer__footer">
              <a href={company.phoneHref} className="nav-drawer__contact">
                <Phone size={16} aria-hidden="true" />
                <span>{company.phone}</span>
              </a>
              <a href={company.emailHref} className="nav-drawer__contact">
                <Mail size={16} aria-hidden="true" />
                <span className="break-all">{company.email}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
