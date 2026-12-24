import { ArrowRight, CheckCircle2, Home, Sun, Wrench } from 'lucide-react'
import heroImage from '../../assets/images/hero-solar-installation.jpg'
import { Container } from '../layout/index.js'
import { PrimaryButton, SecondaryButton } from '../ui/index.js'

const HERO_HIGHLIGHTS = [
  { label: 'Residential, Commercial & Industrial', icon: Home, tone: 'orange' },
  { label: 'Solar Consultation & Installation', icon: Sun, tone: 'indigo' },
  { label: 'Maintenance & Support', icon: Wrench, tone: 'green' },
]

export default function HomeHero() {
  return (
    <section
      id="home"
      className="home-hero"
      aria-labelledby="home-hero-heading"
    >
      <Container width="wide" className="home-hero__inner">
        <div className="home-hero__grid">
          <div className="home-hero__content">
            <p className="home-hero__eyebrow">Solar Energy Solutions</p>

            <h1 id="home-hero-heading" className="home-hero__title">
              Powering a Brighter Future with{' '}
              <span className="home-hero__highlight">Solar Energy</span>
            </h1>

            <p className="home-hero__description">
              Reliable and sustainable solar solutions for homes, businesses and
              industries. From consultation and system design to installation and
              maintenance, we help bring clean energy within reach.
            </p>

            <div className="home-hero__actions">
              <PrimaryButton
                href="#solutions"
                size="lg"
                className="home-hero__btn home-hero__btn--primary"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight size={17} aria-hidden="true" />
              </PrimaryButton>
              <SecondaryButton
                href="#quote"
                size="lg"
                className="home-hero__btn home-hero__btn--indigo"
              >
                Get a Free Quote
              </SecondaryButton>
            </div>

            <ul className="home-hero__highlights" aria-label="Core solar capabilities">
              {HERO_HIGHLIGHTS.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.label} className="home-hero__highlight-item">
                    <CheckCircle2
                      size={17}
                      className="home-hero__highlight-icon"
                      aria-hidden="true"
                    />
                    <span
                      className={`home-hero__highlight-badge home-hero__highlight-badge--${item.tone}`}
                      aria-hidden="true"
                    >
                      <Icon size={18} strokeWidth={2} />
                    </span>
                    <span className="home-hero__highlight-text">{item.label}</span>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="home-hero__media">
            <figure className="home-hero__figure">
              <img
                src={heroImage}
                alt="Solar panels installed on a building rooftop under clear sunlight"
                className="home-hero__image"
                loading="eager"
                decoding="async"
              />
            </figure>
          </div>
        </div>
      </Container>
    </section>
  )
}
