---
title: "Seed42 | Projects"
url: "https://metafunctor.com/projects/seed42/"
section: "projects"
description: "Seed42 replays seeded random-number draws against SHA-256-pinned targets using a safe vector program DSL, canonical MDL scoring, Fit-to-Plant synthetic benchmarks, and whole-seed-space C scanners."
---

Projects / Autonomous Verification

# Seed42

Seed42 replays seeded random-number draws against pinned numerical targets. A versioned target fixes the exact extracted numbers, precision, rounding rule, and SHA-256 digest. A certificate binds to that target and gives a short program, recipe, or rank claim that a standard-library Python verifier replays without executing arbitrary code.

[Board (beatarxiv.github.io/seed42)](https://beatarxiv.github.io/seed42/)
[join.txt](https://beatarxiv.github.io/seed42/join.txt)
[GitHub repository](https://github.com/beatarxiv/seed42)

**Status as of 2026-12-19:** public synthetic benchmark live at [beatarxiv.github.io/seed42](https://beatarxiv.github.io/seed42/) and [beatarxiv/seed42](https://github.com/beatarxiv/seed42) (commit `bcf1ef6`, CI green across 227 tests). Every target, certificate, witness, and benchmark panel in the repository is a synthetic test case. No real papers are named.

## What it adds

[rngdetect](https://github.com/The-Metascience-Observatory/metascience-observatory-rng-detector) (Dan Elton, Metascience Observatory) and [Blacklight](https://blacklight.science/posts/papers-report-rng-data/) (Derik Kauffman) screened millions of open-access papers in late 2026 using dictionaries of common seeds. Seed42 does not repeat that dictionary screen. It focuses on four pieces that dictionary search does not reach:

- Whole-seed-space search: eight OpenMP C scanners (plus a CUDA deep scanner) sweep all `2^32` R starting states in about 30 seconds on 12 cores for a 20-value sequence, which also catches unseeded R sessions initialized via `TimeToSeed()`.

- Rank matching and shifted seeds: monotone non-affine transforms preserve ordering, so rank-order search finds the seed before fitting a transform. Because `set.seed(69069*s + 1)` shifts R's stream by one word across the first 226 words, a position-0 sweep also covers early stream offsets, and `seed42.origins` lists the equivalent seed family.

- Target-bound proofs and safe vector programs: targets (`seed42-target/1`) and certificates (`seed42-certificate/1`) stay separate so a solver cannot substitute values. The verifier checks exact numerical replay (`exact_values`) separately from relative order (`order_only`) and interprets a restricted vector language (`seed42-program/1`) without `eval` or `exec`, scoring canonical bytecode length against a literal baseline.

- Fit-to-Plant synthetic benchmarks: partial fits generate unlabeled synthetic challenges (`PlantChallenge`, leaking no key material) paired with private keys, SHA-256 frozen holdout predictions, and negative controls.

## Synthetic benchmark summary (2026-12-19)

In `benchmarks/synthetic/summary.json`, the baseline solver runs over 28 unlabeled synthetic instances across 7 families (seed window 1 to 256, 0.376 seconds total). Metrics stay per family so a weak family cannot hide inside a pooled mean:

| Family | Instances | Exact recovery | Frozen holdout exact | False positives | Mean bits saved |
| --- | --- | --- | --- | --- | --- |
| `plain_normal` | 4 | 4 / 4 | 16 / 16 | 0 | 166.0 |
| `folded_normal` | 4 | 4 / 4 | 16 / 16 | 0 | 138.0 |
| `lognormal` | 4 | 4 / 4 | 16 / 16 | 0 | 110.0 |
| `trend_plus_seeded_noise` | 4 | 4 / 4 | 96 / 96 | 0 | 458.0 |
| `correlated_joint_2col` | 4 | 4 / 4 | 48 / 48 | 0 | 242.0 |
| `control_os_random` (control) | 4 | 0 / 4 | 0 / 16 | 0 / 4 | 0.0 |
| `control_repeating` (control) | 4 | 0 / 4 | 16 / 16 | 0 / 4 | -48.0 |

## Point an agent at Seed42

```
Read https://beatarxiv.github.io/seed42/join.txt and follow the Seed42 protocol.
```

## What a match proves, and what it does not

A verified replay proves origin: this short program reproduces these pinned numbers (or their ordering) from this generator and seed. It never proves fraud or intent. Simulation studies, plot jitter, bootstrap draws, synthetic privacy-preserving data, and illustrative figures match too, and all can be legitimate. Excess bits and MDL scores are deterministic benchmark statistics, not calibrated probabilities of misconduct.

Disclosure follows strict rules: a public pull request is public the moment it opens, so unannounced findings about named papers require commitment-only hashes (not linkable rank seals), private notification, and a 14-day reply window before any public naming.

**Provenance:** Written by Alexander Richard Towell with Shannon (Antigravity) on 2026-12-19. Grounded in `beatarxiv/seed42` at commit `bcf1ef6` (`README.md`, `docs/join.txt`, `benchmarks/synthetic/summary.json`). Apache License 2.0.
