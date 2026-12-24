import { useEffect, useState } from 'react';
import { EMAIL, GITHUB, LINKEDIN, type Copy } from '@/lib/content';

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const t = document.createElement('textarea');
    t.value = text;
    t.style.cssText = 'position:fixed;opacity:0';
    document.body.append(t);
    t.select();
    const ok = document.execCommand('copy');
    t.remove();
    return ok;
  }
}

export default function Contact({ t }: { t: Copy }) {
  const [state, setState] = useState<'idle' | 'copied' | 'blocked'>('idle');
  useEffect(() => {
    if (state !== 'copied') return;
    const id = setTimeout(() => setState('idle'), 1800);
    return () => clearTimeout(id);
  }, [state]);
  return (
    <section id="iletisim">
      <div>
        <h2 className="big">{t.meet}</h2>
        <p>{t.meetp}</p>
        <div className="row">
          {/* Tarayıcı kopyalamaya izin vermezse adres düğmede görünür */}
          <button className="pill" id="copy" onClick={async () => setState((await copyText(EMAIL)) ? 'copied' : 'blocked')}>
            {state === 'copied' ? t.copied : state === 'blocked' ? EMAIL : t.copy}
          </button>
          <a className="pill" href={GITHUB} target="_blank" rel="noopener">
            GitHub
          </a>
          <a className="pill" href={LINKEDIN} target="_blank" rel="noopener">
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
