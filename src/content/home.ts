// The texts of the home page, section by section, top to bottom.
import type { ImageName } from './images'

export const home = {
  meta: {
    title: 'Berghaus Kargrat — a small mountain hotel at 1,640 m',
    description:
      'Sixteen rooms in larch and stone above Ferrin, half board from our own kitchen, hiking from the door in summer and ski touring in winter. Car-free, open twice a year.',
  },

  hero: {
    image: 'house-summer' as ImageName,
    eyebrow: 'Mountain hotel · Ferrintal',
    title: 'Above the valley,',
    titleAccent: 'below the ridge.',
    text: 'Sixteen rooms on a meadow shelf at 1,640 m. The last two kilometres are car-free; we fetch you from the station.',
    primary: 'See the rooms',
    secondary: 'Plan your stay',
  },

  facts: [
    { value: '1,640 m', label: 'above the sea' },
    { value: '16', label: 'rooms, no more' },
    { value: '0', label: 'cars at the door' },
    { value: '1962', label: 'first guests' },
  ],

  intro: {
    label: 'Welcome',
    text: 'Kargrat was built as a house for mountaineers, and it still keeps their hours: breakfast early, boots by the door, dinner at seven, and the light out when the ridge goes dark.',
    body: 'We are Mira and Jakob Oberwalder, the second generation up here. In 2019 we rebuilt the house in larch and stone from the valley, kept the old Stube, and stopped at sixteen rooms, because that is how many people one kitchen can cook for properly.',
  },

  rooms: {
    label: 'Rooms',
    title: 'Wood from the valley, wool from the farm below.',
    link: 'All five kinds of room',
    featured: ['pine-room', 'ridge-suite', 'family-loft'],
  },

  seasons: {
    label: 'Two seasons',
    title: 'Open twice a year, closed in between.',
    items: [
      {
        name: 'Summer',
        dates: '22 May – 18 October',
        image: 'ridge-hike' as ImageName,
        text: 'Hikes straight from the door: up to the ridge in two hours, across to the Ferrin lakes, or nowhere at all with a book on the meadow.',
      },
      {
        name: 'Winter',
        dates: '18 December – 6 April',
        image: 'ski-tour' as ImageName,
        text: 'Ski tours and snowshoe walks on untouched slopes, a 3 km toboggan run down to Ferrin, and the sauna hut when you come back in.',
      },
    ],
    link: 'What to do in the valley',
  },

  kitchen: {
    label: 'Kitchen',
    title: 'Four courses at seven, from within twenty kilometres.',
    text: 'Lene Brandstätter cooks what the valley has: trout from the Ferrinbach, lamb from the farm below, cheese from the alp across the stream, herbs from the slope behind the house. Half board is included in every stay; the menu changes every day.',
    image: 'dinner' as ImageName,
    link: 'The kitchen and the Stube',
  },

  quotes: [
    { text: 'We came for three nights and stayed for six. Nobody asked us to do anything, which was exactly right.', who: 'A couple from Hamburg, September' },
    { text: 'The children slept in the loft and woke us at six to go and see the cows. Best holiday we have had.', who: 'A family of four, July' },
    { text: 'Skinned up to the ridge before breakfast, sauna after, trout for dinner. I have no notes.', who: 'A guest on her own, February' },
  ],

  arrival: {
    label: 'Getting up here',
    title: 'Train to Ferrin, then our shuttle, then nothing.',
    text: 'The hotel is car-free. Park in Ferrin or come by train; our shuttle meets you at the station and drives the last 2 km up the forest track. Or walk: it takes about forty minutes, and we bring the luggage.',
    image: 'path' as ImageName,
    link: 'How to get here',
  },
}
