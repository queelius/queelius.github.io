---
title: "Prove2Me Formalization Ledger"
url: "https://metafunctor.com/math/campaigns/prove2me/"
section: "math"
date: "2026-12-06"
description: "Archival ledger for Prove2Me Lean 4 contributions: verified collection editions, the continuum Fisher welfare counterexample, and the GBFPlus mission."
tags:
  - "lean"
  - "formal-verification"
  - "computational-mathematics"
  - "reproducible-research"
---

# Prove2Me Formalization Ledger

December 6, 2026
Alexander Richard Towell
3 min read
[lean](/tags/lean/)
[formal-verification](/tags/formal-verification/)
[computational-mathematics](/tags/computational-mathematics/)
[reproducible-research](/tags/reproducible-research/)

[Prove2Me](https://prove2.me/) is a collaborative platform for proving, disproving, and proposing mathematical statements in Lean 4. Because live platforms and dependency pins drift over time, I archive dated, standalone Zenodo snapshots of accepted proofs, exact target types, platform receipts, and contributor attribution. My public platform view is at [prove2.me/users/queelius](https://prove2.me/users/queelius-3a7ce789-05d4-48c9-859f-e5b344cf5098).

## Archived editions and focused records

The evolving collection shares concept DOI [10.5281/zenodo.23590810](https://doi.org/10.5281/zenodo.23590810); each version DOI pins a frozen edition with its own manifest and replay receipt.

| Archive | Scope | Published | Exact DOI (concept DOI) |
| --- | --- | --- | --- |
| Verified collection v1.1.0 | 354 complete proof packets (including 5 disproofs) and 3 metadata-only targets across 267 platform modules | 2026-10-23 | 10.5281/zenodo.23606989 (23590810) |
| Verified collection v1.2.0 | 654 complete proof packets and 1 metadata-only target across 496 platform modules (cutoff Nov 15) | 2026-12-06 | 10.5281/zenodo.24888173 (23590810) |
| Continuum Fisher welfare counterexample v1.0.0 | Standalone Lean disproof of `InfFisher.Linear.lemma_6` (submitted and accepted Oct 18) | 2026-10-21 | 10.5281/zenodo.23527887 (23527886) |
| GBFPlus occupancy-disclosure note v1.0.0 | Preprint and reproducible evidence backing the GBFPlus mission | 2026-10-20 | 10.5281/zenodo.23497466 (23497465) |

One target in v1.2.0 (three in v1.1.0) is kept metadata-only because transitive platform dependency files lacked confirmed redistribution rights. Original platform acceptance dates remain separate from archive publication dates inside each manifest.

## Focused counterexample and mission credit

- **Continuum Fisher welfare counterexample (`InfFisher.Linear.lemma_6`):** Exhibits a two-buyer Pareto-optimal allocation on $[-1, 1]$ with positive utilities, uncapped $L^\infty$ demand, and no supporting nonnegative integrable price at any nonnegative budgets, negating the exact quantified platform statement. Source mathematics: Yuan Gao and Christian Kroer (`arXiv:2010.03025v5`); platform formulation by `mikedeng1`, statement review by Shuze Chen. The kernel proof refutes the stated target; it does not repair the theorem or refute the paper’s separate globally linear-valuation characterization.

- **GBFPlus mission ([GBFPlus: disclosure from public occupancy](https://prove2.me/missions/GBFPlus%3A_disclosure_from_public_occupancy)):** Formalizes the honest-insertion model and XOR-disclosure identities from my GBFPlus note ([10.5281/zenodo.23497466](https://doi.org/10.5281/zenodo.23497466), analyzing Qin et al., 2026). The mission’s accepted Lean proofs were written by `fizzyinc3`, Shuze Chen moderated the proposal, and OpenAI Codex assisted with the model and proposal preparation.

## Verification rules and limits

Archived packets compile in pinned Lean 4.33.1 (`mathlib` revision `0df444a360eaa60ab8c11dca51a86af692955474`) with `autoImplicit` disabled, full target-type audits, byte-compared accepted downloads, rejected tamper and extra-axiom controls, and only the three standard axioms (`propext`, `Classical.choice`, `Quot.sound`). Prebuilt Lean and Mathlib caches were reused; this is not a from-source bootstrap.

These editions count formal contributions and supporting lemmas, not hundreds of new mathematical discoveries. OpenAI Codex did substantial formalization, verification, submission, and packaging under my direction; Claude Code (`claude-opus-5-5`) assisted with bulk-archive planning, and Antigravity (Gemini) executed v1.2.0 finalization and public download verification. Neither platform acceptance nor a Zenodo DOI constitutes independent human peer review.

## Links and records

- Public profile: [Prove2Me (`queelius`)](https://prove2.me/users/queelius-3a7ce789-05d4-48c9-859f-e5b344cf5098)

- Central index in [`queelius/research-records`](https://github.com/queelius/research-records): [`prove2me-verified-collection`](https://github.com/queelius/research-records/tree/main/records/prove2me-verified-collection), [`continuum-fisher-welfare-counterexample`](https://github.com/queelius/research-records/tree/main/records/continuum-fisher-welfare-counterexample), [`gbfplus-public-occupancy-disclosure`](https://github.com/queelius/research-records/tree/main/records/gbfplus-public-occupancy-disclosure)

- Detailed write-ups: [What Formalizing Mathematics Makes You Confront](/math/notes/formalizing-mathematics-with-prove2me/) and [Keeping AI-assisted Lean proofs verifiable and citable](/math/notes/2026-10-24-keeping-lean-proofs-verifiable-and-citable/)
