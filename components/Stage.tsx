import type { Copy } from '@/lib/content';
import Greeting from './Greeting';

/** Giriş ve proje galerisi. Resimleri lib/gallery.ts, karakteri lib/character.ts çizer. */
export default function Stage({ t }: { t: Copy }) {
  return (
    <section id="stage" aria-label={t.nav[0]}>
      <h1 className="sr">Büşra Danışman, Flutter Developer</h1>
      <canvas id="her" aria-hidden />
      <Greeting t={t} />
      <div className="n big" id="n1" aria-hidden>
        Büşra
      </div>
      <div className="n big" id="n2" aria-hidden>
        Danışman
      </div>
      <p className="h" id="hint">
        {t.hint}
      </p>
      <div className="h" id="count">
        <span>1</span>
        <i>
          <b />
        </i>
        <em>5</em>
      </div>
      <div className="h big" id="ti" />
      <p className="h" id="bt" />
      <button className="h pill" id="open">
        {t.open}
      </button>
    </section>
  );
}
