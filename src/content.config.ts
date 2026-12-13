import { defineCollection, z } from 'astro:content';
import { readdir, readFile } from 'node:fs/promises';
import { extname, join, parse } from 'node:path';
import { fileURLToPath } from 'node:url';

const nullableUrl = z.string().url().nullable().optional();

const readJsonCollection = (collectionName: string) => async () => {
  const base = fileURLToPath(new URL(`./content/${collectionName}/`, import.meta.url));

  try {
    const files = (await readdir(base)).filter(
      (file) => extname(file) === '.json' && !file.startsWith('_')
    );

    return Promise.all(
      files.map(async (file) => ({
        id: parse(file).name,
        ...JSON.parse(await readFile(join(base, file), 'utf-8')),
      }))
    );
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') {
      return [];
    }

    throw error;
  }
};

const research = defineCollection({
  type: 'data',
  schema: z.object({
    order: z.number(),
    title: z.string(),
    subtitle: z.string(),
    period: z.string(),
    status: z.enum(['ongoing', 'submitted', 'accepted', 'published', 'complete']),
    summary: z.string(),
    technicalSummary: z.string(),
    collaborators: z.array(z.string()).default([]),
    methods: z.array(z.string()),
    topics: z.array(z.string()).default([]),
    highlights: z.array(z.string()),
    details: z.object({
      problem: z.string().optional(),
      approach: z.string().optional(),
      outcomes: z.string().optional(),
      notes: z.array(z.string()).default([]),
    }).default({}),
    figures: z.array(z.object({
      src: z.string(),
      alt: z.string(),
      caption: z.string().optional(),
      kind: z.enum(['frame', 'diagram', 'photo']).default('frame'),
    })).default([]),
    relatedPublications: z.array(z.string()).default([]),
    citation: z.string().optional(),
    cover: z.string().optional(),
    visual: z.object({
      folderPath: z.string(),
      filenamePrefix: z.string(),
      frameCount: z.number(),
      mobileImage: z.string(),
    }),
    links: z.object({
      paper: nullableUrl,
      code: nullableUrl,
      slides: nullableUrl,
      poster: nullableUrl,
    }).default({}),
  }),
});

const news = defineCollection({
  type: 'data',
  schema: z.object({
    date: z.coerce.date(),
    title: z.string(),
    summary: z.string(),
    url: nullableUrl,
  }),
});

const writing = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    tag: z.string(),
    url: z.string(),
  }),
});

const publications = defineCollection({
  loader: readJsonCollection('publications'),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    collaborators: z.array(z.string()).default([]),
    year: z.number(),
    status: z.enum(['in preparation', 'preprint', 'submitted', 'accepted', 'published']),
    venue: z.string().optional(),
    selected: z.boolean().default(false),
    links: z.object({
      publisher: nullableUrl,
      pdf: nullableUrl,
      doi: nullableUrl,
      arxiv: nullableUrl,
      code: nullableUrl,
      project: nullableUrl,
    }).default({}),
    bibtex: z.string().optional(),
    availabilityNote: z.string().optional(),
  }),
});

const talks = defineCollection({
  loader: readJsonCollection('talks'),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    venue: z.string(),
    kind: z.enum(['talk', 'poster', 'seminar', 'workshop']),
    links: z.object({
      slides: nullableUrl,
      poster: nullableUrl,
      event: nullableUrl,
    }).default({}),
  }),
});

export const collections = { research, news, writing, publications, talks };
