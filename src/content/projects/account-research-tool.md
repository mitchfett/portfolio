---
title: Restaurant account research tool
kicker: Paste a restaurant's website and get its ordering setup, a fit score and a rep brief in which every fact is quoted from the site.
problem: Reps spend the first minutes of every call discovering things the restaurant's own website already says, and AI summaries can't be trusted unless every claim can be checked.
metric: { value: '18 / 22', label: 'hand-checked facts right, 0 wrong, 4 marked unknown' }
metrics:
  - { value: '95%', label: 'ordering setup agrees with reviewed labels (56 of 59)' }
  - { value: '0', label: 'wrong facts in 22 checked by hand in a live browser' }
  - { value: '108 / 110', label: 'AI-written quotes found word for word on the fetched page, checked by code (a source check, not a fact check)' }
  - { value: '0 / 20', label: 'emails stating a missing feature as fact' }
  - { value: '5–30 s', label: 'per restaurant' }
  - { value: '~5¢', label: 'per brief' }
pillars: [qualify]
tools: [Python, Streamlit, Claude API]
tier: flagship
order: 2
year: 2026
repo: https://github.com/mitchfett/local-business-prospect-scoring
live: https://local-business-prospect-scoring-d88htdrk3nhakghmcldytm.streamlit.app/
diagram: /img/live_tool.svg
---

## What I built

A live app a rep can use on any restaurant. It reads the site, follows the Order buttons to identify the ordering platform, and checks for delivery apps, loyalty, email sign-up, an app, location count and menu format. Each finding links to the page it came from.

The score comes from the same model as the research ranking, unchanged. A [backtest on real Owner customers](/work/owner-backtest/) later showed its ordering logic needs revising; the tool's platform detection is what makes the better target list (restaurants on ChowNow and similar tools) possible. Claude then writes a short rep brief and a first-touch email, and the code checks every quote word for word against the saved page before showing it.

## How it was tested

The tool was run against 103 restaurants that had already been reviewed by hand, then 22 individual facts were re-checked in a live browser. The agreement table shows the rules reproduce on live sites; the hand checks are the accuracy test.

## What broke

| Symptom | Cause | Fix |
|---|---|---|
| Missed signals on some sites | The homepage is drawn by JavaScript after load | Return “unknown” and say why, rather than guess |
| Lookups that hung | Some restaurant sites refuse requests from cloud servers | Stop after 45 seconds and tell the rep |
| A brief named a restaurant's founders when the quote didn't | A real quote doesn't guarantee the point built on it adds nothing | Show each quote next to its point, so the rep sees exactly what the site said |

## What I'd do next

Turn the same analysis into an API so other tools can call it. That became the analyzer API inside the GTM pipeline.
