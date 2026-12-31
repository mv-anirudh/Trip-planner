/**
 * One firework show on a canvas. A big rocket bursts into sparks that gather into the year, hold, then
 * fall; smaller rockets go off around it. Everything is worked out from the clock, so a slow phone drops
 * frames but keeps the timing.
 */
const COLOURS = ["#ffd43b", "#f2a33a", "#e2452f", "#9fd3ea", "#fffaee"];

export const SHOW_MS = 9000;
const BURST = 0.95; // the big one goes off
const FALL = 7; // the year lets go

// Small rockets: when they burst, and where, as a share of the screen.
const SHELLS = [
  { at: 1.7, x: 0.16, y: 0.16 },
  { at: 2.3, x: 0.85, y: 0.12 },
  { at: 3.0, x: 0.1, y: 0.4 },
  { at: 3.5, x: 0.91, y: 0.42 },
  { at: 4.2, x: 0.3, y: 0.09 },
  { at: 4.7, x: 0.74, y: 0.13 },
  { at: 5.4, x: 0.14, y: 0.38 },
  { at: 5.7, x: 0.87, y: 0.4 },
  { at: 6.3, x: 0.24, y: 0.13 },
  { at: 6.7, x: 0.8, y: 0.15 },
  { at: 7.3, x: 0.5, y: 0.2 },
];
const CLIMB = 0.8;

/** Evenly spaced points inside the year's numerals, measured from their centre. */
function pointsFor(text: string, width: number) {
  const c = document.createElement("canvas");
  c.width = Math.ceil(width);
  c.height = Math.ceil(width * 0.62);
  const g = c.getContext("2d", { willReadFrequently: true });
  if (!g) return [];
  g.font = `900 ${width * 0.42}px ${getComputedStyle(document.body).fontFamily}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  // pulled tall and narrow, like the site's poster type
  g.translate(c.width / 2, c.height * 0.52);
  g.scale(1, 1.55);
  g.fillText(text, 0, 0, c.width);
  const { data } = g.getImageData(0, 0, c.width, c.height);
  const step = Math.max(4.4, width / 82);
  const out: { x: number; y: number }[] = [];
  for (let y = step / 2; y < c.height; y += step)
    for (let x = step / 2; x < c.width; x += step)
      if (data[(Math.floor(y) * c.width + Math.floor(x)) * 4 + 3] > 128) out.push({ x: x - c.width / 2, y: y - c.height / 2 });
  return out;
}

export function startFireworks(canvas: HTMLCanvasElement, year: string): () => void {
  const g = canvas.getContext("2d");
  if (!g) return () => {};
  const W = canvas.clientWidth;
  const H = canvas.clientHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  g.scale(dpr, dpr);

  const cx = W > H ? W * 0.34 : W / 2; // wide screens leave the right side to the Pappanji (.ny-copy)
  const cy = H * 0.215;
  const size = Math.min(W * 0.9, H * 0.62);
  const reach = Math.min(W, H) * 0.42;
  const dot = Math.max(1.9, size / 200);
  const sparks = pointsFor(year, size).map((p) => {
    const a = Math.random() * Math.PI * 2;
    const r = reach * Math.sqrt(Math.random());
    return { ...p, bx: Math.cos(a) * r, by: Math.sin(a) * r, seed: Math.random(), c: COLOURS[Math.random() < 0.7 ? 0 : Math.floor(Math.random() * COLOURS.length)] };
  });
  const shells = SHELLS.map((s, i) => ({
    ...s,
    c: COLOURS[i % COLOURS.length],
    rays: Array.from({ length: 44 }, (_, k) => {
      const a = (k / 44) * Math.PI * 2 + Math.random() * 0.1;
      const v = Math.min(W, H) * (k % 2 ? 0.2 : 0.13) * (0.9 + Math.random() * 0.2);
      return { x: Math.cos(a) * v, y: Math.sin(a) * v, c: COLOURS[(i + (k % 2)) % COLOURS.length] };
    }),
  }));

  const rocket = (t: number, at: number, x: number, y: number, c: string, w: number) => {
    const p = (t - (at - CLIMB)) / CLIMB;
    if (p < 0 || p > 1) return;
    const h = (q: number) => H + (y - H) * (1 - (1 - q) ** 2);
    g.globalAlpha = 1;
    g.strokeStyle = c;
    g.lineWidth = w;
    g.beginPath();
    g.moveTo(x, h(Math.max(0, p - 0.14)));
    g.lineTo(x, h(p));
    g.stroke();
  };

  const start = performance.now();
  let frame = 0;
  const draw = () => {
    const t = (performance.now() - start) / 1000;
    g.clearRect(0, 0, W, H);
    g.lineCap = "round";
    rocket(t, BURST, cx, cy, COLOURS[0], 4);

    // each burst lights the sky around it
    const flash = (at: number, x: number, y: number, r: number, c: string) => {
      const e = t - at;
      if (e < 0 || e > 0.7) return;
      const glow = g.createRadialGradient(x, y, 0, x, y, r);
      glow.addColorStop(0, c);
      glow.addColorStop(1, `${c}00`);
      g.globalAlpha = 0.5 * (1 - e / 0.7) ** 2;
      g.fillStyle = glow;
      g.fillRect(x - r, y - r, r * 2, r * 2);
    };
    flash(BURST, cx, cy, Math.max(W, H) * 0.7, COLOURS[1]);
    for (const s of shells) flash(s.at, s.x * W, s.y * H, Math.min(W, H) * 0.5, s.c);

    if (t > BURST) {
      const s = t - BURST;
      const out = 1 - Math.exp(-7 * s); // thrown outwards at first
      const q = Math.min(1, Math.max(0, (s - 0.35) / 1.1)); // then drawn into the numerals
      const home = 1 - (1 - q) ** 4;
      const f = Math.max(0, t - FALL);
      for (const p of sparks) {
        const drop = Math.max(0, f - p.seed * 0.5);
        const x = cx + p.bx * out * (1 - home) + p.x * home;
        const y = cy + p.by * out * (1 - home) + p.y * home + drop * drop * H * 0.35;
        g.globalAlpha = Math.max(0, 1 - drop / 1.2) * (0.86 + 0.14 * Math.sin(t * 9 + p.seed * 40));
        g.fillStyle = p.c;
        g.beginPath();
        g.arc(x, y, dot, 0, Math.PI * 2);
        g.fill();
      }
    }

    for (const s of shells) {
      rocket(t, s.at, s.x * W, s.y * H, s.c, 2.5);
      const e = t - s.at;
      if (e < 0 || e > 1.6) continue;
      const far = 1 - Math.exp(-3.4 * e);
      const near = 1 - Math.exp(-3.4 * Math.max(0, e - 0.09));
      const sag = 46 * e * e;
      g.globalAlpha = Math.max(0, 1 - e / 1.6);
      g.lineWidth = 2.2;
      for (const r of s.rays) {
        g.strokeStyle = r.c;
        g.beginPath();
        g.moveTo(s.x * W + r.x * near, s.y * H + r.y * near + sag * 0.85);
        g.lineTo(s.x * W + r.x * far, s.y * H + r.y * far + sag);
        g.stroke();
      }
    }
    g.globalAlpha = 1;
    if (t * 1000 < SHOW_MS) frame = requestAnimationFrame(draw);
  };
  frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    g.clearRect(0, 0, W, H);
  };
}
