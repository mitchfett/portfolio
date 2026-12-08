import { getCollection, type CollectionEntry } from 'astro:content';
import { PILLARS } from '../content.config';

export type Project = CollectionEntry<'projects'>;
export type Pillar = (typeof PILLARS)[number];
export { PILLARS };

const TIER = { flagship: 0, build: 1, note: 2 } as const;

const byRank = (a: Project, b: Project) => TIER[a.data.tier] - TIER[b.data.tier] || a.data.order - b.data.order;

/** Projects in catalogue order: each top-level project (flagships, then builds, then notes),
 *  followed directly by the parts that name it as `parent`. */
export async function allProjects(): Promise<Project[]> {
  const items = await getCollection('projects');
  const ids = new Set(items.map((p) => p.id));
  const top = items.filter((p) => !p.data.parent || !ids.has(p.data.parent)).sort(byRank);
  return top.flatMap((t) => [t, ...items.filter((p) => p.data.parent === t.id).sort(byRank)]);
}

export const isPart = (p: Project) => Boolean(p.data.parent);

/** Catalogue numbers: 01, 02 … for projects, 01.1, 01.2 … for the parts of a project. */
export function catalogue(projects: Project[]): Map<string, string> {
  const out = new Map<string, string>();
  let n = 0;
  const sub = new Map<string, number>();
  for (const p of projects) {
    const parent = p.data.parent && out.get(p.data.parent);
    if (parent) {
      const k = (sub.get(p.data.parent!) ?? 0) + 1;
      sub.set(p.data.parent!, k);
      out.set(p.id, `${parent}.${k}`);
    } else {
      out.set(p.id, String(++n).padStart(2, '0'));
    }
  }
  return out;
}
