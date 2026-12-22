---
status: accepted
date: 2026-12-22
decision-makers: Manuel Sepúlveda
---

# Technical manual look: one ink, serif text, pixel labels and drawn figures

## Context and Problem Statement

The first design ("Ledger", ADR 0005) was readable but plain: every page was
text of the same weight, and nothing showed what the projects do. What should
the site look like?

## Considered Options

- Keep Ledger and adjust its palette
- A printed technical manual, in the spirit of makingsoftware.com

## Decision Outcome

Chosen option: "A printed technical manual". Text is STIX Two Text, labels and
data are Departure Mono, and a single blue ink draws links and figures. Red is
only for risk and errors. Dark mode is the same page as a blueprint.

Figures are SVG components computed at build time (`src/components/figures`).
Each one explains something the project page states, and sample data is labeled
as such.

Every figure is also a short animation of the same drawing
(`src/scripts/figures`). The markup is the finished drawing, so nothing is lost
without JavaScript. The animation starts from it, tells it step by step and ends
on it. It plays only while on screen, does not start by itself with reduced
motion, and has a pause button.

### Consequences

- Good, because a visitor sees what each project is about before reading.
- Good, because the figures use the color tokens, so both themes work.
- Bad, because a new featured project needs a figure drawn and animated for it,
  or it shows as text only.

### Confirmation

Colors still come from `src/styles/tokens.css` only; a test checks the sample
data of the Nodus figure.
