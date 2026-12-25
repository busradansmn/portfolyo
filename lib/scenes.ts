import { YEARS } from './content';
import poses from './pose.json';
import { $, clamp, ease, loadImage, mix, seg, src, type Kit, type Picture } from './kit';

// Galeriden sonraki sahneler: dolap (üstünde Hakkımda, çekmecelerinde araç kutusu), dev yıllar, kodun ötesi.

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

type Point = [number, number];
/** Her karede telefon ekranının yeri: ne kadar yanık, sonra dört köşesi (0-1 arası) */
const POSES = poses as unknown as [number, Point, Point, Point, Point][];

// Tek ve kesintisiz bir çekim. Uzunluklar "kaç ekran boyu kaydırıldığı" ile ölçülür:
// 0 - 4.4 telefonun yanındaki yazılar, sonra çekmecelere iniş, sonra beş çekmece.
const DOWN = 4.4,
  OPEN = 5.5,
  EACH = 1.05,
  LENGTH = 10.4;
// Kaydırma -> kameranın yeri (0-1 telefona yürüyüş, 1-2 ilk çekmeceye iniş)
const WALK = [
  [0, 0],
  [1.1, 0.32],
  [2, 0.55],
  [2.9, 0.8],
  [3.7, 1],
  [DOWN, 1],
  [OPEN, 2]
];
function moment(d: number) {
  if (d > OPEN) {
    const q = clamp((d - OPEN - 0.4) / EACH, 0, 4),
      i = Math.min(3, Math.floor(q));
    return 2 + i + ease(clamp((q - i) / 0.62));
  }
  const j = Math.max(
      1,
      WALK.findIndex(x => x[0] >= d)
    ),
    a = WALK[j - 1],
    b = WALK[j];
  return mix(a[1], b[1], clamp((d - a[0]) / (b[0] - a[0])));
}
const frameOf = (m: number) => Math.round(m <= 1 ? m * 33 : m <= 2 ? 33 + (m - 1) * 18 : 51 + (m - 2) * 9);

/** Düz bir dikdörtgeni dört köşeye oturtan CSS dönüşümü. Keskin telefon ekranı görüntüdeki telefonun tam üstüne gelir. */
function toCorners([[x0, y0], [x1, y1], [x2, y2], [x3, y3]]: Point[], w: number, h: number) {
  const a = x1 - x2,
    b = x3 - x2,
    c = x0 - x1 + x2 - x3,
    d = y1 - y2,
    e = y3 - y2,
    f = y0 - y1 + y2 - y3,
    n = a * e - b * d,
    g = (c * e - b * f) / n,
    i = (a * f - c * d) / n;
  return `matrix3d(${[(x1 - x0 + g * x1) / w, (y1 - y0 + g * y1) / w, 0, g / w, (x3 - x0 + i * x3) / h, (y3 - y0 + i * y3) / h, 0, i / h, 0, 0, 1, 0, x0, y0, 0, 1].join()})`;
}
const topOf = (e: HTMLElement) => e.getBoundingClientRect().top + scrollY;
const show = (e: HTMLElement, o: number) => {
  e.style.opacity = `${o}`;
  e.style.visibility = o > 0.01 ? 'visible' : 'hidden';
};

export function createScenes({ S }: Kit) {
  const film = new Reel('s', 88, 3),
    desk = $<HTMLCanvasElement>('#desk'),
    dx = desk.getContext('2d')!;
  const scene = $('#scene'),
    pin = $('#scene .pin'),
    screen = $('#screen'),
    about = $('#about'),
    me = $('#me'),
    tools = $('#tools'),
    kitList = $('#kit'),
    road = $('#deneyim'),
    years = $('#years'),
    roadList = $('#road'),
    beyond = $('#kodun-otesi'),
    panels = $('#beyond');
  const links = [...document.querySelectorAll('header nav a')],
    parts = ['#hakkimda', '#araclar', '#deneyim', '#kodun-otesi', '#iletisim'].map(s => $(s));
  let D = 0,
    ys = 0,
    bs = 0,
    drawn = '',
    kitOn = -1,
    yearOn = -1,
    beyondOn = -1;
  const prog = (el: HTMLElement, H: number) => clamp(-el.getBoundingClientRect().top / (el.offsetHeight - H));

  function cabinet(box: DOMRect, small: boolean, k: number) {
    const unit = scene.offsetHeight / (LENGTH + 1),
      goal = clamp(-box.top / unit, 0, LENGTH);
    D = Math.abs(D - goal) < 1e-4 ? goal : mix(D, goal, k);
    const u = D / 1.1,
      m = moment(D),
      f = frameOf(m),
      w = desk.clientWidth,
      h = desk.clientHeight,
      down = seg(m, 1, 1.85);
    // Görüntünün ekrandaki yeri
    let iw: number, x: number, y: number;
    if (small) {
      iw = w * mix(1.9, 1.5, down);
      x = mix(w / 2 - iw * 0.645, (w - iw) * 0.98, down);
      y = mix(h * 0.125, h * 0.385 - iw * 0.28125, down);
    } else {
      iw = Math.max(w, (h * 16) / 9);
      x = (w - iw) / 2 + w * 0.1 * (1 - down);
      y = (h - iw * 0.5625) / 2;
    }
    const ih = iw * 0.5625,
      key = [f, w, h, film.dirty, Math.floor(x)].join(),
      im = key === drawn ? undefined : film.near(f);
    if (im) {
      const d = Math.min(devicePixelRatio, 1.5),
        cw = Math.round(w * d),
        ch = Math.round(h * d);
      if (desk.width !== cw || desk.height !== ch) {
        desk.width = cw;
        desk.height = ch;
      }
      dx.setTransform(d, 0, 0, d, 0, 0);
      dx.fillStyle = '#0c0c0b';
      dx.fillRect(0, 0, w, h);
      dx.imageSmoothingQuality = 'high';
      dx.drawImage(im, x, y, iw, ih);
      if (small) {
        const g = dx.createLinearGradient(0, y, 0, y + ih);
        g.addColorStop(0, '#0c0c0b');
        g.addColorStop(0.16, '#0c0c0b00');
        g.addColorStop(0.82, '#0c0c0b00');
        g.addColorStop(1, '#0c0c0b');
        dx.fillStyle = g;
        dx.fillRect(0, y - 1, w, ih + 2);
      }
      drawn = key;
    }
    // Telefonun keskin ekranı
    const pose = POSES[f];
    if (pose) {
      const [lit, ...corners] = pose,
        o = lit * (small ? 1 - seg(m, 1.1, 1.4) : 1);
      show(screen, corners[2][1] > 0 ? o : 0);
      screen.style.transform = toCorners(
        corners.map(([a, b]) => [x + a * iw, y + b * ih]),
        420,
        885
      );
    } else show(screen, 0);
    // Yazılar: önce Hakkımda, sonra araç kutusu
    const ao = 1 - seg(m, 1.02, 1.3);
    pin.style.setProperty('--ab', `${1 - down}`);
    show(about, ao);
    show(tools, seg(m, 1.55, 1.95));
    kids(me).forEach((e, i) => {
      const a = i ? seg(u, i - 0.06, i + 0.12) : 1,
        z = i < 3 ? seg(u, i + 0.8, i + 0.94) : 0,
        o = a * (1 - z);
      e.style.opacity = `${o}`;
      e.style.visibility = o * ao > 0.01 ? 'visible' : 'hidden';
      e.style.marginTop = (1 - a) * 50 - z * 50 + 'px';
      const words = e.querySelectorAll('span'),
        read = S.still ? 1 : clamp((u - i + (i ? 0 : 0.4)) / (i === 2 ? 0.62 : 0.5));
      words.forEach((word, n) => word.classList.toggle('on', read * (words.length + 1) > n + 0.5));
    });
    const on = m < 1.6 ? -1 : Math.min(4, Math.round(m) - 2);
    if (on !== kitOn) {
      kitOn = on;
      kids(kitList).forEach((e, j) => e.classList.toggle('on', j === on));
    }
  }

  function step() {
    const H = innerHeight,
      small = innerWidth < 760,
      rr = road.getBoundingClientRect(),
      box = scene.getBoundingClientRect(),
      k = S.still ? 1 : 0.14;
    if (!film.asked && box.top < H * 4) film.load();
    if (box.top < H && box.bottom > 0) cabinet(box, small, k);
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
    // Kodun ötesi: üç görsel, okunan genişler
    const b = beyond.getBoundingClientRect();
    if (b.top < H && b.bottom > 0) {
      bs = mix(bs, prog(beyond, H), k);
      const q = clamp((bs - 0.08) / 0.84) * 2,
        i = Math.min(1, Math.floor(q)),
        at = i + ease(clamp((q - i - 0.3) / 0.4)),
        on = Math.round(at);
      kids(panels).forEach((e, n) => {
        const a = clamp(1 - Math.abs(n - at));
        e.style.setProperty('--a', `${a}`);
        e.style.setProperty('--w', `${1 + (small ? 3.4 : 3.2) * a}`);
        if (on !== beyondOn) e.classList.toggle('on', n === on);
      });
      beyondOn = on;
    }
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
    toolY: (i: number) => topOf(scene) + (OPEN + 0.12 + i * EACH) * innerHeight,
    /** i numaralı yılın göründüğü yer */
    yearY: (i: number) => topOf(road) + (0.25 * i + 0.13) * (road.offsetHeight - innerHeight),
    /** Kodun ötesinde i numaralı görselin açık olduğu yer */
    beyondY: (i: number) => topOf(beyond) + (0.08 + 0.42 * i) * (beyond.offsetHeight - innerHeight)
  };
}
