import { getCollection, type CollectionEntry } from 'astro:content';
import { PILLARS } from '../content.config';

export type Project = CollectionEntry<'projects'>;
export type Pillar = (typeof PILLARS)[number];
export { PILLARS };

const TIER = { flagship: 0, build: 1, note: 2 } as const;

/** All projects: flagships first, then builds, then notes, each by `order`. */
export async function allProjects(): Promise<Project[]> {
  const items = await getCollection('projects');
  return items.sort((a, b) => TIER[a.data.tier] - TIER[b.data.tier] || a.data.order - b.data.order);
}

/** Two-digit catalogue number, stable across the site. */
export function catalogue(projects: Project[]): Map<string, string> {
  return new Map(projects.map((p, i) => [p.id, String(i + 1).padStart(2, '0')]));
}
