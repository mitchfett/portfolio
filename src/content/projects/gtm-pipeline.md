---
title: New-restaurant GTM pipeline
kicker: A scheduled system that finds restaurants the week they get a licence, researches them, scores them and writes them to HubSpot every week, with Salesforce built and backfilled.
problem: The best time to sell software to a restaurant is before it opens, but reps usually hear about an opening months late, from the same lists every competitor buys.
metric: { value: '~320', label: 'new-restaurant candidates found every 45 days, before website search and scoring' }
metrics:
  - { value: '12', label: 'cities watched weekly, from 3 open-data formats' }
  - { value: '~320', label: 'new-restaurant candidates every 45 days (discovery volume, not qualified leads)' }
  - { value: '5/51 → 21/51', label: 'licences matched to a verified website, after fixing the finder' }
  - { value: '2', label: 'CRMs written from one analysis: HubSpot and Salesforce' }
  - { value: '64', label: 'restaurants backfilled from HubSpot into Salesforce in one run' }
  - { value: '111', label: 'automated tests across the repo' }
pillars: [find, qualify, activate, measure]
tools: [Python, HubSpot, Salesforce, Claude API, Brave Search API, FastAPI, Railway]
tier: flagship
order: 1
year: 2026
repo: https://github.com/mitchfett/local-business-prospect-scoring
diagram: pipeline
---

## What I built

Every Monday a job reads new business licences from twelve cities' open-data feeds and keeps the restaurants that are new, independent and real: chains, closed licences, food trucks and caterers are dropped. Some cities publish dates; for those that don't, a licence counts as new when it wasn't on a baseline list, stored as hashes so no names sit in the repository.

For each restaurant the system finds its website (a guess first, then web search, then Claude as a judge when the search is unclear), analyses the site for ordering, loyalty and email capture, and turns that into a fit score and tier. Claude writes a one-page brief for the rep in which every claim cites a fact that was actually collected.

The result is written through one CRM interface: to HubSpot as a company on every weekly run, and to Salesforce as a Lead. The Salesforce side is built, tested and backfilled with 64 restaurants; adding it to the scheduled run is the next step. In Salesforce an assignment rule sends high-fit restaurants to a queue and medium-fit ones to a rep, and a Flow creates a task whenever a restaurant's tier or signals change. An hourly job analyses any record a rep gives a website.

## Result

- About 320 new-restaurant candidates every 45 days across Metro Vancouver, Calgary, Edmonton and Toronto, against about 60 when it covered five cities. That is discovery volume: each candidate still has to have a findable website and a fit score before it is a lead worth a rep’s time.
- Website matches went from 5 of 51 licences to 21 of 51 after fixing the finder (9 by domain guess, 2 by search, 5 by search plus Claude), with no wrong-business matches on a hand check. Most of the rest are brand-new restaurants with no website yet, which is why they are searched again every 28 days.
- A rep opens a Lead that already has its ordering setup, retention gaps, score and a cited brief, routed to them.

## What broke

| Symptom | Cause | Fix |
|---|---|---|
| The website finder matched about 10% of restaurants | One 35-second time budget was shared across the whole weekly run, so later restaurants got no time | A fresh budget per restaurant, then search and a Claude judge for unclear cases |
| A restaurant was created twice in HubSpot | HubSpot's search index lags new records by a few seconds | Read by a unique sync key instead of searching |
| Every new Lead came from Vancouver | Vancouver's backlog filled each run's limit before the smaller cities were reached | Cities take turns, newest first |
| Plumbers appeared as restaurants | “eating” matched inside “Heating” | Whole-word category matching |

## Built to fail safely

- Retries with backoff on rate limits and server errors; Salesforce logs in again when its session expires.
- Every write is an upsert on a unique key, so re-running a week never duplicates a record.
- A site that times out or blocks robots returns a status, not a crash, and is checked again in 28 days.
- Claude's website choice is only accepted at high confidence; anything else is left for a person.
- Each restaurant is analysed once per run however many CRMs receive it.
- Licence holder names can be a person's own name, so they are never copied into the CRM.

## What I'd do next

Close the loop: re-score every restaurant monthly and record whether high-fit ones actually added online ordering, loyalty or email. That turns the score from a ranking into something that can be tested.
