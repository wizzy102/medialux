import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../data/site';
import { signTypeById, type SignTypeId } from '../data/signTypes';
import { pathFor, type Lang } from '../i18n/routes';

export type Project = CollectionEntry<'projects'>;

/**
 * Projects to show. The presentation build (site.demo) also lists drafts whose client
 * permission is still pending; the live build only lists published projects.
 */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects', (p) => site.demo || p.data.status === 'published');
  return all.sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}

export function projectUrl(id: string, lang: Lang): string {
  return `${pathFor('work', lang)}${id}/`;
}

export const illuminationLabel: Record<string, { fr: string; en: string }> = {
  'front-lit': { fr: 'Éclairage frontal', en: 'Front-lit' },
  'halo-lit': { fr: 'Rétroéclairage (halo)', en: 'Halo-lit' },
  'front-and-halo': { fr: 'Frontal et halo', en: 'Front and halo-lit' },
  'non-lit': { fr: 'Non lumineux', en: 'Non-lit' },
  neon: { fr: 'Néon de verre', en: 'Glass neon' },
  'led-neon': { fr: 'Néon DEL', en: 'LED neon' },
};

export function signTypeNames(ids: SignTypeId[], lang: Lang): string {
  return ids.map((id) => signTypeById[id].name[lang]).join(' + ');
}

export function photoOf(p: Project, kinds: Project['data']['photos'][number]['kind'][]) {
  return p.data.photos.find((ph) => kinds.includes(ph.kind)) ?? p.data.photos[0]!;
}
