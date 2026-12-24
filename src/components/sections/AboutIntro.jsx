import { ArrowRight, Building2, Home, Wrench } from 'lucide-react'
import aboutImage from '../../assets/images/about-solar-technician.jpg'
import { Container } from '../layout/index.js'
import { SecondaryButton } from '../ui/index.js'

const ABOUT_HIGHLIGHTS = [
  { label: 'Residential Solutions', icon: Home, tone: 'orange' },
  { label: 'Commercial & Industrial Solutions', icon: Building2, tone: 'indigo' },
  { label: 'Installation & Maintenance Support', icon: Wrench, tone: 'green' },
]

export default function AboutIntro() {
  return (
    <section id="about" className="about-intro" aria-labelledby="about-intro-heading">
      <Container width="wide">
        <div className="about-intro__grid">
          <div className="about-intro__media">
            <figure className="about-intro__figure">
              <img
                src={aboutImage}
                alt="Solar technician in a safety helmet and vest maintaining rooftop solar panels"
                className="about-intro__image"
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>

          <div className="about-intro__content">
            <p className="home-pill-eyebrow home-pill-eyebrow--indigo">
              About Shreshta Associates
            </p>

            <h2 id="about-intro-heading" className="about-intro__title">
              Committed to a More{' '}
              <span className="about-intro__accent">Sustainable Tomorrow</span>
            </h2>

            <p className="about-intro__lead">
              Shreshta Associates is a renewable energy company focused on delivering
              sustainable solar solutions for residential, commercial and industrial
              requirements.
            </p>

            <div className="about-intro__copy">
              <p>
                The company offers solar rooftop systems, solar water heaters, solar pump
                sets, solar street lights, solar fencing and consulting services, with a
                focus on quality, reliable installation and ongoing support.
              </p>
              <p>
                Our goal is to make clean energy more accessible while helping customers
                reduce their electricity costs and environmental impact.
              </p>
            </div>

            <ul className="about-intro__highlights" aria-label="Areas of focus">
              {ABOUT_HIGHLIGHTS.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.label} className="about-intro__highlight-item">
                    <span
                      className={`about-intro__highlight-icon about-intro__highlight-icon--${item.tone}`}
                      aria-hidden="true"
                    >
                      <Icon size={18} strokeWidth={2} />
                    </span>
                    <span className="about-intro__highlight-label">{item.label}</span>
                  </li>
                )
              })}
            </ul>

            <div className="about-intro__cta">
              <SecondaryButton href="#solutions" size="lg" className="about-intro__btn">
                <span>Learn More About Us</span>
                <ArrowRight size={17} aria-hidden="true" />
              </SecondaryButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
