'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { PROJECTS, TEXT, type Lang } from '@/lib/content';
import type { Site } from '@/lib/site';
import Beyond from './Beyond';
import Cabinet from './Cabinet';
import Contact from './Contact';
import Experience from './Experience';
import Header from './Header';
import ProjectDialog from './ProjectDialog';
import Stage from './Stage';

const projectInAddress = () => PROJECTS.findIndex(d => `#${d.id}` === location.hash);

export default function Portfolio() {
  const [lang, setLang] = useState<Lang>('tr');
  const [open, setOpen] = useState(-1);
  const site = useRef<Site | null>(null),
    langNow = useRef<Lang>('tr'),
    openNow = useRef(-1);
  const t = TEXT[lang];

  // Ziyaretçinin daha önce seçtiği dil
  useEffect(() => {
    try {
      if (localStorage.getItem('lang') === 'en') setLang('en');
    } catch {}
  }, []);
  useEffect(() => {
    langNow.current = lang;
    document.documentElement.lang = lang;
  }, [lang]);

  // Açık projenin adı adreste durur (#ekinos), böylece geri tuşu projeyi kapatır
  useEffect(() => {
    const sync = () => {
      openNow.current = projectInAddress();
      setOpen(openNow.current);
    };
    sync();
    addEventListener('hashchange', sync);
    return () => removeEventListener('hashchange', sync);
  }, []);
  const close = useCallback(() => {
    history.replaceState(null, '', '#projeler');
    openNow.current = -1;
    setOpen(-1);
  }, []);

  // Üç boyutlu kısım yazılardan sonra yüklenir
  useEffect(() => {
    let gone = false;
    import('@/lib/site').then(m => {
      if (!gone)
        site.current = m.startSite({ lang: () => langNow.current, isOpen: () => openNow.current >= 0, startAt: projectInAddress() });
    });
    return () => {
      gone = true;
      site.current?.dispose();
      site.current = null;
    };
  }, []);

  const toggle = () => {
    const next = lang === 'tr' ? 'en' : 'tr';
    setLang(next);
    try {
      localStorage.setItem('lang', next);
    } catch {}
  };
  const showNext = (i: number) => {
    site.current?.goTo(i);
    location.hash = PROJECTS[i].id;
  };

  return (
    <>
      <a className="skip" href="#hakkimda">
        {lang === 'tr' ? 'İçeriğe geç' : 'Skip to content'}
      </a>
      <canvas id="c" aria-hidden />
      <canvas id="star" aria-hidden />
      <Header t={t} lang={lang} inert={open >= 0} onLang={toggle} onGo={id => site.current?.toSection(id)} />
      <main id="top" inert={open >= 0}>
        <Stage t={t} />
        <div id="paper">
          <Cabinet t={t} onDrawer={i => site.current?.toDrawer(i)} />
          <Experience t={t} />
          <Beyond t={t} onPanel={i => site.current?.toPanel(i)} />
        </div>
        <Contact t={t} />
      </main>
      {open >= 0 && <ProjectDialog index={open} lang={lang} onClose={close} onNext={showNext} />}
    </>
  );
}
