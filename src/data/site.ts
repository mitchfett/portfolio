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
  'Restaurant operator turned GTM engineer. I turn public data into scored, researched accounts ' +
  'that land in the right rep’s queue in HubSpot and Salesforce, and I measure what happens next.';

/** The proof strip: real numbers only, each one explainable on a call. */
export const proof = [
  { value: '12', label: 'cities watched weekly for new restaurant licences' },
  { value: '~320', label: 'new restaurants found every 45 days' },
  { value: '2', label: 'CRMs synced from one pipeline: HubSpot and Salesforce' },
  { value: '108/110', label: 'AI-cited facts verified word for word by code' },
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
  { name: 'Salesforce', level: 'project' },
  { name: 'FastAPI', level: 'project' },
  { name: 'Railway', level: 'project' },
  { name: 'Brave Search API', level: 'project' },
  { name: 'SQL', level: 'project' },
  { name: 'Streamlit', level: 'project' },
  { name: 'Google Places API', level: 'project' },
  { name: 'Power BI', level: 'project' },
  { name: 'Clay', level: 'learning' },
];

export const contact = {
  email: 'mitchellfetter@gmail.com',
  linkedin: 'https://www.linkedin.com/in/mitchell-fetter-457294372',
  github: 'https://github.com/mitchfett',
};

// Only current certifications. HubSpot Sales Software (Jul 2025) expired Aug 2026: add it back once renewed.
export const certs = [
  { name: 'Inbound Sales', by: 'HubSpot Academy', valid: 'to Aug 2027' },
];

export const about = [
  'I started as a pizza delivery driver in 2017. Today I own and run the restaurant, and I build the systems that sell to restaurants like it.',
  'Eight years on the floor taught me how operators actually decide: on instinct, under time pressure, with the books done after close. ' +
    'I learned it by doing the books, running the marketing from mail-outs to Google Ads, and building the Excel food-cost tools ' +
    'that protected our margin through two years of fast inflation. Those spreadsheets became Cogsr, ' +
    'the food-cost software I founded and run in my own kitchen.',
  'These projects come at the same question from the other side: how does a company that sells to restaurants find the right ones, ' +
    'understand them, and reach them with something true? Answering it meant building the whole system, from public data to scored, ' +
    'cited accounts routed in the CRM, and then measuring whether any of it worked.',
];
