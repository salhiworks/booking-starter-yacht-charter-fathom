import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here — they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it).
 */
export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your colour.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header, in capitals.', default: 'Meridian & Wake', maxLength: 28, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header. It sits on dark water, so use a light version.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand colour', help: 'The Book buttons and the course on the chart. Text on it is chosen for you.', default: '#e9c89b' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'The first thing visitors see: your boat, from above, on a lot of water.',
      fields: [
        {
          type: 'text',
          id: 'hero.title',
          label: 'Headline',
          help: 'The first words are set very large (three or four short ones look best). Words in *asterisks* are set small, beside the boat in the picture.',
          default: 'A lot of water. *One small boat.*',
          maxLength: 80,
          required: true,
        },
        { type: 'longText', id: 'hero.intro', label: 'Introduction', default: 'Private sailing from Newport, Rhode Island. The whole boat is yours, with a skipper, for up to six of you.', maxLength: 180 },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book the boat', maxLength: 22, required: true },
        { type: 'text', id: 'hero.next', label: 'Beside the button', help: 'What happens next, in one line.', default: 'You ask for a time, the skipper checks the day and confirms.', maxLength: 90 },
        {
          type: 'image',
          id: 'hero.photo',
          label: 'Photograph',
          help: 'A wide picture taken straight down from a drone, the boat small and low on the right, open water at the top left for the headline.',
          default: { src: '/photos/sea-1400.webp', alt: 'A white sloop under sail seen from straight above, very small on dark blue water, her wake curving away behind her', width: 2688, height: 1512 },
          aspectRatio: 1.7778,
        },
        {
          type: 'text',
          id: 'boat.position',
          label: 'Where the boat is kept',
          help: 'Latitude, longitude, as copied from a map: 41.4871, -71.3180. It prints your coordinates and works out the time of sunset. Leave it empty to hide both.',
          default: '41.4871, -71.3180',
          maxLength: 30,
        },
      ],
    },
    {
      id: 'courses',
      label: 'The chart',
      description: 'Three courses on the drawn chart. The first is the short one around the harbor, the second goes around the island, the third goes to open water. The chart itself is an invention and says so.',
      fields: [
        { type: 'text', id: 'courses.title', label: 'Heading', default: 'Three ways out of the harbor', maxLength: 60, required: true },
        { type: 'longText', id: 'courses.intro', label: 'Text', default: 'Pick one and she sails it for you. The real course is settled on the day, by the wind.', maxLength: 200 },
        {
          type: 'list',
          id: 'courses.list',
          label: 'Courses',
          help: 'In the order they are drawn: harbor, island, open water.',
          itemLabel: 'Course',
          minItems: 1,
          maxItems: 3,
          fields: [
            { type: 'text', id: 'service', label: 'Service', help: 'The name of the service this course belongs to. Its length and price come from there.', default: '', maxLength: 60, required: true },
            { type: 'longText', id: 'text', label: 'Text', default: '', maxLength: 180 },
            { type: 'text', id: 'one', label: 'First thing you see', default: '', maxLength: 80 },
            { type: 'text', id: 'two', label: 'Second thing you see', default: '', maxLength: 80 },
            { type: 'text', id: 'three', label: 'Third thing you see', default: '', maxLength: 80 },
          ],
          default: [
            {
              service: 'Harbor Loop',
              text: 'Out past the moorings, around Lantern Rock and home. Close to town the whole way.',
              one: 'The moored boats, near enough to read their names',
              two: 'Lantern Rock and its light',
              three: 'The whole town from the water',
            },
            {
              service: 'Afternoon Under Sail',
              text: 'Through the Narrows and all the way around Gull Island. The wind comes from every side once, so everyone gets a job.',
              one: 'The Narrows, with rock on both sides',
              two: 'The far side of the island, where the town disappears',
              three: 'The easy part: home with the wind behind you',
            },
            {
              service: 'The Long Reach',
              text: 'Zigzag upwind to open water, drop the anchor for lunch, then turn round and let her go.',
              one: 'Open water past Outer Ledge',
              two: 'Lunch at anchor in the lee of The Point. You bring it',
              three: 'The long reach home on one course',
            },
          ],
        },
      ],
    },
    {
      id: 'boat',
      label: 'The boat',
      description: 'The picture of the boat from the side, with six notes.',
      fields: [
        { type: 'text', id: 'boat.title', label: 'Heading', default: 'Her name is Petrel', maxLength: 50, required: true },
        { type: 'longText', id: 'boat.intro', label: 'Text', default: 'A forty-foot sloop with one mast, two sails and a wooden deck. She carries six guests and the skipper.', maxLength: 200 },
        {
          type: 'image',
          id: 'boat.photo',
          label: 'Photograph',
          help: 'The whole boat from the side, bow to the left, level horizon. With another picture the six notes move below it.',
          default: { src: '/photos/sloop-1400.webp', alt: 'The sloop from the side, lying at anchor in early light: white hull, wooden mast, both sails put away', width: 2688, height: 1512 },
          aspectRatio: 1.7778,
        },
        {
          type: 'list',
          id: 'boat.notes',
          label: 'Six notes',
          help: 'On the original picture they point at, in order: the mast, the rolled sail, the foredeck, the cabin, the cockpit, the wheel.',
          itemLabel: 'Note',
          maxItems: 6,
          fields: [
            { type: 'text', id: 'name', label: 'Part', default: '', maxLength: 28, required: true },
            { type: 'text', id: 'text', label: 'Text', default: '', maxLength: 100 },
          ],
          default: [
            { name: 'The mainsail', text: 'Goes up by hand. Help, or watch.' },
            { name: 'The headsail', text: 'Rolled away here. One line opens it.' },
            { name: 'The foredeck', text: 'Warm teak to lie on when the wind is light.' },
            { name: 'The cabin', text: 'Dry, with room for your bags, and a toilet.' },
            { name: 'The cockpit', text: 'Where you sit: two long benches, facing.' },
            { name: 'The wheel', text: 'Yours for a while, with the skipper beside you.' },
          ],
        },
      ],
    },
    {
      id: 'services',
      label: 'Sails and prices',
      description: 'The heading above your sails. The sails themselves are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', default: 'The price is for the boat', maxLength: 60, required: true },
        { type: 'longText', id: 'services.intro', label: 'Text', default: 'One of you or six of you, it costs the same, and the skipper is included. You pay at the dock.', maxLength: 200 },
        {
          type: 'image',
          id: 'services.photo',
          label: 'Photograph',
          help: 'An upright picture. Hands doing something on board works well.',
          default: { src: '/photos/wheel-900.webp', alt: 'A guest’s two hands on the varnished wooden wheel, foam running past the side deck', width: 1300, height: 1625 },
          aspectRatio: 0.8,
        },
      ],
    },
    {
      id: 'sunset',
      label: 'Sunset',
      description: 'The times are worked out from where the boat is kept (First screen) and the length of the sail.',
      fields: [
        { type: 'text', id: 'sunset.title', label: 'Heading', help: '{time} becomes today’s sunset.', default: 'Today the sun goes down at {time}', maxLength: 60, required: true },
        { type: 'longText', id: 'sunset.text', label: 'Text', default: 'Cast off at the time beside your day and the sun goes down with about half an hour of the sail still to go.', maxLength: 200 },
        { type: 'text', id: 'sunset.service', label: 'Service', help: 'The name of your sunset sail. Its length sets the times.', default: 'Sunset Sail', maxLength: 60 },
        {
          type: 'image',
          id: 'sunset.photo',
          label: 'Photograph',
          help: 'A very wide picture with a level horizon and a quiet sky at the left.',
          default: { src: '/photos/sunset-1500.webp', alt: 'Two people in sweaters seen from behind in the cockpit, watching the sun touch a level sea', width: 2600, height: 1114 },
          aspectRatio: 2.3333,
        },
      ],
    },
    {
      id: 'aboard',
      label: 'What to bring',
      description: 'Written on the deck, one line on each plank.',
      fields: [
        { type: 'text', id: 'aboard.title', label: 'Heading', default: 'Bring a layer, leave the heels', maxLength: 60, required: true },
        { type: 'text', id: 'aboard.bring.title', label: 'First list', default: 'Bring', maxLength: 24 },
        {
          type: 'list',
          id: 'aboard.bring',
          label: 'Bring',
          itemLabel: 'Line',
          maxItems: 6,
          fields: [{ type: 'text', id: 'text', label: 'Text', default: '', maxLength: 44, required: true }],
          default: [
            { text: 'A warm layer, even in July' },
            { text: 'Shoes with soft, pale soles' },
            { text: 'Sunglasses on a string' },
            { text: 'Food and drink, if you like' },
          ],
        },
        { type: 'text', id: 'aboard.leave.title', label: 'Second list', default: 'Leave ashore', maxLength: 24 },
        {
          type: 'list',
          id: 'aboard.leave',
          label: 'Leave ashore',
          itemLabel: 'Line',
          maxItems: 6,
          fields: [{ type: 'text', id: 'text', label: 'Text', default: '', maxLength: 44, required: true }],
          default: [
            { text: 'Heels and black soles' },
            { text: 'Red wine: the deck is bare wood' },
            { text: 'Hard suitcases' },
          ],
        },
      ],
    },
    {
      id: 'weather',
      label: 'The weather call',
      description: 'What you do in no wind, good wind and too much wind.',
      fields: [
        { type: 'text', id: 'weather.title', label: 'Heading', default: 'At eight in the morning we look at the water', maxLength: 70, required: true },
        { type: 'longText', id: 'weather.text', label: 'Text', default: 'Then we call you. If you sail before noon, we look the evening before.', maxLength: 200 },
        { type: 'text', id: 'weather.calm.title', label: 'No wind: title', default: 'Flat calm', maxLength: 28 },
        { type: 'longText', id: 'weather.calm.text', label: 'No wind: text', default: 'We offer a later start, or motor out and drift. You choose.', maxLength: 140 },
        { type: 'image', id: 'weather.calm.photo', label: 'No wind: photograph', default: { src: '/photos/calm-740.webp', alt: 'The sea from above on a windless morning, glassy with a few rippled patches', width: 1000, height: 1333 }, aspectRatio: 0.75 },
        { type: 'text', id: 'weather.breeze.title', label: 'Good wind: title', default: 'A good breeze', maxLength: 28 },
        { type: 'longText', id: 'weather.breeze.text', label: 'Good wind: text', default: 'We sail. She leans a little, the spray stays forward and nobody spills much.', maxLength: 140 },
        { type: 'image', id: 'weather.breeze.photo', label: 'Good wind: photograph', default: { src: '/photos/breeze-1100.webp', alt: 'The sea from above in a steady breeze, small crisp waves with a few white tips', width: 1800, height: 1350 }, aspectRatio: 1.3333 },
        { type: 'text', id: 'weather.gale.title', label: 'Too much wind: title', default: 'Too much', maxLength: 28 },
        { type: 'longText', id: 'weather.gale.text', label: 'Too much wind: text', default: 'We stay tied up. Choose another day, or pay nothing.', maxLength: 140 },
        { type: 'image', id: 'weather.gale.photo', label: 'Too much wind: photograph', default: { src: '/photos/gale-740.webp', alt: 'The sea from above in strong wind, dark and streaked with torn white foam', width: 1000, height: 1333 }, aspectRatio: 0.75 },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', default: 'Asked on the dock', maxLength: 50, required: true },
        {
          type: 'list',
          id: 'questions.list',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 10,
          fields: [
            { type: 'text', id: 'q', label: 'Question', default: '', maxLength: 90, required: true },
            { type: 'longText', id: 'a', label: 'Answer', default: '', maxLength: 320, required: true },
          ],
          default: [
            { q: 'Do we need to know how to sail?', a: 'No. Do as much or as little as you like. The skipper can sail her alone.' },
            { q: 'Will there be other people on board?', a: 'Only your own party and the skipper. One booking is the whole boat, for up to six of you.' },
            { q: 'Can children come?', a: 'Yes. Call us first if they are very small, so we can talk it through.' },
            { q: 'Will we lean over?', a: 'A little, when there is wind. That is how she sails. If you want it flatter, say so and the skipper lets the sails out.' },
            { q: 'Do you go out in winter?', a: 'If the calendar shows the day, we will sail it, weather allowing. Dress for somewhere much colder than town.' },
            { q: 'What if our plans change?', a: 'Call or email as soon as you know. Nothing has been paid, so there is nothing to refund.' },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The booking section and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.title', label: 'Heading', default: 'Take Petrel out', maxLength: 50, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'Choose a sail, then a day and a time to cast off. She is held for you while the skipper looks at the forecast.', maxLength: 240 },
        {
          type: 'image',
          id: 'book.photo',
          label: 'Photograph',
          help: 'A wide, dark, quiet picture with the boat at the right.',
          default: { src: '/photos/dusk-1500.webp', alt: 'The sloop at anchor at dusk from above, warm light in her open hatch, dark water all round', width: 2600, height: 1463 },
          aspectRatio: 1.7778,
        },
        {
          type: 'image',
          id: 'book.aside',
          label: 'Booking window photograph',
          help: 'Upright. Shown beside the booking steps on computers.',
          default: { src: '/photos/bow-800.webp', alt: 'The foredeck and headsail seen from the top of the mast, the bow opening white foam on dark water', width: 1100, height: 1650 },
          aspectRatio: 0.6667,
        },
      ],
    },
    {
      id: 'visit',
      label: 'The dock',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', default: 'Where we tie up', maxLength: 50, required: true },
        { type: 'longText', id: 'visit.note', label: 'Finding us', default: 'Walk to the end of the wharf and look for the white hull and the two wooden steps. Come ten minutes early.', maxLength: 240 },
        {
          type: 'image',
          id: 'visit.photo',
          label: 'Photograph',
          default: { src: '/photos/dock-1100.webp', alt: 'The wharf from above: two dock lines on iron cleats, wooden steps, and the white edge of the sloop alongside', width: 1800, height: 1350 },
          aspectRatio: 1.3333,
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', default: 'Private sailing from Newport, Rhode Island', maxLength: 90 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Meridian & Wake · Private Sailing in Newport, RI', maxLength: 70, required: true },
        { type: 'longText', id: 'seo.description', label: 'Description', default: 'A forty-foot sloop with a skipper, for one private party of up to six. See the courses and prices, and book the whole boat online.', maxLength: 170, required: true },
      ],
    },
  ],
});
