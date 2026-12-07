// The kitchen page: half board, a week's dinners, the Stube, the producers.
import type { ImageName } from './images'

export const kitchen = {
  meta: {
    title: 'Kitchen & Stube — Berghaus Kargrat',
    description: 'Half board from our own kitchen: breakfast until 10:30, four courses at seven, almost everything from within twenty kilometres.',
  },
  label: 'Kitchen',
  title: 'Cooked for sixteen rooms, not for a dining room of strangers',
  intro:
    'Half board is part of every stay. Breakfast is long and slow; dinner is four courses at seven, the same for everyone, with a vegetarian version every night and anything else you tell us about when you book.',
  image: 'stube' as ImageName,

  meals: [
    {
      name: 'Breakfast',
      time: '7:30 – 10:30',
      text: 'Bread baked in the night, butter and yoghurt from the farm below, mountain cheese, eggs as you like them, porridge for the early tour, and coffee on the terrace if the sun is out.',
    },
    {
      name: 'Afternoon',
      time: '15:00 – 17:00',
      text: 'Cake and tea in the Stube for whoever comes in from outside. Included; nobody counts slices.',
    },
    {
      name: 'Dinner',
      time: '19:00',
      text: 'Four courses, the same for the whole house, with a vegetarian version every night. Wine from small growers south of the pass, by the glass or the bottle.',
    },
  ],

  week: {
    title: 'A week of dinners',
    note: 'An example from last September; the menu is written each morning.',
    days: [
      { day: 'Monday', dish: 'Trout from the Ferrinbach, brown butter, wild thyme, new potatoes' },
      { day: 'Tuesday', dish: 'Barley soup, then lamb shoulder from the Hinterhof, slow-cooked with juniper' },
      { day: 'Wednesday', dish: 'Spinach dumplings, mountain cheese, browned butter; plum cake' },
      { day: 'Thursday', dish: 'Venison ragout from the valley hunt, polenta, lingonberries' },
      { day: 'Friday', dish: 'Char from the upper lake, cucumber, sour cream, dill' },
      { day: 'Saturday', dish: 'The big one: four kinds of cheese from the alp, then roast chicken with herbs from behind the house' },
      { day: 'Sunday', dish: 'Pasta with chanterelles from the larch wood; apple strudel, still warm' },
    ],
  },

  stube: {
    label: 'The Stube',
    title: 'The one room we did not rebuild.',
    text: 'The Stube is from 1962: low ceiling, pine panelling gone dark, a green tiled stove that is lit from October. Dinner is served here and in the new dining room next door; regulars know which they prefer.',
    image: 'breakfast' as ImageName,
  },

  producers: {
    title: 'Where it comes from',
    items: [
      { name: 'Hinterhof', what: 'Lamb, milk, butter, yoghurt', distance: '1.5 km' },
      { name: 'Alp Sennerei Ferrin', what: 'Mountain cheese, summer only', distance: '3 km' },
      { name: 'Fischerei Ferrinbach', what: 'Trout and char', distance: '6 km' },
      { name: 'Bäckerei Ilg', what: 'Rye flour, the night baker', distance: '8 km' },
      { name: 'Our slope', what: 'Herbs, rhubarb, berries', distance: '0 km' },
    ],
  },
}
