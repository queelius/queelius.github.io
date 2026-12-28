---
title: "Math Tools & Infrastructure"
url: "https://metafunctor.com/math/tools/"
section: "math"
description: "Open-source Lean 4 verifiers, certificate generators, open problem skeletons, and public evidence indexes shared across campaigns."
---

Formalization, Combinatorics & Computational Verification

# Math Tools & Infrastructure

Open-source Lean 4 verifiers, certificate generators, open problem skeletons, and public evidence indexes shared across campaigns.

Reusable verification and computational tooling lives openly across three public repositories:

- **[`queelius/open-math-kit`](https://github.com/queelius/open-math-kit)** (Apache-2.0): process-isolated Lean 4 axiom and `.olean` replay verifiers, cached-hash recomputation checks, CaDiCaL SAT portfolios, and `exact_dag.cpp`.

- **[`queelius/computational-frontier`](https://github.com/queelius/computational-frontier)**: eight curated open small-case frontier problems from OEIS, House of Graphs, and circuit complexity with non-vacuous Lean 4 skeletons, compiled `.olean` target checks, and `join.txt` instructions for humans and AI agents.

- **[`queelius/research-records`](https://queelius.github.io/research-records/)**: central public DOI and evidence catalog pinning concept DOIs, exact version DOIs, source commits, artifact SHA-256 hashes, verification tiers, and public disclosure histories.

For technical details on how the Lean 4 replay and `.olean` integrity checks work, see [Open Math Kit and Computational Frontier](/math/notes/open-math-kit-and-computational-frontier/).
