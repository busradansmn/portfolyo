import { useEffect, useRef } from 'react';
import { GITHUB, PROJECTS, TEXT, type Lang } from '@/lib/content';

interface Props {
  index: number;
  lang: Lang;
  onClose: () => void;
  onNext: (i: number) => void;
}
const easing = 'cubic-bezier(.2,.8,.2,1)';

/** Galerinin üstünde açılan proje sayfası */
export default function ProjectDialog({ index, lang, onClose, onNext }: Props) {
  const box = useRef<HTMLDivElement>(null),
    closer = useRef<HTMLButtonElement>(null),
    first = useRef(true);
  const d = PROJECTS[index],
    t = TEXT[lang],
    [name, about, notes] = d[lang],
    next = (index + 1) % PROJECTS.length;

  useEffect(() => {
    const back = document.activeElement as HTMLElement | null,
      esc = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
    document.documentElement.style.overflow = 'hidden';
    addEventListener('keydown', esc);
    return () => {
      document.documentElement.style.overflow = '';
      removeEventListener('keydown', esc);
      back?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  useEffect(() => {
    const e = box.current;
    if (!e) return;
    e.scrollTop = 0;
    closer.current?.focus({ preventScroll: true });
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    e.animate(
      first.current
        ? [
            { clipPath: 'inset(12% 33% 24% 33%)', opacity: 0.2 },
            { clipPath: 'inset(0)', opacity: 1 }
          ]
        : [{ opacity: 0 }, { opacity: 1 }],
      { duration: first.current ? 750 : 400, easing }
    );
    e.querySelectorAll('.top>*,.shots').forEach((x, k) =>
      x.animate(
        [
          { opacity: 0, transform: 'translateY(50px)' },
          { opacity: 1, transform: 'none' }
        ],
        { duration: 800, delay: 120 + k * 80, fill: 'backwards', easing }
      )
    );
    first.current = false;
  }, [index]);

  return (
    <div id="case" role="dialog" aria-modal="true" aria-labelledby="ct" ref={box}>
      <button className="pill x" ref={closer} onClick={onClose}>
        {t.close}
      </button>
      <div className="top">
        <h2 className="big" id="ct">
          {name}
        </h2>
        <div>
          <p>{about}</p>
          <ul>
            {notes.map(x => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
        <dl>
          <dt>{t.year}</dt>
          <dd>{d.year}</dd>
          <dt>{t.tech}</dt>
          <dd>{d.tech}</dd>
        </dl>
      </div>
      <div className="shots" tabIndex={0} role="group" aria-label={name}>
        {d.shots.map((s, k) => (
          <figure key={s} className={d.framed ? 'w' : 's'}>
            <img src={`/images/${s}.webp`} alt={`${name}, ${k + 1}. ${lang === 'tr' ? 'ekran' : 'screen'}`} />
          </figure>
        ))}
        <figure key={d.id}>
          <img src={`/images/${d.id}.webp`} alt="" />
        </figure>
      </div>
      <p className="note">{t[d.note]}</p>
      <div className="end">
        {d.repo && (
          <a className="pill" href={`${GITHUB}/${d.repo}`} target="_blank" rel="noopener">
            {t.code}
          </a>
        )}
        <button className="pill" onClick={() => onNext(next)}>
          {t.next}: {PROJECTS[next][lang][0]}
        </button>
      </div>
    </div>
  );
}
