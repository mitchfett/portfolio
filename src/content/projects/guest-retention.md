---
title: Guest retention from POS data
kicker: How many guests a restaurant can identify, how many come back, and where its revenue leaks, measured in SQL from 2.5 years of a real pizzeria's Toast data.
problem: Restaurants pay delivery apps for guests they can never reach again. Before selling loyalty or email, you need to know how big the gap really is.
metric: { value: '26%', label: 'of orders come from a guest the store can identify' }
metrics:
  - { value: '26%', label: 'of orders from an identifiable guest, 1.8× the average order' }
  - { value: '70%', label: 'of identified guests order only once' }
  - { value: '40%', label: 'of first-time guests return; the odds rise with every visit' }
  - { value: '15%', label: 'of known guests can be emailed' }
  - { value: '6–11%', label: 'of total store sales paid in delivery-app fees' }
  - { value: '109 days', label: 'typical gap between a regular’s visits' }
pillars: [measure]
tools: [SQL, Python, Power BI]
tier: flagship
order: 4
year: 2026
repo: https://github.com/mitchfett/restaurant-guest-retention
diagram: /img/visit_ladder.svg
---

## What I built

An ingest step that loads Toast exports and the store's weekly sales ledger into SQLite, dropping names and card digits and hashing phone numbers and emails. SQL views merge duplicate guest profiles and build cohorts, capture rate, recency, spend concentration and channel mix. Results are published as percentages and indexes only, with a Power BI report kept private.

## Findings

- Walk-in pickup, the biggest channel, is almost entirely anonymous.
- DoorDash’s share grew from about 22% to 30% of sales while in-house sales stayed flat.
- Lapsed regulars are 18% of known guests and 31% of known-guest spend: a ready-made win-back list.
- Email opt-in fell from about 80% to near zero in one week, when the checkout box became unticked by default.

## What the data corrected

| Assumption | What the data showed |
|---|---|
| A guest is “lapsed” after 30 days, the POS default | Regulars return about every 109 days, so the default overstates churn for a pizzeria |
| Online ordering builds the email list | It captures email for most new guests, but almost none are opted in after the checkbox change |

## Data handling

Guest names, card digits and wage columns are never loaded. Phone numbers and emails are hashed on the way in. Only percentages and indexes are published.
