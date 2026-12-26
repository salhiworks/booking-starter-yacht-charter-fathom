import type { CSSProperties } from 'react';
import type { Business } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { Disclosure } from './parts/Disclosure';

const YEAR = new Date().getFullYear();

/** The deep again: the way back up, the small print, and the name right across the bottom. */
export function Footer({ values, business, onBook }: { values: SiteValues; business: Business | null; onBook: StartBooking }) {
  const name = business?.name ?? values['brand.wordmark'];
  // A short name has wider letters on average: it gets a little more room, so it never leaves the screen.
  const size = values['brand.wordmark'].length;
  const letters = size < 15 ? Math.max(size * 1.14, 9) : size;
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <div>
          {values['footer.tagline'] && <p className="site-footer__line">{values['footer.tagline']}</p>}
          <a className="text-link" href="#book" onClick={bookLink(onBook)}>
            {values['hero.cta']}
          </a>
        </div>
        <nav aria-label="Footer">
          <ul role="list">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="site-footer__name" aria-hidden="true" style={{ '--letters': letters } as CSSProperties}>
        {values['brand.wordmark']}
      </p>
      <div className="site-footer__small">
        <p>
          © {YEAR} {name}
        </p>
        <Disclosure values={values} />
        <a href="/admin/">Owner login</a>
      </div>
    </footer>
  );
}
