---
title: Salud Hub
summary: Brings my food, training, sleep and weight data together in one place, with an AI coach that reads them.
outcome: "A personal app I use on my phone, with data from Garmin, Hevy, Zepp and Open Food Facts."
order: 5
year: "2026"
status: in-progress
role: Full design and development
stack:
  - Python
  - Django 5.2
  - Django REST Framework
  - PostgreSQL 18
  - Procrastinate
  - React
  - TypeScript
  - Claude API
  - Docker Compose
links: {}
privateNote: The code is private, because the app stores my health data.
featured: false
---

Salud Hub is an installable web app that gathers what I eat, how I train, sleep and weigh, and gives it to an AI coach as context.

## Problem

My health data was spread across several apps and none of them saw the whole picture: the watch knows how I slept, another app knows what I lifted and another how much I weigh.

## How it works

- **It gathers the data.** It syncs Garmin, Hevy and Zepp, and logs meals by barcode through Open Food Facts.
- **It avoids counting twice.** If two sources report the same thing, only one counts for each day.
- **The coach proposes and I decide.** It can suggest goals, plans and routines, but it applies no change without my approval.
- **Spending has a cap.** Each AI call draws from a budget. If a call is cut off and it is unclear whether it was charged, it is not blindly repeated.

## Result

I use it from my phone, over a private network. It has 43 backend tests and 24 browser runs, on desktop and emulated mobile, according to the repository’s latest record.

## How to verify this

The repository is private and the app has no public sign-up. I can show it with sample data on a call.
