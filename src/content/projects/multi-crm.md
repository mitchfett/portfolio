---
title: One pipeline, two CRMs
kicker: A single CRM interface that writes the same restaurant to HubSpot as a company and Salesforce as a Lead.
problem: Teams run different CRMs. A pipeline written for one CRM has to be rebuilt for the next.
metric: { value: '1 → 2', label: 'one analysis, written to HubSpot and Salesforce' }
pillars: [activate]
tools: [Python, HubSpot, Salesforce]
tier: build
order: 5
year: 2026
parent: gtm-pipeline
repo: https://github.com/mitchfett/local-business-prospect-scoring
---

## What it does

- The pipeline speaks one set of field names; each CRM adapter maps them to its own fields.
- HubSpot search filters are translated into Salesforce SOQL, so queue and recheck jobs run unchanged on either CRM.
- Each restaurant is analysed and each brief written once per run, however many CRMs receive it.
- A CRM added later is backfilled from the other one, filling only empty fields so edits made by reps are kept.

## What broke

HubSpot's search lags new records by a few seconds, so an early re-run created a duplicate company. Lookups now read by a unique sync key, which sees a record the moment it is written.
