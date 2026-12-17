/**
 * « Anatomie d'une lettre » on scroll (plan 2.4). With motion allowed, at every width: the
 * drawing sticks under the header for one screen height (CSS position: sticky) while the
 * parts slide together in build order, each label fading as its part docks and the legend
 * following the active step. At the end the letter lights. Reduced motion keeps the static
 * exploded drawing.
 * No library: one passive scroll listener sets a target; a short animation-frame loop eases
 * towards it, so wheel steps and touch flicks glide instead of jumping.
 */
const STEP = 0.6; // a part starts moving every 0.6 units
const MOVE = 1; // and takes 1 unit to dock
const PARTS = 5;
const END = (PARTS - 1) * STEP + MOVE + 0.6; // + the closing line

const GAP = 16; // px between the sticky header and the pinned drawing
const FOLLOW = 0.14; // share of the remaining distance covered each frame

const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2);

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
  const steps = Array.from(fig.querySelectorAll<HTMLElement>('[data-step]'));
  const done = fig.querySelector<HTMLElement>('.anatomy-done');
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  const at = (d: number) => `translate(${(-0.77 * d).toFixed(2)} ${(0.2 * d).toFixed(2)})`;

  const render = (progress: number) => {
    const t = progress * END;
    let active = 0;
    parts.forEach((p, i) => {
      const k = clamp((t - i * STEP) / MOVE);
      if (t >= i * STEP) active = i;
      p.el.setAttribute('transform', at(p.from + (p.to - p.from) * ease(k)));
      if (p.label) p.label.style.opacity = String(1 - clamp((t - i * STEP - MOVE * 0.6) / 0.4));
    });
    steps.forEach((s, i) => s.toggleAttribute('data-active', i === active));
    if (done) done.style.opacity = String(clamp((t - (END - 0.6)) / 0.6));
    if (progress > 0.92) fig.dataset.lit = '';
    else delete fig.dataset.lit;
  };

  let pinTop = GAP;
  const measure = () => {
    pinTop = (header?.offsetHeight ?? 0) + GAP;
    section.style.setProperty('--pin-top', `${pinTop}px`);
  };

  let target = 0;
  let current = 0;
  let frame = 0;
  const tick = () => {
    current += (target - current) * FOLLOW;
    if (Math.abs(target - current) < 0.0005) current = target;
    render(current);
    frame = current === target ? 0 : requestAnimationFrame(tick);
  };
  const onScroll = () => {
    // The sticky drawing holds for the section's extra height (one screen).
    const r = section.getBoundingClientRect();
    const range = r.height - (section.firstElementChild as HTMLElement).offsetHeight;
    target = range > 0 ? clamp((pinTop - r.top) / range) : 0;
    if (!frame) frame = requestAnimationFrame(tick);
  };
  const onResize = () => {
    measure();
    onScroll();
  };

  const media = matchMedia('(prefers-reduced-motion: no-preference)');
  const apply = () => {
    if (media.matches) {
      section.dataset.scrub = '';
      measure();
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', onResize, { passive: true });
      onScroll();
      current = target; // no glide on first paint
      render(current);
    } else {
      delete section.dataset.scrub;
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onResize);
      cancelAnimationFrame(frame);
      frame = 0;
      render(0);
      // Back to the static drawing: labels visible, full legend, closing line visible.
      for (const p of parts) if (p.label) p.label.style.opacity = '';
      for (const s of steps) s.removeAttribute('data-active');
      if (done) done.style.opacity = '';
      delete fig.dataset.lit;
    }
  };
  media.addEventListener('change', apply);
  apply();
}
