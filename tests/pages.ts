/** Every page the tests visit. Add new pages here as they are built. */
const pairs: [fr: string, en: string][] = [
  ['/', '/en/'],
  ['/realisations/', '/en/work/'],
  ['/realisations/le-cro-magnon/', '/en/work/le-cro-magnon/'],
  ['/realisations/lsde/', '/en/work/lsde/'],
  ['/realisations/medialux-atelier/', '/en/work/medialux-atelier/'],
  ['/enseignes/', '/en/signs/'],
  ['/enseignes/lettres-lumineuses/', '/en/signs/channel-letters/'],
  ['/enseignes/logos-lumineux-del/', '/en/signs/led-logo-signs/'],
  ['/enseignes/enseignes-de-facade/', '/en/signs/fascia-signs/'],
  ['/enseignes/neon/', '/en/signs/neon-signs/'],
  ['/enseignes/caissons-lumineux/', '/en/signs/light-boxes/'],
  ['/enseignes/pylones/', '/en/signs/pylons/'],
  ['/atelier/', '/en/shop/'],
  ['/au-dela-de-l-enseigne/', '/en/beyond-signs/'],
  ['/loi-96-enseignes/', '/en/bill-96-signs/'],
  ['/soumission/', '/en/quote/'],
  ['/contact/', '/en/contact/'],
  ['/faq/', '/en/faq/'],
  ['/confidentialite/', '/en/privacy/'],
];

export const publicPages = pairs.flatMap(([fr, en]) => [
  { path: fr, lang: 'fr-CA', alternate: en },
  { path: en, lang: 'en-CA', alternate: fr },
]);

export const internalPages = ['/styleguide', '/404'] as const;
