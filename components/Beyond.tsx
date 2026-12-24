import type { Copy } from '@/lib/content';

export default function Beyond({ t }: { t: Copy }) {
  return (
    <section id="kodun-otesi">
      <div className="fig">
        <img src="/images/sit.webp" width={1068} height={1776} alt="Büşra Danışman" loading="lazy" />
      </div>
      <div>
        <h2>{t.h[3]}</h2>
        <div id="beyond">
          {t.beyond.map(([name, text], i) => (
            <div key={i}>
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
