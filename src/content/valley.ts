// The valley page: what to do in summer and in winter, from the door.
import type { ImageName } from './images'

export type Outing = {
  name: string
  time: string
  ascent: string
  level: 'easy' | 'moderate' | 'demanding'
  text: string
}

export const valley = {
  meta: {
    title: 'The Ferrintal in summer and winter — Berghaus Kargrat',
    description: 'Hikes, ski tours, snowshoe walks and a 3 km toboggan run, all starting at the door of Berghaus Kargrat.',
  },
  label: 'The valley',
  title: 'Everything starts at the door',
  intro:
    'The Ferrintal is a side valley with one road, one village and no lifts above Ferrin. What it has is space: meadows, larch woods, three small lakes and the long limestone ridge of the Kargrat. Every outing on this page starts where you put your boots on.',

  seasons: [
    {
      id: 'summer',
      name: 'Summer',
      dates: '22 May – 18 October',
      image: 'ridge-hike' as ImageName,
      text: 'Snow lingers on the ridge until June; the meadows flower in July; September is clear and quiet and our favourite.',
      outings: [
        { name: 'Kargrat ridge', time: '2 h up, 1½ h down', ascent: '+620 m', level: 'moderate', text: 'The house mountain. A good path to the saddle, then along the grassy ridge to the cross, with the whole valley under you.' },
        { name: 'Three lakes round', time: '4½ h', ascent: '+480 m', level: 'moderate', text: 'Across the slope to the Ferrin lakes, a swim if you dare, and back through the larch wood.' },
        { name: 'Alp Sennerei and back', time: '1½ h', ascent: '+90 m', level: 'easy', text: 'A flat path along the stream to the cheese dairy, open for lunch in July and August.' },
        { name: 'Grauer Turm via the north gully', time: '7 h', ascent: '+1,150 m', level: 'demanding', text: 'For sure-footed people with a head for heights. Jakob guides it on Thursdays.' },
      ] as Outing[],
    },
    {
      id: 'winter',
      name: 'Winter',
      dates: '18 December – 6 April',
      image: 'ski-tour' as ImageName,
      text: 'No lifts, no pistes above Ferrin: the snow up here is for people who walk up it. Ski touring kit and avalanche gear to rent in the village.',
      outings: [
        { name: 'Saddle tour', time: '2½ h up', ascent: '+640 m', level: 'moderate', text: 'The classic first tour: wide slopes up to the saddle below the ridge, a long run back to the sauna hut.' },
        { name: 'Snowshoes to the lakes', time: '3 h', ascent: '+250 m', level: 'easy', text: 'Frozen lakes, deep quiet, a thermos from the kitchen. Snowshoes are free to borrow.' },
        { name: 'Toboggan run to Ferrin', time: '20 min down', ascent: '−540 m', level: 'easy', text: 'Three kilometres on the forest track, lit on Tuesdays and Fridays. The shuttle brings you and the sledge back up.' },
        { name: 'Grauer Turm in spring snow', time: '5 h up', ascent: '+1,150 m', level: 'demanding', text: 'March and April only, with a guide, starting before the sun reaches the north face.' },
      ] as Outing[],
    },
  ],

  levels: {
    easy: 'Easy',
    moderate: 'Moderate',
    demanding: 'Demanding',
  },

  house: {
    label: 'And at the house',
    items: [
      { name: 'The sauna hut', text: 'Wood-fired, at the edge of the meadow, from 16:00. A cold plunge in the trough outside.', image: 'sauna' as ImageName },
      { name: 'The reading room', text: 'Four hundred books, mostly mountains, maps of every path in the valley, and a big table for spreading them out.', image: 'stube' as ImageName },
    ],
  },

  safety:
    'Mountains are mountains. Ask us about the conditions in the morning, take the map we give you, and tell the reception which way you are going.',
}
