---
title: "Math"
url: "https://metafunctor.com/math/"
section: "math"
description: "Formal mathematics in Lean 4, exact combinatorics, SAT and LRAT certificates, OEIS sequences, House of Graphs witnesses, and open verification tooling."
---

Formalization, Combinatorics & Computational Verification

# Math

Formal mathematics in Lean 4, exact combinatorics, SAT and LRAT certificates, OEIS sequences, House of Graphs witnesses, and open verification tooling.

## Campaigns & ledgers

Public formalization rounds, sequence submissions, and extremal witness archives. Each page links directly to source commits, verification rules, and Zenodo DOIs.

[All campaigns →](/math/campaigns/)

Lean 4 · Complexity

### [pequalnp.com](/math/campaigns/pequalnp/)

127 kernel-verified Lean 4.36.0 proofs (49 upstream-merged, 5 open PRs, 28 earmarked, 45 independently verified), 12 certificate generators, and a record-first verification ledger.

[Ledger →](/math/campaigns/pequalnp/)
[Repo](https://github.com/queelius/pequalnp-ledger)
[DOI](https://doi.org/10.5281/zenodo.24694734)

Lean 4 · Open Problems

### [lefttosolve.com](/math/campaigns/lefttosolve/)

Standalone Lean 4 formalizations for OEIS, MathOverflow, and arXiv problems: Tutte's 1948 triangle dissection (A290653), A5 quintic Galois groups (A135064), Gaffke's bound, and Sun's zeta(5) identities.

[Ledger →](/math/campaigns/lefttosolve/)
[Repo](https://github.com/queelius/lefttosolve-ledger)

Lean 4 · Formalization

### [Prove2Me](/math/campaigns/prove2me/)

Verified collection v1.1.0 (354 complete proof packets including 5 disproofs), a kernel-checked counterexample to a continuum Fisher second-welfare lemma, and the GBFPlus disclosure mission.

[Ledger →](/math/campaigns/prove2me/)
[DOI](https://doi.org/10.5281/zenodo.23590810)

Combinatorics · Enumeration

### [OEIS Contributions](/math/campaigns/oeis/)

Published and extended integer sequences across Ramsey theory, extremal graph theory, knot theory, Boolean functions, and exact SAT/branch-and-bound enumeration.

[Ledger →](/math/campaigns/oeis/)
[Repo](https://github.com/queelius/oeis)

Extremal Graph Theory

### [House of Graphs Witnesses](/math/campaigns/hog/)

26 dual-checked extremal-graph witnesses deposited to the House of Graphs (minimum C6-, K4-, and P4-saturated graphs and Zarankiewicz graphs z(m,n;3,4)), with byte-exact graph6 verification.

[Ledger →](/math/campaigns/hog/)
[Repo](https://github.com/queelius/hog-contrib)
[DOI](https://doi.org/10.5281/zenodo.23550687)

Fourier Analysis · SAT

### [Degree-Five Boolean Sensitivity](/math/campaigns/boolean-functions/)

Exact partial spectral exclusions and 6,871 replayable CNF/LRAT certificates (checked via lrat-trim) for degree-five Boolean functions, alongside exact n=5 complexity catalogs.

[Ledger →](/math/campaigns/boolean-functions/)
[Repo](https://github.com/queelius/boolean-degree-sensitivity)
[DOI](https://doi.org/10.5281/zenodo.23999933)

## Technical notes & proof write-ups

11 posts covering Lean 4 formalizations, SAT certificates, House of Graphs witnesses, OEIS extensions, and verification tooling.

[All 11 notes →](/math/notes/)
2026-12-06

### [Four Lean 4 Formalizations: Tutte Dissections, A5 Quintics, Gaffke's Bound, and Sun's Zeta(5) Series](/math/notes/lean-4-formalizations-tutte-quintics-and-sun-zeta5/)

Four self-contained Lean 4 formalizations of known published theorems across Galois theory, tiling combinatorics, finite-sample probability, and harmonic zeta(5) series.

[lean](/tags/lean/)
[formal-verification](/tags/formal-verification/)
[combinatorics](/tags/combinatorics/)
[galois-theory](/tags/galois-theory/)
2026-12-06

### [127 Lean 4 Proofs and 12 Certificate Generators for pequalnp.com](/math/notes/pequalnp-127-lean-4-proofs-and-certificate-generators/)

An honest accounting of 127 kernel-verified Lean 4 proofs, 12 certificate generators, a new NAE-fold negation engine, and why proving helper obligations is engineering rather than solving P vs NP.

[lean](/tags/lean/)
[formal-verification](/tags/formal-verification/)
[complexity-theory](/tags/complexity-theory/)
[circuit-complexity](/tags/circuit-complexity/)
2026-12-03

### [Open Math Kit and Computational Frontier](/math/notes/open-math-kit-and-computational-frontier/)

Extracting reusable Lean 4 verification and solver tools into open-math-kit, hardening the auditor against forged .olean files, and publishing eight small-case open problems in computational-frontier.

[lean4](/tags/lean4/)
[formal-verification](/tags/formal-verification/)
[sat](/tags/sat/)
[combinatorics](/tags/combinatorics/)
2026-11-16

### [OEIS Extensions, Exact Enumeration, and Reproducible Witness Ledgers](/math/notes/oeis-extensions-and-exact-enumeration/)

Cross-checking A316533(27) = 1 for Node-Kayles, proof-backed OEIS updates, and keeping a dual-checked witness ledger for House of Graphs.

[oeis](/tags/oeis/)
[house-of-graphs](/tags/house-of-graphs/)
[combinatorics](/tags/combinatorics/)
[graph-theory](/tags/graph-theory/)
2026-11-11

### [Spectral Exclusions for Degree-Five Boolean Functions](/math/notes/boolean-degree-five-spectral-exclusions/)

What exact integer contradictions, singleton component classifications, and 6,871 LRAT certificates establish about degree-five Boolean functions on 14 variables, and what stays open.

[boolean-functions](/tags/boolean-functions/)
[fourier-analysis](/tags/fourier-analysis/)
[sensitivity](/tags/sensitivity/)
[sat-solving](/tags/sat-solving/)
2026-10-24

### [Keeping AI-assisted Lean proofs verifiable and citable](/math/notes/2026-10-24-keeping-lean-proofs-verifiable-and-citable/)

Alex Towell on exact statements, contributor credit, reproducible proof packets, and durable archives from a Prove2Me research campaign.

[formal-verification](/tags/formal-verification/)
[lean](/tags/lean/)
[reproducible-research](/tags/reproducible-research/)
2026-10-21

### [What Formalizing Mathematics Makes You Confront](/math/notes/formalizing-mathematics-with-prove2me/)

AI-assisted contributions to Prove2Me: completing exact statements, checking a counterexample, and keeping track of what acceptance establishes.

[formal-verification](/tags/formal-verification/)
[lean](/tags/lean/)
[ai](/tags/ai/)
[computational-mathematics](/tags/computational-mathematics/)
2026-10-21

### [Finding Every Smallest C6-Saturated Graph](/math/notes/finding-every-smallest-c6-saturated-graph/)

An eleven-vertex witness, 205 minimum graphs on fourteen vertices, and the difference between finding an example and proving a minimum.

[graph-theory](/tags/graph-theory/)
[graph-saturation](/tags/graph-saturation/)
[combinatorics](/tags/combinatorics/)
[computational-mathematics](/tags/computational-mathematics/)
2026-07-03

### [Fifteen Integer Sequences in the OEIS](/math/notes/oeis-sequences/)

Fifteen integer sequences now published in the OEIS: nine authored, six extended. Computed by SAT solving and exhaustive search, checked against prior art, spread across seven fields.

[OEIS](/tags/oeis/)
[combinatorics](/tags/combinatorics/)
[Ramsey theory](/tags/ramsey-theory/)
[extremal graph theory](/tags/extremal-graph-theory/)
2026-07-03

### [Extremal Graph Witnesses on the House of Graphs](/math/notes/house-of-graphs-deposits/)

Four extremal graphs deposited to the House of Graphs: a minimum C6-saturated graph and three Zarankiewicz witnesses. Plus two new exact saturation values, verified and prepared for deposit.

[House of Graphs](/tags/house-of-graphs/)
[extremal graph theory](/tags/extremal-graph-theory/)
[graph saturation](/tags/graph-saturation/)
[Zarankiewicz problem](/tags/zarankiewicz-problem/)
2026-06-05

### [The Expensive Half of a SAT Proof](/math/notes/2026-06-05-symmetry-breaking-unsat/)

A from-first-principles tour of double-lex symmetry breaking for SAT: why the UNSAT side is expensive, how canonical-representative constraints fix it, a worked Zarankiewicz example that settled three new OEIS values, …

[sat-solving](/tags/sat-solving/)
[symmetry-breaking](/tags/symmetry-breaking/)
[zarankiewicz](/tags/zarankiewicz/)
[oeis](/tags/oeis/)

## Shared infrastructure

Open-source verifiers, problem skeletons, and public evidence indexes reused across campaigns.

[Tools overview →](/math/tools/)

Apache-2.0 toolkit

### [open-math-kit](https://github.com/queelius/open-math-kit)

Process-isolated Lean 4 axiom and .olean replay verifiers, cached-hash recomputation checks, CaDiCaL SAT portfolios, and exact_dag.cpp.

[Open →](https://github.com/queelius/open-math-kit)

Open problem showcase

### [computational-frontier](https://github.com/queelius/computational-frontier)

Eight curated small-case computational frontier problems with non-vacuous Lean 4 skeletons, compiled .olean target checks, and join.txt instructions for humans and agents.

[Open →](https://github.com/queelius/computational-frontier)

Public DOI & evidence index

### [research-records](https://queelius.github.io/research-records/)

Central public ledger pinning concept DOIs, version DOIs, source commits, artifact hashes, verification tiers, and public disclosure dates across all campaigns.

[Open →](https://queelius.github.io/research-records/)

This section gathers the computational and formal mathematics work that used to live scattered across blog posts and standalone research pages. Keeping it under `/math/` gives proof-engineering notes, campaign ledgers, and verification tools their own home and RSS feed while keeping the main `/post/` stream focused on broader essays and software.

Every campaign page below tracks only public repositories, posted Zenodo archives, and verifiable receipts. Private lab notebooks and unpublished drafts stay offline.
