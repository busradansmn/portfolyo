import { Fragment } from 'react';
import type { Copy } from '@/lib/content';

/** Kelimeler okundukça aydınlanır; "!" işaretinden sonra satır başı yapılır. */
const Words = ({ text }: { text: string }) =>
  text.split(' ').map((w, i, all) => (
    <Fragment key={i}>
      <span>{w}</span>
      {i < all.length - 1 && (w.endsWith('!') ? <br /> : ' ')}
    </Fragment>
  ));

export default function About({ t }: { t: Copy }) {
  return (
    <section id="hakkimda">
      <div className="pin">
        <canvas id="desk" aria-hidden />
        <h2>{t.h[0]}</h2>
        <div id="me">
          {t.me.map(([big, text], i) => (
            <div key={i}>
              {text && (
                <p>
                  <Words text={text} />
                </p>
              )}
              {big && (
                <h3>
                  <Words text={big} />
                </h3>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
