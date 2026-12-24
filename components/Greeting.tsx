import { Fragment, useLayoutEffect, useRef, type CSSProperties } from 'react';
import type { Copy } from '@/lib/content';

const late = (ms: number) => ({ '--i': ms }) as CSSProperties;

/** "Merhaba"nın harfleri tek tek yükselir, ardından cümle kelime kelime belirir. */
export default function Greeting({ t }: { t: Copy }) {
  const box = useRef<HTMLDivElement>(null),
    [hi, line, role] = t.hello;
  // Dil değişince baştan oynar; "go" sınıfını galeri ekler
  useLayoutEffect(() => {
    const e = box.current;
    if (e) {
      e.classList.remove('go');
      void e.offsetWidth;
    }
  }, [hi]);
  return (
    <div id="hello" ref={box}>
      <span className="sr">{`${hi}. ${line} ${role}`}</span>
      <div aria-hidden key={hi}>
        <b>
          {[...hi].map((x, i) => (
            <i key={i} style={late(i * 70)}>
              {x}
            </i>
          ))}
        </b>
        <p>
          {line.split(' ').map((x, i) => (
            <Fragment key={i}>
              <i style={late(650 + i * 65)}>{x}</i>{' '}
            </Fragment>
          ))}
        </p>
        <small>
          <i style={late(1900)}>{role}</i>
        </small>
      </div>
    </div>
  );
}
