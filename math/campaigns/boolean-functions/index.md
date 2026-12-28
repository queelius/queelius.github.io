---
title: "Boolean Functions & Degree-Five Spectral Exclusions Ledger"
url: "https://metafunctor.com/math/campaigns/boolean-functions/"
section: "math"
date: "2026-12-06"
description: "Archival ledger for the exhaustive n=5 Boolean complexity catalog and conditional degree-five, sensitivity-fourteen spectral exclusions backed by 6,871 LRAT certificates."
tags:
  - "boolean-functions"
  - "fourier-analysis"
  - "sensitivity"
  - "sat-solving"
  - "lrat"
  - "computational-mathematics"
---

# Boolean Functions & Degree-Five Spectral Exclusions Ledger

December 6, 2026
Alexander Richard Towell
3 min read
[boolean-functions](/tags/boolean-functions/)
[fourier-analysis](/tags/fourier-analysis/)
[sensitivity](/tags/sensitivity/)
[sat-solving](/tags/sat-solving/)
[lrat](/tags/lrat/)
[computational-mathematics](/tags/computational-mathematics/)

This ledger tracks two computational archives on Boolean function complexity: a complete enumeration of complexity measures at $n = 5$ variables, and a versioned series of conditional exclusions on the degree-five, sensitivity-fourteen frontier.

To state the boundary plainly: **the 14-variable existence question remains open.** None of the archives below constructs a Boolean function on 14 variables with $\deg(f) \le 5$, $f(0) = 0$, and $f(e_i) = 1$ for all $i \in \{1, \dots, 14\}$, and none rules out every candidate.

## Archived artifacts

| Archive | Scope | Published | Exact DOI (concept DOI) |
| --- | --- | --- | --- |
| $n = 5$ complexity catalog v2 | Exhaustive catalog across all 616,126 NPN classes (OEIS A000370); corrects a v1 inequality-chain error to Buhrman-de Wolf and Huang’s $\deg(f) \le s(f)^2$ | 2026-06-10 | 10.5281/zenodo.20636176 (19599711) |
| Degree-5 exclusions v1.0.0 | Ten marked-pattern cases in signed Fourier geometry 34 excluded by exact integer linear contradictions (138 controls) | 2026-10-20 | 10.5281/zenodo.23496542 (23496541) |
| Degree-5 supplements v1.1.0 to v1.4.0 | Ten-coordinate singleton classifications ($\ell = 2$ five-cycle forms, $\ell = 3$ 17-family cover), relative $G_{124}$ positive locality, and residual-6 support-union bound $\ge 12$ | 2026-10-21 | 23533427, 23536478, 23539867, 23544931 |
| Degree-5 exclusions v1.5.0 | Conditional exclusion of residual $\le 6$ with a negative-free coordinate (26 two-free signed-star contexts; 3,184 one-free Type II certs) and whole patterns $(2,2,2,2)$, $(2,2,2,2,1)$ via lemma L1 (3,662 certs); **6,871 CNF/LRAT certificates** total | 2026-11-06 | 10.5281/zenodo.23999933 (23496541) |

The public GitHub repository [`queelius/boolean-degree-sensitivity`](https://github.com/queelius/boolean-degree-sensitivity) holds the v1.0.0 through v1.4.0 sources (through commit `6114c124b3`). Version 1.5.0 is archived directly on Zenodo (`23999933`) across nine 2 GiB lossless xz certificate parts (17.8 GB compressed, 100.8 GB uncompressed) plus a 22 MB replay packet.

## Predecessor credit and open frontier

The degree-five, sensitivity-fourteen search continues earlier work by Smotrovs and Zaicevs and layer-statistic computations by Stepanovs. The v1.3.0 positive-locality lemma is explicitly relative to Klas Markström and John Talbot’s published classification of 75 unrestricted free 124-edge 3-graphs on 14 vertices (DOI `10.1002/jcd.20223`), whose original exhaustive search was not re-run.

After v1.5.0, **residual defect $\le 6$ is not closed**: 20 patterns with residual defect at most 6 and negative-support union 14 remain open, and 27 of the 73 negative quintic patterns remain open overall.

## Verification rules and trust boundary

In v1.5.0, a network-disabled container replay re-read all 6,871 CNF and CaDiCaL LRAT certificates using frozen independent readers and a pinned `lrat-trim` binary (Armin Biere, MIT license retained), passing 15 of 15 positive and tamper controls in normal and optimized Python modes. Earlier versions were checked by independent integer-combination verifiers and standard-library replays.

The trust boundary is sharp: `lrat-trim` certifies CNF unsatisfiability and integer combinations certify linear infeasibility, not the written reductions linking a hypothetical Boolean function to those instances. Nothing here is formalized in Lean or externally peer-reviewed.

OpenAI Codex assisted substantially with mathematics, code, verification, and exposition through cycle 1530; from v1.5.0, Claude Code (`claude-opus-5-5`) assisted on attempts 011 to 018 and the v1.5.0 packet, with Codex reviewing. AI review is not human peer review.

## Links and records

- Public source repository: [`queelius/boolean-degree-sensitivity`](https://github.com/queelius/boolean-degree-sensitivity)

- Zenodo archives: degree-5 concept DOI [10.5281/zenodo.23496541](https://doi.org/10.5281/zenodo.23496541) (v1.5.0: [10.5281/zenodo.23999933](https://doi.org/10.5281/zenodo.23999933)); $n = 5$ catalog v2 [10.5281/zenodo.20636176](https://doi.org/10.5281/zenodo.20636176)

- Central index in [`queelius/research-records`](https://github.com/queelius/research-records): [`boolean-degree-five-spectral-exclusions`](https://github.com/queelius/research-records/tree/main/records/boolean-degree-five-spectral-exclusions) and [`boolean-complexity-measures-n5`](https://github.com/queelius/research-records/tree/main/records/boolean-complexity-measures-n5)

- Detailed write-up: [Spectral Exclusions for Degree-Five Boolean Functions](/math/notes/boolean-degree-five-spectral-exclusions/)
