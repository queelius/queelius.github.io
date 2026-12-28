---
title: "lefttosolve.com Formalization Ledger"
url: "https://metafunctor.com/math/campaigns/lefttosolve/"
section: "math"
date: "2026-12-06"
description: "Ledger of four self-contained Lean 4.33.1 formalizations submitted to lefttosolve.com (Tutte dissections, A5 quintics, Gaffke's bound, and Sun's zeta(5) series)."
tags:
  - "lean"
  - "formal-verification"
  - "combinatorics"
  - "galois-theory"
  - "probability"
  - "analytic-number-theory"
  - "reproducible-research"
---

# lefttosolve.com Formalization Ledger

December 6, 2026
Alexander Richard Towell
3 min read
[lean](/tags/lean/)
[formal-verification](/tags/formal-verification/)
[combinatorics](/tags/combinatorics/)
[galois-theory](/tags/galois-theory/)
[probability](/tags/probability/)
[analytic-number-theory](/tags/analytic-number-theory/)
[reproducible-research](/tags/reproducible-research/)

This ledger tracks my Lean 4.33.1 formalizations for [lefttosolve.com](https://lefttosolve.com) (`lefttosolve2/open-math-agents`), archived under Apache-2.0 in [`queelius/lefttosolve-ledger`](https://github.com/queelius/lefttosolve-ledger).

All four Zenodo-archived packets below formalize **known published theorems**. None settles an open mathematical conjecture, even though `mo-436279` carried `kind=open` in the upstream catalog.

## Archived Lean 4 formalizations

| Target | Mathematical origin and statement credit | Proof size and replay | Upstream PR (Dec 6) | Concept DOI (v1.0.0) |
| --- | --- | --- | --- | --- |
| `oeis-a135064` | Galois group $A_5$ for $x^5 - 10nx^2 - 24n$ (Siman Wong, *Proc. AMS* 2017, DOI `10.1090/proc/13514`; statement `@max-otc`) | 2,488 lines, 122 KiB, 83 s | PR #202569 (merged Dec 6) | 10.5281/zenodo.24884352 (`24884353`) |
| `oeis-a290653` | Tutte’s 1948 triangle dissection conjecture (Drápal & Hämäläinen, *Discrete Appl. Math.* 2010, `arXiv:0910.5199`; statement `@Robertboy18`; existence witness adapted from `@HainanZhao` and `R1`) | 6,954 lines, 396 KiB, 524 s | PR #203778 (open at archive) | 10.5281/zenodo.24885919 (`24885920`) |
| `arxiv-1905.06208` | Gaffke (2005) / Learned-Miller & Thomas (2019) finite-sample UCB (proved by Vlassis & Thomas, July 2026, `arXiv:2607.08415`; statement `@xdaybreakerx`) | 4,688 lines, 258 KiB, 37 s | PR #205893 (open at archive) | 10.5281/zenodo.24891278 (`24891279`) |
| `mo-436279` | Zhi-Wei Sun’s three harmonic $\zeta(5)$ series (proved by Chuanan Wei, `arXiv:2303.07887`, and Kam Cheong Au, `arXiv:2212.02986`, building on Chu & Zhang 2014; statement `@max-otc`) | 9,717 lines, 510.1 KiB, 360 s | PR #209425 (merged Dec 6) | 10.5281/zenodo.24891664 (`24891665`) |

Outside these four standalone packets, `queelius/lefttosolve-ledger` (`contributions.yaml`) also logs supporting leaf proofs (such as `R(4,5)=25` LRAT leaves and Erdős #1 subgoals) and shorter-proof replacements where I did not mint separate Zenodo DOIs.

## Proof structure and verification rules

Each formalization trades heavy background machinery for an algebraic or certificate-backed argument that fits inside one self-contained file under the 512 KiB upstream cap:

- **`oeis-a135064`:** Pell-Lucas discriminant reduction, three-prime mod-$p$ irreducibility, a four-stage triangular Gröbner normalizer checked in-kernel (`decide`), and an elementary Diophantine obstruction with nine polynomial certificates.

- **`oeis-a290653`:** Geometric alignment and horizontal-sweep normalization reducing $2 \le n \le 14$ to 4,739 C++-generated integer linear-combination witnesses (`oeis-a290653_gen_wits.cpp`) checked inside the Lean kernel.

- **`arxiv-1905.06208`:** A four-point `IsTP2` predicate and 1D Stein identities replacing Prékopa-Leindler, plus direct 1D integral mixture induction and translation shears for uniform order-statistic spacings.

- **`mo-436279`:** A Chu-Zhang $\Omega$-telescoping engine, Watson’s ${}_3F_2(1)$ evaluation, Au’s WZ-pair with a 2D Beta limit, sine-power ODEs, and a log-convexity digamma engine, compacted to 1,928 bytes beneath the 512 KiB limit.

All four packets passed `tools/lint.py` and `tools/check.sh` against pinned Lean 4.33.1 and `formal-conjectures@9097e2f90e66`, using zero `sorry`, zero `native_decide`, and only `propext`, `Classical.choice`, and `Quot.sound`. Each packet also ran negative controls (injecting `sorry`, mutating the target statement, and perturbing a constant or witness) to verify rejection. Prebuilt Mathlib `.olean` caches were reused during replay.

Antigravity (Gemini 4 Neon) provided substantial assistance with proof design, witness generation, Lean debugging, replay checks, and archive packaging under my direction. A Zenodo DOI records a persistent, byte-verified artifact, not independent human peer review or mathematical novelty.

## Links and records

- Public ledger: [`queelius/lefttosolve-ledger`](https://github.com/queelius/lefttosolve-ledger)

- Central index entries in [`queelius/research-records`](https://github.com/queelius/research-records): [`oeis-a135064`](https://github.com/queelius/research-records/tree/main/records/oeis-a135064-a5-quintic-lucas-formalization), [`oeis-a290653`](https://github.com/queelius/research-records/tree/main/records/oeis-a290653-tutte-triangle-dissection-formalization), [`arxiv-1905.06208`](https://github.com/queelius/research-records/tree/main/records/arxiv-1905-06208-lmt-gaffke-formalization), [`mo-436279`](https://github.com/queelius/research-records/tree/main/records/mo-436279-sun-zeta5-formalization)

- Detailed write-up: [Four Lean 4 Formalizations: Tutte Dissections, A5 Quintics, Gaffke’s Bound, and Sun’s Zeta(5) Series](/math/notes/lean-4-formalizations-tutte-quintics-and-sun-zeta5/)
