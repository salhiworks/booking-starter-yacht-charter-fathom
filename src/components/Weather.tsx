import type { SiteValues } from '../lib/content';
import { Photo } from './Photo';

/** The same sea three times, edge to edge: no wind, good wind, too much. Good wind takes the most room. */
export function Weather({ values }: { values: SiteValues }) {
  const seas = (['calm', 'breeze', 'gale'] as const).map((id) => ({
    id,
    title: values[`weather.${id}.title`],
    text: values[`weather.${id}.text`],
    photo: values[`weather.${id}.photo`],
  }));
  return (
    <section id="weather" className="weather" aria-labelledby="weather-title">
      <div className="weather__head">
        <h2 id="weather-title" className="display weather__title">{values['weather.title']}</h2>
        {values['weather.text'] && <p>{values['weather.text']}</p>}
      </div>
      <div className="weather__seas">
        {seas.map((sea) => (
          <div key={sea.id} className={`sea sea--${sea.id}`}>
            {sea.photo && <Photo image={sea.photo} className="sea__photo" sizes={sea.id === 'breeze' ? '(max-width: 767px) 150vw, 70vw' : '(max-width: 767px) 100vw, 40vw'} />}
            <div className="sea__words">
              <h3>{sea.title}</h3>
              {sea.text && <p>{sea.text}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
