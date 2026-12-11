---
title: Restaurant prospect research
kicker: An AI-assisted research pipeline that finds independent restaurants, reads how they sell online, and ranks them as prospects, with a random baseline to keep the findings honest.
problem: A hand-picked prospect list says nothing about the market. To know where the opening is, you need a ranked list and a random sample measured the same way.
metric: { value: '23 / 74', label: 'in-scope Vancouver restaurants with no real website' }
metrics:
  - { value: '78', label: 'businesses researched and ranked' }
  - { value: '100', label: 'licences drawn at random from 3,015 as a baseline' }
  - { value: '16', label: 'ordering platforms among 24 restaurants with online ordering' }
  - { value: '4%', label: 'of checkable sites run a loyalty program' }
  - { value: '128 / 128', label: 'AI-extracted quotes found in the saved page' }
  - { value: '±10', label: 'point weight sensitivity test on the ranking' }
pillars: [find, qualify]
tools: [Python, Google Places API, Claude API]
tier: flagship
order: 3
year: 2026
repo: https://github.com/mitchfett/local-business-prospect-scoring
diagram: /img/pipeline.svg
---

## What I built

An eight-step pipeline: discover restaurants from Google Places and nine cities' licence feeds, screen out chains and closed businesses, draw a seeded sample, find each website, collect it politely (robots.txt, rate limits), extract signals with technology fingerprints and AI review, verify every extracted quote against the saved page, and score.

## Findings

- About one in three in-scope Vancouver restaurants has no real website: only social, delivery-app or directory pages.
- No ordering platform dominates. The competition is fragmentation and doing nothing.
- Loyalty is almost absent and only a quarter capture email, so the opening at the top prospect was retention, not ordering. That question became the guest-retention project.

## Evidence rules

- Every signal carries a status: verified, partly verified, looked for but not found, or not publicly observable.
- “Not found” is not “absent”: unknowns score neutral and lower confidence instead.
- The scoring weights were committed before any restaurant was scored.
- Samples were never redrawn after looking.

## Checked against real buyers

A later [backtest on 231 real Owner.com customers](/work/owner-backtest/) found that this score barely separates buyers from their neighbours (AUC 0.55). It also found the ordering assumption was backwards: buyers more often already had online ordering, especially ChowNow, rather than none. A revised ordering weighting did somewhat better on held-out buyers, but is not yet proven, so the rankings above still use the original model.

## What broke

| Symptom | Cause | Fix |
|---|---|---|
| Restaurants wrongly marked as having no website | Google Places alone missed 9 of 23 sites | Every “no website” confirmed with a live search |
