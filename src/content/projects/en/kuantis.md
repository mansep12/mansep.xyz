---
title: Kuantis
summary: Removes personal data from Spanish-language PDFs so they can be shared, with human review and without leaving the institution.
outcome: "My own product, in development, aimed at clinics and law firms under Chile’s new personal data law (21.719)."
order: 4
year: "2026"
status: in-progress
role: Product, design and all development
stack:
  - Python
  - FastAPI
  - Encrypted SQLite (SQLCipher)
  - spaCy
  - Presidio
  - ONNX Runtime
  - React
  - TypeScript
  - Docker
links: {}
privateNote: The code is private. I can show the product on a call.
image:
  alt: "A fictional clinical sheet before and after: the name becomes Patient 1, the national ID and record number are blacked out, and the district is replaced by its region."
  caption: Example with fictional data, in Spanish. On the left, what Kuantis proposes; on the right, the copy that goes out.
featured: true
---

Kuantis takes PDFs with personal data, proposes what to hide, waits for a person to review it and delivers a clean copy only if it passes a final check.

## Problem

A clinic or a law firm often has to hand over copies of documents without exposing the people in them. Doing it by hand is slow, and a black rectangle over the text does not always remove what is underneath. Chile’s Law 21.719 raises the bar for sensitive data, and uploading those documents to a cloud service is often not an option.

## How it works

- **It detects in layers.** Rules for what can be validated, such as the check digit of the RUT (Chile’s national ID); a model trained on Spanish clinical text for names, and a third model that looks for what slipped through.
- **It recognizes the same person.** “Bernardita Espinoza”, “Sra. Espinoza” and “la paciente” get the same pseudonym across every document in the case.
- **It applies a policy per sector.** Black out, replace, generalize or keep, with specific rules for health and justice.
- **A person approves.** The machine proposes and nothing goes out without review.
- **It checks the final file.** It reads the PDF about to be delivered again, with two text readers and OCR. If data that should be gone survives, delivery is blocked.

It runs entirely on a machine inside the institution, with no outbound connections.

## Result

**Across 300 synthetic documents, none of the 1,987 direct identifiers reached a delivered copy in full.** The check blocked 73 of those documents. The test ran without human review.

It measures identifiers such as names and national IDs. It does not yet detect other sensitive data on its own, such as a person’s income, which is one of the reasons human review is mandatory.

## What is missing

Reading scanned documents, the Windows installer and a pilot with real documents. So far everything has been tested on fictional data.

## How to verify this

The repository is private because it is a product. If you want to see it working on a fictional case file, write to me and I will show it on a call.
