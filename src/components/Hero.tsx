import type { CSSProperties } from 'react';
import { formatClockTime, todayInTimeZone } from '@profitstudio/booking-engine';
import type { Business } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { asClock, chartDegrees, parsePosition, sunsetMinutes } from '../lib/sun';
import { SITE } from '../site.config';
import { Photo } from './Photo';

interface HeroProps {
  values: SiteValues;
  business: Business | null;
  onBook: StartBooking;
}

/** The boat's place in our own two pictures is known (site.css), so the last words of the headline can lie beside her. */
const OWN_PICTURE = '/photos/sea-1400.webp';

/** "A lot of water. *One small boat.*" → what is set across the water, and what is set beside the boat. */
function split(title: string): { big: string; small: string } {
  const small = /\*([^*]+)\*/.exec(title)?.[1]?.trim() ?? '';
  const big = title.replace(/\*[^*]+\*/, ' ').replace(/\*/g, '').replace(/\s+/g, ' ').trim();
  return big ? { big, small } : { big: small, small: '' };
}

/** Long headlines get smaller: by their length, and so that the longest word still fits the screen. */
function fit(text: string): number {
  const longest = Math.max(...text.split(' ').map((w) => w.length));
  return Math.min(1, Math.sqrt(15 / text.length), 6 / longest);
}

/**
 * The first screen: a photograph from straight above, a great deal of water and one small boat. The headline runs
 * across the water; its last words are small and sit beside her. Below: what to do, where she is, when the sun sets.
 */
export function Hero({ values, business, onBook }: HeroProps) {
  const photo = values['hero.photo'];
  const { big, small } = split(values['hero.title']);
  const beside = small !== '' && photo?.src === OWN_PICTURE;
  const timeZone = business?.timezone ?? SITE.timezone;
  const position = parsePosition(values['boat.position']);
  const sun = position ? sunsetMinutes(todayInTimeZone(timeZone), position, timeZone) : null;
  return (
    <section id="top" className={`hero${beside ? ' hero--beside' : ''}`} aria-labelledby="hero-title">
      {photo && (
        <Photo
          image={photo}
          className="hero__sea"
          sizes="(min-aspect-ratio: 16/9) 118vw, 190vh"
          small={photo.src === OWN_PICTURE ? { key: '/photos/sea-tall-860.webp', media: '(max-aspect-ratio: 4/5)', sizes: '(min-width: 600px) 104vw, 560px' } : undefined}
          priority
        />
      )}
      <h1 id="hero-title" className="hero__title" style={{ '--fit': fit(big) } as CSSProperties}>
        <span className="hero__big">{big}</span> {small && <span className="hero__small">{small}</span>}
      </h1>
      <div className="hero__ask">
        {values['hero.intro'] && <p className="hero__intro">{values['hero.intro']}</p>}
        <div className="hero__act">
          <a className="btn" href="#book" onClick={bookLink(onBook)}>
            {values['hero.cta']}
          </a>
          {values['hero.next'] && <p className="hero__next">{values['hero.next']}</p>}
        </div>
      </div>
      {position && (
        <dl className="hero__fix">
          <div>
            <dt>Lying at</dt>
            <dd>
              {chartDegrees(position.lat, 'lat')} {chartDegrees(position.lon, 'lon')}
            </dd>
          </div>
          {sun !== null && (
            <div>
              <dt>Sunset today</dt>
              <dd>{formatClockTime(asClock(sun), business?.locale ?? 'en-US')}</dd>
            </div>
          )}
        </dl>
      )}
    </section>
  );
}
