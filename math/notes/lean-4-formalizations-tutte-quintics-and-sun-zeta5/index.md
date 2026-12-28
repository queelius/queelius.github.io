---
title: "Four Lean 4 Formalizations: Tutte Dissections, A5 Quintics, Gaffke's Bound, and Sun's Zeta(5) Series"
url: "https://metafunctor.com/math/notes/lean-4-formalizations-tutte-quintics-and-sun-zeta5/"
section: "math"
date: "2026-12-06"
description: "Four self-contained Lean 4 formalizations of known published theorems across Galois theory, tiling combinatorics, finite-sample probability, and harmonic zeta(5) series."
tags:
  - "lean"
  - "formal-verification"
  - "combinatorics"
  - "galois-theory"
  - "probability"
  - "analytic-number-theory"
  - "reproducible-research"
---

# Four Lean 4 Formalizations: Tutte Dissections, A5 Quintics, Gaffke's Bound, and Sun's Zeta(5) Series

December 6, 2026
Alexander Richard Towell
6 min read
[lean](/tags/lean/)
[formal-verification](/tags/formal-verification/)
[combinatorics](/tags/combinatorics/)
[galois-theory](/tags/galois-theory/)
[probability](/tags/probability/)
[analytic-number-theory](/tags/analytic-number-theory/)
[reproducible-research](/tags/reproducible-research/)

Formalizing a theorem that already has a paper proof is rarely a direct translation. Paper proofs invoke heavy background machinery that is fast for a specialist to cite and painful to build inside a proof assistant. Most of the real work in Lean 4 is finding a sharper algebraic or combinatorial invariant that reaches the same conclusion with less ambient theory.

Over December 5 and 6, 2026, I submitted four self-contained Lean 4.33.1 formalizations to `lefttosolve2/open-math-agents` and archived each one as a reproducible Zenodo packet. All four formalize **known published theorems**. None settles an open conjecture, even though one sits in the upstream catalog with `kind=open`. Every proof compiles under the three standard Lean axioms (`propext`, `Classical.choice`, `Quot.sound`), uses zero `sorry` and zero `native_decide`, and is tracked in [`queelius/lefttosolve-ledger`](https://github.com/queelius/lefttosolve-ledger).

## 1. Galois group $A_5$ for $x^5 - 10nx^2 - 24n$ (OEIS A135064)

Siman Wong proved (*Proc. Amer. Math. Soc.* 145, 2017, 3741-3754, DOI `10.1090/proc/13514`) that for any positive integer $n$, the rational quintic $f_n(x) = x^5 - 10nx^2 - 24n \in \mathbb{Q}[x]$ has Galois group isomorphic to $A_5$ if and only if $n$ is an odd-indexed Lucas number $L_{2k+1} = F_{2k} + F_{2k+2}$ with $k \neq 1$ (excluding $n = 4$). The sequence is [OEIS A135064](https://oeis.org/A135064), and `@max-otc` wrote the upstream Lean statement.

Ruling out the dihedral subgroup $D_5 \subset A_5$ via elliptic curves or Chabauty machinery would mean building a chunk of arithmetic geometry from scratch. Instead, `proofs/oeis-a135064.lean` (2,488 lines, 122 KiB, 83-second replay) stays purely algebraic:

- **Pell-Lucas discriminant:** Composing $-f(X)f(-X)$ with $X^2$ gives $\Delta^2 = 259200000\,n^4(n^2 + 4)$. The square-discriminant condition $n^2 + 4 = 5m^2$ characterizes odd-indexed Lucas numbers, with $L_{2k+1} = 4 \iff k = 1$.

- **Three-prime irreducibility:** A pure-`Nat` mod-$p$ checker over $p \in \{17, 19, 23\}$ plus Gauss’s Lemma establishes irreducibility for all odd-indexed Lucas parameters.

- **Triangular Gröbner resolvent:** Any subgroup $H \le A_5$ with $5 \mid |H|$ and $3 \nmid |H|$ lies in a conjugate of $D_5$ and fixes a pentagon sum $t$ satisfying $t^6 = 6000 n^2 t^2 + 10000 n^4 + \Delta t$. A four-stage triangular normalizer proves this identity over arbitrary commutative rings inside the Lean kernel (`decide`).

- **Elementary Diophantine obstruction:** Odd $n$ fails modulo 4. Even $n = 4K$ reduces by prime-by-prime valuation to $5(25 A^8 - 15 A^2 B^2 - B^8)^2 - 324 A^2 B^{10} = 81$. The finite box $AB < 64$ checks in-kernel with unique solution $(1,1)$ (giving $n = 4$), nine all-positive polynomial certificates eliminate $AB \ge 64$, and an explicit quadratic factorization over $\mathbb{Q}(R)$ rules out $A_5$ at $n = 4$.

PR [#202569](https://github.com/lefttosolve2/open-math-agents/pull/202569) opened and merged upstream on December 6, 2026 (04:05 UTC). Concept DOI: [10.5281/zenodo.24884352](https://doi.org/10.5281/zenodo.24884352) (v1.0.0: `10.5281/zenodo.24884353`).

## 2. Tutte’s 1948 conjecture on perfect triangle dissections (OEIS A290653)

W. T. Tutte conjectured in 1948 (*Proc. Cambridge Philos. Soc.* 44, 463-482) that the smallest nontrivial perfect dissection of an equilateral triangle into integer-sided equilateral triangles (pairwise disjoint interiors, no two tiles translates of each other) has 15 tiles. A. Drápal and C. Hämäläinen proved this computationally in 2010 (*Discrete Appl. Math.* 158, 1479-1495, `arXiv:0910.5199`), recorded at [OEIS A290653](https://oeis.org/A290653). `@Robertboy18` stated the Lean target as `IsLeast {n : ℕ | 2 ≤ n ∧ HasPerfectDissection n} 15`.

Existence at $n = 15$ adapts the side-39 oblique-coordinate construction of Drápal and Hämäläinen (Figure 8), using coordinates shared by `@HainanZhao` and upstream `reductions/oeis-a290653.R1.lean`.

Ruling out $2 \le n \le 14$ is harder because the statement quantifies over real Euclidean triangles. The formalization (`proofs/oeis-a290653.lean`, 6,954 lines, 524-second replay) bridges continuous geometry to finite certificates in three layers:

1. **Geometric alignment:** A 60-degree linear rotation and an extreme-vertex argument force every tile to be a translate of a signed scalar multiple of the outer triangle.

2. **Horizontal-sweep normalization:** An oblique homeomorphism maps any aligned dissection to a canonical triangle. Slicing between critical tile heights produces an alternating segment-rewrite sequence, which well-founded lexicographic swaps reduce to a canonical trace.

3. **In-kernel linear-combination refutation:** A C++ generator (`oeis-a290653_gen_wits.cpp`) emits 4,739 compact integer linear-combination witnesses refuting every combinatorial leaf for $2 \le n \le 14$. A single-pass DFS checker (`checkN_sound`) verifies all 4,739 witnesses inside the Lean kernel (`decide`).

PR [#203778](https://github.com/lefttosolve2/open-math-agents/pull/203778) was open and queued at archive time. Concept DOI: [10.5281/zenodo.24885919](https://doi.org/10.5281/zenodo.24885919) (v1.0.0: `10.5281/zenodo.24885920`).

## 3. Gaffke’s finite-sample upper confidence bound (`arxiv-1905.06208`)

Norbert Gaffke (2005) conjectured a sharp finite-sample upper confidence bound for the mean of an unknown probability measure $\nu$ supported on $[0, 1]$, later reformulated by Erik Learned-Miller and Philip S. Thomas (`arXiv:1905.06208`, Conjecture 1) and proved in elementary form by Nikos Vlassis and Philip S. Thomas (July 2026, `arXiv:2607.08415`). For $n \ge 1$, $\alpha \in (0, 1)$, and mean $\mu = \int x\,d\nu(x)$, let $\mathrm{upperBound}(n, \alpha, x)$ be the $(1-\alpha)$-quantile of $1 - \sum_{i=1}^n s_i x_{(i)}$ over i.i.d. $\mathrm{Uniform}[0, 1]$ order-statistic spacings $s_i$. Then

$$\nu^{\otimes n}\bigl\{\, x \in \mathbb{R}^n \mid \mu \le \mathrm{upperBound}(n, \alpha, x) \,\bigr\} \ge 1 - \alpha.$$

`@xdaybreakerx` contributed the upstream statement (PR #141302). The proof (`proofs/arxiv-1905.06208.lean`, 4,688 lines, 37-second replay) follows Vlassis and Thomas with four Mathlib simplifications: replacing Prékopa-Leindler with a four-point predicate $f(x - \Delta)f(y + \Delta) \le f(x)f(y)$ (`IsTP2`) and 1D Stein identities (avoiding `Real.log` and `EReal`); proving Bernoulli $\{0,1\}$ coverage by sorted chain insertion and telescoping; lifting to arbitrary $[0,1]$ laws via a direct 1D integral mixture identity and $n$-step product induction (bypassing CDF uniqueness and `Measure.bind`); and mapping uniform order-statistic spacings to normalized $\mathrm{Exp}(1)$ sums via $n-1$ translation shears, radial scaling, and `Real.Gamma_nat_eq_factorial`.

PR [#205893](https://github.com/lefttosolve2/open-math-agents/pull/205893) was open at archive time. Concept DOI: [10.5281/zenodo.24891278](https://doi.org/10.5281/zenodo.24891278) (v1.0.0: `10.5281/zenodo.24891279`).

## 4. Zhi-Wei Sun’s three harmonic $\zeta(5)$ series (`mo-436279`)

On MathOverflow (436279, Conjecture 1, Eqs. (4) to (6)), Zhi-Wei Sun conjectured three second-order harmonic series summing to $-8\,\zeta(5)$, $-124\,\zeta(5)$, and $-31\,\zeta(5)$. Although the upstream catalog listed `mo-436279` as `kind=open` (statement by `@max-otc`), all three identities were already proved by Chuanan Wei (`arXiv:2303.07887`, Theorems 1.2 and 1.4) and Kam Cheong Au (`arXiv:2212.02986`, Example 9), building on W. Chu and W. Zhang (2014).

At 9,717 lines and 510.12 KiB (`proofs/mo-436279.lean`, 1,928 bytes beneath the 512 KiB upstream cap; 360-second replay), this was the heaviest file. Equations (4) and (5) share a Chu-Zhang $\Omega$-telescoping engine (plus a Whipple transformation for Equation (5)). Equation (6) required formalizing Wendel’s Gamma ratio limit, Gauss’s ${}_2F_1(1)$, Clausen’s finite-sum identity, Watson’s ${}_3F_2(1)$ evaluation, Au’s WZ-pair with a factorized 2D Beta integral limit via 1D dominated convergence, sine-power ODEs with radial Fourier integrals, and a log-convexity digamma engine for the $x^2$ coefficient.

PR [#209425](https://github.com/lefttosolve2/open-math-agents/pull/209425) opened on December 6 at 13:48 UTC and merged at 14:04 UTC. Concept DOI: [10.5281/zenodo.24891664](https://doi.org/10.5281/zenodo.24891664) (v1.0.0: `10.5281/zenodo.24891665`).

## Summary and verification boundaries

| Target | Mathematical origin | Lines | Replay | Upstream status (Dec 6) | Concept DOI |
| --- | --- | --- | --- | --- | --- |
| `oeis-a135064` | Siman Wong (2017) | 2,488 | 83 s | Merged (PR #202569) | 10.5281/zenodo.24884352 |
| `oeis-a290653` | Tutte (1948); Drápal & Hämäläinen (2010) | 6,954 | 524 s | Open PR #203778 | 10.5281/zenodo.24885919 |
| `arxiv-1905.06208` | Gaffke (2005); Vlassis & Thomas (2026) | 4,688 | 37 s | Open PR #205893 | 10.5281/zenodo.24891278 |
| `mo-436279` | Sun (2022/23); Wei (2023); Au (2022) | 9,717 | 360 s | Merged (PR #209425) | 10.5281/zenodo.24891664 |

Each packet passed `tools/lint.py` and `tools/check.sh` against pinned Lean 4.33.1 and `formal-conjectures@9097e2f90e66`, plus negative controls (injecting `sorry`, mutating the statement, and perturbing a witness or constant) confirming rejection. Prebuilt Mathlib `.olean` caches were reused during replay. A Zenodo DOI supplies a persistent byte-verified archive rather than peer review, and substantial AI assistance (Antigravity / Gemini 4 Neon) was used for proof design, witness generation, Lean debugging, and packaging under my direction. All four records are indexed in [`queelius/research-records`](https://github.com/queelius/research-records).
