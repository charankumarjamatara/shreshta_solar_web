import {
  ArrowUp,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from 'lucide-react'
import logoImg from '../../assets/logos/shreshta-associates-logo.jpg'
import { company, footerQuickLinks } from '../../data/index.js'
import { handleAnchorClick, scrollToSection } from '../../utils/scrollToSection.js'
import Container from './Container.jsx'

const SOCIAL_ICON_MAP = {
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
  linkedin: Linkedin,
}

export default function Footer({ activeSection = 'home' }) {
  const currentYear = new Date().getFullYear()
  const hasVerifiedSocials = company.socialLinks.some((social) => Boolean(social.url))

  const handleBackToTop = () => {
    scrollToSection('home')
  }

  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <Container width="wide">
          <div className="site-footer__grid">
            {/* Column 1: Company Identity */}
            <div className="site-footer__col site-footer__col--identity">
              <a
                href="#home"
                className="site-footer__logo-plate"
                aria-label={`${company.brandName} — Back to top`}
                onClick={(event) => handleAnchorClick(event, '#home')}
              >
                <img
                  src={logoImg}
                  alt={`${company.brandName} logo`}
                  className="site-footer__logo"
                />
              </a>
              <p className="site-footer__tagline">{company.tagline}</p>
              <p className="site-footer__description">{company.overview}</p>
            </div>

            {/* Column 2: Our Offices */}
            <div className="site-footer__col">
              <h2 className="site-footer__heading">Our Offices</h2>
              <ul className="site-footer__offices">
                {company.branches.map((branch) => (
                  <li key={branch.id} className="site-footer__office">
                    <MapPin size={15} className="site-footer__office-icon" aria-hidden="true" />
                    <div className="site-footer__office-content">
                      <span className="site-footer__office-label">{branch.label}</span>
                      <span className="site-footer__office-address">{branch.address}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Quick Links */}
            <div className="site-footer__col">
              <h2 className="site-footer__heading">Quick Links</h2>
              <nav aria-label="Footer quick links">
                <ul className="site-footer__list">
                  {footerQuickLinks.map((link) => {
                    const isActive = activeSection === link.id
                    return (
                      <li key={link.id}>
                        <a
                          href={link.href}
                          aria-current={isActive ? 'location' : undefined}
                          onClick={(event) => handleAnchorClick(event, link.href)}
                          className={[
                            'site-footer__link',
                            isActive ? 'site-footer__link--active' : '',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                        >
                          {link.label}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </nav>
            </div>

            {/* Column 4: Connect With Us */}
            <div className="site-footer__col">
              <h2 className="site-footer__heading">Connect With Us</h2>
              <ul className="site-footer__contacts">
                <li>
                  <a href={company.phoneHref} className="site-footer__contact-link">
                    <span className="site-footer__contact-icon" aria-hidden="true">
                      <Phone size={15} />
                    </span>
                    <span>{company.phone}</span>
                  </a>
                </li>
                <li>
                  <a href={company.emailHref} className="site-footer__contact-link">
                    <span className="site-footer__contact-icon" aria-hidden="true">
                      <Mail size={15} />
                    </span>
                    <span className="site-footer__email">{company.email}</span>
                  </a>
                </li>
              </ul>

              <div className="site-footer__socials-block">
                <p className="site-footer__socials-label">Follow Us</p>
                <ul className="site-footer__socials" aria-label="Social media channels">
                  {company.socialLinks.map((social) => {
                    const Icon = SOCIAL_ICON_MAP[social.id]
                    if (!Icon) return null

                    if (social.url) {
                      return (
                        <li key={social.id}>
                          <a
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="site-footer__social-btn"
                            aria-label={`Follow ${company.brandName} on ${social.label}`}
                          >
                            <Icon size={17} aria-hidden="true" />
                          </a>
                        </li>
                      )
                    }

                    return (
                      <li key={social.id}>
                        <span
                          className="site-footer__social-btn site-footer__social-btn--pending"
                          aria-disabled="true"
                          title={`${social.label} link pending client verification`}
                          aria-label={`${social.label} (link pending verification)`}
                        >
                          <Icon size={17} aria-hidden="true" />
                        </span>
                      </li>
                    )
                  })}
                </ul>
                {!hasVerifiedSocials && (
                  <p className="site-footer__socials-note">
                    Social profile links pending client verification.
                  </p>
                )}
              </div>
            </div>
          </div>
        </Container>
      </div>

      <div className="site-footer__bottom">
        <Container width="wide">
          <div className="site-footer__bottom-inner">
            <p className="site-footer__copyright">
              © {currentYear} {company.brandName}. All rights reserved.
            </p>
            <button
              type="button"
              onClick={handleBackToTop}
              className="site-footer__top-btn"
            >
              <span>Back to Top</span>
              <ArrowUp size={15} aria-hidden="true" />
            </button>
          </div>
        </Container>
      </div>
    </footer>
  )
}
