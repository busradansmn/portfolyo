import type { Copy } from '@/lib/content';

export default function Toolbox({ t, onDrawer }: { t: Copy; onDrawer: (i: number) => void }) {
  return (
    <section id="araclar">
      <div className="pin">
        <canvas id="drawers" aria-hidden />
        <h2>{t.h[1]}</h2>
        <ol id="kit">
          {t.kit.map(([name, tools, about], i) => (
            <li key={i}>
              <button onClick={() => onDrawer(i)}>{name}</button>
              <div>
                <p>{about}</p>
                <p className="l">{tools}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
