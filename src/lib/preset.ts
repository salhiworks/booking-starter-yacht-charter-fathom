import type { Preset } from '@profitstudio/booking-engine';

/**
 * Meridian & Wake's preset (INTEGRATION.md §5): the sample sails, hours and policies preview mode shows, and the
 * starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: the whole boat, with one skipper, for ONE private party of up to six, for a fixed
 * length, on the boat's one calendar. The price is for the boat, never per person, and there are no seats to
 * count. The buffer is the time to tie up, rinse the deck and be ready for the next party.
 *
 * The engine opens every sail at every open hour: it cannot keep one for mornings or for the evening. So the
 * Quiet Morning Sail and the Sunset Sail are described by what they ARE, and the time of day is only ever a
 * suggestion after "Good for:". Requests are confirmed by hand, because the skipper looks at the day first.
 */
export const sitePreset = {
  id: 'yacht-charter',
  label: 'Private Yacht Charter',
  terminology: { customer: 'guest', customers: 'guests', booking: 'sail', bookings: 'sails' },
  previewBusiness: {
    name: 'Sample Yacht Charter',
    currency: 'USD',
    locale: 'en-US',
    contact: { email: 'hello@example.com', phone: '(401) 555-0148', address: '100 Example Wharf' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 1440, // a day, so there is a forecast to look at
    maxAdvanceDays: 60,
    autoConfirm: false,
    requirePhone: true, // the 8 a.m. weather call is a phone call
    pendingHoldMinutes: 720,
    verificationWindowMinutes: 15,
  },
  // No sailing on Mondays: the boat is looked after.
  workingHours: [
    { weekday: 2, start: '08:00', end: '21:00' },
    { weekday: 3, start: '08:00', end: '21:00' },
    { weekday: 4, start: '08:00', end: '21:00' },
    { weekday: 5, start: '08:00', end: '21:00' },
    { weekday: 6, start: '07:00', end: '21:00' },
    { weekday: 7, start: '07:00', end: '21:00' },
  ],
  services: [
    {
      name: 'Harbor Loop',
      description: 'Out past the moorings, once around the harbor and home, close to town the whole way. Good for: a first sail, or a small gap in the day',
      durationMinutes: 90,
      bufferAfterMinutes: 30,
      priceCents: 32000,
      priceFrom: false,
    },
    {
      name: 'Quiet Morning Sail',
      description: 'Flat water, coffee in the cockpit and very little talk. Good for: an early start, before the wind gets up',
      durationMinutes: 120,
      bufferAfterMinutes: 30,
      priceCents: 42000,
      priceFrom: false,
    },
    {
      name: 'Sunset Sail',
      description: 'Out in the late light, and home after the sun has gone. Good for: birthdays, proposals, or no reason. Start about two hours before sunset',
      durationMinutes: 150,
      bufferAfterMinutes: 30,
      priceCents: 54000,
      priceFrom: false,
    },
    {
      name: 'Afternoon Under Sail',
      description: 'Out through the Narrows and all the way around the island, with time for everyone to steer. Good for: families, and friends who want to pull a rope',
      durationMinutes: 180,
      bufferAfterMinutes: 30,
      priceCents: 59000,
      priceFrom: false,
    },
    {
      name: 'The Long Reach',
      description: 'Upwind to open water, lunch at anchor, then one long run of sailing home. Good for: a whole day with nothing else in it',
      durationMinutes: 360,
      bufferAfterMinutes: 60,
      priceCents: 115000,
      priceFrom: false,
    },
  ],
} satisfies Preset;
