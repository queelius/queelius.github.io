---
title: "Bernoulli Types and Two-Sided Error Algebra"
url: "https://metafunctor.com/post/bernoulli-types-and-two-sided-error-algebra/"
section: "post"
date: "2026-11-29"
description: "Treating approximate data structures as typed noisy binary channels, where two-sided error propagation works and breaks, how 256 bits pretend to be infinity, and what the pure-Python bernoulli-types package implements."
tags:
  - "bernoulli-types"
  - "probabilistic-data-structures"
  - "bloom-filters"
  - "random-oracles"
  - "information-theory"
  - "python"
  - "type-theory"
---

# Bernoulli Types and Two-Sided Error Algebra

[How this changed · The old post had it right](/dark-matter/the-old-post-had-it-right/)

November 29, 2026
Alexander Richard Towell
6 min read
[bernoulli-types](https://metafunctor.com/tags/bernoulli-types/)
[probabilistic-data-structures](https://metafunctor.com/tags/probabilistic-data-structures/)
[bloom-filters](https://metafunctor.com/tags/bloom-filters/)
[random-oracles](https://metafunctor.com/tags/random-oracles/)
[information-theory](https://metafunctor.com/tags/information-theory/)
[python](https://metafunctor.com/tags/python/)
[type-theory](https://metafunctor.com/tags/type-theory/)

Most textbooks present probabilistic data structures as a zoo of separate tricks: Bloom filters in one chapter, Count-Min sketches in another, minimal perfect hashing somewhere else, Miller-Rabin primality testing in an algorithms class. Underneath, almost all of them share one mathematical object: a noisy binary channel.

Today I graduated [bernoulli-types](https://github.com/queelius/bernoulli-types) (`pip install bernoulli-types`, `import bernoulli`) out of the [bernoulli](https://github.com/queelius/bernoulli) monorepo into its own standalone repository, alongside archiving [beautiful-deception](https://github.com/queelius/beautiful-deception). The structures themselves are not new, and the monograph [*Bernoulli Types*](https://metafunctor.com/latex/bernoulli-monograph/book.html) credits their predecessors directly: Warner (1965), Bloom (1970), Parker and McCluskey (1975), Carter et al. (1978), Dietzfelbinger and Pagh (2008), and Limasset et al. (2017). The goal is unification, an executable pure-Python reference, and an honest map of where the simple algebra breaks.

## The atom: a typed noisy binary channel

Start with a latent Boolean \(b \in \{0, 1\}\) and an observed Boolean \(\hat{b}\) produced by an approximate computation. The observation is characterized by two error rates:

$$\alpha = \Pr(\hat{b} = 1 \mid b = 0) \quad (\text{false-positive rate}), \qquad \beta = \Pr(\hat{b} = 0 \mid b = 1) \quad (\text{false-negative rate}).$$

Call this pair a Bernoulli Boolean, `Bernoulli<bool>`. A Bloom filter is a pointwise family of one-sided Bernoulli Booleans (\(\beta = 0\), \(\alpha > 0\)) indexed by keys, giving `Bernoulli<set<T>>` (detailed in the October 2026 archival preprint [*Bernoulli sets*](https://doi.org/10.5281/zenodo.23531295)). Ten rounds of Miller-Rabin on an integer \(n\) form a one-sided Bernoulli Boolean with \(\alpha \le 4^{-10}\) and \(\beta = 0\). A binary classifier has two-sided error (\(\alpha > 0, \beta > 0\)). A retrieval table that drops keys and maps them to codes lifts the same abstraction to `Bernoulli<K -> V>`.

Once the channel is part of the type, you can ask a clean algebraic question: if we compose approximate values, how do their error rates compose?

## Where two-sided error algebra works, and where it breaks

The simplest case is two independent observations of the **same** latent bit, such as two independent classifiers evaluating the same input or two rounds of a randomized test on the same integer. Under logical conjunction (`b1 & b2`), both observations must falsely report `True` to trigger a false positive, while either one missing a `True` triggers a false negative:

$$\alpha_{\land} = \alpha_1 \alpha_2, \qquad \beta_{\land} = 1 - (1 - \beta_1)(1 - \beta_2).$$

This is prior-free. In `bernoulli-types`:

```python
from bernoulli import BernoulliBool

b1 = BernoulliBool(value=True, fpr=0.10, fnr=0.05)
b2 = BernoulliBool(value=True, fpr=0.08, fnr=0.12)
both = b1 & b2
# (round(both.fpr, 6), round(both.fnr, 6)) -> (0.008, 0.164)
```

Things get more interesting as soon as the operands are observations of **different** truths, which is what happens in set operations and general Boolean formulas.

Take the intersection of two approximate sets \(A\) and \(B\), each with \(\alpha = 0.01\) and \(\beta = 0\). A common mistake is to write \(\alpha_{A \cap B} = \alpha_A \alpha_B = 0.0001\) and stop there. That product holds only for queries that lie outside *both* \(A\) and \(B\) (the `Partition.sparse()` limit). If a query actually lies inside \(A\) and outside \(B\), then \(A\) truthfully says `True` with probability \(1\), and a false positive on \(B\) alone makes the intersection say `True`. For those queries, the false-positive rate is \(0.01\), a hundred times higher. `bernoulli.sets.composition` makes this explicit by requiring a `Partition` describing the four-region query distribution (both, A-only, B-only, neither).

The same phenomenon breaks naive gate-by-gate composition on general Boolean trees. A single \((\alpha, \beta)\) pair is exact for a read-once AND/OR tree whose inputs are independent observations of the same bit. It does **not** compose exactly through an arbitrary Boolean formula over distinct latent bits, because output error depends on which latent input word occurred.

Take \(f(x_0, x_1, x_2) = (x_0 \land x_1) \lor x_2\) with each channel at \(\alpha = 0.02, \beta = 0.10\). Reusing one rate pair at each gate predicts `fpr = 0.020392`. At the latent word `(0, 1, 0)` where \(f(0, 1, 0) = 0\), however, \(x_1\) is truly `1` and reports `1` with probability \(0.90\), so \(x_0 \land x_1\) falsely fires with probability \(0.018\); combining with \(x_2\)’s \(0.02\) gives an exact false-positive probability of `0.03764`, nearly double the naive estimate.

`bernoulli.formula` computes exact per-word error probabilities (Parker-McCluskey signal probabilities for read-once trees, conditioning for repeated variables) and a sound worst-case \((\alpha, \beta)\) pair across all latent words (`worst_case_rates` returns `(0.03764, 0.1862)` above).

## How 256 bits pretend to be infinity

One question always comes up when you look at approximate maps and space-optimal filters: how can a structure like `PerfectFilter` or `EncodedRetrieval` answer queries over an unbounded key universe without storing a single key?

The answer is the random oracle abstraction, which I wrote up separately in [beautiful-deception](https://github.com/queelius/beautiful-deception) (*The Beautiful Deception: How 256 Bits Pretend to be Infinity*).

A true random oracle maps every input to an infinite stream of independent random bits. You can write a toy version (`OracleDigest`) by sampling a fresh random byte on first access and caching it in a dict, which immediately fails: memory grows without bound, and the object cannot be serialized or shared. `LazyDigest` replaces the infinite table with a 256-bit seed and computes byte \(i\) on demand as `hash(seed || index)[0]`. Memory is \(O(1)\), sharing takes 32 bytes, and to any computationally bounded observer it behaves like an infinite random tape.

In static retrieval (`GF2Retrieval` via peeling), that key-free compression has a crisp consequence. The table maps \(n\) known keys to \(r\)-bit values in roughly \(r\) bits per key without storing keys: lookups on built keys are exact, while non-members still hash to a pseudo-random \(r\)-bit code. Pair that table with a prefix codec (`EncodedRetrieval` plus `PrefixCodec`), and the codec’s codespace shares determine the non-member value distribution regardless of what was actually stored. Give `"a"`, `"b"`, `"c"`, `"d"` codespace shares `0.5, 0.25, 0.125, 0.125`, store *only* `"a"` and `"b"` for 2,000 keys, and probing 20,000 non-members still returns `"c"` and `"d"` at roughly 12.5% each.

## What `bernoulli-types` implements (and what it does not)

The `bernoulli-types` package (`0.4.0`, Python 3.11+, zero runtime dependencies) implements Phases 1 through 5 of the monograph in pure Python, with property-based Hypothesis tests and executable README doctests:

- **Phase 1 (Atom):** `BernoulliBool`, `algebra` (composition theorem, Miller-Rabin chains, Bloom sizing), `measures` (PPV, NPV, F1, MCC, Youden’s J), and `formula`.

- **Phase 2 (Sets):** `MembershipOracle`, `BloomFilter`, `sets.composition` (`SetRates`, `Partition`), and `sets.entropy_bound`. Release `0.4.0` also fixed an accounting bug from `0.3.0`: by Fredman and Komlós (1984), any minimal perfect hash costs at least \(\log_2 e \approx 1.44\) bits per key, so `entropy_bound` now models the perfect-hash-filter crossover honestly (`PerfectFilter` uses ~13.35 bits/key at \(\alpha = 2^{-10}\) vs `BloomFilter`’s ~14.43 bits/key and the 10.0-bit floor).

- **Phase 3 (Maps):** `MinimalPerfectHash` (BBHash), `PerfectFilter`, `DenseCodec` / `PaddedCodec` / `PrefixCodec`, `GF2Retrieval`, and `EncodedRetrieval`.

- **Phase 4 (Relations):** `BernoulliRelation`, lifting set rates through `select`, `join` (intersection composition), and `project` (where fiber multiplicity lowers false negatives as \(\beta^{\text{fiber\_size}}\)).

- **Phase 5 (Sketches and tools):** `CountMinSketch`, `HyperLogLog`, `MinHash`, Miller-Rabin and noisy-classifier adapters, `harness` (Wilson intervals), and `bench`.

Just as important is what the package does **not** do:

- **No security claims.** Hashes are FNV-1a and splitmix64 for speed and reproducibility, with no cryptographic or adversarial guarantees.

- **Independence is assumed, never checked.** Shared hash salts break composition badly (one validation experiment measures a 19x error under shared salts).

- **Rate algebra propagates numbers, not live filters.** There is no `bloom_a & bloom_b` returning a queryable filter, and `BernoulliRelation` stores exact tuples while tracking projected error rates.

- **Pure Python only.** No C acceleration or serialization yet, and static maps require all `bytes` keys up front.

The package is meant for teaching, verifying derivations against measured rates, and making sure every claim in the monograph can be run with `pytest` instead of left on paper.
