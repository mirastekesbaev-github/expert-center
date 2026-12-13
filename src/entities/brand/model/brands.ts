import samsung from '../assets/samsung.svg'
import dyson from '../assets/dyson.svg'
import lg from '../assets/lg.svg'
import bosch from '../assets/bosch.svg'

export type Brand = { name: string; logo: string; width: number; height: number }

export const brands: readonly Brand[] = [
  { name: 'Samsung', logo: samsung, width: 157, height: 24 },
  { name: 'Dyson', logo: dyson, width: 112, height: 43 },
  { name: 'LG', logo: lg, width: 93, height: 43 },
  { name: 'Bosch', logo: bosch, width: 158, height: 38 },
]
