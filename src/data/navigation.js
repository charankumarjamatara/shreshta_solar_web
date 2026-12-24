/**
 * Single-page section registry & anchor navigation configuration.
 * Future section IDs are defined centrally so upcoming phases stay consistent.
 */

export const sectionIds = {
  home: 'home',
  about: 'about',
  solutions: 'solutions',
  services: 'services',
  whyUs: 'why-us',
  projects: 'projects',
  collaborations: 'collaborations',
  quote: 'quote',
}

export const trackedSectionIds = [
  sectionIds.home,
  sectionIds.collaborations,
  sectionIds.about,
  sectionIds.solutions,
  sectionIds.services,
  sectionIds.whyUs,
  sectionIds.projects,
  sectionIds.quote,
]

export const primaryNavLinks = [
  { id: sectionIds.home, label: 'Home', href: `#${sectionIds.home}` },
  { id: sectionIds.collaborations, label: 'Collaborations', href: `#${sectionIds.collaborations}` },
  { id: sectionIds.about, label: 'About Us', href: `#${sectionIds.about}` },
  { id: sectionIds.solutions, label: 'Solar Solutions', href: `#${sectionIds.solutions}` },
  { id: sectionIds.services, label: 'Services', href: `#${sectionIds.services}` },
  { id: sectionIds.projects, label: 'Projects', href: `#${sectionIds.projects}` },
]

export const quoteLink = {
  id: sectionIds.quote,
  label: 'Get a Free Quote',
  href: `#${sectionIds.quote}`,
}

export const footerQuickLinks = [
  ...primaryNavLinks,
  quoteLink,
]
