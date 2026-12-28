---
title: "Spectral Exclusions for Degree-Five Boolean Functions"
url: "https://metafunctor.com/math/notes/boolean-degree-five-spectral-exclusions/"
section: "math"
date: "2026-11-11"
description: "What exact integer contradictions, singleton component classifications, and 6,871 LRAT certificates establish about degree-five Boolean functions on 14 variables, and what stays open."
tags:
  - "boolean-functions"
  - "fourier-analysis"
  - "sensitivity"
  - "sat-solving"
  - "lrat"
  - "computational-mathematics"
---

# Spectral Exclusions for Degree-Five Boolean Functions

November 11, 2026
Alexander Richard Towell
7 min read
[boolean-functions](/tags/boolean-functions/)
[fourier-analysis](/tags/fourier-analysis/)
[sensitivity](/tags/sensitivity/)
[sat-solving](/tags/sat-solving/)
[lrat](/tags/lrat/)
[computational-mathematics](/tags/computational-mathematics/)

Every Boolean function $f: \{0,1\}^n \to \{0,1\}$ has a unique real multilinear polynomial representation, and equivalently a Fourier expansion over $\{-1,1\}^n$. The real degree $\deg(f)$ sits inside a tight web of discrete complexity measures alongside sensitivity $s(f)$, block sensitivity $bs(f)$, certificate complexity $C(f)$, and decision-tree depth $D(f)$.

In 2019, Huang settled the sensitivity conjecture by proving $\deg(f) \le s(f)^2$, matching Nisan and Szegedy’s bound $bs(f) \le 2\deg(f)^2$ up to constants. Those asymptotic bounds leave a concrete finite question wide open: for a fixed small degree $d$, what is the largest possible sensitivity $s(f)$?

Earlier this year, I compiled a complete catalog of complexity measures across every NPN equivalence class (OEIS [A000370](https://oeis.org/A000370)) of 5-variable Boolean functions ([Zenodo v2](https://doi.org/10.5281/zenodo.20636176), June 2026). That second edition also corrected an error from my April first version, where I had written an unestablished inequality chain; the corrected version checks the Buhrman-de Wolf chain $s \le bs \le C \le D \le C \cdot bs \le s \cdot bs^2 \le bs^3$ and Huang’s bound exhaustively across all classes at $n = 5$. At five variables, enumeration answers every question directly.

At degree five and fourteen variables, brute force over $2^{2^{14}}$ functions is impossible. The open target in [boolean-degree-sensitivity](https://github.com/queelius/boolean-degree-sensitivity) asks whether there exists a Boolean multilinear polynomial $f$ on 14 variables with $\deg(f) \le 5$, $f(0) = 0$, and $f(e_i) = 1$ for every coordinate $i \in \{1, \dots, 14\}$. That is the degree-five, sensitivity-fourteen frontier, continuing earlier investigations by Smotrovs and Zaicevs and layer-statistic computations by Stepanovs.

I want to be blunt up front: **the 14-variable existence problem remains open.** Between October 20 and November 6, I archived six versions of partial results (v1.0.0 through v1.5.0) containing exact exclusions, component classifications, and replayable proof certificates. None of them constructs a function or rules out every candidate.

## Why the Fourier spectrum is so rigid

A real polynomial of degree at most 5 on $\{0,1\}^{14}$ lives in a vector space of dimension $\sum_{k=0}^5 \binom{14}{k} = 3,473$, which sounds roomy until you impose two constraints at once: every evaluation on the 16,384 cube vertices must be $0$ or $1$, and the origin must have all 14 neighbors equal to $1$.

In the Fourier basis, degree at most 5 forces every nonzero coefficient $\hat{f}(S)$ to sit on a discrete dyadic grid and couples the top-degree quintic support to the lower layers through Parseval’s identity and the restricted subcube averages. Once you fix a signed Fourier geometry (specifically the self-dual empty-pair branch, geometry 34 in the project’s taxonomy), candidate functions break down by their negative quintic pattern, their residual Fourier defect, and the behavior of restricted singleton components on ten coordinates.

Each restriction turns into a finite combinatorial or linear feasibility problem. The danger with computational searches in this regime is mistaking a solver timeout, a floating-point rounding artifact, or an unchecked script for a mathematical proof. So the whole point of the archived packets is separating exact, replayable certificates from numerical exploration.

## From linear contradictions to 6,871 LRAT proofs

The archived evidence grew in stages from October 20 to November 6, each version pinned to an exact Zenodo DOI with independent replay receipts:

- **v1.0.0 ([10.5281/zenodo.23496542](https://doi.org/10.5281/zenodo.23496542), October 20):** Ten explicitly specified marked-pattern cases in geometry 34 are excluded by exact integer linear contradictions. An independent implementation reconstructs each necessary linear model and checks an integer combination that evaluates to an explicit contradiction. An isolated, network-disabled replay verified all ten cases, domain-deletion checks, 138 positive and negative controls, and 2,771 source-file hashes.

- **v1.1.0 ([10.5281/zenodo.23533427](https://doi.org/10.5281/zenodo.23533427), October 21):** A standalone written proof and exact catalog classifying ten-coordinate divisible singleton Fourier components under explicit hypotheses. Every such component is a five-cycle factorization (30,240 labeled forms), and the constant-two case is impossible. Portable replay verified all 30,965,760 cube values and Fourier coefficients against 12 normal and 12 optimized controls.

- **v1.2.0 ([10.5281/zenodo.23536478](https://doi.org/10.5281/zenodo.23536478), October 21):** A complete cover by 17 literal families for constant-one ten-coordinate singleton components with three exceptional unit inputs, combining a written binary-rank reduction with checked graph maps and exhaustion of all 19,112 quartet-selection instances using only the Python standard library.

- **v1.3.0 ([10.5281/zenodo.23539867](https://doi.org/10.5281/zenodo.23539867), October 21):** Relative to Klas Markström and John Talbot’s published classification of 75 unrestricted free 124-edge 3-graphs on 14 vertices ([DOI 10.1002/jcd.20223](https://doi.org/10.1002/jcd.20223)), two distinct standard-library algorithms verify across all 75 graphs, 18,000 missing triples, and 150,150 five-sets that every graph has at most one positively localizable missing triple per five-set. A written deduction yields the minimum-six-repair corollary.

- **v1.4.0 ([10.5281/zenodo.23544931](https://doi.org/10.5281/zenodo.23544931), October 21):** A residual-six derivative and elementary disk supplement establishing a conditional negative-quintic support-union bound of 12 whenever residual defect is at most 6, checked by standard-library replay across 61 allocations, 54,411 incidences, 42 heptagon triangulations, and 16 controls per Python mode.

- **v1.5.0 ([10.5281/zenodo.23999933](https://doi.org/10.5281/zenodo.23999933), November 6):** Conditionally on the written reductions and earlier premises, every instance with residual Fourier defect at most 6 and a negative-free coordinate is excluded (26 signed-star contexts in the two-free regime; Types I through III and the 24 Type II shape classes via 3,184 certificates in the one-free regime). In addition, lemma L1 excludes the whole negative quintic patterns $(2,2,2,2)$ and $(2,2,2,2,1)$ via 3,662 certificates covering 4,442 obligations.

Version 1.5.0 is where the certificate engineering got heavy. The proof payload consists of **6,871 CNF and CaDiCaL LRAT case certificates**, occupying 17.8 GB as lossless xz archives (100.8 GB uncompressed) split across nine 2 GiB tar parts, plus a 22 MB packet with the report, 580 source files, manifests, and replay driver. A network-disabled container replay re-read every uploaded certificate using frozen independent readers and a pinned `lrat-trim` binary, matched every archived result, and passed 15 of 15 tamper and positive controls in both normal and optimized Python modes.

## What stays open, and where the trust boundary is

A 100 GB archive of checked LRAT certificates can create a false impression of finality if you are not careful about what it actually proves. Two boundaries need to stay explicit.

First, on the mathematics: **residual six is not closed**, and the 14-variable existence question remains **open**. Twenty patterns with residual defect at most 6 and negative-support union 14 remain open, and 27 of the 73 negative quintic patterns remain open overall. The ten v1.0.0 exclusions, the singleton covers, the graph locality lemma, and the v1.5.0 no-free and L1 exclusions narrow the search space inside one structured branch; they do not settle the whole geometry or rule out a 14-variable degree-five function outside these cases.

Second, on verification: checking an LRAT file with `lrat-trim` certifies that a specific CNF formula is unsatisfiable, and checking an integer linear combination certifies that a specific system of equations has no feasible solution. Neither checker verifies the written mathematical reductions that translate a hypothetical degree-five Boolean function into those CNF or linear systems. In v1.3.0, Markström and Talbot’s 75-graph catalog is an explicit external premise whose original GLPK/nauty run was not repeated. And while the written reductions were reviewed carefully across multiple passes, those reviews were done by AI models and by me, not formalized in Lean and not externally peer-reviewed.

Publishing conditional partial exclusions with exact dependency lists and replay receipts is slower than just keeping notes in a private folder, but on a search this complicated, freezing what is verified and naming what is still open is the only way I know to avoid fooling myself.

*This work builds on prior investigations by Smotrovs, Zaicevs, and Stepanovs, and uses Markström and Talbot’s published 3-graph classification as an explicit premise in v1.3.0. Substantial AI assistance (OpenAI Codex through cycle 1530, and Claude Code with Claude Opus 5.5 from v1.5.0 with Codex reviewing) was used for mathematics, code, certificates, and verification under my direction. No human peer review, formalization in a proof assistant, or mathematical novelty is claimed.*
