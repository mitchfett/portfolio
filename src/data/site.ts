/** Site-wide copy and settings. Projects live in src/content/projects/*.md. */

export const site = {
  name: 'Mitchell Fetter',
  role: 'GTM Engineer',
  place: 'Metro Vancouver, Canada',
  title: 'Mitchell Fetter — GTM Engineer',
  description: 'Revenue systems that find, qualify, route and measure accounts: licence data, AI research, HubSpot and Salesforce.',
  // Not indexed by search engines (decided 2026-12-07): the link is shared directly. See README to change.
  indexable: false,
};

export const headline = ['I build the systems', 'that find, qualify', 'and route revenue.'];

export const intro =
  'Restaurant operator turned GTM engineer. I build the pipelines that turn public data into scored, researched ' +
  'accounts in the CRM, routed to the right rep. Restaurants are my first market; the systems carry to others.';

/** The proof strip: real numbers only, each one explainable on a call. */
export const proof = [
  { value: '12', label: 'cities watched weekly for new restaurant licences' },
  { value: '~320', label: 'new-restaurant candidates found every 45 days, before scoring' },
  { value: '2', label: 'CRMs from one pipeline: HubSpot runs weekly, Salesforce built and backfilled' },
  { value: '108/110', label: 'AI-written quotes found word for word on the source page, checked by code' },
];

export const pillars = {
  find: {
    n: '01', name: 'Find', sub: 'Data & signals',
    line: 'Build lists competitors don’t have, from raw public sources.',
    keywords: 'Sourcing · enrichment · signals',
  },
  qualify: {
    n: '02', name: 'Qualify', sub: 'Scoring & research',
    line: 'Decide who is worth a rep’s time, and show the evidence.',
    keywords: 'Lead scoring · account research · AI',
  },
  activate: {
    n: '03', name: 'Activate', sub: 'CRM & automation',
    line: 'Put the right account in front of the right rep, with context.',
    keywords: 'CRM sync · routing · workflows',
  },
  measure: {
    n: '04', name: 'Measure', sub: 'Analytics & feedback',
    line: 'Show what worked, and feed it back into the system.',
    keywords: 'Dashboards · retention · outcomes',
  },
} as const;

/** Honest levels. production = runs in a live system; project = used in finished projects; learning = in progress. */
export const tools: { name: string; level: 'production' | 'project' | 'learning' }[] = [
  { name: 'Python', level: 'production' },
  { name: 'HubSpot', level: 'production' },
  { name: 'Claude API', level: 'production' },
  { name: 'FastAPI', level: 'production' },
  { name: 'Railway', level: 'production' },
  { name: 'Brave Search API', level: 'production' },
  { name: 'Salesforce', level: 'project' },
  { name: 'SQL', level: 'project' },
  { name: 'Streamlit', level: 'project' },
  { name: 'Google Places API', level: 'project' },
  { name: 'Power BI', level: 'project' },
  { name: 'Clay', level: 'learning' },
];

/** Engineering practices shown on the home page. Each one is in the pipeline repo. */
export const engineering = [
  { name: 'Scheduled jobs', line: 'Weekly licence intake and an hourly queue, on Railway' },
  { name: 'Idempotent writes', line: 'Upserts on unique keys, so a re-run never duplicates a record' },
  { name: 'Retries and backoff', line: 'On rate limits and server errors; Salesforce re-authenticates itself' },
  { name: 'Confidence gates', line: 'AI choices accepted only at high confidence; the rest go to a person' },
  { name: 'Grounded AI', line: 'Briefs may only cite facts that were collected, by id' },
  { name: '111 tests', line: 'Automated, covering feeds, scoring, both CRMs and the briefs' },
];

export const availability = 'Open to GTM Engineering, RevOps and Applied AI roles';

export const contact = {
  email: 'mitchellfetter@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mitchell-fetter-457294372',
  github: 'https://github.com/mitchfett',
};

// Only current certifications. HubSpot Sales Software (Jul 2025) expired Aug 2026: add it back once renewed.
export const certs = [
  { name: 'Inbound Sales', by: 'HubSpot Academy', valid: 'to Aug 2027' },
];

export const aboutHeading = 'From restaurant operations to revenue engineering.';

export const about = [
  'I started as a pizza delivery driver in 2017. Today I own and run the restaurant: the P&L, labour, food cost, ' +
    'suppliers, and every campaign that brings guests through the door.',
  'Nearly a decade on the floor showed me which problems software should be solving. I built Excel food-cost tools that ' +
    'protected our margin through two years of fast inflation, and those spreadsheets became Cogsr, the food-cost software ' +
    'I founded and run in my own kitchen.',
  'Selling Cogsr put me on the other side of the table, and that is the work I do now: data pipelines, AI research tools, ' +
    'lead scoring and CRM automation that find the right accounts and get them to the right rep. Restaurants are where I ' +
    'started, not the limit. The account-brief engine already runs a second pack for B2B SaaS companies.',
];
