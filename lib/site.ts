import type { Lang } from './content';
import { createGallery } from './gallery';
import { $, createKit } from './kit';
import { createScenes } from './scenes';

export interface Site {
  goTo(project: number): void;
  toDrawer(i: number): void;
  toPanel(i: number): void;
  toSection(id: string): void;
  dispose(): void;
}

/** Bütün hareketi başlatır. Bileşen kapanınca dispose() her şeyi durdurur. */
export function startSite(options: { lang: () => Lang; isOpen: () => boolean; startAt: number }): Site {
  const stop = new AbortController(),
    kit = createKit(stop.signal),
    gallery = createGallery(kit, { ...options, signal: stop.signal }),
    scenes = createScenes(kit);
  const loop = () => {
    if (stop.signal.aborted) return;
    if (!document.hidden && !options.isOpen()) scenes.step();
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  const to = (top: number) => scrollTo({ top, behavior: kit.S.still ? 'instant' : 'smooth' });
  if (options.startAt >= 0) scrollTo({ top: kit.yOf(0.16 + (0.62 * options.startAt) / 4), behavior: 'instant' });
  return {
    goTo: gallery.goTo,
    toDrawer: i => to(scenes.toolY(i)),
    toPanel: i => to(scenes.beyondY(i)),
    toSection(id) {
      if (id === 'projeler') return gallery.goTo(0);
      if (id === 'top') return to(0);
      if (id === 'araclar') return to(scenes.toolY(0));
      if (id === 'deneyim') return to(scenes.yearY(0));
      if (id === 'kodun-otesi') return to(scenes.beyondY(0));
      const y = $(`#${id}`).getBoundingClientRect().top + scrollY;
      to(y + innerHeight * (id === 'iletisim' ? 1.1 : id === 'hakkimda' ? 0.2 : 0));
    },
    dispose: () => stop.abort()
  };
}
