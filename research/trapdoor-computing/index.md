---
title: "Trapdoor Computing"
url: "https://metafunctor.com/research/trapdoor-computing/"
section: "research"
date: "2026-06-15"
description: "Computing on opaque encodings: the cipher map framework, its papers, and the monograph that unifies them."
---

# Trapdoor Computing

Computing on opaque encodings: the cipher map framework, its papers, and the monograph that unifies them.

June 15, 2026

**The one-sentence version.** Imagine a service that cannot read your queries
and cannot read its own answers, yet still returns the right ones. Trapdoor
computing is the paradigm that makes that precise. A *trusted* machine holds
the encoder and decoder; an *untrusted* machine sees only total functions on
opaque bit strings flowing through opaque lookup tables. It cannot tell a real
query from filler, one encoding from another, or a correct result from noise.

The organizing object is the **cipher map**: a total function on bit strings
that implements a trapdoor approximation of a hidden function. Four properties
make it measurable rather than magical, totality, representation uniformity,
correctness, and composability, and confidentiality here is *measured* (in the
sense of quantitative information flow), not assumed *negligible* (in the sense
of a cryptographic reduction). The privacy comes from one-way hashing and
uniform representation, not from hiding access patterns: this is deliberately
not ORAM, not fully homomorphic encryption, not garbled circuits.

## The monograph: the center of gravity

Everything below is being drawn together into one book.

**Trapdoor Computing: Computing on Opaque Encodings** builds the cipher map
abstraction from first principles, develops its algebra and type theory,
characterizes its confidentiality at two scales, gives concrete constructions,
and closes with the open problems that define the next program. Six parts:

1. **The Paradigm**, the trusted/untrusted model and what trapdoor computing
is *not*.

2. **The Cipher Map Abstraction**, the four properties and the parameter tuple.

3. **Algebra and Types**, Boolean algebra over trapdoor values, algebraic
cipher types, orbit closure.

4. **Confidentiality**, the marginal scale (a single map) and the
compositional scale (chains of maps).

5. **Constructions**, hash-based, GF(2)-linear, rekeying, and closures.

6. **Frontiers**, the open problems that motivate what comes next.

The monograph is the synthesis. Each paper below is roughly a chapter’s worth
of the argument; the book is where they become one coherent treatment instead
of a stack of separate results. It is in active development.

## The papers

The program is a family of papers, each a self-contained result the monograph
consolidates. Three already carry minted DOIs; the rest are under submission or
in preparation.

### Core

| Paper | What it establishes | Status |
| --- | --- | --- |
| **Cipher Maps: Total Functions as Trapdoor Approximations** | The abstraction itself: the four properties, the parameter tuple, batch and online construction, and the space-accuracy duality. The hub the rest build on. | Manuscript, targeting PoPETs |
| **The Entropy Ratio: Quantitative Confidentiality** | The confidentiality theory. Two scales that do not reduce to each other; the headline is a sharp, matching-bounds rate for joint recovery under composition that no per-map parameter can lower. DOI | Targeting CSF |
| **Algebraic Cipher Types** | The type theory: product and sum types over trapdoors, the sum-type impossibility, and orbit-closure bounds against an active adversary. DOI | Deposited |
| **Codec-Controlled Retrieval: Conditional Output Laws and Fixed-Build Profile Leakage** | When a public decoder controls what a GF(2)-linear ribbon/XOR retrieval structure answers for absent keys, and why equal one-answer marginals do not imply privacy for repeated queries: a reproducible study of profile inference from one fixed build. This corrected version withdraws the earlier many-query frequency-hiding inference. | Rejected at ACM TOPS (decision 2026-09-01); submitted to PeerJ Computer Science 2026-10-20 (manuscript 151306, initial checks) |

### In preparation

| Paper | What it adds |
| --- | --- |
| **Cipher Rekeying** (DOI) | Re-keying a deployed system through cipher closures, without ever decoding. |
| **Cipher Closures** | Cipher data structures and the code-data duality, spun out of rekeying. |
| **Cipher Program Construction** | Realizing whole programs as compositions of cipher maps. |
| **Adaptive Trapdoor** | Maintaining confidentiality as the query distribution drifts. |

### Folded in

[**Boolean Algebra over Trapdoor Sets**](/papers/boolean-algebra-trapdoor-sets/)
was the original construction. Its two load-bearing ideas, the generalized
Boolean algebra and the deterministic single-hash baseline, are now folded into
*Cipher Maps* and *Algebraic Cipher Types*, and the standalone is archived. It
is still the cleanest entry point to the intuition.

## What I would like to publish

The near-term plan is three venues and a book. **The Entropy Ratio** goes to
CSF: its matching-bounds theorem is the lowest-variance result to defend at a
foundations venue. **Codec-Controlled Retrieval** was rejected at ACM TOPS; the
corrected version, which withdraws the original frequency-hiding inference, went
to PeerJ Computer Science on 2026-10-20 and is in initial checks.
**Cipher Maps**, the hub, targets PoPETs. And the **monograph** is the long
game, the place where a reader who wants the whole picture (rather than one
theorem) can get it.

If you are deciding whether the work is worth your time: start with the
[series page](/series/trapdoor-computing/) for the paradigm, read *The Entropy
Ratio* for the sharpest single result, and ask me about the monograph for the
synthesis.

## Posts and notes

The development is chronicled in a series of posts, the authentic 2023-2024
foundations and the commentary since. This hub tracks them automatically, by
the `trapdoor-computing` series and tag, so the list grows as the work does:

- 
 [Entropy Maps](/post/entropy-map/) · February 2024
 Entropy maps use prefix-free hash codes to approximate functions without storing the domain, achieving information-theoretic space bounds with controllable error.

- 
 [Perfect Hashing: Space Bounds, Entropy, and Cryptographic Security](/post/2024-02-01-crypto-perf-hash/) · February 2024
 Space bounds, entropy requirements, and cryptographic security properties of perfect hash functions.

- 
 [A Boolean Algebra Over Trapdoors](/post/trapdoor-boolean-model/) · June 2023
 A Boolean algebra framework over trapdoors for cryptographic operations. Introduces an approximate homomorphism from powerset Boolean algebra to n-bit strings via cryptographic hash functions, enabling secure …

- 
 [Noisy Turing Machines: Noisy Logic Gates](/post/2023-06-17-noisy-gates/) · June 2023
 Analyzing how Bernoulli Boolean types propagate through logic circuits, with correctness probabilities for noisy AND gates and interval arithmetic for composed circuits.

- 
 [Algebraic Hashing: Composable Hash Functions Through XOR](/post/2024-06-01-algebraic_hashing/) · November 2022
 A C++ library for composable hash functions using algebraic structure over XOR, with template metaprogramming.

- 
 [Rank-Ordered Encrypted Search](/post/rank-ordered-encrypted-search/) · June 2021
 Rank-ordered search over encrypted documents using entropy maps built over trapdoors, enabling relevance scoring without revealing document contents.

- 
 [Random Oracles in Python](/post/2016-06-random-oracles-python/) · June 2016
 Three Python approximations of a random oracle, each showing a different tradeoff between true randomness, determinism, and composability.

## Foundations

The framework grew from a set of authentic 2023-2024 notes, the Bernoulli
model, noisy gates, Boolean algebra over trapdoors, and entropy maps, collected
under the [series](/series/trapdoor-computing/) and its
[recommended reading](/reading/trapdoor-computing/), which places the work
against the searchable-encryption canon, the oblivious-RAM literature, and the
approximate-set data structures it generalizes.

---

Alexander Towell, [metafunctor.com](https://metafunctor.com).

### Topics

[#trapdoor computing](https://metafunctor.com/tags/trapdoor-computing/)
[#cipher maps](https://metafunctor.com/tags/cipher-maps/)
[#quantitative information flow](https://metafunctor.com/tags/quantitative-information-flow/)
[#encrypted search](https://metafunctor.com/tags/encrypted-search/)
[#oblivious computation](https://metafunctor.com/tags/oblivious-computation/)
[#information theory](https://metafunctor.com/tags/information-theory/)
