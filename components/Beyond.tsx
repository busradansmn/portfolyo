import type { Copy } from '@/lib/content';

const IMAGES = ['topluluk', 'acik', 'merak'];

export default function Beyond({ t, onPanel }: { t: Copy; onPanel: (i: number) => void }) {
  return (
    <section id="kodun-otesi">
      <div className="pin">
        <h2>{t.h[3]}</h2>
        <div id="beyond">
          {t.beyond.map(([name, text], i) => (
            <button key={i} onClick={() => onPanel(i)}>
              <img src={`/images/${IMAGES[i]}.webp`} alt="" loading="lazy" />
              <span>
                <strong>{name}</strong>
                <small>{text}</small>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
