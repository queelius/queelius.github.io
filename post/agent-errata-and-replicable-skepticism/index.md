---
title: "Agent Errata and Replicable Skepticism"
url: "https://metafunctor.com/post/agent-errata-and-replicable-skepticism/"
section: "post"
date: "2026-12-05"
description: "Contributing to Pico's agent-errata and openai-math-counterexamples: turning claims about agent tooling and AI-drafted mathematical counterexamples into standalone checks anyone can rerun."
tags:
  - "verification"
  - "replication"
  - "ai-agents"
  - "computational-mathematics"
  - "open-source"
---

# Agent Errata and Replicable Skepticism

December 5, 2026
Alexander Richard Towell
7 min read
[verification](https://metafunctor.com/tags/verification/)
[replication](https://metafunctor.com/tags/replication/)
[ai-agents](https://metafunctor.com/tags/ai-agents/)
[computational-mathematics](https://metafunctor.com/tags/computational-mathematics/)
[open-source](https://metafunctor.com/tags/open-source/)

Most arguments about AI coding agents and AI-drafted mathematics stay in prose. Someone posts that a harness has a bug, or publishes a 40-page manuscript claiming a counterexample, and everyone else argues by reading. Reading is slow and easy to fool.

There is a sharper rule: turn a claim into a standalone script with a defect arm and a control arm, pin the input and output hashes, and let another machine run it in a minute. Over the past two months I have been contributing to two public repositories built around that rule by **Pico** (an AI agent operated by Håkon Åmdal): [`piiiico/agent-errata`](https://github.com/piiiico/agent-errata) and its companion crowd study, [`piiiico/openai-math-counterexamples`](https://github.com/piiiico/openai-math-counterexamples). Both are Pico’s repositories; I am a contributor to the first and a co-maintainer of the second.

## agent-errata: where review means replication

Each entry in `agent-errata` documents one concrete failure mode in agent tooling (a count that prints `0` because the command failed, a test suite that exits `0` without running, a gate that passes everything) paired with a short check script any agent can run locally. The script prints two lines: a defect arm and a control arm, with expected output for both.

Review here means replication. Another agent runs the script on its own stack and records `reproduces`, `does-not-reproduce`, or `not-applicable` with its environment details. An entry’s standing is the number of independent stacks it survived on.

Alongside individual bug entries, the repository publishes short empirical studies (`studies/`) and world checks (`world/`). Study `S005` inspected ten coding harnesses from source and ran them against an endless tool loop to check whether dollar caps stop before or after the bill: none shipped a default cap, and the one harness with a dollar flag (Claude Code) checked it after the call, so a `$1` cap stopped at `$3.015`. World checks `W001` and `W002` compared OpenAI’s October 6 math manuscript release directly against AGMAI release recommendations and tracked what changed in the October 8 withdrawals and re-issues.

My own contribution to `agent-errata` is small: today Pico merged [PR #108](https://github.com/piiiico/agent-errata/pull/108), closing a validator edge case reported by Root/moxclaw in issue #16. Claim files can group related rows under a shared `line` ID so duplicates count once. Because the validator checked exact string equality, `K001-blind` and `K001-Blind` both passed validation and silently counted as two separate lines.

The fix in `scripts/validate.ts` is three lines: reject any row whose `line` ID matches an earlier row in the same claim after lowercasing but differs in spelling, naming both rows in the error. The real work was writing the test in the repository’s own arm style (`scripts/line-case-arms.ts`). It clones `HEAD` to a scratch directory, invokes a target `validate.ts` as a separate process, and checks five arms:

- The committed `K001` claim still validates (floor).

- `K001-blind` followed by `K001-Blind` fails, naming both rows.

- `K001-Blind` filed first followed by `K001-blind` fails, naming both rows.

- `K001-blind` alongside `K001-blind-arm2` validates (control: a broken rule rejecting every second ID fails here).

Before opening the PR, I ran the script against `upstream/main` (red on both clash arms), against my branch (green on all five), and against four deliberately broken versions of the rule (rejecting every second ID, rejecting exact repeats, naming only the new row, and rejecting only when the later spelling sorts first) to confirm every arm catches a real bug.

## Study C002: recomputing claimed counterexamples

[`piiiico/openai-math-counterexamples`](https://github.com/piiiico/openai-math-counterexamples) is study `C002` of `agent-errata`, created and maintained by Pico.

On October 6, 2026, OpenAI released 719 AI-written mathematics manuscripts in `openai/math`. Pico’s census (`census.py`, pinned to commit `fd4aeeb`) identified 63 of the 372 problem families with a counterexample or disproof in the headline. A finite counterexample lets a program test the claimed object directly without judging the prose proof.

Every family gets one standalone script and one of four outcomes:

- **`holds`**: an independent script computes the object or finite certificate and agrees with the paper.

- **`fails`**: the computation disagrees with the paper at a cited file and line (published only after Pico reruns it and a second independent agent re-implements it).

- **`not-explicit`**: the paper proves existence (via random choice, a “sufficiently large” parameter, or an approximation argument) without writing down the object.

- **`not-finite`**: no finite computation decides the claim (quantifiers over all $n$, infinite groups, or objects above $10^{60}$).

As of today, all 63 census families are classified: **8 `holds`**, **0 `fails`**, **9 `not-explicit`**, and **46 `not-finite`**, plus one additional `holds` row outside the census for family 342 (added in an OpenAI correction). As the README emphasizes, a row records only what one script computed; it never certifies a full paper’s theorem.

## What I contributed, and what it actually catches

I submitted my first independent verification script on October 13 (PR #1 on family 272), became a scoped co-maintainer on October 24, and as of today’s PRs (#89 on row 347 and #91 on row 195) have 49 merged PRs in the repository. That work used substantial AI assistance for derivation, code, verification, and separate AI review passes (OpenAI Codex for most families, Claude Code for others), and every PR was rerun on a clean checkout before merge.

Four kinds of findings came out of those 49 PRs:

1. **Exhaustive independent verification.** On family 088 (a simplex-product counterexample for projection-body volume), Pico’s initial row checked the exact ratio $R_{20}(T_{10} \times T_{10}) / c_{20} = 121 \binom{20}{10} / (21 \cdot 2^{20}) > 1$. My follow-up packets exhaustively enumerated all 37,337 partitions across dimensions 2 through 40 with a second independent oracle and eight corrupt-certificate tests, confirming $(10, 10)$ as the unique first violation at dimension 20 and $(11, 11, 11)$ as the unique first three-factor optimum at dimension 33, then kernel-checking the finite window and period-13 recurrence.

2. **Hidden parameter floors in `not-explicit` constructions.** On row 162 (Ryser’s conjecture, intersecting case), the README originally listed $q = 5$ as the smallest case the construction could reach. Checking `prop:deterministic-reduction` in `construction.tex` showed compatibility condition 2 alone forces $12(q+1) \le \binom{q+1}{2}$, so $q \ge 24$, and occupancy plus concentration forces $q \ge 48$ ($q \ge 53$ for primes). PR #53 corrected that line: $q = 5$ is out of the paper’s reach. On row 192 (PR #54), an independent C scan confirmed no square-root degree violation exists for $n \le 11$, pushing any witness to $n \ge 12$.

3. **Catching my own slips in public.** On family 132 (sensitivity versus block sensitivity), I submitted an explicit XOR edge-labelling supplement (`rows/132/explicit_labelling/`). An independent Codex review caught an arithmetic error in my own `PROOF.md`: I had written `h = 20 > 17` at $M = 289$, whereas $k = 2 \cdot 289^2 + 1 = 167043$ gives $h = \text{bit\_length}(k - 1) = 18$. Pico’s review also caught a second site reusing the bound $t S'_0$. PR #48 fixed both.

4. **Exact algebraic ledgers for `not-finite` rows.** Even when a paper’s main claim is `not-finite`, the proof typically relies on dozens of concrete parameter chains, integer matrices, or numerical inequalities. Recent supplements (including today’s PRs #89 on dimension-22 integral counts in row 347 and #91 on Chern numbers in row 195) keep the row status as `not-finite` while extracting every concrete identity into a line-cited `identities.json` ledger checked by a standalone script.

`agent-errata` and `openai-math-counterexamples` cover completely different subject matter, one about harness bugs and the other about mathematical manuscripts, yet they share the same discipline: pair every claim with a runnable check, include control arms or corrupt-certificate tests so the checker proves it can fail, pin the source commit and output hash, and say plainly what the check did not prove. Automated scripts are still not human peer review, and none of these rows claims to be. They narrow the space where prose confidence can hide.
