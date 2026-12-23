/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no choice of skipper, no seats).
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the boat',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the skipper',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'us',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'the time on the dock',
  /** One booking, singular and plural, and with its article. */
  booking: 'sail',
  bookings: 'sails',
  aBooking: 'a sail',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Sail', title: 'Choose your sail' },
    time: { label: 'Day and time', title: 'Choose when to cast off' },
    details: { label: 'Your party', title: 'Who is coming aboard?' },
  },

  /** The booking summary. */
  lengthLabel: 'On the water',
  priceLabel: 'For the whole boat',
  /** Said under a price that is not free. */
  payNote: 'For one to six of you. Paid at the dock, not online.',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price, agreed with you before you sail',
  freeNote: 'No charge',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers, children's details). */
  nameHint: '',
  phoneHint: 'We call this number about the weather on the day.',
  notesLabel: 'Anything the skipper should know',
  notesHint: 'How many of you, a birthday, somewhere you would like to go. Please no card or health details.',

  /** Buttons. */
  confirmButton: 'Book this sail',
  requestButton: 'Ask for this sail',
  againButton: 'Book another sail',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while the skipper looks at the day',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the skipper',
} as const;

/**
 * What to know or bring, shown once the booking is made — by the service's name. Practical only: never a
 * promised result. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  const bring = /reach/i.test(serviceName)
    ? 'Bring lunch, a warm layer and shoes with soft pale soles.'
    : /sunset|evening/i.test(serviceName)
      ? 'Bring a warm layer: it cools quickly once the sun has gone. Shoes with soft pale soles, please.'
      : 'Bring a warm layer and shoes with soft pale soles.';
  return pending ? `Until it’s confirmed, this is a request, not a confirmed time. ${bring}` : bring;
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. Five sails need no groups: one list, in the owner's own order.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [];
export const OTHER_GROUP = 'More';

/** How the booking sheet is laid out from 900 px: a side panel, the whole screen, a centred card, or split with a brand pane. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'split',
  picker: 'rows',
};
