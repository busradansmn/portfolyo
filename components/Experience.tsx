import type { CSSProperties } from 'react';
import { YEARS, type Copy } from '@/lib/content';

export default function Experience({ t }: { t: Copy }) {
  return (
    <section id="deneyim">
      <div className="pin">
        <h2>{t.h[2]}</h2>
        <div id="years" aria-hidden>
          {YEARS.map(y => (
            <b
              key={y.year}
              style={
                { '--b': y.bright, backgroundImage: `linear-gradient(#efece43d,#efece43d),url(/images/${y.image}.webp)` } as CSSProperties
              }
            >
              {y.year}
            </b>
          ))}
        </div>
        <div id="road">
          {t.road.map(([date, place, role, notes], i) => (
            <article key={i}>
              <div>
                <time>{date}</time>
                <h3>{place}</h3>
                <p>{role}</p>
              </div>
              <ul>
                {notes.map(x => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
