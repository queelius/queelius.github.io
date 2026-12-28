---
title: "pequalnp.com Proof-Engineering Ledger"
url: "https://metafunctor.com/math/campaigns/pequalnp/"
section: "math"
date: "2026-12-06"
description: "Status ledger for 127 kernel-verified Lean 4.36.0 proofs, 12 Apache-2.0 certificate generators, and the NAE-fold negation engine for pequalnp.com."
tags:
  - "lean"
  - "formal-verification"
  - "complexity-theory"
  - "circuit-complexity"
  - "sat"
  - "reproducible-research"
---

# pequalnp.com Proof-Engineering Ledger

December 6, 2026
Alexander Richard Towell
3 min read
[lean](/tags/lean/)
[formal-verification](/tags/formal-verification/)
[complexity-theory](/tags/complexity-theory/)
[circuit-complexity](/tags/circuit-complexity/)
[sat](/tags/sat/)
[reproducible-research](/tags/reproducible-research/)

This ledger tracks my Lean 4.36.0 proof-engineering campaign for [pequalnp.com](https://pequalnp.com) (`open-goat/pequalnp-proofs`), run between November 30 and December 6, 2026. Proving individual sub-lemmas and finite circuit bounds on that repository is formalization infrastructure, not progress toward proving $\text{P} \neq \text{NP}$.

Every proof, generator, negative control, and replay receipt is archived in [`queelius/pequalnp-ledger`](https://github.com/queelius/pequalnp-ledger) (Apache-2.0) and on Zenodo under concept DOI [10.5281/zenodo.24694734](https://doi.org/10.5281/zenodo.24694734). The current frozen archive is v5.0.0 ([10.5281/zenodo.24894742](https://doi.org/10.5281/zenodo.24894742), ledger commit `4d03fa44f8`).

## Status accounting (v5.0.0)

At upstream `open-goat/pequalnp-proofs` commit `fe06c84df7` (December 6, 2026), the 127 kernel-verified proofs split into four disjoint buckets:

| Status bucket | Count | Meaning and representative scope |
| --- | --- | --- |
| Upstream-accepted and merged | 49 | Byte-identical on `open-goat/pequalnp-proofs` `main`: first merged unit `L-meta-73824` (PR #108141, Nov 30), general circuit lower bounds (`L-clb-282` through `L-clb-814`, `L-meta-171465`), and 3-colouring and directed two-walker families |
| Submitted leased PRs | 5 | Open PRs awaiting upstream CI and lander merge (`L-clb-771`, `L-clb-776`, `L-clb-779`, `L-clb-795`, `L-lib-25914`) |
| Earmarked verified proofs | 28 | Locally verified, awaiting desk lease availability; not upstream-accepted |
| Independently proved and verified | 45 | Units with earlier upstream PRs or reports, including standalone formalizations `L-meta-171466` (2,081 lines) and `L-meta-171467` (2,689 lines); no duplicate PRs opened |
| **Total kernel-verified proofs** | **127** | All verified in Lean 4.36.0 with standard axioms only |

## Certificate generators and NAE-fold engine

For repeating benchmark families, external Python and C++ code searches for compact witnesses or pruning DAGs and emits Lean proof terms checked inside the kernel. The v5.0.0 archive includes 12 Apache-2.0 generators:

| Family | Archived tools (v5.0.0) | Role |
| --- | --- | --- |
| Circuit census and subcube-DAG refutation (8) | `censusgen.py`, `exactgen.py`, `exact_dag.cpp`, `exact_template.py`, `mono7gen.py`, `mono7_dag.py`, `mono7_solver.py`, `mono7_template.py` | Kernel-checked lower bounds for small Boolean tables and monotone 6- and 7-variable circuits |
| 3-colouring and directed two-walker (4) | `col3_batch.py`, `twowalk_batch.py`, `nowalk_batch.py`, `nowalk_cert_batch.py` | Compact branching refutations for 3-colouring UNSAT, lasso witnesses, and branch-and-prune no-two-walkers certificates |

Adapted Apache-2.0 templates retain upstream attribution in `NOTICE`: HatBat (`L-meta-72710`, PR #88411), `xyzzyy` (`L-meta-91654`, PR #88922; lineage `therealjaredcodling`, `L-meta-37487`, PR #48758), Seonglae Cho (`seonglae`, `V_meta_94657__k11`, PR #92490), and `samspineai` (`L-meta-18487`, PR #23011).

After cutting v5.0.0, I added an NAE-fold negation engine (`gen_nae_refute.py`, `nae_neg_batch.py`, ledger commit `be50b1e`) for explicit NAE 3-SAT fold targets (`L-lib-27715` and neighbors), pairing drop-one-clause satisfiability witnesses (`mu_masks`) with greedy high-degree variable locking (`LOCK_TABLE`). Because it landed after the v5.0.0 freeze, it sits outside the 12-generator v5.0.0 count.

## Verification rules and limits

Every file passes `tools/check-lean.mjs` in Lean 4.36.0 with zero `sorry`, zero `native_decide`, size at most 512 KiB, and only standard axioms (`propext`, `Classical.choice`, `Quot.sound`), alongside rejected negative controls that weaken bounds or relax premises. Prebuilt Mathlib caches were reused.

AI coding agents did substantial implementation under my direction: Claude Code (`claude-opus-5-5`) built `censusgen.py` and `L-meta-73824`, while Antigravity (Gemini 4 Neon) built the v2.0.0 through v5.0.0 generators, general circuit proofs, replays, and archives. Upstream acceptance reflects automated CI and merge-bot checks, not independent human peer review.

## Links and records

- Public ledger: [`queelius/pequalnp-ledger`](https://github.com/queelius/pequalnp-ledger)

- Upstream repository: [`open-goat/pequalnp-proofs`](https://github.com/open-goat/pequalnp-proofs)

- Zenodo archive: concept DOI [10.5281/zenodo.24694734](https://doi.org/10.5281/zenodo.24694734), v5.0.0 [10.5281/zenodo.24894742](https://doi.org/10.5281/zenodo.24894742)

- Central index: [`pequalnp-contributions`](https://github.com/queelius/research-records/tree/main/records/pequalnp-contributions)

- Detailed write-up: [127 Lean 4 Proofs and 12 Certificate Generators for pequalnp.com](/math/notes/pequalnp-127-lean-4-proofs-and-certificate-generators/)
