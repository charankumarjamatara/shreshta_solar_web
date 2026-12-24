import { trackedSectionIds } from '../../data/index.js'
import { useActiveSection } from '../../hooks/useActiveSection.js'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

export default function SiteLayout({ children }) {
  const activeSection = useActiveSection(trackedSectionIds, 'home')

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header activeSection={activeSection} />
      <main id="main-content" className="site-main">
        {children}
      </main>
      <Footer activeSection={activeSection} />
    </>
  )
}
