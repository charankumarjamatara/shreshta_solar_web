import { services } from '../../data/index.js'
import { Container } from '../layout/index.js'
import { ServiceCard } from '../cards/index.js'

export default function Services() {
  return (
    <section
      id="services"
      className="home-services"
      aria-labelledby="services-heading"
    >
      <Container width="wide">
        <header className="home-section-header">
          <p className="home-pill-eyebrow home-pill-eyebrow--orange">
            Our Services
          </p>
          <h2 id="services-heading" className="home-section-header__title">
            Support Throughout Your Solar Journey
          </h2>
          <p className="home-section-header__description">
            From initial planning to installation and ongoing support, we help
            customers make the most of their solar energy systems.
          </p>
        </header>

        <ol className="home-services__journey" aria-label="Solar service journey">
          {services.map((service) => (
            <li key={service.slug} className="home-services__stage">
              <ServiceCard
                step={service.step}
                title={service.title}
                summary={service.summary}
                icon={service.icon}
                accent={service.accent}
                href="#quote"
              />
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
