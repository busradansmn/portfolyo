import { clamp, type Motion } from './kit';

// İlk ekranda imleç, arkasında ışıklı bir iz ve kıvılcımlar bırakan küçük bir yıldızdır. Dokunmatik ekranda çalışmaz.
interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  t: number;
  life: number;
  a: number;
}
const TRAIL = 620;

export function createStar(S: Motion, isOpen: () => boolean, signal: AbortSignal) {
  const canvas = document.querySelector<HTMLCanvasElement>('#star'),
    c = canvas?.getContext('2d');
  if (!canvas || !c || !matchMedia('(hover:hover) and (pointer:fine)').matches) return () => {};
  let x = -99,
    y = -99,
    seen = false,
    on = 0,
    spin = 0,
    size = 1,
    empty = true,
    last = 0;
  let trail: [x: number, y: number, time: number][] = [],
    sparks: Spark[] = [];

  addEventListener(
    'pointermove',
    e => {
      if (e.pointerType !== 'mouse') return;
      const nx = e.clientX,
        ny = e.clientY,
        d = seen ? Math.hypot(nx - x, ny - y) : 0;
      if (!S.still && on > 0.5)
        for (let i = 0; i < Math.min(5, d / 13); i++) {
          const k = Math.random();
          sparks.push({
            x: x + (nx - x) * k,
            y: y + (ny - y) * k,
            vx: (Math.random() - 0.5) * 26,
            vy: 8 + Math.random() * 30,
            r: 1.4 + Math.random() * 3.6,
            t: 0,
            life: 0.7 + Math.random() * 1.1,
            a: Math.random() * 3
          });
        }
      x = nx;
      y = ny;
      seen = true;
    },
    { passive: true, signal }
  );
  document.documentElement.addEventListener(
    'pointerleave',
    () => {
      seen = false;
    },
    { signal }
  );
  signal.addEventListener('abort', () => document.body.classList.remove('star'));

  /** Dört kollu yıldız */
  const star = (px: number, py: number, r: number, turn: number) => {
    c.save();
    c.translate(px, py);
    c.rotate(turn);
    c.beginPath();
    c.moveTo(r, 0);
    for (let i = 0; i < 4; i++) {
      const t = (i * Math.PI) / 2,
        m = t + Math.PI / 4,
        n = t + Math.PI / 2;
      c.quadraticCurveTo(Math.cos(m) * r * 0.16, Math.sin(m) * r * 0.16, Math.cos(n) * r, Math.sin(n) * r);
    }
    c.fill();
    c.restore();
  };

  return (visible: number) => {
    const n = performance.now(),
      dt = clamp((n - last) / 1000, 0, 0.05);
    last = n;
    on = visible > 0.02 && !isOpen() ? visible : 0;
    document.body.classList.toggle('star', seen && on > 0.5);
    if (!on && empty) return;
    const d = Math.min(devicePixelRatio, 2),
      w = Math.round(innerWidth * d),
      h = Math.round(innerHeight * d);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    c.setTransform(d, 0, 0, d, 0, 0);
    c.clearRect(0, 0, innerWidth, innerHeight);
    empty = !on;
    if (!on) {
      trail = [];
      sparks = [];
      return;
    }
    // Işıklı iz
    if (seen) trail.push([x, y, n]);
    trail = trail.filter(p => n - p[2] < TRAIL);
    c.globalCompositeOperation = 'lighter';
    c.lineCap = 'round';
    if (!S.still)
      for (let i = 1; i < trail.length; i++) {
        const a = trail[i - 1],
          b = trail[i],
          k = 1 - (n - b[2]) / TRAIL;
        if (a[0] === b[0] && a[1] === b[1]) continue;
        c.strokeStyle = `rgba(233,196,128,${0.55 * k * k * on})`;
        c.lineWidth = 0.5 + 5 * k * k;
        c.beginPath();
        c.moveTo(a[0], a[1]);
        c.lineTo(b[0], b[1]);
        c.stroke();
      }
    // Dökülen küçük yıldızlar
    sparks = sparks.filter(p => (p.t += dt) < p.life);
    for (const p of sparks) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.985;
      const k = 1 - p.t / p.life;
      c.fillStyle = `rgba(247,226,184,${k * (0.6 + 0.4 * Math.sin(p.t * 16 + p.a)) * on})`;
      star(p.x, p.y, p.r * (1 + k), p.a + p.t);
    }
    c.globalCompositeOperation = 'source-over';
    if (!seen) return;
    // Yıldızın kendisi; bağlantıların üstünde büyür
    const hot = document.elementFromPoint(x, y)?.closest('a,button');
    size += ((hot ? 1.7 : 1) - size) * 0.18;
    spin += dt * (hot ? 2.2 : 0.5);
    const g = c.createRadialGradient(x, y, 0, x, y, 34 * size);
    g.addColorStop(0, `rgba(240,205,140,${0.42 * on})`);
    g.addColorStop(1, 'rgba(240,205,140,0)');
    c.fillStyle = g;
    c.fillRect(x - 70, y - 70, 140, 140);
    c.shadowColor = `rgba(12,12,11,${0.9 * on})`;
    c.shadowBlur = 9 * d;
    c.fillStyle = `rgba(255,214,132,${on})`;
    star(x, y, 17 * size, spin);
    c.shadowBlur = 0;
    star(x, y, 9 * size, spin + Math.PI / 4);
    c.fillStyle = `rgba(255,248,232,${on})`;
    star(x, y, 9 * size, spin);
  };
}
