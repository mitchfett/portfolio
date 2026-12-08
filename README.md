# Portfolio

Personal GTM engineering portfolio. Astro (static output), deployed on Vercel.

## Run

```
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
```

## Add a project

Add one Markdown file to `src/content/projects/`. The home page, pillar filter, index table and tools grid are
built from these files; the fields are checked by the schema in `src/content.config.ts`.

```yaml
title: Short name
kicker: One line on what it is
problem: The business problem in one or two sentences
metric: { value: '42', label: 'the one number on the card' }
metrics:                       # up to 6, shown on the case study
  - { value: '42', label: '...' }
pillars: [find, qualify]       # find | qualify | activate | measure
tools: [Python, HubSpot]       # names must match src/data/site.ts `tools` to count in the grid
tier: build                    # flagship | build | note
order: 7                       # position within its tier
year: 2026
parent: gtm-pipeline           # optional: the flagship this build belongs to
repo: https://github.com/...   # optional
live: https://...              # optional
loom: https://www.loom.com/share/...   # optional: walkthrough video at the top of the page
diagram: /img/file.svg         # optional: an image in public/img, or `pipeline`
```

The body is Markdown. Use `##` headings: What I built, Result, What broke, What I'd do next.

## Search engines

The site is unlisted: every page has `<meta name="robots" content="noindex, nofollow">` and `vercel.json` sends
`X-Robots-Tag: noindex, nofollow`. Search engines must still be allowed to crawl (no `Disallow` in robots.txt),
or they never see the rule. To make the site searchable, set `indexable: true` in `src/data/site.ts` and remove the
header from `vercel.json`.

## Motion

GSAP + ScrollTrigger for scroll animation, Lenis for smooth scrolling, Astro view transitions between pages. All
content is visible without JavaScript, and animation is skipped when the visitor prefers reduced motion.
