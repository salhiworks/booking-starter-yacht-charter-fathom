import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import type { OpeningInfo } from '../lib/useOpening';
import { Contact } from './parts/Contact';
import { Hours } from './parts/Hours';
import { Photo } from './Photo';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

/** The dock from above, and over its empty planks: how to find her, and the hours she sails. */
export function Visit({ values, business, opening, onRetry }: VisitProps) {
  const photo = values['visit.photo'];
  return (
    <section id="visit" className="visit" aria-labelledby="visit-title">
      {photo && <Photo image={photo} className="visit__photo" sizes="(max-width: 767px) 140vw, 100vw" />}
      <div className="visit__card">
        <h2 id="visit-title" className="display visit__title">{values['visit.title']}</h2>
        {values['visit.note'] && <p className="visit__note">{values['visit.note']}</p>}
        <Contact business={business} />
        <h3 className="visit__hours">Sailing hours</h3>
        <Hours business={business} opening={opening} onRetry={onRetry} />
      </div>
    </section>
  );
}
