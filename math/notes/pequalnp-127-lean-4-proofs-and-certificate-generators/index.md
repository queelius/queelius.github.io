---
title: "127 Lean 4 Proofs and 12 Certificate Generators for pequalnp.com"
url: "https://metafunctor.com/math/notes/pequalnp-127-lean-4-proofs-and-certificate-generators/"
section: "math"
date: "2026-12-06"
description: "An honest accounting of 127 kernel-verified Lean 4 proofs, 12 certificate generators, a new NAE-fold negation engine, and why proving helper obligations is engineering rather than solving P vs NP."
tags:
  - "lean"
  - "formal-verification"
  - "complexity-theory"
  - "circuit-complexity"
  - "sat"
  - "reproducible-research"
---

# 127 Lean 4 Proofs and 12 Certificate Generators for pequalnp.com

December 6, 2026
Alexander Richard Towell
6 min read
[lean](/tags/lean/)
[formal-verification](/tags/formal-verification/)
[complexity-theory](/tags/complexity-theory/)
[circuit-complexity](/tags/circuit-complexity/)
[sat](/tags/sat/)
[reproducible-research](/tags/reproducible-research/)

Proving 127 Lean 4 obligations for [pequalnp.com](https://pequalnp.com) is proof-engineering infrastructure, not progress toward proving $\text{P} \neq \text{NP}$. I want to put that in the first sentence so nothing below reads like an inflated claim.

The site organizes a collaborative repository of computational-complexity lemmas (`open-goat/pequalnp-proofs`). Each open gap is a single Lean 4.36.0 statement with a fixed module name and fixed imports. A contributor takes a short lease from the desk, proves the exact statement without modifying any external definition, passes the checker (`tools/check-lean.mjs`), and opens a one-file pull request under 512 KiB. The checker enforces zero `sorry`, zero `native_decide`, and only the three standard axioms (`propext`, `Classical.choice`, `Quot.sound`). Nothing in that process claims that the broader program will settle P versus NP. What it does provide is a clean testbed for separating mathematical search from kernel-checked verification.

Between November 30 and December 6, 2026, I ran a campaign on the site and archived everything in [`queelius/pequalnp-ledger`](https://github.com/queelius/pequalnp-ledger) and on Zenodo under concept DOI [10.5281/zenodo.24694734](https://doi.org/10.5281/zenodo.24694734) (latest snapshot v5.0.0: [10.5281/zenodo.24894742](https://doi.org/10.5281/zenodo.24894742)).

## Strict status accounting (v5.0.0)

It is easy to blur together merged proofs, open pull requests, and local runs into a single flattering headline count. The v5.0.0 archive pins upstream `open-goat/pequalnp-proofs` at commit `fe06c84df7` (December 6, 2026) and splits the 127 Lean 4.36.0 kernel-verified proofs into four disjoint buckets:

| Status bucket | Count | What it means |
| --- | --- | --- |
| Upstream-accepted and merged | 49 | Byte-identical on `open-goat/pequalnp-proofs` `main` |
| Submitted leased PRs | 5 | Open PRs awaiting upstream CI / lander commit |
| Earmarked verified proofs | 28 | Locally verified, awaiting lease availability; not upstream-accepted |
| Independently proved and verified | 45 | Units that already had earlier PRs or reports; no duplicate PRs opened |
| **Total kernel-verified proofs** | **127** | All checked in Lean 4.36.0 with standard axioms only |

The 49 upstream-merged proofs span both finite benchmarks and general circuit lemmas:

- **First merged unit (`L-meta-73824`, PR #108141, merged Nov 30):** proves that a specific $5 \times 5$ bipartite graph cannot be represented by a circuit of at most 10 fan-in-2 AND/OR gates, using an exhaustive kernel check (`decide +kernel`).

- **General circuit lower bounds:** `L-clb-282`, `L-clb-284`, `L-clb-302`, `L-clb-304`, `L-clb-508`, `L-clb-516`, `L-clb-519`, `L-clb-729`, `L-clb-775`, `L-clb-802`, `L-clb-814`, and `L-meta-171465`. These cover symmetric and monotone circuit lower bounds, Razborov approximation steps, Erdős-Rado sunflower arguments, and the $g = 34$ symmetric 3-colourability projection via an $S_q \to S_N$ lift, Support Theorem, and band invariance.

- **Graph 3-colouring UNSAT and directed two-walker families:** `L-lib-26406` (28 vertices, 54 edges), `L-lib-27119` (15 vertices, 27 edges), thirty-plus `L-lib-27335` through `L-lib-27658` 3-colouring refutations, `L-lib-26408` (directed two-walker lasso construction), and `L-lib-26700` (8-vertex directed graph with no two endless walkers).

The 5 open leased PRs at the v5.0.0 snapshot (`L-clb-771`, `L-clb-776`, `L-clb-779`, `L-clb-795`, `L-lib-25914`) include an edge-parity symmetric circuit lower bound $2^{(N-2)/8 + 1} \le |C|$. Among the 45 independently proved units, two are full standalone formalizations kept for verification rather than duplicate submission: `L-meta-171466` (2,081 lines, monotone circuit normal form and zero-propagation deletion) and `L-meta-171467` (2,689 lines, iterative table lower bound $2N + t/2 \le s + 4$).

## Separating search from verification: 12 certificate generators

When a benchmark family repeats the same logical shape over dozens of graphs or truth tables, writing Lean proofs by hand is the wrong level of abstraction. The right split is algebraic: use fast external code (Python or C++) to find a small witness or pruning DAG, then emit a Lean proof term whose soundness lemma is proved once and whose certificate is checked inside the Lean kernel.

The v5.0.0 archive ships 12 open-source generators (Apache-2.0):

- **Circuit-size census and subcube-DAG refutation (8 tools):** `censusgen.py`, `exactgen.py`, `exact_dag.cpp`, `exact_template.py`, `mono7gen.py`, `mono7_dag.py`, `mono7_solver.py`, and `mono7_template.py`. These emit kernel-checked lower bounds for small Boolean tables and monotone 6- and 7-variable circuits.

- **Graph 3-colourability and directed two-walker families (4 tools):** `col3_batch.py` (compact branching refutation trees for 3-colouring UNSAT), `twowalk_batch.py` (explicit lasso witnesses proving two endless walkers exist), and `nowalk_batch.py` / `nowalk_cert_batch.py` (bitmask and pure `List Bool` branch-and-prune certificates ruling out two endless walkers).

Several of those Lean templates adapt merged upstream proofs, and their authors keep full credit in `NOTICE`: HatBat (`L-meta-72710`, PR #88411) for `censusgen.py`; `xyzzyy` (`L-meta-91654`, PR #88922, sharing lineage with `therealjaredcodling`, `L-meta-37487`, PR #48758) for `mono7_template.py`; Seonglae Cho (`seonglae`, `V_meta_94657__k11`, PR #92490) for `exact_template.py` and `mono7_dag.py`; and `samspineai` (`L-meta-18487`, PR #23011) for crown-graph bounds.

## The NAE-fold negation engine

Shortly after cutting the v5.0.0 Zenodo snapshot on December 6, I added a new generator to the ledger (commit `be50b1e`) for explicit Not-All-Equal (NAE) 3-SAT fold negation rows (`L-lib-27715` and neighbors), split across `gen_nae_refute.py` and `nae_neg_batch.py`. Because it landed after the v5.0.0 archive freeze, it is not counted among the 12 generators in v5.0.0, and I want to keep that boundary clean.

The underlying argument is a pigeonhole bound tightened by local variable locking. Each target asserts that no valid folded representation of a 3-literal NAE clause list `Cl` of length $m$ has size at most $m$. The solver first checks that dropping any single clause leaves the remaining clauses NAE-satisfiable and records one satisfying bitmask per dropped clause (`mu_masks`). That forces every clause to contribute to the lower bound. Next, for each variable $v$ of degree $d_v$, an unlocked variable has capacity $\lfloor d_v / 2 \rfloor$. Whenever $\sum_v \lfloor d_v / 2 \rfloor \ge m$, a pure degree sum is too loose to give a contradiction. The solver then greedily selects high-degree variables ($d_v \ge 4$) ranked by witness-table cost per unit of saved capacity, computes the locked-variable witness tables (`LOCK_TABLE`), and hands both tables to a fixed Lean template that preserves the desk’s exact theorem header byte for byte.

Wired into `auto_campaign.py` alongside `col3_batch.py`, `twowalk_batch.py`, and `nowalk_cert_batch.py`, the pipeline pre-solves candidate gaps offline before ever requesting a desk lease, runs `tools/pnp.sh check` locally under a lock, submits only after a clean pass, and archives every Lean file.

## Why keep a separate ledger?

`open-goat/pequalnp-proofs` is designed to store only accepted proofs. That makes sense for a shared proof tree, but it discards the scientific trail: duplicate races lost by five minutes, counterexamples for false statements handed back to the desk, generator code, negative controls (such as weakening a bound from `<= 10` to `<= 11` or `2^b` to `2^b + 1` and verifying that Lean rejects it), and exact commit pins.

`queelius/pequalnp-ledger` keeps the full record and publishes versioned Zenodo snapshots (v1.0.0 on November 30, v2.0.0 on December 1, and v3.0.0 through v5.0.0 on December 6) under one concept DOI ([10.5281/zenodo.24694734](https://doi.org/10.5281/zenodo.24694734)).

As with the rest of this formalization work, AI coding agents did substantial implementation under my direction: Claude Code (`claude-opus-5-5`) produced the v1.0.0 generator (`censusgen.py`) and first accepted proof, and Antigravity (Gemini 4 Neon) produced the v2.0.0 through v5.0.0 generators, general circuit proofs, replays, and archive packaging. Upstream acceptance means the site’s automated Lean checker and merge bot accepted the file; no independent human peer review is claimed, and prebuilt Mathlib caches were reused in the replays. The central index entry lives in [`queelius/research-records`](https://github.com/queelius/research-records/tree/main/records/pequalnp-contributions).
