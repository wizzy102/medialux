/**
 * Business facts. Only confirmed facts go here; anything unconfirmed is `null`
 * and shows up on the site as a visible "à confirmer" tag (see CONTENT-GAPS.md).
 */
export const site = {
  name: 'Medialux',
  legalName: 'Medialux Inc.',
  phone: { display: '514 917 4723', tel: '+15149174723' }, // confirmed (Instagram bio)
  email: null as string | null,
  address: null as string | null,
  hours: null as string | null,
  instagram: { handle: '@medialux_inc', url: 'https://www.instagram.com/medialux_inc/' },
  /** Shown as "plus de 25 ans" until the founding year is confirmed. */
  foundedYear: null as number | null,
  region: { fr: 'Grand Montréal', en: 'Greater Montreal' },
  /** Presentation build: shows the banner saying photos and some text are still to come. */
  demo: import.meta.env.PUBLIC_DEMO !== 'false',
};
