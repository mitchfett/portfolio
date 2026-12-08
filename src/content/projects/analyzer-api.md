---
title: Analyzer API
kicker: The research tool's analysis and score as an HTTP endpoint that schedulers, CRMs and Clay can call.
problem: The analysis lived in an app a person had to open. A pipeline needs it as a service.
metric: { value: '3', label: 'states per signal: found, not found, unknown' }
pillars: [qualify]
tools: [Python, FastAPI, Railway]
tier: build
order: 3
year: 2026
parent: gtm-pipeline
repo: https://github.com/mitchfett/local-business-prospect-scoring
---

## What it does

`POST /analyze` with a restaurant URL returns its ordering platform, delivery apps, loyalty, email capture, location count, fit score and tier.

- Site problems (robots.txt says no, timeouts, a social page instead of a site) return a status rather than an error, so a batch job records them and moves on.
- Signals stay three-valued. “Not found” and “couldn't check” are never collapsed into false.
- Every fetch, including each redirect, must go to a public address, so the endpoint can't be used to reach the server's private network.
- API key, per-key rate limit and a cap on concurrent analyses. Deployed on Railway.
