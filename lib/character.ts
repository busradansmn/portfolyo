import { $, clamp, loadImage, seg, src, type Motion, type Picture } from './kit';

// Karakter: kesilmiş bir resim. Gözleri her karede yeniden çizilir, böylece imleci takip eder.
const PIC = {
  w: 1580,
  h: 2278,
  rect: [619, 350, 389, 158],
  eyes: [
    [706, 412, 39.2, 41.4],
    [937, 452, 42.6, 42.6]
  ]
} as const;

export function createCharacter() {
  const canvas = $<HTMLCanvasElement>('#her'),
    c = canvas.getContext('2d')!;
  const eyes = document.createElement('canvas'),
    e = eyes.getContext('2d')!;
  eyes.width = PIC.rect[2] * 2;
  eyes.height = PIC.rect[3] * 2;
  let pics: Picture[] | undefined;
  Promise.all(['her', 'her-clean', 'her-iris'].map(n => loadImage(src(n))))
    .then(a => {
      pics = a;
    })
    .catch(() => {});

  return (s: Motion, on: number, W: number, H: number, small: boolean) => {
    const out = seg(s.h, 0.16, 0.74),
      o = on * (1 - out);
    canvas.style.opacity = `${o}`;
    canvas.style.visibility = o > 0.01 ? 'visible' : 'hidden';
    if (!pics || o <= 0.01) return;
    const d = Math.min(devicePixelRatio, 1.5),
      w = Math.round(W * d),
      h = Math.round(H * d);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const [img, clean, iris] = pics,
      breath = Math.sin(s.t * 1.1) * 0.003;
    const k = (H * d * (small ? 1.02 : 1.33) * (1 + breath + out * 0.05)) / PIC.h;
    const x = w * (small ? 0.5 : 0.735) - PIC.w * 0.56 * k - s.sx * 8 * d;
    const y = h * (small ? 0.085 : 0.075) + (1 - on) * h * 0.05 + out * h * 0.1 + s.sy * 5 * d;
    // Nereye bakıyor: imlecin gözlüğe göre yeri
    const fx = (x + 815 * k) / d,
      fy = (y + 430 * k) / d;
    const gx = s.hot * clamp((((s.sx + 1) / 2) * W - fx) / (W * 0.45), -1, 1) * 0.27;
    const gy = s.hot * clamp((((1 - s.sy) / 2) * H - fy) / (H * 0.55), -1, 1) * 0.13;
    e.globalCompositeOperation = 'copy';
    e.drawImage(clean, 0, 0, eyes.width, eyes.height);
    e.globalCompositeOperation = 'source-atop';
    PIC.eyes.forEach(([cx, cy, rx, ry], i) =>
      e.drawImage(
        iris,
        (0.006 + i * 0.5) * iris.width,
        0,
        0.488 * iris.width,
        iris.height,
        (cx - rx + gx * rx - PIC.rect[0]) * 2,
        (cy - ry + gy * ry - PIC.rect[1]) * 2,
        rx * 4,
        ry * 4
      )
    );
    c.clearRect(0, 0, w, h);
    c.imageSmoothingQuality = 'high';
    c.drawImage(img, x, y, PIC.w * k, PIC.h * k);
    c.drawImage(eyes, x + PIC.rect[0] * k, y + PIC.rect[1] * k, PIC.rect[2] * k, PIC.rect[3] * k);
  };
}
