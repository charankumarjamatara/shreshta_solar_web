import megawattProjectImg from '../assets/images/solution-megawatt-project.jpg'
import solarRooftopImg from '../assets/images/solution-solar-rooftop.jpg'
import solarStreetLightsImg from '../assets/images/solution-solar-street-lights.jpg'
import solarPumpSetImg from '../assets/images/solution-solar-pump-set.jpg'
import solarFencingImg from '../assets/images/solution-solar-fencing.jpg'
import solarWaterHeatersImg from '../assets/images/solution-solar-water-heaters.jpg'

/**
 * Illustrative gallery items representing general solar energy applications.
 * These are NOT completed Shreshta Associates projects — replace with verified
 * client project photography, locations, and details when supplied.
 */
export const galleryItems = [
  {
    id: 'large-scale-solar',
    category: 'Large-Scale Solar',
    caption: 'Ground-mounted photovoltaic array illustrating utility-scale solar power generation.',
    image: megawattProjectImg,
    imageAlt:
      'Rows of ground-mounted solar panels at a large solar power station under clear sky (illustrative photograph)',
    layout: 'wide',
  },
  {
    id: 'rooftop-solar',
    category: 'Rooftop Solar',
    caption: 'Roof-integrated solar panels installed on a modern pitched residential roof.',
    image: solarRooftopImg,
    imageAlt:
      'Residential house with dark blue roof-integrated solar panels surrounded by greenery (illustrative photograph)',
    layout: 'standard',
  },
  {
    id: 'solar-street-lighting',
    category: 'Solar Street Lighting',
    caption: 'Standalone pole-mounted solar lights designed for outdoor and campus illumination.',
    image: solarStreetLightsImg,
    imageAlt:
      'Two standalone black solar street light poles beside a courtyard building (illustrative photograph)',
    layout: 'standard',
  },
  {
    id: 'solar-water-pumping',
    category: 'Solar Water Pumping',
    caption: 'Solar panel array supplying power to an agricultural irrigation water line.',
    image: solarPumpSetImg,
    imageAlt:
      'Solar panels positioned beside an orange irrigation pipe in a green agricultural field (illustrative photograph)',
    layout: 'wide',
  },
  {
    id: 'solar-fencing',
    category: 'Solar Fencing',
    caption: 'Compact solar panel energizer mounted on a wire perimeter electric fence.',
    image: solarFencingImg,
    imageAlt:
      'Small solar panel unit powering a wire perimeter electric fence across open land (illustrative photograph)',
    layout: 'wide',
  },
  {
    id: 'solar-water-heating',
    category: 'Solar Water Heating',
    caption: 'Outdoor evacuated-tube solar thermal collector used for hot-water supply.',
    image: solarWaterHeatersImg,
    imageAlt:
      'Evacuated-tube solar water heater positioned outdoors beside a modern A-frame building (illustrative photograph)',
    layout: 'standard',
  },
]
