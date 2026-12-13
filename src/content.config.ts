// Définition des « collections » de contenu : chaque projet et chaque note
// est un fichier Markdown. Le schéma ci-dessous vérifie, au moment du build,
// que l'en-tête (frontmatter) de chaque fichier contient bien les bons champs.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  // src/content/projects/fr/mon-projet.md et src/content/projects/en/mon-projet.md
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(), // une phrase, affichée sur les cartes
      status: z.enum(["done", "wip"]),
      order: z.number(), // ordre d'affichage (1 = en premier)
      featured: z.boolean().default(false), // affiché sur l'accueil
      problem: z.string(),
      stack: z.array(z.string()),
      architecture: z.array(z.object({ step: z.string(), tool: z.string() })),
      // Outil qui pilote tout le flux (dessiné comme un cadre autour des étapes)
      orchestration: z.object({ step: z.string(), tool: z.string() }).optional(),
      results: z.array(z.object({ value: z.string(), label: z.string() })).max(3),
      links: z.object({
        code: z.string().url(),
        demo: z.string().url().optional(),
        doc: z.string().optional(),
      }),
      cover: image().optional(),
      coverAlt: z.string().optional(),
    }),
});

const notes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/notes" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, notes };
