---
title: Website finder
kicker: Finds a new restaurant's own website from just a name and an address, and refuses to guess when it isn't sure.
problem: A licence has a name and an address but no website, and new restaurants often don't have one yet.
metric: { value: '5/51 → 21/51', label: 'licences matched to a verified website' }
pillars: [find]
tools: [Python, Brave Search API, Claude API]
tier: build
order: 2
year: 2026
parent: gtm-pipeline
repo: https://github.com/mitchfett/local-business-prospect-scoring
---

## What it does

1. Guesses likely domains from the name and checks the page mentions the restaurant and its city or street.
2. If no guess matches, runs a web search and accepts a single clear match.
3. If the search is unclear, asks Claude to choose among the search results only, and accepts the answer only at high confidence.
4. Restaurants still without a site are searched again every 28 days, since many put one up after they open.

## What broke

The first version matched about 10% of restaurants. The cause was a single 35-second time budget shared across the whole weekly run, so later restaurants got no time at all. With a fresh budget per restaurant plus search and the judge, matches went from 5 of 51 to 21 of 51, with no wrong-business matches on a hand check.
