import solarRooftopImg from '../assets/images/solution-solar-rooftop.jpg'
import megawattProjectImg from '../assets/images/solution-megawatt-project.jpg'
import solarStreetLightsImg from '../assets/images/solution-solar-street-lights.jpg'
import solarPumpSetImg from '../assets/images/solution-solar-pump-set.jpg'
import solarFencingImg from '../assets/images/solution-solar-fencing.jpg'
import solarWaterHeatersImg from '../assets/images/solution-solar-water-heaters.jpg'

/**
 * Six solar solution categories preserved from Reference 3 (existing website).
 * Existing placeholder medical text was replaced with concise, factual
 * category-level descriptions (no invented specs, pricing, or subsidies).
 * Images are illustrative photographs pending client-supplied project photos.
 */
export const solarSolutions = [
  {
    slug: 'solar-rooftop',
    title: 'Solar Rooftop',
    summary:
      'Rooftop solar panel systems designed to generate clean electricity for residential, commercial and industrial buildings.',
    image: solarRooftopImg,
    imageAlt: 'Residential house rooftop fitted with solar panels under sunlight (illustrative photograph)',
    icon: 'home',
  },
  {
    slug: 'megawatt-project',
    title: 'Megawatt Project',
    summary:
      'Large-scale ground-mounted solar power installations planned for high-capacity commercial and industrial energy needs.',
    image: megawattProjectImg,
    imageAlt: 'Large-scale ground-mounted solar power plant array under clear sky (illustrative photograph)',
    icon: 'factory',
  },
  {
    slug: 'solar-street-lights',
    title: 'Solar Street Lights',
    summary:
      'Standalone solar-powered outdoor lighting solutions suited for roads, campuses, layouts and community spaces.',
    image: solarStreetLightsImg,
    imageAlt: 'Standalone solar-powered street lights installed along a building courtyard (illustrative photograph)',
    icon: 'sun',
  },
  {
    slug: 'solar-pump-set',
    title: 'Solar Pump-Set',
    summary:
      'Solar-powered water pumping systems designed to support agricultural irrigation and rural water supply requirements.',
    image: solarPumpSetImg,
    imageAlt: 'Solar panel array powering an agricultural irrigation water line in a green field (illustrative photograph)',
    icon: 'droplets',
  },
  {
    slug: 'solar-fencing',
    title: 'Solar Fencing',
    summary:
      'Solar-energized perimeter fencing systems built to help protect agricultural land, properties and industrial boundaries.',
    image: solarFencingImg,
    imageAlt: 'Solar panel energizer mounted on a wire perimeter electric fence (illustrative photograph)',
    icon: 'shield',
  },
  {
    slug: 'solar-water-heaters',
    title: 'Solar Water Heaters',
    summary:
      'Solar thermal water heating systems that use natural sunlight to provide hot water for homes and commercial facilities.',
    image: solarWaterHeatersImg,
    imageAlt: 'Evacuated-tube solar water heater installed outdoors beside a modern building (illustrative photograph)',
    icon: 'flame',
  },
]
