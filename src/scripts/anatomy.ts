/**
 * « Anatomie d'une lettre » on scroll (plan 2.4). Desktop with motion only: the drawing
 * sticks to the top of the screen for one screen height (CSS position: sticky) while the
 * parts slide together in build order, each label fading as its part docks. At the end the
 * letter lights. Mobile and reduced motion keep the static exploded drawing.
 * No library: one passive scroll listener, throttled to animation frames.
 */
const STEP = 0.6; // a part starts moving every 0.6 units
const MOVE = 1; // and takes 1 unit to dock
const PARTS = 5;
const END = (PARTS - 1) * STEP + MOVE + 0.6; // + the closing line

const STICKY_TOP = 24; // px, matches .anatomy-pin in HomePage.astro

const clamp = (v: number) => Math.min(Math.max(v, 0), 1);

export function initAnatomy(): void {
  const fig = document.querySelector<HTMLElement>('[data-anatomy="scroll"]');
  const section = fig?.closest<HTMLElement>('[data-anatomy-section]');
  if (!fig || !section) return;

  const parts = Array.from(fig.querySelectorAll<SVGGElement>('[data-part]')).map((el) => ({
    el,
    from: Number(el.dataset.exploded),
    to: Number(el.dataset.assembled),
    label: fig.querySelector<SVGGElement>(`[data-label="${el.dataset.part}"]`),
  }));
  const done = fig.querySelector<HTMLElement>('.anatomy-done');
  const at = (d: number) => `translate(${(-0.77 * d).toFixed(2)} ${(0.2 * d).toFixed(2)})`;

  const render = (progress: number) => {
    const t = progress * END;
    parts.forEach((p, i) => {
      const k = clamp((t - i * STEP) / MOVE);
      p.el.setAttribute('transform', at(p.from + (p.to - p.from) * k));
      if (p.label) p.label.style.opacity = String(1 - clamp((t - i * STEP - MOVE * 0.6) / 0.4));
    });
    if (done) done.style.opacity = String(clamp((t - (END - 0.6)) / 0.6));
    if (progress > 0.92) fig.dataset.lit = '';
    else delete fig.dataset.lit;
  };

  let frame = 0;
  const onScroll = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      // The sticky drawing holds for the section's extra height (one screen).
      const r = section.getBoundingClientRect();
      const range = r.height - (section.firstElementChild as HTMLElement).offsetHeight;
      render(range > 0 ? clamp((STICKY_TOP - r.top) / range) : 0);
    });
  };

  const media = matchMedia('(min-width: 64rem) and (prefers-reduced-motion: no-preference)');
  const apply = () => {
    if (media.matches) {
      section.dataset.scrub = '';
      addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    } else {
      delete section.dataset.scrub;
      removeEventListener('scroll', onScroll);
      render(0);
      // Back to the static drawing: labels visible, closing line visible.
      for (const p of parts) if (p.label) p.label.style.opacity = '';
      if (done) done.style.opacity = '';
      delete fig.dataset.lit;
    }
  };
  media.addEventListener('change', apply);
  apply();
}
