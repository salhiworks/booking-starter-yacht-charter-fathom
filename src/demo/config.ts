import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'yacht-charter-fathom',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@meridianandwake.example',
  referencePrefix: 'MW',
  sampleNotes: [
    'Five of us. It’s my sister’s birthday, so we will bring a cake in a box.',
    'Two of us, and neither has sailed before. Happy to be told what to do.',
    'Could we go past the lighthouse if the wind allows?',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Abigail Thornton', email: 'abigail.thornton@example.com', phone: '(401) 555-0112' },
    { name: 'Marcus Oyelaran', email: 'marcus.oyelaran@example.com', phone: '(617) 555-0134' },
    { name: 'Inês Carvalho', email: 'ines.carvalho@example.com', phone: '(401) 555-0157' },
    { name: 'Daniel Whitcomb', email: 'daniel.whitcomb@example.com', phone: '(203) 555-0119' },
    { name: 'Priya Nair', email: 'priya.nair@example.com', phone: '(646) 555-0172' },
    { name: 'Hannah Lindqvist', email: 'hannah.lindqvist@example.com', phone: '(401) 555-0186' },
    { name: 'Tom Sakai', email: 'tom.sakai@example.com', phone: '(508) 555-0123' },
    { name: 'Rosa Medeiros', email: 'rosa.medeiros@example.com', phone: '(401) 555-0165' },
    { name: 'Owen Gallagher', email: 'owen.gallagher@example.com', phone: '(860) 555-0141' },
    { name: 'Claire Beaumont', email: 'claire.beaumont@example.com', phone: '(212) 555-0193' },
  ],
};
