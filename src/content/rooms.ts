// The rooms: one object per room type. A new room type is one more object
// here; it gets its own page at /rooms/<slug> and a card on /rooms.
// Prices are per person and night, with half board, in euros; the seasons
// they belong to are in stay.ts.
import type { ImageName } from './images'

export type Room = {
  slug: string
  name: string
  kicker: string
  summary: string
  description: string[]
  image: ImageName
  detailImage: ImageName
  size: string
  sleeps: string
  count: string
  view: string
  features: string[]
  prices: { summer: number; winter: number; peak: number }
}

export const roomsPage = {
  label: 'Rooms',
  title: 'Sixteen rooms, five kinds, no two quite alike',
  intro:
    'Every room is panelled in wood from the valley: stone pine, which smells of resin for years, or larch, which turns honey-coloured in the sun. No televisions; good beds, thick wool, and a window that is worth looking out of.',
  allIncludes: {
    title: 'In every room',
    items: [
      'Half board: breakfast until 10:30, a four-course dinner at 19:00',
      'The sauna hut and the reading room',
      'Walking poles, snowshoes and a rucksack to borrow',
      'The shuttle from Ferrin station, both ways',
    ],
  },
}

export const rooms: Room[] = [
  {
    slug: 'pine-room',
    name: 'Pine Room',
    kicker: 'Double · the classic',
    summary: 'Stone pine all round, a wide bed and a window onto the meadow and the valley.',
    description: [
      'Most of our rooms are Pine Rooms, and most of our guests come back to one. The walls and the bed are stone pine from the slopes above Ferrin, oiled, not varnished, so the room smells faintly of resin when you come in from the cold.',
      'The windows face south-west over the meadow and down the valley; on clear evenings the light goes orange on the far side first. A shower room with a heated floor, a desk for the postcard you will not write.',
    ],
    image: 'room-pine',
    detailImage: 'house-summer',
    size: '22 m²',
    sleeps: '2',
    count: '6 rooms',
    view: 'Meadow and valley',
    features: ['Double bed 180 × 200', 'Shower, heated floor', 'Desk and armchair', 'Balcony on the first floor'],
    prices: { summer: 148, winter: 162, peak: 189 },
  },
  {
    slug: 'larch-room',
    name: 'Larch Room',
    kicker: 'Double · with a window seat',
    summary: 'Warm larch, a deep window seat up the valley, and the morning sun first.',
    description: [
      'The Larch Rooms sit on the east side, where the sun comes over the shoulder of the Kargrat before seven. Each has a window seat as deep as a bench, with cushions and a blanket, for reading or for watching the weather arrive.',
      'Larch darkens as it ages; the oldest of these rooms, from 1962, is nearly amber. A bathroom with a rain shower and a window of its own.',
    ],
    image: 'room-larch',
    detailImage: 'breakfast',
    size: '24 m²',
    sleeps: '2',
    count: '4 rooms',
    view: 'Up the valley, east',
    features: ['Double bed 180 × 200 or two singles', 'Window seat', 'Rain shower, bathroom window', 'Morning sun'],
    prices: { summer: 158, winter: 172, peak: 199 },
  },
  {
    slug: 'ridge-suite',
    name: 'Ridge Suite',
    kicker: 'Suite · under the roof',
    summary: 'The whole gable end: a bath by the window, the ridge straight ahead.',
    description: [
      'There is one of these. It takes up the gable end of the top floor, under the old roof beams, and its tall window looks straight at the Kargrat ridge. The bath stands in front of that window. People ask for it for anniversaries, and for no reason at all.',
      'A sitting corner with a small stove, a separate shower room, and the quietest spot in the house: nobody walks above you.',
    ],
    image: 'room-ridge',
    detailImage: 'house-winter',
    size: '42 m²',
    sleeps: '2',
    count: '1 room',
    view: 'The ridge, north',
    features: ['Double bed 200 × 200', 'Freestanding bath at the window', 'Wood stove and sitting corner', 'Separate shower room'],
    prices: { summer: 218, winter: 236, peak: 268 },
  },
  {
    slug: 'family-loft',
    name: 'Family Loft',
    kicker: 'Family · two levels',
    summary: 'A room below for the grown-ups, a loft up the ladder for the children.',
    description: [
      'Downstairs a double bed and a sofa bed; up a sturdy ladder, a loft under the beams with two mattresses, a low window and a curtain to pull. Children tend to disappear up there and not come down.',
      'Next to the playroom and the boot room, so wet clothes and small boots stay out of the way. Cots and high chairs on request, no charge.',
    ],
    image: 'room-loft',
    detailImage: 'path',
    size: '38 m²',
    sleeps: '4–5',
    count: '3 rooms',
    view: 'Meadow and the playground',
    features: ['Double bed and sofa bed', 'Sleeping loft for two', 'Bath with shower', 'Next to the boot room'],
    prices: { summer: 132, winter: 144, peak: 168 },
  },
  {
    slug: 'hayloft-single',
    name: 'Hayloft Single',
    kicker: 'Single · for one',
    summary: 'A small room in the old hayloft, a round window, no single supplement.',
    description: [
      'When the barn became part of the house in 2019, the hayloft gave us two small rooms. The beams are the old ones, rough and dark; the round window was the hay door.',
      'Made for people travelling alone, priced for them too: there is no single supplement anywhere in the house, but these are the rooms we would choose.',
    ],
    image: 'room-hayloft',
    detailImage: 'stube',
    size: '14 m²',
    sleeps: '1',
    count: '2 rooms',
    view: 'Round window, west',
    features: ['Bed 120 × 200', 'Shower', 'Original 1920s beams', 'No single supplement'],
    prices: { summer: 138, winter: 150, peak: 172 },
  },
]

export const findRoom = (slug: string) => rooms.find((r) => r.slug === slug)
