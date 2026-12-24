import { solarSolutions } from '../../data/index.js'
import { Container } from '../layout/index.js'
import { SolutionCard } from '../cards/index.js'
import { AutoCarousel } from '../ui/index.js'

export default function SolarSolutions() {
  return (
    <section
      id="solutions"
      className="home-solutions"
      aria-labelledby="solutions-heading"
    >
      <Container width="wide">
        <header className="home-section-header">
          <p className="home-pill-eyebrow home-pill-eyebrow--orange">
            Our Solutions
          </p>
          <h2 id="solutions-heading" className="home-section-header__title">
            Complete Solar Solutions for Every Need
          </h2>
          <p className="home-section-header__description">
            Explore our range of solar energy solutions designed for residential,
            commercial and industrial applications.
          </p>
        </header>

        <AutoCarousel
          items={solarSolutions}
          getKey={(solution) => solution.slug}
          ariaLabel="Solar solutions carousel"
          className="solutions-carousel"
          speed={42}
          direction="left"
          renderItem={(solution, { isClone }) => (
            <SolutionCard
              title={solution.title}
              summary={solution.summary}
              image={solution.image}
              imageAlt={solution.imageAlt}
              icon={solution.icon}
              href="#quote"
              isClone={isClone}
            />
          )}
        />
      </Container>
    </section>
  )
}
