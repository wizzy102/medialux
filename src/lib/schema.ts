/**
 * JSON-LD (plan 9.3). Only confirmed facts. No address or geo: Medialux doesn't publish one.
 * No opening hours and no street address: Medialux doesn't publish them.
 */
import { site } from '../data/site';
import { pathFor, type Lang } from '../i18n/routes';

const BASE = 'https://medialux.ca';

export function businessSchema(lang: Lang): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${BASE}/#business`,
    name: site.name,
    url: new URL(pathFor('home', lang), BASE).href,
    telephone: site.phone.tel,
    areaServed: { '@type': 'State', name: 'Québec' },
    sameAs: [site.instagram.url, site.facebook.url],
    logo: `${BASE}/brand/medialux-logo-light.svg`,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: new URL(it.path, BASE).href,
    })),
  };
}
