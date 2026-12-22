---
title: Relevo
summary: Shares one machine’s slots among AI agents so urgent work goes first, without killing the ones already running.
outcome: "2nd place in Infrastructure and Dev Tools at Hack Infra Futuro 2026. Built in 24 hours and published on npm."
order: 2
year: "2026"
status: done
role: Live-editable priority policy, slots driven by CPU and memory, run control, connections to models and MCP tools, and the pitch
team:
  size: 4
  note: with Felipe Jara, Alejandra Campos and Matías Sánchez
event:
  name: Hack Infra Futuro 2026, December 2026
  hours: 24
  award: 2nd place, Track 05 (Infrastructure and Dev Tools)
stack:
  - TypeScript
  - Node.js 22
  - Pi Durable
  - SQLite
  - MCP
  - Server-Sent Events
links:
  repo: https://github.com/fjararibet/relevo
  npm: https://www.npmjs.com/package/relevo-ai
image:
  alt: "Relevo’s panel with eight runs: two running, five queued and one waiting for a signal, plus CPU, memory and slot usage."
  caption: The panel with a sample fleet, in Spanish. Colors show who is working, who is queued and who is waiting for a signal.
license: MIT (stated in the README)
featured: true
---

Relevo is a scheduler for AI agents: when something urgent arrives and the machine is full, a background agent saves its progress, gives up its slot and later picks up where it left off.

## Problem

A machine or an API account can only run so many agents at once, and an agent can work for hours. If something urgent arrives while everything is busy, there are three ways out: pay for a bigger machine, kill an agent and lose its work, or wait. Durable queues such as Temporal or Inngest order what is waiting, but they do not move an agent that is already running.

## How it works

Each agent moves in steps: one call to the model or to a tool. When a step ends its progress is saved, and that is the safe moment to yield. Relevo uses those points: the background agent gives up its slot, the urgent work gets in, and the background agent goes back to the queue to resume at the next step.

- Priority is a number from 0 to 100, and the policy can be changed from the panel while agents run.
- An agent waiting for a signal or a time takes no slot.
- If the server restarts, each agent continues from its last safe point and keeps its place in the queue.
- Slots go down or up to meet CPU and memory targets.

## My part

There were four of us, and 35 of the 149 commits (not counting merges) are mine. I built the editable scheduling policy, the slot limits that follow the machine’s load, cancellation, priority changes and draining before a restart. I also connected the model providers and MCP servers, and made the pitch deck and script.

## Result

**In our simulation with 8 slots, the p95 wait for urgent work dropped from 178 to 6 seconds**, while background work completed nearly the same: 53.3 tasks per hour instead of 53.4. The measurement uses a simulated model.

We took second place in the track and were one of the 15 teams that pitched on stage.

## Limits

It is a single process on a single machine, and the agents’ tools run without isolation, so it is only for agents you trust. The repository has no automated tests: in 24 hours we checked everything by hand against a running server.

## How to verify this

- **Try it:** with Node.js 22.19 or later, run `npx relevo-ai` and open `http://127.0.0.1:3000`. No credentials needed: it ships with a local test model.
- **Code:** [github.com/fjararibet/relevo](https://github.com/fjararibet/relevo), with docs in Spanish. The policy is in `src/policy.ts` and the scheduler in `src/scheduler.ts`.
- **My commits:** they appear as Manuel Sepulveda in the history.
