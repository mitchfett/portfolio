---
title: Cited account briefs
kicker: One-page pre-call briefs written by Claude from collected facts only, delivered as a note on the CRM record.
problem: AI research is only useful to a rep if every claim can be traced to a source and nothing is invented.
metric: { value: '2', label: 'ICP packs on one engine: restaurants and B2B SaaS' }
pillars: [qualify, activate]
tools: [Python, Claude API, HubSpot, Salesforce]
tier: build
order: 4
year: 2026
parent: gtm-pipeline
repo: https://github.com/mitchfett/local-business-prospect-scoring
---

## What it does

- Each industry is a pack: a config file that says who reads the brief, what is being sold and what to look for, plus a small collector.
- The restaurant pack uses the licence, the analyzer's evidence, homepage cues such as “opening soon”, job posts and press.
- The B2B SaaS pack reads the homepage, the tools the site loads and the public job board.
- The response schema only accepts the ids of facts that were collected, so every claim cites a real source.
- “Not found” and “couldn't check” stay separate, gaps are listed under “don't assume”, and private individuals aren't described.
- A brief is rewritten only when its facts change, so the weekly run doesn't pay for the same brief twice.
