import {
  AboutIntro,
  Collaborations,
  HomeHero,
  ProjectsGallery,
  QuoteSection,
  Services,
  SolarSolutions,
  WhyChooseUs,
} from '../components/sections/index.js'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Collaborations />
      <AboutIntro />
      <SolarSolutions />
      <Services />
      <WhyChooseUs />
      <ProjectsGallery />
      <QuoteSection />
    </>
  )
}
