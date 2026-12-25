import { collaborations } from '../../data/index.js'
import { Container } from '../layout/index.js'
import { AutoCarousel } from '../ui/index.js'

export default function Collaborations() {
  return (
    <section
      id="collaborations"
      className="home-collaborations"
      aria-labelledby="collaborations-heading"
    >
      <Container width="wide">
        <div className="home-collaborations__bar">
          <h2
            id="collaborations-heading"
            className="home-collaborations__label"
          >
            Brands Associated with Our Solutions
          </h2>
        </div>

        <AutoCarousel
          items={collaborations}
          getKey={(brand) => brand.id}
          ariaLabel="Brands associated with our solutions carousel"
          listLabel="Solar industry brand names"
          asList
          className="collaborations-carousel"
          speed={51}
          direction="left"
          renderItem={(brand, { isClone }) => (
            <div className="brand-tile">
              {brand.logo ? (
                <img
                  src={brand.logo}
                  alt={isClone ? '' : brand.logoAlt || brand.name}
                  className={`brand-tile__logo brand-tile__logo--${brand.id}`}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                />
              ) : (
                <span className="brand-tile__name">{brand.name}</span>
              )}
            </div>
          )}
        />

        <p className="home-collaborations__note">
          All brand names and trademarks belong to their respective owners. Inclusion
          here reflects references from the existing website and does not indicate an
          authorized dealership, certified partnership or exclusive endorsement unless
          confirmed by the client.
        </p>
      </Container>
    </section>
  )
}
