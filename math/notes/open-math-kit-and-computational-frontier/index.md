---
title: "Open Math Kit and Computational Frontier"
url: "https://metafunctor.com/math/notes/open-math-kit-and-computational-frontier/"
section: "math"
date: "2026-12-03"
description: "Extracting reusable Lean 4 verification and solver tools into open-math-kit, hardening the auditor against forged .olean files, and publishing eight small-case open problems in computational-frontier."
tags:
  - "lean4"
  - "formal-verification"
  - "sat"
  - "combinatorics"
  - "computational-mathematics"
  - "open-source"
---

# Open Math Kit and Computational Frontier

December 3, 2026
Alexander Richard Towell
6 min read
[lean4](/tags/lean4/)
[formal-verification](/tags/formal-verification/)
[sat](/tags/sat/)
[combinatorics](/tags/combinatorics/)
[computational-mathematics](/tags/computational-mathematics/)
[open-source](/tags/open-source/)

If you run formal-verification and exhaustive-search work across several repositories, the same infrastructure bugs show up every time. An axiom check exact-string-matches `[propext, Classical.choice, Quot.sound]` and rejects a valid 0-axiom proof. A batch shell script chokes on filenames or exits `0` when a worker silently drops a file. A proof checker trusts stdout printed by the same process that elaborated untrusted Lean code. An open problem asks for `∃ k, IsExact n k`, which classical logic proves without finding `k`.

Between November 30 and today, I extracted the reusable verification and solver pieces into an Apache-2.0 repository, [`open-math-kit`](https://github.com/queelius/open-math-kit), and published a companion showcase of eight small-case open problems at [`computational-frontier`](https://github.com/queelius/computational-frontier). The initial release went up on November 30; today went into fixing real soundness holes that three rounds of adversarial review turned up in both repositories.

## Why stdout from Lean elaboration is not evidence

The governing rule of `open-math-kit`’s Lean auditor is straightforward: treat candidate proof files as untrusted code.

During elaboration, a Lean 4 file can execute arbitrary code via `run_cmd`, `#eval`, macros, or `initialize`. It can print forged lines to stdout, read `/proc/self/cmdline`, write files into the workspace, or disable kernel checking with `set_option debug.skipKernelTC true`. Any checker that elaborates a candidate file and parses `#print axioms` from that same process is auditing what the candidate chose to print, not what the kernel proved.

Version 0.1 of `audit-decl` made that exact mistake: it elaborated the candidate inside the auditing process and trusted a nonce-tagged stdout line. Today’s four commits replaced that design step by step as independent review rounds found new bypasses:

1. **Separate compilation and kernel replay.** `audit-decl` now compiles the candidate with `lean -o` in its own process group (killed afterward, stdout ignored). A second process running `lean/AuditDecl.lean` reads the compiled `.olean` strictly as data via `readModuleData`, never loading environment extensions (on Lean 4.16, `importModules` can evaluate parser and delaborator code embedded in a module). Every untrusted constant is replayed through `Lean.Environment.replay` on top of the trusted base before axioms, `sorry`, and the exact type are reported.

2. **Fix the Lean environment before candidate code runs.** In Lake mode, running `lake env` after compiling the candidate lets candidate code rewrite the workspace `lakefile` and execute inside the audit’s parent process. `resolve_lean_environment()` now calls `lake env` once up front, records `LEAN_PATH` and the toolchain’s concrete `lean` binary via `lean --print-prefix` (so `elan` cannot switch toolchains if the candidate writes a `lean-toolchain` file), and never invokes `lake` again.

3. **Audit in an allowlisted environment.** A second review caught that if the audit process inherits the project’s `LEAN_PATH`, where the writable build directory precedes the toolchain, `lean --run` resolves the auditor’s own `import Lean` through the candidate’s build directory. The audit process now gets an allowlisted environment with no `LEAN_PATH` or `LD_LIBRARY_PATH`, receives project directories explicitly as `path=` options, and refuses to run if `LEAN_PATH` is set.

4. **Recompute cached `.olean` data bottom-up before replay.** In an `.olean` file, names, universe levels, and expressions carry cached hashes and bit flags (including the “has free variables” bit) that the kernel trusts during replay. Clearing that flag in a forged `.olean` let a free variable named like the kernel’s own binder variable for `h : False` pass replay: `2 + 2 = 5` passed `check-proof`, and `theorem thm : False` passed `audit-decl`. The auditor now recomputes every cached hash and flag bottom-up across imports, constant names, levels, and expressions, rejecting any mismatch or any free variable or metavariable before replay starts.

Each attack is pinned as a regression fixture under `tests/fixtures/forged_olean/` (`cached_data_hides_fvar`, `expr_hash_forged`, `level_data_forged`, `name_hash_forged`, `redeclares_trusted`, and ghost inductive entries), paired with honest positive controls (mutual and nested inductives, structures, partial and well-founded definitions). All 93 tests pass on Lean 4.16.0 and 4.36.0, with auditor coverage across 4.33.1, 4.34.1, and 4.35.0 (plus 4.29.0-rc8, minus two documented nested-inductive xfails from a Lean replay bug in that release candidate).

## What else lives in open-math-kit

The Python package (`src/open_math_kit/`) depends only on the Python 3.10+ standard library, alongside one warning-free C++20 engine:

- **`axioms.py` and `hygiene.py`.** Sound subset `#print axioms` checking (`axioms <= {"propext", "Classical.choice", "Quot.sound"}`), quote-safe concurrent batch verification with fail-closed accounting, a `lean4checker --fresh` wrapper, and a comment-aware submission guard for `sorry`, `native_decide`, forbidden commands, and `set_option` allowlists.

- **`cnf.py`, `cadical.py`, and `engines/exact_dag.cpp`.** A DIMACS CNF builder with Tseitin gates, Sinz $O(n)$ sequential-counter at-most-one encodings, and an independent model verifier; a multi-seed CaDiCaL portfolio runner with immediate sibling cancellation and optional LRAT flags; and a C++20 subcube-DAG circuit lower-bound engine (`exact_dag.cpp`) matching Lean 4 `LowerBin` proof schemas from `open-goat/pequalnp-proofs` (attributing Seonglae Cho, `xyzzyy`, and `therealjaredcodling`, Apache-2.0).

- **`ledger.py` and `zenodo.py`.** Deterministic `STATE.md` rendering with zero timestamps and CI `--check` staleness diffs, byte-reproducible ZIP archival with SHA-256 manifests, and an HTML math escaper so Zenodo’s sanitizer does not swallow inequalities like `0 < τ < 1`.

- **Portable runbooks and Field Guide.** Markdown skills (`skills/`) and a plain comparison of formal-math platforms (`docs/field-guide.md`) published on GitHub Pages.

## Computational Frontier and non-vacuous targets

[`computational-frontier`](https://github.com/queelius/computational-frontier) collects eight open small-case problems sitting at the edge of exhaustive search, SAT/LP certificates, and Lean 4 formalization:

1. Black-square queens on the $61 \times 61$ board ($a(60) = 47$, $a(62) = 48$; $a(61) \in \{47, 48\}$).

2. Exact $C_6$-saturation $\text{sat}(16, C_6)$ (exact through $n = 15$ at $20$).

3. Node-Kayles Sprague-Grundy value $a(18)$ on the $3 \times 18$ grid (exact through $n = 17$).

4. Minimum non-incidence rectangle cover of $\text{PG}(2, 4)$ ($21 \times 21$, 336 non-incidences).

5. Shortest $\text{Res}(\oplus)$ refutation of $\text{PHP}(4, 3)$ (with $\text{PHP}(3, 2)$ as a warm-up).

6. Distinct sandpile groups of connected 10-vertex graphs ($A395521(10)$ across 11,716,571 graphs).

7. Maximum 3-colorable sum-free subset of $\mathbb{Z}/41\mathbb{Z}$ (certified through $n = 40$).

8. Zarankiewicz number $z(12, 13; 3, 4)$ for $K_{3,4}$-free bipartite graphs (exact through $n = 11$ at $84$).

Each problem ships `problem.json`, `README.md`, a self-contained `Statement.lean` (no Mathlib required to parse), and a pure-stdlib `explore.py`, alongside `docs/join.txt` for both human mathematicians and coding agents.

Today’s review caught a vacuity bug in the November 30 skeletons. The exact targets were stated as `∃ k, IsExact n k` or `A ∨ ¬A`. Classical logic proves both without finding the number. Every exact target now binds to an explicit answer hole, `def answer : Nat := sorry`, which `Proof.lean` must replace with a concrete numeral while leaving all definitions untouched. `open-math-kit check-proof` compares the target type and every transitive definition `Expr` for `Expr` and rejects non-numeral terms like `Classical.choose`.

Two guardrails landed alongside that fix. `scripts/TargetCheck.lean` now inspects compiled `.olean` files in a separate process so `#exit` or a macro cannot silence target checks. `lean-toolchain` is pinned to official release `v4.16.0` and protected, because `elan` accepts arbitrary `owner/repo:tag` specs. Finally, the docs state openly that CI on external PRs is advisory: typechecking a PR’s Lean code runs code from the PR, and under `pull_request` the PR supplies the workflow file. Acceptance requires a maintainer rerun of `open-math-kit check-proof` in a disposable sandbox against `main`’s statement, scripts, and toolchain.

None of the eight problems is solved yet, and `open-math-kit` will keep taking bugfixes as new edge cases appear. Turning the threat model into executable forged-`.olean` tests was the prerequisite I needed before trusting any automated pipeline.
