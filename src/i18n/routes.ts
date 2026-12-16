/**
 * Translated URLs for every page in the sitemap (plan, Section 6).
 * French is the default and lives at the root; English lives under /en/.
 * Use `pathFor(key, lang)` to link to a page, and `alternateFor(path)`
 * to find the same page in the other language (for hreflang and the FR / EN switch).
 */

export const languages = { fr: 'Français', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'fr';

export const routes = {
  home: { fr: '/', en: '/en/' },
  work: { fr: '/realisations', en: '/en/work' },
  signs: { fr: '/enseignes', en: '/en/signs' },
  channelLetters: { fr: '/enseignes/lettres-lumineuses', en: '/en/signs/channel-letters' },
  ledLogo: { fr: '/enseignes/logos-lumineux-del', en: '/en/signs/led-logo-signs' },
  fascia: { fr: '/enseignes/enseignes-de-facade', en: '/en/signs/fascia-signs' },
  neon: { fr: '/enseignes/neon', en: '/en/signs/neon-signs' },
  lightBoxes: { fr: '/enseignes/caissons-lumineux', en: '/en/signs/light-boxes' },
  pylons: { fr: '/enseignes/pylones', en: '/en/signs/pylons' },
  shop: { fr: '/atelier', en: '/en/shop' },
  beyondSigns: { fr: '/au-dela-de-l-enseigne', en: '/en/beyond-signs' },
  bill96: { fr: '/loi-96-enseignes', en: '/en/bill-96-signs' },
  quote: { fr: '/soumission', en: '/en/quote' },
  contact: { fr: '/contact', en: '/en/contact' },
  faq: { fr: '/faq', en: '/en/faq' },
  privacy: { fr: '/confidentialite', en: '/en/privacy' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

export function pathFor(key: RouteKey, lang: Lang): string {
  return routes[key][lang];
}

/** Language of a URL path: anything under /en is English, everything else French. */
export function langFromPath(pathname: string): Lang {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'fr';
}

function normalize(pathname: string): string {
  if (pathname === '/') return pathname;
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

/** The same page in the other language, or that language's home page if there is no match. */
export function alternateFor(pathname: string, target: Lang): string {
  const current = normalize(pathname);
  for (const pair of Object.values(routes)) {
    const fr = normalize(pair.fr);
    const en = normalize(pair.en);
    if (current === fr || current === en) return pair[target];
    // Project case pages: /realisations/<slug> <-> /en/work/<slug>
    if (current.startsWith(`${fr}/`) && pair === routes.work && target === 'en') {
      return `${pair.en}${current.slice(fr.length)}`;
    }
    if (current.startsWith(`${en}/`) && pair === routes.work && target === 'fr') {
      return `${pair.fr}${current.slice(en.length)}`;
    }
  }
  return routes.home[target];
}
