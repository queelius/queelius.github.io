---
title: "Five Preprints on Compact Representations, Banded Linear Retrieval, and HNSW Search"
url: "https://metafunctor.com/post/compact-channels-and-hnsw-preprints/"
section: "post"
date: "2026-12-06"
description: "Five preprints on storing sets and lookup tables in very little space and on faster nearest-neighbor search, with proofs kept apart from measurements."
tags:
  - "data-structures"
  - "information-theory"
  - "algorithms"
  - "vector-search"
  - "hnsw"
  - "coding-theory"
  - "preprints"
---

# Five Preprints on Compact Representations, Banded Linear Retrieval, and HNSW Search

December 6, 2026
Alexander Richard Towell
6 min read
[data-structures](https://metafunctor.com/tags/data-structures/)
[information-theory](https://metafunctor.com/tags/information-theory/)
[algorithms](https://metafunctor.com/tags/algorithms/)
[vector-search](https://metafunctor.com/tags/vector-search/)
[hnsw](https://metafunctor.com/tags/hnsw/)
[coding-theory](https://metafunctor.com/tags/coding-theory/)
[preprints](https://metafunctor.com/tags/preprints/)

A static data structure is a channel from a set of keys to an answer, constrained by bits per key, algebraic structure, and query time. Looked at that way, four distinct problems reduce to the same underlying questions: how close can a fast construction get to an information-theoretic lower bound, where does a random linear system hit a phase transition, when does a combinatorial rearrangement turn NP-complete, and which parts of a search algorithm can be pruned by exact invariants instead of heuristics?

On December 6, 2026, I posted five preprints with self-contained LaTeX sources and deterministic verification scripts to Zenodo. Four study compact static representations over $\mathbb{F}_2$-linear systems, Boolean cubes, and binary prefix trees. The fifth applies exact pruning invariants and quantized distance bounds to HNSW vector search. None of these manuscripts is formally checked in a proof assistant, and none is externally peer-reviewed. Below I summarize each preprint and separate written proofs from empirical benchmarks.

## 1. Rate-distortion optimal two-sided approximate membership filters

Standard Bloom and Ribbon filters allow false positives ($\varepsilon$) with zero false negatives. Allowing a false-negative rate $\omega$ as well gives the rate-distortion lower bound $n\,D_{\mathrm{KL}}(1 - \omega \parallel \varepsilon)$ bits (Guo and Li, `arXiv:2602.00906`, 2026), leaving open how closely fast constructions can match it.

In [10.5281/zenodo.24890009](https://doi.org/10.5281/zenodo.24890009) (v1.0.0: `10.5281/zenodo.24890010`), I factor an $(\varepsilon, \omega)$-AMQ through the KL chain rule into a Stage-1 lossy selector ($p_1 = \varepsilon \cdot 2^r$) and a Stage-2 succinct one-sided retrieval filter ($p_2 = 2^{-r}$):

- **Written proofs:** This achieves $n\,D_{\mathrm{KL}}(1-\omega \parallel \varepsilon) + \eta n$ bits in linear time (with Stage-1 search independent of $\varepsilon$), and $n\,D_{\mathrm{KL}} + O(n(\log\log n)^2 / \log n)$ bits in $O(n^{1+c})$ time with $O(1)$ worst-case queries. Packing fixed $w$-bit argmax seeds in a flat array drops Golomb-Rice and rank/select overhead at an exact asymptotic Poisson Jensen curvature penalty $\Delta w_{\mathrm{Poisson}} = I(q)^2 I''(q) / (2(I'(q))^2 \ln 2)$ bits per bucket. A zero-pointer chunked layout with Siegel $n^{\delta'}$-wise independent hashing removes the random-oracle assumption in the word-RAM model using $O(n^{1/2}\log n)$ extra bits.

- **Empirical check and limits:** A deterministic C $W = 64$ Ribbon build beats Ribbon-backed Hash-Gated Subsampling by $-0.219$ to $-0.302$ bits per key at 7.3 to 18.4 ns/query (exact FPR across $10^6$ negative queries). Theoretical gain over Hash-Gated Subsampling is bounded by $((1-\varepsilon)/e)\log_2 e < 0.5307$ bpk, the linear-time build constant grows super-exponentially in $1/\eta$, and the C benchmark uses SplitMix64 rather than Siegel expander tables.

## 2. The $\alpha_c = \ln 2$ phase transition in banded $\mathbb{F}_2$-linear retrieval

Ribbon/BuRR retrieval and Random Banded Oblivious Key-Value Stores (RB-OKVS) solve sparse $w$-banded linear systems $Ax = b$ over $\mathbb{F}_2$. In [10.5281/zenodo.24890043](https://doi.org/10.5281/zenodo.24890043) (v1.0.0: `10.5281/zenodo.24890044`), I analyze local row-space geometry, multi-query transcript leakage, and zero-fill back-substitution mixing:

- **Written proofs and exact kernel-duality checks:** For random odd $w$-banded matrices $A$ at load $\alpha \in (0, 1)$ and an independent odd $w$-banded query $q$,

$$-\lim_{w \to \infty} \frac{1}{w}\ln \Pr[q \in \mathrm{row}(A)] = \min(\ln 2, \theta^*(\alpha)), \quad \alpha(e^{\theta^*} - 1) = \theta^*,$$
both unconditionally and conditioned on full-row-rank builds, giving a two-sided local phase transition at $\alpha_c^{\mathrm{loc}} = \ln 2$. On random-fill RB-OKVS, $q = \ell + w - 1$ linearly independent queries in a start window of length $\ell$ deterministically leak at least $N_I$ parities even as $m \to \infty$; appending $d$ uniform dense columns raises the local extraction threshold tightly from $O(w)$ to $\Theta(d + w)$. Under sorted forward elimination and zero-fill back-substitution, a causal light-cone sandwich yields $\Theta(1/h)$ dead-suffix non-member bias for weight-$h$ payloads.

- **Verification and limits:** Kernel-duality checks had zero error on 25 instances, and causal bounds passed 40/40. Above $\ln 2$, the polynomial prefactor is sandwiched between $\Omega(1)$ and $O(w^2)$, and bulk zero-absorption scaling is presented as a mean-field scaling law rather than a theorem.

## 3. Walsh-Hadamard rearrangement and weighted matroid cogirth

Permuting nonnegative weights on the Boolean cube $\mathbb{F}_2^k$ to maximize minimum hyperplane-complement weight is equivalent to one-sided Walsh-Hadamard spectral rearrangement, weighted cogirth maximization on $M(\mathrm{PG}(k-1, 2))$, and fixed-multiplicity binary linear code minimum distance.

In [10.5281/zenodo.24890058](https://doi.org/10.5281/zenodo.24890058) (v1.0.0: `10.5281/zenodo.24890059`), written proofs and exhaustive small-$k$ checks establish:

- Cut mean and variance are permutation invariants across origin-fixed bijections; $\|m\|_2^2 > (2/K)n^2$ forces $d^* < n/2$; and the one-sided optimum beats every two-sided $\ell_\infty$ WHT minimizer by $\Theta(\sqrt{K})$ on half-ones, half-zeros profiles.

- **Universality dichotomy at $k = 4$:** Reverse-lexicographic placement is universally optimal for all nonnegative profiles when $k \in \{1, 2, 3\}$, while no universally optimal bijection exists for any $k \ge 4$.

- **Complexity and approximation:** The problem is strongly NP-complete in explicit dimension $K = 2^k$ via 3-PARTITION, with an exact reduction from two-sided $\ell_\infty$ WHT rearrangement on $\mathbb{F}_2^{k-1}$. A deterministic $O(K^2 \log K)$ FWHT exponential-potential algorithm yields a weight-independent bijection achieving $d^*(\phi_{\mathrm{pot}}; m) \ge \frac{1}{\log_2 k + 4}\,U_{\mathrm{sub}}(m)$ against the generalized Plotkin-Griesmer subspace upper bound, closing $U_{\mathrm{sub}}$’s worst-case integrality gap at $\Theta(\log k)$. Whether a $\mathrm{poly}(K)$-time constant-factor approximation exists bypassing $U_{\mathrm{sub}}$ remains open.

## 4. Linear sources for prefix decoders

Feed codewords drawn uniformly from a homogeneous linear subspace of $\mathbb{F}_2^d$ into a complete binary prefix tree. In [10.5281/zenodo.24885433](https://doi.org/10.5281/zenodo.24885433) (v1.0.0: `10.5281/zenodo.24885434`, under review at *The Computer Journal*), written proofs and 122 pytest checks show a split between individual and grouped leaves:

- For distinct individual leaves with exact rational masses on an explicit tree, a polynomial-time algorithm decides realizability and constructs a minimum-dimension linear source.

- Grouping leaves into two output labels makes exact feasibility NP-complete in the paper’s sparse forbidden-point trie encoding.

- Grouped probabilities can also force strictly higher dimension than their reduced denominators suggest: a four-bit quadratic labeling with probability $3/8$ requires dimension four, and quadratic-weight families give an unbounded additive gap over the denominator exponent.

## 5. Lossless heap pruning and certified fetch skipping for HNSW

In [10.5281/zenodo.24890615](https://doi.org/10.5281/zenodo.24890615) (v2.0.0: `10.5281/zenodo.24896102`, extending v1.0.0 `10.5281/zenodo.24890616`), I separate exact trajectory-preserving invariants from out-of-sample policy changes inside unmodified `nmslib/hnswlib` v0.8.0.

- **Exact invariants (Theorems 1 to 4, written proofs + differential tests):** Under deterministic lexicographic `(distance, ID)` tie-breaking, monotonic heap-admission pruning (`kb`, Theorem 1) and lazy compacted result buffering (`LazyR`, Theorem 2) preserve exact Layer-0 trajectories while lifting throughput over unpruned stopping to 1.77x-2.03x in AVX2/AVX-512 builds. One unstopped finite-beam traversal recovers exact stopping distance and hit counts across a parameterized stopping family (Theorem 3; 0 disagreements across 12,000 uncapped replay checks). Version 2.0.0 adds Theorem 4 (`CertSkip`), pairing Theorem 1 with per-vector SQ8 Cauchy-Schwarz (cosine) and scale-aware reverse-triangle (squared L2) lower bounds to skip FP32 fetches and buffered disk `pread()` calls with 0 audited false skips and 0 ordered-ID or hop disagreements across 37,500 RAM checks.

- **Empirical policy changes and limits:** Result-heap elimination (`NoR`), linear-time candidate trimming (`LazyC`), and zero-leakage calibration (`AutoSLO`) change the finite-beam policy and are validated out of sample. Selected `CertSkip` configurations cut FP32 fetches by 75.4% to 85.2%, reaching 2.50x to 2.79x QPS on buffered disk `pread()` neural RAG and 1.89x single-thread RAM QPS on 1024D BGE-large (1.92x to 2.26x at 16 to 32 threads). Buffered `pread()` reflects page-cache syscall overhead rather than cold `O_DIRECT` SSD reads (the cache-independent metric is the 75.4% to 76.7% syscall reduction), and SQ8 codes add RAM overhead (788 MB for 1M 768D vectors vs. 3.07 GB FP32).

*All five records, SHA-256 checksums, and predecessor credits are indexed in [`queelius/research-records`](https://github.com/queelius/research-records). Substantial AI assistance (Google Antigravity/Gemini and OpenAI Codex) was used for proof auditing, benchmark code, and drafting under my direction. None of these preprints has undergone proof-assistant formalization or external peer review.*
