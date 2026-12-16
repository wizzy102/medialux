/**
 * « Allumage » (plan 2.3): drawn → printed → lit, in about 3.2 seconds, once per session.
 * Only opacity, transform and stroke-dashoffset are animated.
 */
import { gsap } from 'gsap';

const SEEN = 'mlx-allumage';

export function initAllumage(): void {
  const wall = document.querySelector<HTMLElement>('[data-allumage]');
  if (!wall) return;
  const html = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const q = <T extends Element>(sel: string) => Array.from(wall.querySelectorAll<T>(sel));
  const routes = q<SVGPathElement>('[data-route]');
  const router = wall.querySelector<SVGCircleElement>('[data-router]')!;
  const wipe = wall.querySelector<SVGRectElement>('.hero-wipe')!;
  const outline = wall.querySelector<SVGGElement>('.hero-outline')!;
  const faint = q<SVGPathElement>('.hero-outline-faint path');
  const halo = (k: string) => wall.querySelector<SVGPathElement>(`[data-halo="${k}"]`)!;
  const lit = (k: string) => wall.querySelector<SVGPathElement>(`[data-lit="${k}"]`)!;
  const tags = q<SVGPathElement>('.hero-tagline path');
  const media = ['l-m', 'l-e', 'l-d', 'l-i', 'l-a'];
  const lux = ['l-l', 'l-u'];
  const xs = ['x-fwd', 'x-back'];

  /** The power-on beat alone (also used by the light switch). */
  const powerOn = (tl: gsap.core.Timeline, at: number | string) => {
    media.forEach((k, i) => tl.to(halo(k), { opacity: 1, duration: 0.18 }, `${at}+=${i * 0.07}`));
    // The i-dot catches for two frames before staying on: the only flicker on the site.
    tl.to([lit('l-i-dot'), halo('l-i-dot')], { opacity: 1, duration: 0.03 }, `${at}+=0.2`)
      .to([lit('l-i-dot'), halo('l-i-dot')], { opacity: 0.15, duration: 0.03 })
      .to([lit('l-i-dot'), halo('l-i-dot')], { opacity: 1, duration: 0.05 });
    tl.to(
      [...lux.map(lit), ...lux.map(halo)],
      { opacity: 1, duration: 0.25 },
      `${at}+=${media.length * 0.07 + 0.1}`,
    );
    // The X snaps on last, like the main switch.
    tl.to([...xs.map(lit), ...xs.map(halo)], { opacity: 1, duration: 0.06 }, `${at}+=0.85`);
    return tl;
  };

  // ---- Light switch ----
  const button = wall.querySelector<HTMLButtonElement>('[data-light-switch]');
  button?.addEventListener('click', () => {
    const on = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(on));
    if (!on) {
      wall.dataset.lights = 'off';
      return;
    }
    wall.dataset.lights = 'on';
    if (reduced) return;
    const parts = [
      ...media.map(halo),
      ...[...lux, ...xs, 'l-i-dot'].flatMap((k) => [lit(k), halo(k)]),
    ];
    gsap.set(parts, { opacity: 0 });
    powerOn(gsap.timeline(), 0);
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

  // Take over the start state from the CSS class with inline styles, then drop the class.
  gsap.set(faint, { strokeOpacity: 0.15 });
  gsap.set(routes, { strokeDashoffset: 1, opacity: 1 });
  gsap.set(wipe, { scaleX: 0, transformOrigin: '0% 50%' });
  gsap.set([...q('.hero-face-lit path'), ...q('.hero-halo path'), ...tags], { opacity: 0 });
  html.classList.remove('intro-pending');

  const lengths = routes.map((r) => r.getTotalLength());
  const total = lengths.reduce((a, b) => a + b, 0);
  const starts = lengths.map((_, i) => lengths.slice(0, i).reduce((a, b) => a + b, 0));
  const pen = { s: 0 };

  const tl = gsap.timeline({ delay: 0.2 });

  // 0.2–1.1 Graphisme: the router traces every letter at constant speed.
  tl.set(router, { opacity: 1 });
  tl.to(pen, {
    s: total,
    duration: 0.9,
    ease: 'none',
    onUpdate() {
      routes.forEach((r, i) => {
        const local = Math.min(Math.max((pen.s - starts[i]!) / lengths[i]!, 0), 1);
        r.style.strokeDashoffset = String(1 - local);
        if (local > 0 && local < 1) {
          const pt = r.getPointAtLength(local * lengths[i]!);
          router.setAttribute('cx', String(pt.x));
          router.setAttribute('cy', String(pt.y));
        }
      });
    },
  });
  tl.to(router, { opacity: 0, duration: 0.1 });

  // 1.1–1.6 Impression: the faces go on with a hard-edged wipe.
  tl.to(wipe, { scaleX: 1, duration: 0.5, ease: 'power1.inOut' }, 1.1);
  tl.to([outline, ...faint], { opacity: 0, duration: 0.3 }, 1.5);

  // 1.6–2.6 Signalisation: power on.
  powerOn(tl, 1.6);

  // 2.9–3.2 Settle: the tagline, word by word.
  tl.to(tags, { opacity: 1, duration: 0.2, stagger: 0.08 }, 2.9);

  // The intro is skippable by just scrolling.
  const skip = () => {
    if (tl.progress() < 1) tl.progress(1);
  };
  addEventListener('scroll', skip, { once: true, passive: true });
}
