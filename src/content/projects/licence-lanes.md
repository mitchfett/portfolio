---
title: Multi-city licence intake
kicker: Twelve cities' business licences turned into one list of genuinely new restaurants, whether or not the city publishes dates.
problem: Every city publishes licences differently, and four of them don't say when a licence was issued, so “new” has to be worked out.
metric: { value: '12', label: 'cities from 3 open-data formats' }
pillars: [find]
tools: [Python]
tier: build
order: 1
year: 2026
parent: gtm-pipeline
repo: https://github.com/mitchfett/local-business-prospect-scoring
---

## What it does

- Reads Socrata, CKAN and city-specific feeds, requesting only the fields it needs (no owner names or phone numbers).
- Dated cities: a licence is new when its first issue date falls inside the look-back window, which is adjustable (45 days by default).
- Undated cities: a licence is new when it wasn't on a baseline list. The baseline stores hashes of the licence id, name and house number, so it can sit in a public repository without any names.
- Cities take turns in each run, newest first, so one large city's backlog can't fill the run.
- Chains, closed licences, trucks, caterers and non-restaurants are screened out with whole-word rules.
