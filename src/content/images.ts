// Every photo on the site, by name, with its alt text. Content files refer
// to these names ("image: 'stube'"). A new photo: put the JPEG in
// src/assets/ and add one line here. The build turns each into WebP in
// four widths, and the browser picks the one that fits the screen.

type Picture = { sources: Record<string, string>; img: { src: string; w: number; h: number } }

const files = import.meta.glob<Picture>('../assets/*.jpg', {
  query: { w: '480;768;1024;1600', format: 'webp', quality: '70', as: 'picture' },
  import: 'default',
  eager: true,
})

const photo = (file: string, alt: string) => {
  const picture = files[`../assets/${file}`]
  if (!picture) throw new Error(`No photo src/assets/${file}`)
  return { ...picture, alt }
}

export const images = {
  'house-summer': photo('house-summer.jpg', 'The Berghaus, a long larch-clad house on a meadow shelf below a grey limestone ridge, in early morning light'),
  'house-winter': photo('house-winter.jpg', 'The house in deep snow at dusk, its windows lit, the ridge pink above it'),
  'room-pine': photo('room-pine.jpg', 'A double room panelled in pale stone pine, a wool blanket on the bed and a window onto the meadow'),
  'room-larch': photo('room-larch.jpg', 'A larch-wood room with a deep window seat looking up the valley'),
  'room-ridge': photo('room-ridge.jpg', 'The suite under the roof, a freestanding tub by a tall window facing the ridge'),
  'room-loft': photo('room-loft.jpg', 'A family room with a ladder up to a sleeping loft under the roof'),
  'room-hayloft': photo('room-hayloft.jpg', 'A small single room in the old hayloft, rough beams and a bed under a round window'),
  stube: photo('stube.jpg', 'The Stube: a low wood-panelled dining room with a green tiled stove and set tables'),
  dinner: photo('dinner.jpg', 'Trout with brown butter, thyme and small potatoes on a dark wooden board, a glass of white wine'),
  breakfast: photo('breakfast.jpg', 'Breakfast on the terrace: rye bread, butter, mountain cheese and coffee, the mountains behind'),
  'ridge-hike': photo('ridge-hike.jpg', 'A hiker seen from behind on a narrow path along the grassy ridge, the valley far below'),
  'ski-tour': photo('ski-tour.jpg', 'Ski tracks zigzagging up a smooth snow slope towards the ridge in morning light'),
  sauna: photo('sauna.jpg', 'A small wooden sauna hut in the snow at dusk, steam rising, a water trough outside'),
  path: photo('path.jpg', 'The car-free gravel track to the house winding through golden autumn larches'),
}

export type ImageName = keyof typeof images
