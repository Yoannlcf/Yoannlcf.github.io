// Petites fonctions pour récupérer projets et notes dans une langue.
import { getCollection, type CollectionEntry } from "astro:content";
import type { Lang } from "./i18n/ui";

/** "fr/ecb-rates-pipeline" -> "ecb-rates-pipeline" */
export const slugOf = (id: string) => id.split("/").slice(1).join("/");

export async function getProjects(lang: Lang) {
  const all = await getCollection("projects", ({ id }) => id.startsWith(`${lang}/`));
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getNotes(lang: Lang) {
  const all = await getCollection(
    "notes",
    ({ id, data }) => id.startsWith(`${lang}/`) && !data.draft,
  );
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Temps de lecture approximatif (200 mots par minute). */
export function readingTime(entry: CollectionEntry<"notes">) {
  const words = (entry.body ?? "").split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}
