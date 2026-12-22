---
title: Quipu
summary: A payment to a contractor that freezes if its workers report, anonymously, that they are owed wages.
outcome: "Built solo in five days for the Build Your Bridge hackathon. The full demo runs on Stellar’s test network."
order: 3
year: "2026"
status: done
role: Full design and development (contract, zero-knowledge proofs, payments, web app and deployment)
event:
  name: Build Your Bridge (Stellar Chile, Stellar Türkiye and Rise In), December 2026
stack:
  - Rust
  - Soroban SDK
  - Semaphore v4 (Groth16)
  - TypeScript
  - Next.js
  - PostgreSQL
  - Drizzle ORM
  - Fystack (MPC wallets)
  - Playwright
links:
  repo: https://github.com/mansep12/quipu
  demo: https://quipu.mansep.xyz
  video: https://www.youtube.com/watch?v=8mB6LIh7fWk
image:
  alt: "Quipu’s contractor screen: confirming that the wages of 22 people were paid, with zero of the three reports that freeze the payment."
  caption: The contractor’s view in the demo. Each knot on the cord is a step recorded on the network.
license: MIT
featured: true
---

Quipu holds a contractor’s monthly payment in a contract and releases it only if not enough workers report that they are owed wages, without revealing who reported.

## Problem

A hospital pays a cleaning company, and that company pays the cleaners. If the company keeps the money, the workers wait. Complaining can cost them the job, so many say nothing and the hospital finds out late.

## How it works

1. Each worker creates a secret on their phone. Only a public fingerprint of it goes into the list.
2. The hospital deposits the payment in the contract.
3. The contractor declares that wages were paid, and a waiting period opens.
4. During that period any worker can report that they were not paid. Their phone creates a zero-knowledge proof that says “I am on the list” without saying who.
5. With few reports, the contractor collects. At three (in the demo) the payment freezes: the contractor pays and declares again, or the wages’ share goes back to the hospital.

The contract verifies each proof itself. Each person reports once per round, and workers need no wallet or balance. Nobody can change the rules later, because the contract has no administrator.

It is the same question as [my thesis](/en/research), applied to another problem: checking that someone may take part without knowing who they are.

## Result

**Three reports from three different browsers froze a payment on the test network, and it was released after a second declaration.** I also ran a full payment of 10 test USDC between two Fystack wallets.

The contract has 75 tests: unit, attack, time-boundary and random-sequence.

## Limits

- It runs only on the test network and has had no professional audit.
- In the demo, 21 of the 22 workers are simulated.
- The contract does not check that wages are paid: it only knows how many people said they were not.
- With few workers, anonymity protects less.

## How to verify this

- **Demo:** [quipu.mansep.xyz](https://quipu.mansep.xyz). No sign-up and no real money; it takes about five minutes, and you can play every role from one browser.
- **Code:** [github.com/mansep12/quipu](https://github.com/mansep12/quipu). Proof verification is in `contracts/levanta/src/proof.rs`, and what is not protected, in `docs/SECURITY.md`.
- **On the network:** the [payment frozen from three browsers](https://stellar.expert/explorer/testnet/tx/c6dbb337b96ae41dfa477b12cb9406929a998ae27965ed202668160c869e8165) and its [release](https://stellar.expert/explorer/testnet/tx/ce895b0579f238cd852204f3019966e530235b53d12f57bffe4f86779baa6c45). The test network is reset from time to time, so the links may stop resolving.
