---
title: Backtesting the fit score on real buyers
kicker: Scored 231 real Owner.com customers' websites as they looked before they bought, against 661 nearby restaurants that didn't, to test whether my prospect score picks actual buyers.
problem: A fit score built on a hypothesis is only a guess until it's checked against who actually buys. Most scoring models never get that check.
metric: { value: '10% vs 1%', label: 'of buyers vs neighbours were on ChowNow before switching' }
metrics:
  - { value: '231', label: 'real customers scored on archived pre-switch sites' }
  - { value: '661', label: 'controls matched on location (5 km) and date (±120 days)' }
  - { value: '0.55', label: 'AUC of the original score: barely better than a coin flip' }
  - { value: '59% vs 45%', label: 'of buyers vs neighbours already had online ordering' }
  - { value: '0.53 → 0.56', label: 'AUC of the revised score on later buyers it was not tuned on' }
  - { value: '1.10× → 1.33×', label: 'buyer over-representation in the top score band, same held-out set' }
pillars: [measure, qualify]
tools: [Python, Wayback Machine CDX API, App Store Search API, OpenStreetMap]
tier: flagship
order: 5
year: 2026
repo: https://github.com/mitchfett/local-business-prospect-scoring
---

## The question

The [prospect research](/work/prospect-research/) score assumed the best prospects are restaurants with no direct online ordering, and that restaurants already on Toast or Square are a hard switch. Those weights were committed before any scoring, but never checked against real buyers. This project checks them.

## How it works

- **Find real customers.** Owner builds each customer a branded app, published with an Apple bundle id starting `com.owner.` Searching the public App Store API found 1,909 of them. A random 600 were followed to the restaurant's own site, and 567 were confirmed as live Owner sites by Owner's code on the page.
- **Go back in time.** For each site, a binary search over the Wayback Machine's capture index finds the first capture with Owner's code on it. The last capture before that is scored with the **live tool's analyzer and scoring model, unchanged**. A guard refuses any archived page dated after the switch, so the score never sees Owner's own work.
- **Build a fair comparison.** For each customer, up to three independent restaurants within 5 km (from OpenStreetMap) that did *not* switch are scored as their sites were archived within 120 days of that customer's switch date. This holds the local market and that year's web constant.

## Findings

- **The original score barely separates buyers from neighbours:** AUC 0.55 (95% interval 0.51–0.59), or 0.63 on sites with enough text to read.
- **The ordering hypothesis was backwards.** Buyers were *more* likely to already have online ordering (59% vs 45%), and less likely to have none (29% vs 40%). One in ten was on ChowNow, against one in a hundred neighbours. Toast users switched at about their market share.
- **What this means for sales:** Owner wins competitors' existing customers more than restaurants with no online ordering at all. Restaurants on a standalone ordering tool are a list a rep can build directly from the platform detection the [account research tool](/work/account-research-tool/) already does.

## Testing the fix honestly

Re-weighting a score on the same data you judge it on proves nothing. So customers were split by switch date. The revised ordering values were chosen using only customers who switched before July 2025, and the 156 later customers were scored once, at the end.

| Later customers (held out) | AUC | Top-band lift |
|---|---:|---:|
| Original score | 0.53 | 1.10× |
| Revised score | **0.56** | **1.33×** |

The revised score won in 93% of bootstrap resamples, but the 95% interval for the gain still crosses zero. It is a consistent improvement, not a proven one. The live tool keeps the original score until the gain holds on newly scored customers.

## Limits

- This is a case-control study: it shows which profiles are over-represented among buyers, not a conversion rate.
- Owner's own targeting shapes who becomes a customer, so this describes who Owner wins, not only who needs Owner.
- It covers customers with a branded app only, mostly in the US. Archive gaps removed more than half the sample, mostly sites never archived or archived too rarely.

## What broke

| Symptom | Cause | Fix |
|---|---|---|
| Recent archived pages came back unreadable | The archive now serves zstd-compressed captures | Added the zstd decoder the HTTP library needs |
| The comparison run hung | One archived page trickled bytes indefinitely | A 3-minute cap per candidate, and a flag to retry the empty ones |
| Thin customers scored near neutral | Splash pages and image menus give the analyzer nothing to read | Report results with and without thin pages, side by side |
