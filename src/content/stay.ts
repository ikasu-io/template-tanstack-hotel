// Plan your stay: seasons and prices, how to book, getting here, questions.

export const stay = {
  meta: {
    title: 'Prices, seasons and getting here — Berghaus Kargrat',
    description: 'Prices per person with half board, our two seasons, how to ask for dates, and how to get to the car-free Berghaus Kargrat by train and shuttle.',
  },
  label: 'Plan your stay',
  title: 'Prices, seasons and the way up',
  intro: 'What a stay costs, when we are open, how to ask for dates, and how you get here without a car.',

  seasons: [
    { key: 'summer', name: 'Summer', dates: '22 May – 18 October' },
    { key: 'winter', name: 'Winter', dates: '7 January – 6 February, 2 March – 6 April' },
    { key: 'peak', name: 'Christmas & February', dates: '18 December – 6 January, 7 February – 1 March' },
  ] as const,
  priceNote:
    'Per person and night in euros, half board included. Children under 6 stay free in their parents’ room; 6–14 pay half. Minimum stay three nights, seven over Christmas. Local tourist tax €3.20 per adult and night.',

  booking: {
    title: 'How to book',
    steps: [
      { title: 'Write to us', text: 'Your dates, how many of you, and which room you would like. The button below opens an email with everything to fill in.' },
      { title: 'We answer within a day', text: 'With what is free, a price for your exact stay, and anything we need to know.' },
      { title: 'Confirm, no deposit', text: 'Reply to say yes and the room is yours. You pay when you leave; cancel free of charge up to 14 days before.' },
    ],
  },

  arrival: {
    title: 'Getting here',
    items: [
      { title: 'By train', text: 'To Ferrin, the end of the valley line, hourly from the main line junction at Ilgen (38 minutes). Our shuttle meets every train from 14:00 to 19:00; tell us which one.' },
      { title: 'By car', text: 'Drive to Ferrin and leave the car at the covered car park by the station (€6 a day, two EV chargers). The last 2 km to the house are closed to traffic.' },
      { title: 'On foot', text: 'From Ferrin station up the forest track, about forty minutes and 300 metres of climb. Leave your luggage at the station kiosk; the shuttle brings it.' },
    ],
  },

  faq: {
    title: 'Questions we are asked',
    items: [
      { q: 'Can I bring my dog?', a: 'Yes, in the Larch Rooms and the Family Lofts, €15 a night including a bed and bowls. Not in the Stube at dinner, which the dogs usually forgive.' },
      { q: 'Is there Wi-Fi?', a: 'In the Stube, the reading room and on the terrace. Not in the rooms, on purpose. Mobile reception is good everywhere.' },
      { q: 'Do I need to be a mountaineer?', a: 'Not at all. Half our guests never go higher than the sauna hut. The walks on our valley page start easy.' },
      { q: 'What about allergies and diets?', a: 'Tell us when you book. The kitchen cooks vegetarian every night and handles gluten-free, lactose-free and vegan with a day’s notice.' },
      { q: 'Is the house accessible?', a: 'There is a lift to every floor and one Pine Room on the ground floor with a step-free shower. The shuttle has a ramp. The paths outside are gravel and steep in places.' },
      { q: 'Why are you closed in spring and autumn?', a: 'In April the snow turns to slush and the track to mud; in November the light goes. We use the time to repair, to rest, and to visit the people who sell us cheese.' },
    ],
  },
}
