/**
 * Projects (plan 9.2). One YAML file per project in src/content/projects/.
 * The build fails if a published project lacks the client's permission, a French or
 * English text, or alt text on any photo.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const L = z.object({ fr: z.string().min(1), en: z.string().min(1) });

export const signTypeIds = [
  'channel-letters',
  'led-logo',
  'fascia',
  'neon',
  'light-boxes',
  'pylons',
  'blade',
  'interior',
] as const;

export const illuminations = [
  'front-lit',
  'halo-lit',
  'front-and-halo',
  'non-lit',
  'neon',
  'led-neon',
  'internal',
] as const;

const projects = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/projects' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        client: z.string(),
        /** null = not confirmed yet, shown as "à confirmer" */
        city: z.string().nullable(),
        /** Optional finer place for the spec sheet, e.g. "Downtown Montréal" */
        area: L.nullable().default(null),
        province: z.literal('QC'),
        signTypes: z.array(z.enum(signTypeIds)).min(1),
        illumination: z.enum(illuminations).nullable(),
        materials: z.array(L).default([]),
        size: L.nullable().default(null),
        year: z.number().int().min(1995).max(2100).nullable(),
        featured: z.boolean().default(false),
        order: z.number().default(99),
        summary: L,
        story: z.object({ fr: z.array(z.string()), en: z.array(z.string()) }),
        photos: z
          .array(
            z.object({
              kind: z.enum(['day', 'night', 'fab', 'install', 'detail']),
              alt: L,
              src: image().optional(),
              /** CSS object-position kept in view when a frame crops the photo, e.g. "30% 50%" */
              focus: z.string().optional(),
            }),
          )
          .min(1),
        status: z.enum(['draft', 'published']),
        clientPermission: z.union([z.literal(true), z.literal('pending')]),
      })
      .refine((p) => p.status !== 'published' || p.clientPermission === true, {
        message: 'A published project needs clientPermission: true',
      })
      .refine((p) => p.story.fr.length === p.story.en.length, {
        message: 'French and English stories need the same number of paragraphs',
      }),
});

export const collections = { projects };
