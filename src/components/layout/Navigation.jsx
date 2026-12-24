import { primaryNavLinks } from '../../data/index.js'
import { handleAnchorClick } from '../../utils/scrollToSection.js'

export default function Navigation({ variant = 'desktop', activeSection = 'home', onNavigate }) {
  if (variant === 'mobile') {
    return (
      <nav aria-label="Mobile navigation">
        <ul className="nav-mobile__list">
          {primaryNavLinks.map((link) => {
            const isActive = activeSection === link.id
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(event) => handleAnchorClick(event, link.href, onNavigate)}
                  className={['nav-mobile__link', isActive ? 'nav-mobile__link--active' : '']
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
    )
  }

  return (
    <nav className="nav-desktop" aria-label="Primary navigation">
      <ul className="nav-desktop__list">
        {primaryNavLinks.map((link) => {
          const isActive = activeSection === link.id
          return (
            <li key={link.id}>
              <a
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={(event) => handleAnchorClick(event, link.href)}
                className={['nav-link', isActive ? 'nav-link--active' : '']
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
  )
}
