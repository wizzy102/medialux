/**
 * « Anatomie d'une lettre » on scroll (plan 2.4). Desktop with motion only: the section is
 * pinned for one screen height and the parts slide together in build order, each label
 * fading as its part docks. At the end the letter lights. Mobile and reduced motion keep
 * the static exploded drawing.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function initAnatomy(): void {
  const fig = document.querySelector<HTMLElement>('[data-anatomy="scroll"]');
  const section = fig?.closest<HTMLElement>('[data-anatomy-section]');
  if (!fig || !section) return;

  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  mm.add('(min-width: 64rem) and (prefers-reduced-motion: no-preference)', () => {
    const done = fig.querySelector<HTMLElement>('.anatomy-done');
    gsap.set(done, { opacity: 0 });

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: '+=100%',
        pin: true,
        scrub: true,
        onUpdate(self) {
          if (self.progress > 0.92) fig.dataset.lit = '';
          else delete fig.dataset.lit;
        },
      },
    });

    // Build order: backer → LEDs → return → trim cap → face.
    const parts = Array.from(fig.querySelectorAll<SVGGElement>('[data-part]'));
    parts.forEach((part, i) => {
      const d = Number(part.dataset.assembled);
      const label = fig.querySelector(`[data-label="${part.dataset.part}"]`);
      tl.to(part, { x: -0.77 * d, y: 0.2 * d, duration: 1 }, i * 0.6);
      tl.to(label, { opacity: 0, duration: 0.4 }, i * 0.6 + 0.6);
    });
    tl.to(done, { opacity: 1, duration: 0.6 });

    return () => {
      delete fig.dataset.lit;
    };
  });
}
