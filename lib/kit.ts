// Yardımcılar: yumuşatma, kaydırma ve imleç takibi, görsel yükleme.
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const ease = (k: number) => k * k * (3 - 2 * k);
export const seg = (t: number, a: number, b: number) => ease(clamp((t - a) / (b - a)));

export type Picture = ImageBitmap | HTMLImageElement;
export async function loadImage(url: string): Promise<Picture> {
  try {
    return await createImageBitmap(await (await fetch(url)).blob());
  } catch {
    const i = new Image();
    i.src = url;
    await i.decode();
    return i;
  }
}
export const src = (name: string) => `/images/${name}.webp`;

export function $<T extends HTMLElement = HTMLElement>(selector: string): T {
  const e = document.querySelector<T>(selector);
  if (!e) throw new Error(`Bulunamadı: ${selector}`);
  return e;
}

export interface Motion {
  /** Galeri: 0 isim, .92 resim duvarı */ p: number;
  /** Giriş: 0 karakter, 1 isim ikiye ayrıldı */ h: number;
  /** Hız */ v: number;
  /** İmleç, -1 ile 1 arası; sx ve sy yumuşatılmış hâli */ mx: number;
  my: number;
  sx: number;
  sy: number;
  /** Saniye */ t: number;
  /** İmleç yeni hareket ettiyse 1 */ hot: number;
  /** Kullanıcı hareketi azaltmak istiyor */ still: boolean;
}

const LAST = 0.92;
export function createKit(signal: AbortSignal) {
  const S: Motion = {
    p: 0,
    h: 0,
    v: 0,
    mx: 0,
    my: 0,
    sx: 0,
    sy: 0,
    t: 0,
    hot: 0,
    still: matchMedia('(prefers-reduced-motion:reduce)').matches
  };
  const stage = $('#stage');
  let moved = 0;
  addEventListener(
    'pointermove',
    e => {
      S.mx = (e.clientX / innerWidth) * 2 - 1;
      S.my = 1 - (e.clientY / innerHeight) * 2;
      moved = performance.now();
    },
    { passive: true, signal }
  );
  const head = () => innerHeight * 1.15,
    span = () => stage.offsetHeight - innerHeight - head();
  const target = () => clamp((scrollY - head()) / span()) * LAST,
    first = () => clamp(scrollY / head());
  return {
    S,
    /** Galerideki bir konumun sayfadaki yeri */
    yOf: (p: number) => head() + (p / LAST) * span(),
    /** Her karede çalışır */
    run(draw: (s: Motion) => void) {
      let last = performance.now();
      const loop = (n: number) => {
        if (signal.aborted) return;
        const dt = clamp((n - last) / 1000, 0.001, 0.05);
        last = n;
        if (!document.hidden) {
          const g = target(),
            o = S.p,
            k = 1 - Math.exp(-dt * 5),
            fast = 1 - Math.exp(-dt * 6);
          S.p = S.still ? g : mix(S.p, g, fast);
          if (Math.abs(S.p - g) < 1e-5) S.p = g;
          S.h = S.still ? first() : mix(S.h, first(), fast);
          S.v = mix(S.v, (S.p - o) / dt, 0.2);
          S.hot = mix(S.hot, moved && n - moved < 3500 ? 1 : 0, k * 0.5);
          S.sx = mix(S.sx, S.mx, k);
          S.sy = mix(S.sy, S.my, k);
          S.t = S.still ? 0 : n / 1000;
          draw(S);
        }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
  };
}
export type Kit = ReturnType<typeof createKit>;
