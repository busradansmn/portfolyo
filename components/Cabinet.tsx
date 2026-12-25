import type { Copy } from '@/lib/content';
import About from './About';
import Toolbox from './Toolbox';

/** Tek çekim: Hakkımda dolabın üstünde, araç kutusu çekmecelerinde. Hareketi lib/scenes.ts yönetir. */
export default function Cabinet({ t, onDrawer }: { t: Copy; onDrawer: (i: number) => void }) {
  return (
    <div id="scene">
      <i className="mark" id="hakkimda" />
      <i className="mark" id="araclar" />
      <div className="pin">
        <canvas id="desk" aria-hidden />
        <img id="screen" src="/images/home.webp" alt="" loading="lazy" />
        <About t={t} />
        <Toolbox t={t} onDrawer={onDrawer} />
      </div>
    </div>
  );
}
