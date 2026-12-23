import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { BookingFallback } from './booking/BookingFallback';
import { Photo } from './Photo';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

/** The first screen again, hours later: the same water, the same boat, a light on. Every Book link lands here while booking is off. */
export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const last = business.status === 'ready' ? lastStep(business.data.policies.autoConfirm) : null;
  const photo = values['book.photo'];
  return (
    <section id="book" className="book" aria-labelledby="book-title">
      {photo && <Photo image={photo} className="book__photo" sizes="(max-width: 767px) 300vw, max(100vw, 1500px)" />}
      <div className="book__words">
        <h2 id="book-title" className="display book__title">{values['book.title']}</h2>
        {values['book.intro'] && <p className="book__intro">{values['book.intro']}</p>}
        {ready ? (
          <>
            <a className="btn book__btn" href="#book" onClick={bookLink(onBook)}>
              {values['hero.cta']}
            </a>
            {last && <p className="book__last">{last.text}</p>}
          </>
        ) : (
          <div className="book__instead">
            <BookingFallback business={business} services={services} onRetry={onRetry} />
          </div>
        )}
      </div>
    </section>
  );
}
