import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, ordered, priceTerms, splitDescription } from '../lib/services';
import { Notice } from './Notice';
import { Photo } from './Photo';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/** The sails, large, each with its price for the whole boat. Everything here comes from the engine. */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-US';
  const photo = values['services.photo'];
  return (
    <section id="services" className="sails" aria-labelledby="services-title">
      <div className="sails__list">
        <h2 id="services-title" className="display sails__title">{values['services.title']}</h2>
        {values['services.intro'] && <p className="sails__intro">{values['services.intro']}</p>}
        {services.status === 'loading' && <span className="skeleton skeleton--block" />}
        {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
          <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
            <p>We couldn't load the sails just now.</p>
          </Notice>
        )}
        {services.status === 'ready' && (
          <ul className="sails__rows" role="list">
            {ordered(services.data).map((s) => {
              const { lead, goodFor } = splitDescription(s.description);
              const price = priceTerms(s, locale);
              return (
                <li key={s.id} className="sail">
                  <h3 className="sail__name">{s.name}</h3>
                  <p className="sail__price">
                    {price.kind === 'from' && <small>from </small>}
                    {price.amount}
                  </p>
                  <div className="sail__text">
                    {lead && <p>{lead}</p>}
                    {goodFor && <p className="sail__for">{goodFor}</p>}
                  </div>
                  <p className="sail__length">
                    <span aria-hidden="true">{durationLabel(s.durationMinutes)}</span>
                    <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                  </p>
                  <a className="text-link sail__book" href="#book" onClick={bookLink(onBook, s.id)}>
                    Book<span className="sr-only"> {s.name}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {photo && <Photo image={photo} className="sails__photo" sizes="(max-width: 899px) 100vw, 40vw" />}
    </section>
  );
}
