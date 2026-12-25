import { LinearFilter, Mesh, PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, Texture, Vector2, WebGLRenderer } from 'three';
import { PROJECTS, TEXT, type Lang } from './content';
import { createCharacter } from './character';
import { createStar } from './star';
import { $, clamp, ease, loadImage, mix, seg, src, type Kit } from './kit';

// Galeri: isim ikiye ayrılır, beş proje bir eğri üzerinde geçer, sonunda resimler bir duvara dönüşür.
const vs = `uniform float bend,w;varying vec2 v;
void main(){v=vec2(uv.x,1.-uv.y);vec4 p=modelMatrix*vec4(position,1.);
p.z-=(p.x*p.x*.026+p.y*p.y*.018)*w;p.z+=sin(uv.x*3.14159)*abs(bend)*.5;p.y+=sin((uv.x-.5)*3.14159)*bend*.10;
gl_Position=projectionMatrix*viewMatrix*p;}`;
const fs = `uniform sampler2D map;uniform float on,op,ta,z;uniform vec2 par;varying vec2 v;
void main(){vec2 s=ta>.75?vec2(.75/ta,1.):vec2(1.,ta/.75);vec2 q=(v-.5)*s*(.92/z)+.5+par*.035;
vec3 c=texture2D(map,q).rgb;vec3 g=vec3(dot(c,vec3(.3,.59,.11)))*vec3(1.02,1.,.96);
gl_FragColor=vec4(mix(g*.34,c,on),op);}`;

interface Options {
  lang: () => Lang;
  isOpen: () => boolean;
  signal: AbortSignal;
}

export function createGallery(kit: Kit, { lang, isOpen, signal }: Options) {
  const { S, yOf } = kit;
  const canvas = $<HTMLCanvasElement>('#c'),
    character = createCharacter(),
    star = createStar(S, isOpen, signal);
  // WebGL yoksa resimler çizilmez ama yazılar ve proje sayfaları çalışır.
  let R: WebGLRenderer | undefined;
  try {
    R = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    R.setClearColor('#0c0c0b', 1);
  } catch {}
  const scene = new Scene(),
    cam = new PerspectiveCamera(30, 1, 0.1, 100),
    geo = new PlaneGeometry(1, 1, 36, 36),
    bend = { value: 0 };
  const names = [...PROJECTS.map(d => d.id), 'a-hero', 'b-hero'];
  const tex = names.map(name => {
    const map = new Texture();
    map.minFilter = LinearFilter;
    map.generateMipmaps = false;
    map.flipY = false;
    const t = { map, ratio: 0.75, ready: false };
    loadImage(src(name))
      .then(m => {
        if (signal.aborted) return;
        map.image = m;
        map.needsUpdate = true;
        t.ratio = m.width / m.height;
        t.ready = true;
      })
      .catch(() => {});
    return t;
  });
  const card = (i: number) => {
    const m = new Mesh(
      geo,
      new ShaderMaterial({
        transparent: true,
        vertexShader: vs,
        fragmentShader: fs,
        uniforms: {
          map: { value: tex[i].map },
          on: { value: 1 },
          op: { value: 1 },
          ta: { value: 0.75 },
          par: { value: new Vector2() },
          z: { value: 1 },
          w: { value: 1 },
          bend
        }
      })
    );
    m.frustumCulled = false;
    scene.add(m);
    return m;
  };
  const main = PROJECTS.map((_, i) => card(i)),
    wall: ReturnType<typeof card>[] = [];
  for (let c = -3; c <= 3; c++)
    for (let r = -1; r <= 1; r++)
      if (r || Math.abs(c) > 2) {
        const i = (c * 3 + r * 2 + 21) % names.length,
          m = card(i);
        m.userData = { c, r, i };
        wall.push(m);
      }

  const root = document.documentElement,
    n1 = $('#n1'),
    n2 = $('#n2'),
    title = $('#ti'),
    text = $('#bt'),
    open = $('#open'),
    count = $('#count'),
    number = $('#count span'),
    bar = $('#count b'),
    hint = $('#hint'),
    hello = $('#hello'),
    paper = $('#paper'),
    end = $('#iletisim'),
    meet = $('#iletisim > div');
  let W = 0,
    H = 0,
    small = false,
    vh = 0,
    vw = 0,
    w1 = 0,
    w2 = 0;
  const textWidth = (e: HTMLElement) => {
    const r = document.createRange();
    r.selectNodeContents(e);
    return r.getBoundingClientRect().width;
  };
  const size = () => {
    W = innerWidth;
    H = innerHeight;
    small = W < 760;
    R?.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    R?.setSize(W, H, false);
    cam.aspect = W / H;
    cam.position.z = 11;
    cam.updateProjectionMatrix();
    vh = 22 * Math.tan((15 * Math.PI) / 180);
    vw = vh * cam.aspect;
    w1 = textWidth(n1);
    w2 = textWidth(n2);
  };
  addEventListener('resize', size, { signal });
  size();
  document.fonts.ready.then(() => {
    if (!signal.aborted) size();
  });

  let t0: number | undefined,
    shown = -1,
    shownLang: Lang = 'tr',
    now = 0;
  const goTo = (i: number) => scrollTo({ top: yOf(0.16 + (0.62 * clamp(i, 0, 4)) / 4), behavior: S.still ? 'instant' : 'smooth' });
  const inStage = () => scrollY < yOf(0.82) && !isOpen();

  kit.run(s => {
    const p = s.p,
      pr = paper.getBoundingClientRect(),
      er = end.getBoundingClientRect();
    t0 ??= s.t;
    const it = s.still ? 9 : s.t - t0,
      a = ease(clamp((it - 0.2) / 1.1)),
      b0 = ease(clamp((it - 0.9) / 1.4)),
      h0 = s.h,
      sp = seg(h0, 0.12, 0.88),
      b = seg(h0, 0.34, 0.96);
    const enter = seg(p, 0.03, 0.17),
      q = clamp((p - 0.16) / 0.62) * 4,
      qi = Math.min(3, q | 0),
      qq = qi + ease(clamp((q - qi - 0.18) / 0.64)),
      g = seg(p, 0.8, 0.92);
    // Yazılar okunurken duvar geri çekilir, sonda geri gelir
    const lit = Math.max(1 - seg(-pr.top / H, -0.75, -0.1), seg(1 - er.top / H, 0.25, 1)),
      e = seg(1 - er.top / H, 0.8, 1.5);
    canvas.style.opacity = `${lit}`;
    canvas.style.visibility = lit > 0.004 ? 'visible' : 'hidden';
    meet.style.setProperty('--e', `${e}`);
    bend.value = mix(bend.value, clamp(s.v * 7, -1.4, 1.4), 0.12);
    // İsim
    const f0 = parseFloat(getComputedStyle(n1).fontSize),
      op = H * 0.305 + enter * H * 0.45,
      no = a * (1 - seg(p, 0.1, 0.17));
    // Önce iki isim karakterin yanında birlikte durur, sonra ayrılır
    const up = (1 - a) * f0 * 0.4,
      g0 = small ? 0 : W * 0.026,
      x1 = small ? 0 : (g0 - (W - w1) / 2) * (1 - sp),
      x2 = small ? 0 : (g0 - (W - w2) / 2) * (1 - sp),
      y2 = H * (small ? 0.205 : 0.325),
      y1 = y2 - f0 * (small ? 1.02 : 0.93);
    n1.style.transform = `translate(${x1}px, calc(-50% + ${mix(y1 + up, -op, sp)}px))`;
    n2.style.transform = `translate(${x2}px, calc(-50% + ${mix(y2 + up * 1.6, op, sp)}px))`;
    n1.style.opacity = n2.style.opacity = `${no}`;
    n1.style.visibility = n2.style.visibility = no > 0.01 ? 'visible' : 'hidden';
    hint.style.opacity = hello.style.opacity = `${1 - seg(h0, 0.02, 0.3)}`;
    if (it > 0.55) hello.classList.add('go');
    character(s, ease(clamp((it - 0.1) / 1.8)), W, H, small);
    root.style.setProperty('--h', `${seg(p, 0.12, 0.18)}`);
    star(1 - seg(h0, 0.55, 0.95));
    if (lit > 0.004 && R) {
      const h1 = vh * (small ? 0.56 : 0.7),
        gh = vh * 0.52,
        drift = Math.sin(s.t * 0.06) * 0.3;
      main.forEach((m, i) => {
        const U = m.material.uniforms,
          d = i - qq,
          f = Math.exp(-d * d * 2.2),
          h = mix(mix(vh * 0.3 * b, h1 * (small ? 0.86 : 1), enter) * mix(1, 0.8 + 0.2 * f, enter), gh, g);
        const xi = (i - 2) * (vh * 0.3 * 0.75 + 0.16),
          xr = d * (small ? vw * 0.86 : vh * 0.72 * 0.75 + 0.95),
          gx = (i - 2) * (gh * 0.75 + 0.14) + drift;
        m.position.set(
          mix(mix(xi, xr, enter), gx, g) - s.sx * 0.12 * (1 - g),
          mix(mix(0, small ? 0.82 : 0.42, enter), 0, g) + s.sy * 0.06,
          0
        );
        m.scale.set(h * 0.75, h, 1);
        U.on.value = mix(mix(0.6, 0.08 + 0.92 * f, enter), 0, g);
        U.op.value = clamp(b * 1.7 - i * 0.14) * (tex[i].ready ? 1 : 0);
        U.ta.value = tex[i].ratio;
        U.par.value.set(mix(clamp(d, -1.5, 1.5) * 0.9, 0, g) - s.sx * 0.35, -s.sy * 0.3);
        U.z.value = mix(1, 1 + 0.06 * f, enter);
        U.w.value = mix(0.25, 1, Math.max(enter, g));
        m.position.y -= (1 - b) * vh * 0.1;
        if (g > 0) {
          const x = m.position.x - (s.sx * vw) / 2,
            y = m.position.y - (s.sy * vh) / 2;
          U.on.value += g * s.hot * 0.62 * Math.exp(-(x * x + y * y) * 0.42);
        }
      });
      wall.forEach(m => {
        const { c, r } = m.userData as { c: number; r: number },
          U = m.material.uniforms;
        m.visible = g > 0.01;
        if (!m.visible) return;
        m.scale.set(gh * 0.75, gh, 1);
        m.position.set(c * (gh * 0.75 + 0.14) + drift - s.sx * 0.12, r * (gh + 0.14) * mix(1.7, 1, g) + s.sy * 0.06, 0);
        const t = tex[m.userData.i as number];
        U.ta.value = t.ratio;
        U.op.value = g * (t.ready ? 1 : 0);
        const x = m.position.x - (s.sx * vw) / 2,
          y = m.position.y - (s.sy * vh) / 2;
        U.on.value = s.hot * 0.62 * Math.exp(-(x * x + y * y) * 0.42);
      });
      R.render(scene, cam);
    }
    // Ortadaki projenin yazıları
    now = Math.round(qq);
    if (now !== shown || lang() !== shownLang) {
      shown = now;
      shownLang = lang();
      const [name, about] = PROJECTS[now][shownLang];
      title.textContent = name;
      text.textContent = about;
      number.textContent = `${now + 1}`;
      open.setAttribute('aria-label', `${TEXT[shownLang].open}: ${name}`);
    }
    const near = clamp(1 - Math.abs(qq - now) * 3.4),
      out = clamp(1 - g * 2.4),
      vis = seg(enter, 0.7, 1) * out * near;
    title.style.opacity = `${vis}`;
    title.style.transform = `translate(${(now - qq) * W * 0.34}px,0)`;
    text.style.opacity = open.style.opacity = `${vis}`;
    open.style.visibility = vis > 0.3 ? 'visible' : 'hidden';
    count.style.opacity = `${seg(enter, 0.8, 1) * out}`;
    bar.style.width = (qq / 4) * 100 + '%';
  });

  // Fareyle sürükleme, resme tıklama, ok tuşları
  let drag: { x: number; y: number; mouse: boolean } | null = null;
  $('#stage').addEventListener(
    'pointerdown',
    e => {
      if ((e.target as Element).closest('button') || e.button) return;
      drag = { x: e.clientX, y: scrollY, mouse: e.pointerType === 'mouse' };
      if (drag.mouse) document.body.classList.add('g');
    },
    { signal }
  );
  addEventListener(
    'pointermove',
    e => {
      if (drag?.mouse && inStage() && Math.abs(e.clientX - drag.x) > 4)
        scrollTo({ top: drag.y + (drag.x - e.clientX) * 4.2, behavior: 'instant' });
    },
    { signal }
  );
  addEventListener(
    'pointercancel',
    () => {
      drag = null;
    },
    { signal }
  );
  addEventListener(
    'pointerup',
    e => {
      document.body.classList.remove('g');
      const d = drag;
      drag = null;
      if (!d || Math.abs(e.clientX - d.x) >= 6 || Math.abs(scrollY - d.y) >= 6 || !inStage()) return;
      const x = (e.clientX / W - 0.5) * vw,
        y = (0.5 - e.clientY / H) * vh,
        i = main.findIndex(m => Math.abs(x - m.position.x) < m.scale.x / 2 && Math.abs(y - m.position.y) < m.scale.y / 2);
      if (i < 0) return;
      if (i === now && S.p > 0.13) location.hash = PROJECTS[i].id;
      else goTo(i);
    },
    { signal }
  );
  addEventListener(
    'keydown',
    e => {
      if (!inStage() || !/Arrow(Left|Right)/.test(e.key)) return;
      e.preventDefault();
      goTo(S.p < 0.1 ? 0 : now + (e.key === 'ArrowRight' ? 1 : -1));
    },
    { signal }
  );
  open.addEventListener(
    'click',
    () => {
      location.hash = PROJECTS[now].id;
    },
    { signal }
  );

  signal.addEventListener('abort', () => {
    geo.dispose();
    [...main, ...wall].forEach(m => m.material.dispose());
    tex.forEach(t => t.map.dispose());
    R?.dispose();
  });
  return { goTo };
}
