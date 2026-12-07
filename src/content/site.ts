// Name, contact details, navigation and footer: everything the header and
// footer of every page show. Change the hotel's facts here, once.

export const site = {
  name: 'Berghaus Kargrat',
  shortName: 'Kargrat',
  tagline: 'Sixteen rooms, one ridge, and nothing on the timetable.',
  description:
    'A small mountain hotel at 1,640 m above Ferrin, in the Ferrintal: sixteen rooms in larch and stone, half board from our own kitchen, hiking from the door in summer and ski touring in winter.',
  url: 'https://kargrat.example',
  altitude: '1,640 m',
  coordinates: '47°02′ N · 11°18′ E',
  email: 'stay@kargrat.example',
  address: ['Berghaus Kargrat', 'Kargratweg 12', 'Ferrin im Ferrintal'],
  hosts: 'Mira and Jakob Oberwalder',
  reception: 'Reception 7:30–21:00 · we answer emails within a day',

  nav: [
    { to: '/rooms', label: 'Rooms' },
    { to: '/kitchen', label: 'Kitchen' },
    { to: '/valley', label: 'The valley' },
    { to: '/stay', label: 'Plan your stay' },
  ],
  bookLabel: 'Ask for dates',

  footer: {
    cta: 'The ridge is still there tomorrow. Ask us for your dates.',
    seasons: 'Open 22 May – 18 October and 18 December – 6 April',
    columns: [
      {
        title: 'Stay',
        links: [
          { to: '/rooms', label: 'Rooms' },
          { to: '/stay', label: 'Prices & seasons' },
          { to: '/stay', label: 'Getting here' },
        ],
      },
      {
        title: 'Up here',
        links: [
          { to: '/kitchen', label: 'Kitchen & Stube' },
          { to: '/valley', label: 'Summer & winter' },
        ],
      },
    ],
    notice:
      'Berghaus Kargrat is a fictional hotel: Ferrin, the Ferrintal and everyone named here are made up. This site, its texts and its images were generated with AI and are maintained with',
  },
} as const

// The page for addresses that don't exist (and 404.html).
export const notFoundText = {
  title: 'This path ends in the scree.',
  text: 'The page you were looking for is not here. The way back down is easy.',
  button: 'Back to the house',
}

// The same ask-for-dates email everywhere: subject and a short form to fill in.
export const enquiryHref = (room?: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(
    room ? `Dates for the ${room}` : 'Dates at Berghaus Kargrat',
  )}&body=${encodeURIComponent('Arrival:\nDeparture:\nGuests (adults / children and ages):\nRoom:\nAnything we should know:\n')}`
