---
title: Salesforce routing and signal alerts
kicker: Lead fields, an assignment rule, a record-triggered Flow and a pipeline dashboard in a Salesforce org. Built, tested and backfilled; joining the scheduled run next.
problem: A scored Lead is only useful if it reaches the right rep, and the rep hears when something about the account changes.
metric: { value: '14', label: 'custom Lead fields, created by code with a permission set' }
pillars: [activate, measure]
tools: [Salesforce, Python]
tier: build
order: 6
year: 2026
parent: gtm-pipeline
repo: https://github.com/mitchfett/local-business-prospect-scoring
---

## What it does

- Lead fields, picklists and the permission set that makes them visible are created from a config file through the Tooling API, safe to re-run.
- Writes use External ID upserts, so the weekly job never duplicates a Lead.
- An assignment rule sends high-fit restaurants to a “High-Fit Restaurants” queue and medium-fit ones to a rep. It runs on create only, so a re-score never takes a Lead away from its owner.
- A record-triggered Flow creates a task for the owner when a restaurant's tier, ordering setup or retention signals change, with the old and new values in the task.
- A dashboard shows Leads by tier, by city and tier, the high-fit queue and open signal-change tasks.
