// Every photo on the site, by name. Content files refer to these names
// ("image: 'stube'"); the alt text sits next to the file here, so a new
// photo is one line. Files live in src/assets/.
import houseSummer from '@/assets/house-summer.webp'
import houseWinter from '@/assets/house-winter.webp'
import roomPine from '@/assets/room-pine.webp'
import roomLarch from '@/assets/room-larch.webp'
import roomRidge from '@/assets/room-ridge.webp'
import roomLoft from '@/assets/room-loft.webp'
import roomHayloft from '@/assets/room-hayloft.webp'
import stube from '@/assets/stube.webp'
import dinner from '@/assets/dinner.webp'
import breakfast from '@/assets/breakfast.webp'
import ridgeHike from '@/assets/ridge-hike.webp'
import skiTour from '@/assets/ski-tour.webp'
import sauna from '@/assets/sauna.webp'
import path from '@/assets/path.webp'

export const images = {
  'house-summer': { src: houseSummer, width: 1600, height: 1000, alt: 'The Berghaus, a long larch-clad house on a meadow shelf below a grey limestone ridge, in early morning light' },
  'house-winter': { src: houseWinter, width: 1600, height: 1067, alt: 'The house in deep snow at dusk, its windows lit, the ridge pink above it' },
  'room-pine': { src: roomPine, width: 1600, height: 1067, alt: 'A double room panelled in pale stone pine, a wool blanket on the bed and a window onto the meadow' },
  'room-larch': { src: roomLarch, width: 1600, height: 1067, alt: 'A larch-wood room with a deep window seat looking up the valley' },
  'room-ridge': { src: roomRidge, width: 1600, height: 1067, alt: 'The suite under the roof, a freestanding tub by a tall window facing the ridge' },
  'room-loft': { src: roomLoft, width: 1600, height: 1067, alt: 'A family room with a ladder up to a sleeping loft under the roof beams' },
  'room-hayloft': { src: roomHayloft, width: 1600, height: 1067, alt: 'A small single room in the old hayloft, rough beams and a narrow bed under a round window' },
  stube: { src: stube, width: 1600, height: 1067, alt: 'The Stube: a low wood-panelled dining room with a green tiled stove and set tables' },
  dinner: { src: dinner, width: 1280, height: 1600, alt: 'A plate of trout with brown butter and wild herbs on a dark wooden table' },
  breakfast: { src: breakfast, width: 1600, height: 1067, alt: 'Breakfast on the terrace: bread, butter, mountain cheese and coffee in the morning sun' },
  'ridge-hike': { src: ridgeHike, width: 1600, height: 900, alt: 'A hiker seen from behind on a narrow path along the grassy ridge, the valley far below' },
  'ski-tour': { src: skiTour, width: 1600, height: 1067, alt: 'Ski tracks climbing a smooth snow slope towards the ridge in morning light' },
  sauna: { src: sauna, width: 1280, height: 1600, alt: 'A small wooden sauna hut at the edge of the meadow, steam rising into cold air' },
  path: { src: path, width: 1600, height: 1067, alt: 'The car-free gravel track to the house winding through larches' },
} as const

export type ImageName = keyof typeof images
