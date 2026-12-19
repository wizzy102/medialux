/** Every page the tests visit. Add new pages here as they are built. */
const pairs: [fr: string, en: string][] = [
  ['/', '/en/'],
  ['/realisations/', '/en/work/'],
  ['/realisations/hotel-espresso/', '/en/work/hotel-espresso/'],
  ['/realisations/allons-burger/', '/en/work/allons-burger/'],
  ['/realisations/loft-club-beaute/', '/en/work/loft-club-beaute/'],
  ['/realisations/crustys/', '/en/work/crustys/'],
  ['/realisations/al-amine/', '/en/work/al-amine/'],
  ['/realisations/centre-dib/', '/en/work/centre-dib/'],
  ['/realisations/juliette-chocolat/', '/en/work/juliette-chocolat/'],
  ['/enseignes/', '/en/signs/'],
  ['/enseignes/lettres-lumineuses/', '/en/signs/channel-letters/'],
  ['/enseignes/logos-lumineux-del/', '/en/signs/led-logo-signs/'],
  ['/enseignes/enseignes-de-facade/', '/en/signs/fascia-signs/'],
  ['/enseignes/caissons-lumineux/', '/en/signs/light-boxes/'],
  ['/enseignes/pylones/', '/en/signs/pylons/'],
  ['/enseignes/enseignes-en-drapeau/', '/en/signs/blade-signs/'],
  ['/enseignes/signalisation-interieure/', '/en/signs/interior-signage/'],
  ['/a-propos/', '/en/about/'],
  ['/conditions-utilisation/', '/en/terms/'],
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
