import { YEARS } from './content';
import { $, clamp, ease, loadImage, mix, seg, src, type Kit, type Picture } from './kit';

// Galeriden sonraki üç sahne: Hakkımda'daki masa, araç kutusunun çekmeceleri, dev yıllar.

/** Kaydırmanın oynattığı kare dizisi. Önce seyrek kareler, sonra aradakiler yüklenir. */
class Reel {
  asked = false;
  /** Yeni kare geldikçe artar, böylece sahne yeniden çizilir */
  dirty = 0;
  private frames: (Picture | undefined)[];
  constructor(
    private name: string,
    private count: number,
    private digits: number
  ) {
    this.frames = Array(count).fill(undefined);
  }
  load() {
    this.asked = true;
    const rank = (i: number) => (i % 9 ? (i % 3 ? 2 : 1) : 0),
      order = [...this.frames.keys()].sort((a, b) => rank(a) - rank(b));
    const next = async () => {
      for (let i = order.shift(); i !== undefined; i = order.shift())
        try {
          this.frames[i] = await loadImage(src(this.name + `${i}`.padStart(this.digits, '0')));
          this.dirty++;
        } catch {}
    };
    for (let n = 0; n < 5; n++) next();
  }
  near(i: number) {
    for (let d = 0; d < this.count; d++) {
      const f = this.frames[i - d] ?? this.frames[i + d];
      if (f) return f;
    }
  }
}
const kids = (e: HTMLElement) => [...e.children] as HTMLElement[];

export function createScenes({ S }: Kit) {
  const drawerReel = new Reel('t', 46, 2),
    deskReel = new Reel('a', 63, 3);
  const canvas = $<HTMLCanvasElement>('#drawers'),
    cx = canvas.getContext('2d')!,
    desk = $<HTMLCanvasElement>('#desk'),
    dx = desk.getContext('2d')!;
  const paper = $('#paper'),
    about = $('#hakkimda'),
    me = $('#me'),
    tool = $('#araclar'),
    kitList = $('#kit'),
    road = $('#deneyim'),
    years = $('#years'),
    roadList = $('#road'),
    beyond = $('#kodun-otesi'),
    notes = $('#beyond'),
    fig = $('.fig img');
  const links = [...document.querySelectorAll('header nav a')],
    parts = ['#hakkimda', '#araclar', '#deneyim', '#kodun-otesi', '#iletisim'].map(s => $(s));
  let ts = 0,
    ys = 0,
    as = 0,
    drawn = '',
    deskDrawn = '',
    kitOn = -1,
    yearOn = -1;
  const prog = (el: HTMLElement, H: number) => clamp(-el.getBoundingClientRect().top / (el.offsetHeight - H));

  function step() {
    const W = innerWidth,
      H = innerHeight,
      small = W < 760,
      tr = tool.getBoundingClientRect(),
      rr = road.getBoundingClientRect(),
      k = S.still ? 1 : 0.14;
    const ar = about.getBoundingClientRect();
    if (!deskReel.asked && ar.top < H * 4) deskReel.load();
    if (!drawerReel.asked && tr.top < H * 4) drawerReel.load();
    // Masa: dört adım yazı; kamera telefona yaklaşır, ekran yanar
    if (ar.top < H && ar.bottom > 0) {
      as = mix(as, prog(about, H), k);
      const u = as * 4,
        T = [
          [0, 0],
          [1, 13],
          [1.75, 30],
          [2.12, 45],
          [2.4, 53],
          [3, 57],
          [3.5, 62],
          [4, 62]
        ],
        j = Math.max(
          1,
          T.findIndex(x => x[0] >= u)
        ),
        f = Math.round(mix(T[j - 1][1], T[j][1], clamp((u - T[j - 1][0]) / (T[j][0] - T[j - 1][0]))));
      const d = Math.min(devicePixelRatio, 1.5),
        w = Math.round(desk.clientWidth * d),
        h = Math.round(desk.clientHeight * d),
        key = [f, w, h, deskReel.dirty].join();
      if (key !== deskDrawn) {
        const im = deskReel.near(f);
        if (im) {
          if (desk.width !== w || desk.height !== h) {
            desk.width = w;
            desk.height = h;
          }
          dx.fillStyle = '#0c0c0b';
          dx.fillRect(0, 0, w, h);
          dx.imageSmoothingQuality = 'high';
          const q = f / 62;
          if (small) {
            const s = (w * mix(1.75, 1.8, q)) / im.width,
              x = w / 2 - im.width * s * mix(0.44, 0.478, q),
              y = h * 0.125,
              hh = im.height * s,
              g = dx.createLinearGradient(0, y, 0, y + hh);
            dx.drawImage(im, x, y, im.width * s, hh);
            g.addColorStop(0, '#0c0c0b');
            g.addColorStop(0.18, '#0c0c0b00');
            g.addColorStop(0.7, '#0c0c0b00');
            g.addColorStop(1, '#0c0c0b');
            dx.fillStyle = g;
            dx.fillRect(0, y - 1, w, hh + 2);
          } else {
            const s = Math.max(w / im.width, h / im.height),
              x = (w - im.width * s) / 2 + w * mix(0.2, 0.245, q);
            dx.drawImage(im, x, (h - im.height * s) / 2, im.width * s, im.height * s);
          }
          deskDrawn = key;
        }
      }
      kids(me).forEach((e, i) => {
        const a = i ? seg(u, i - 0.06, i + 0.12) : 1,
          z = i < 3 ? seg(u, i + 0.8, i + 0.94) : 0,
          o = a * (1 - z);
        e.style.opacity = `${o}`;
        e.style.visibility = o > 0.01 ? 'visible' : 'hidden';
        e.style.marginTop = (1 - a) * 50 - z * 50 + 'px';
        const W = e.querySelectorAll('span'),
          l = S.still ? 1 : clamp((u - i + (i ? 0 : 0.4)) / (i === 2 ? 0.62 : 0.5));
        W.forEach((x, n) => x.classList.toggle('on', l * (W.length + 1) > n + 0.5));
      });
    }
    // Çekmeceler: t 0 kapalı, 1-5 o çekmece açık
    if (tr.top < H && tr.bottom > 0) {
      ts = mix(ts, prog(tool, H), k);
      const u = clamp((ts - 0.02) / 0.2 + 0.0, 0, 5),
        i = Math.min(4, u | 0),
        t = Math.min(5, i + ease(clamp((u - i) / 0.62))),
        f = Math.round(t * 9),
        on = t < 0.55 ? -1 : Math.min(4, Math.round(t) - 1);
      const d = Math.min(devicePixelRatio, 1.5),
        w = Math.round(canvas.clientWidth * d),
        h = Math.round(canvas.clientHeight * d),
        key = [f, w, h, drawerReel.dirty].join();
      if (key !== drawn) {
        const im = drawerReel.near(f);
        if (im) {
          canvas.width = w;
          canvas.height = h;
          const s = small ? (w / im.width) * 1.5 : Math.max(w / im.width, h / im.height),
            x = (w - im.width * s) * (small ? 0.98 : 0.5),
            y = (h - im.height * s) / 2;
          cx.imageSmoothingQuality = 'high';
          cx.drawImage(im, x, y, im.width * s, im.height * s);
          if (small) {
            const g = cx.createLinearGradient(0, y, 0, y + im.height * s);
            g.addColorStop(0, '#0c0c0b');
            g.addColorStop(0.2, '#0c0c0b00');
            g.addColorStop(0.78, '#0c0c0b00');
            g.addColorStop(1, '#0c0c0b');
            cx.fillStyle = g;
            cx.fillRect(0, y - 1, w, im.height * s + 2);
          }
          drawn = key;
        }
      }
      if (on !== kitOn) {
        kitOn = on;
        kids(kitList).forEach((e, j) => e.classList.toggle('on', j === on));
      }
    }
    // Yıllar: yenisi eskisinin üstüne açılır, resim rakamların içinde
    if (rr.top < H && rr.bottom > 0) {
      ys = mix(ys, prog(road, H), k);
      const u = clamp(ys * 4 - 0.02, 0, 3.98),
        Y = kids(years),
        now = Math.min(3, Math.floor(u + 0.14));
      Y.forEach((e, j) => {
        const a = j ? seg(u, j - 0.28, j + 0.06) : 1,
          b = j < 3 ? seg(u, j + 0.72, j + 1.06) : 0;
        e.style.clipPath = `inset(${(1 - a) * 100}% 0 ${b * 100}% 0)`;
        e.style.visibility = a > 0 && b < 1 ? 'visible' : 'hidden';
        e.style.backgroundPosition = `0 0,${YEARS[j].x} ${YEARS[j].y + (u - j - 0.4) * 22}%`;
      });
      if (now !== yearOn) {
        yearOn = now;
        kids(roadList).forEach((e, j) => {
          e.classList.toggle('on', j === now);
          e.inert = j !== now;
        });
      }
    }
    const b = beyond.getBoundingClientRect();
    if (b.top < H && b.bottom > 0) fig.style.transform = `translate(${S.sx * -8}px,${mix(40, -20, clamp((H - b.top) / (H + b.height)))}px)`;

    kids(notes).forEach(e => {
      if (e.getBoundingClientRect().top < H * 0.9) e.classList.add('in');
    });
    // Menüde bulunulan bölüm
    let at = S.p > 0.13 ? 0 : -1;
    parts.forEach((e, i) => {
      if (e.getBoundingClientRect().top < H * 0.5) at = i + 1;
    });
    links.forEach((a, i) => {
      if (i === at) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
  return {
    step,
    /** i numaralı çekmecenin açık olduğu yer */
    toolY: (i: number) => tool.offsetTop + paper.offsetTop + (0.16 + 0.2 * i) * (tool.offsetHeight - innerHeight),
    /** i numaralı yılın göründüğü yer */
    yearY: (i: number) => road.offsetTop + paper.offsetTop + (0.25 * i + 0.13) * (road.offsetHeight - innerHeight)
  };
}
