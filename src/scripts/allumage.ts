/**
 * « Allumage » (plan 2.3): drawn → printed → lit, in about 3.2 seconds, once per session.
 * Web Animations API and one short requestAnimationFrame loop, no library (keeps the main
 * thread free while the page loads). Only opacity, transform and stroke-dashoffset move.
 */
const SEEN = 'mlx-allumage';
const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

export function initAllumage(): void {
  const wall = document.querySelector<HTMLElement>('[data-allumage]');
  if (!wall) return;
  const html = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const q = <T extends Element>(sel: string) => Array.from(wall.querySelectorAll<T>(sel));
  const one = <T extends Element>(sel: string) => wall.querySelector<T>(sel)!;
  /** The halo of a letter: its tight core and its wide falloff. */
  const halo = (k: string) => q<SVGPathElement>(`[data-halo="${k}"]`);
  const lit = (k: string) => one<SVGPathElement>(`[data-lit="${k}"]`);
  const media = ['l-m', 'l-e', 'l-d', 'l-i', 'l-a'];
  const lux = ['l-l', 'l-u'];
  const xs = ['x-fwd', 'x-back'];
  /** Animations of the intro, and of the last power-on from the light switch. */
  const intro: Animation[] = [];
  let power: Animation[] = [];
  let settle = () => {};

  const fade = (
    list: Animation[],
    els: Element[],
    from: number,
    to: number,
    delay: number,
    duration: number,
  ) => {
    for (const el of els) {
      list.push(
        el.animate([{ opacity: from }, { opacity: to }], {
          delay,
          duration,
          easing: EASE,
          fill: 'both',
        }),
      );
    }
  };

  /** The power-on beat alone (also used by the light switch). Times in ms from `at`. */
  const powerOn = (list: Animation[], at: number) => {
    media.forEach((k, i) => fade(list, halo(k), 0, 1, at + i * 70, 180));
    // The i-dot catches for two frames before staying on: the only flicker on the site.
    for (const el of [lit('l-i-dot'), ...halo('l-i-dot')]) {
      list.push(
        el.animate(
          [
            { opacity: 0, offset: 0 },
            { opacity: 1, offset: 0.27 },
            { opacity: 0.15, offset: 0.55 },
            { opacity: 1, offset: 1 },
          ],
          { delay: at + 200, duration: 110, fill: 'both' },
        ),
      );
    }
    fade(list, [...lux.map(lit), ...lux.flatMap(halo)], 0, 1, at + media.length * 70 + 100, 250);
    // The X snaps on last, like the main switch.
    fade(list, [...xs.map(lit), ...xs.flatMap(halo)], 0, 1, at + 850, 60);
  };

  // ---- Light switch ----
  const button = wall.querySelector<HTMLButtonElement>('[data-light-switch]');
  button?.addEventListener('click', () => {
    const on = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(on));
    settle();
    wall.dataset.lights = on ? 'on' : 'off';
    for (const a of power) a.cancel();
    power = [];
    if (on && !reduced) powerOn(power, 0);
  });

  // ---- Breathing halo pauses off screen ----
  new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting) delete wall.dataset.paused;
    else wall.dataset.paused = '';
  }).observe(wall);

  // ---- Intro ----
  if (!html.classList.contains('intro-pending')) return;
  try {
    sessionStorage.setItem(SEEN, '1');
  } catch {
    /* private mode: it just plays again */
  }

  const routes = q<SVGPathElement>('[data-route]');
  const faint = q<SVGPathElement>('.hero-outline-faint path');
  const outline = one<SVGGElement>('.hero-outline');
  const router = one<SVGCircleElement>('[data-router]');
  const wipe = one<SVGRectElement>('.hero-wipe');
  const tags = q<SVGPathElement>('.hero-tagline path');
  const lengths = routes.map((r) => r.getTotalLength());
  const total = lengths.reduce((a, b) => a + b, 0);
  const starts = lengths.map((_, i) => lengths.slice(0, i).reduce((a, b) => a + b, 0));

  // Take over the start state from the CSS class with inline styles, then drop the class.
  for (const r of routes) {
    r.style.opacity = '1';
    r.style.strokeDashoffset = '1';
  }
  for (const f of faint) f.style.strokeOpacity = '0.15';
  for (const el of [
    ...q<SVGElement>('.hero-face-lit path'),
    ...q<SVGElement>('.hero-halo path'),
    ...tags,
  ]) {
    el.style.opacity = '0';
  }
  wipe.style.transform = 'scaleX(0)';
  html.classList.remove('intro-pending');
  for (const el of [
    ...q<SVGElement>('.hero-face-lit path'),
    ...q<SVGElement>('.hero-halo path'),
    ...tags,
  ]) {
    el.style.opacity = '';
  }

  // 0.2–1.1 s Graphisme: the router traces every letter at constant speed.
  const T0 = 200;
  const DRAW = 900;
  let raf = 0;
  let begin = 0;
  const draw = (now: number) => {
    begin ||= now;
    const s = Math.min(Math.max((now - begin - T0) / DRAW, 0), 1) * total;
    routes.forEach((r, i) => {
      const local = Math.min(Math.max((s - starts[i]!) / lengths[i]!, 0), 1);
      r.style.strokeDashoffset = String(1 - local);
      if (local > 0 && local < 1) {
        const pt = r.getPointAtLength(local * lengths[i]!);
        router.setAttribute('cx', String(pt.x));
        router.setAttribute('cy', String(pt.y));
      }
    });
    router.style.opacity = s > 0 && s < total ? '1' : '0';
    if (s < total) raf = requestAnimationFrame(draw);
  };
  raf = requestAnimationFrame(draw);

  // 1.1–1.6 s Impression: the faces go on with a hard-edged wipe.
  intro.push(
    wipe.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
      delay: 1100,
      duration: 500,
      easing: 'ease-in-out',
      fill: 'both',
    }),
  );
  fade(intro, [outline, ...faint], 1, 0, 1500, 300);

  // 1.6–2.6 s Signalisation: power on.  2.9–3.2 s: the tagline, word by word.
  powerOn(intro, 1600);
  tags.forEach((t, i) => fade(intro, [t], 0, 1, 2900 + i * 80, 200));

  // End state = the CSS defaults: drop every inline style and intro animation.
  let settled = false;
  settle = () => {
    if (settled) return;
    settled = true;
    cancelAnimationFrame(raf);
    for (const a of intro) a.cancel();
    for (const el of [...routes, ...faint, outline, router, wipe]) el.removeAttribute('style');
  };
  setTimeout(settle, 3500);
  // The intro is skippable by just scrolling.
  addEventListener('scroll', settle, { once: true, passive: true });
}
