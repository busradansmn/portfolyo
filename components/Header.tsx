import type { MouseEvent } from 'react';
import type { Copy, Lang } from '@/lib/content';

const IDS = ['projeler', 'hakkimda', 'araclar', 'deneyim', 'kodun-otesi', 'iletisim'];
interface Props {
  t: Copy;
  lang: Lang;
  inert: boolean;
  onLang: () => void;
  onGo: (id: string) => void;
}

export default function Header({ t, lang, inert, onLang, onGo }: Props) {
  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    onGo(id);
  };
  return (
    <header inert={inert}>
      <a href="#top" id="logo" onClick={go('top')}>
        Büşra Danışman
      </a>
      <nav aria-label={lang === 'tr' ? 'Ana menü' : 'Main menu'}>
        {IDS.map((id, i) => (
          <a key={id} href={`#${id}`} onClick={go(id)}>
            {t.nav[i]}
          </a>
        ))}
      </nav>
      <button id="lang" onClick={onLang} aria-label={lang === 'tr' ? 'Switch to English' : 'Türkçeye geç'}>
        {lang === 'tr' ? 'EN' : 'TR'}
      </button>
    </header>
  );
}
