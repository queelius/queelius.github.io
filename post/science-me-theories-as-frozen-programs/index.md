---
title: "science.me: Theories as Frozen Programs"
url: "https://metafunctor.com/post/science-me-theories-as-frozen-programs/"
section: "post"
date: "2026-10-26"
description: "Treating a scientific theory as a frozen executable program committed before future observations arrive, enforced scoring epochs, container bounds, and seal-by-log commitments."
tags:
  - "science-me"
  - "forecasting"
  - "reproducible-research"
  - "information-theory"
  - "sandboxing"
---

# science.me: Theories as Frozen Programs

October 26, 2026
Alexander Richard Towell
7 min read
[science-me](https://metafunctor.com/tags/science-me/)
[forecasting](https://metafunctor.com/tags/forecasting/)
[reproducible-research](https://metafunctor.com/tags/reproducible-research/)
[information-theory](https://metafunctor.com/tags/information-theory/)
[sandboxing](https://metafunctor.com/tags/sandboxing/)

Once AI agents can write fifty plausible models in an afternoon, prose arguments stop working as a filter. You can always explain data you have already seen. The scarce resource is prospective evidence: observations published after a theory was locked down.

[science.me](https://github.com/queelius/science.me) takes that constraint literally. A theory is a **frozen executable program** committed into a hash-verified registry before future data arrives. Given an as-of view of past vintages, the program outputs a probability distribution for an observation that does not exist yet. When that observation lands in a write-once archive, a small, deliberately dumb kernel scores every frozen program with a floored log score, updates a sleeping-experts mixture weighted by predictive track record, and ranks a wanted list of which next observation maximizes expected information gain where the mixture disagrees most.

Right now this is a Tier 1 pilot fed by synthetic epidemic worlds whose generator stays private so programs cannot be fit to it. Keeping that separation honest required two repositories, a container sandbox, enforced scoring epochs, and a cryptographic commitment log.

## Claims as matched pairs, rules as epochs

Scoring isolated models is only half the structure. Scientific work mostly argues about claims (“school terms raise transmission,” “covariate `x` lowers transmission”).

In `science.me`, a claim is judged by **matched pairs** of frozen programs that differ only in their stance on that claim (one asserts it, one denies it), paired with negative controls such as `covariate-x-flat` (where `x` is identically zero). Claims earn support or contradiction from cumulative log-score differences across resolved targets, regardless of what their READMEs say.

Forecasts are not stored in git. Each forecast is a pure function of the frozen registry and the write-once archive, so `uv run scienceme predict --mission M --all` rebuilds them and `uv run scienceme standings --check` verifies the committed standings against the exact `scorer_hash` of the installed kernel.

One subtle loophole surfaced immediately: what if an operator changes a scoring parameter (like the probability floor `epsilon` or mixture parameter `tau`) after seeing outcomes? If the kernel retroactively re-scored history under the new rule, we would have rebuilt post-hoc tuning into the judge. So scoring conventions are enforced as **epochs**. `save_mission` refuses a changed convention in place. Updating a rule requires `scienceme new-epoch`, which appends to `epochs.jsonl` with a reason and a first origin strictly after every published issue. Forecasts, standings, and wanted rankings stay strictly inside their own epoch.

## Sandboxing untrusted theories

Running agent-written Python programs as competing theories is an information-boundary problem. `science.me` defines three isolation modes (`NONE`, `PROCESS`, and `CONTAINER`), and only `CONTAINER` enforces a real boundary; the first two exist for simulation studies and trusted local runs.

In `CONTAINER` mode, `worker.py` verifies the manifest hashes of every module in a program’s import closure, copies only those files plus `order.json` into a sandbox directory, and runs `docker run` with no network, read-only root and `/work` mounts, `--pull never`, `--cap-drop ALL`, `no-new-privileges`, and a hard timeout.

Hardening that boundary turned up three concrete edge cases:

- **Closing the copy window.** `prepare_sandbox` hashes every copied program file a second time inside the sandbox and raises `modified-after-freeze` on any mismatch between registry check and container launch.

- **Separating program exits from host failures.** Docker exits 125, 126, or 127 on daemon or invocation errors, which a buggy or hostile program could spoof with `os._exit(126)`. The container wrapper discards the program’s exit status (`python -I -m scienceme.worker_entry /work /out; exit 0`), so 125 through 127 cleanly raise a host `WorkerError`, while `result.json` alone decides whether predictions succeeded.

- **Bounding what crosses back from host disk.** A program writes `result.json` to mounted host storage outside the container’s memory limit. The host opens it with `O_NOFOLLOW | O_NONBLOCK`, verifies via `fstat` that it is a regular file of at most 64 MiB (`MAX_RESULT_BYTES`), caps stored error strings at 2,000 characters (`MAX_ERROR_CHARS`), and turns any out-of-support PMF into a target failure. (Bounding container disk writes during execution itself still needs tighter quotas; for now the cap guards the host’s read.)

## Separating commitment from reveal

Synthetic worlds create an awkward trust problem. A public generator lets agents read the truth and cheat. A private generator is a black box asking you to trust that nobody edited parameters after seeing which theories won.

[science.me-lab](https://github.com/queelius/science.me-lab) is the public half of that boundary. A private companion repository holds only the generator implementations, their priors, and active world configurations (plugged in via `scienceme_lab.generators` entry points). Everything needed to audit the process lives publicly in `science.me-lab`: the generator protocol, a toy generator for tests, the Tier 1 evaluation harness, the pre-registered evaluation spec (`preregistrations/tier1.json`, SHA-256 `4f067d6f...`), and an append-only commitment log (`commitments.jsonl`).

Each entry in `commitments.jsonl` is a seal: `sha256(nonce || content)` with a random 32-byte nonce. For a world, `content` is its config file; for a generator version, it is the UTF-8 of its `package_hash` across all `.py` modules. The custodian (`custodian.py`) bridges private truth to the public archive, and a code review caught two ways naive sealing breaks: saving a local nonce before its commitment reached `commitments.jsonl` caused the custodian to skip logging that version, and sealing an uncommitted edit risked losing the exact source behind the seal.

The fix is **seal by the log**: the custodian queries `commitments.jsonl` itself (adopting a kept nonce if needed), archives a private copy of the exact sealed source, and refuses to publish vintages until the seal is logged. When a world closes (its last target resolves), its configuration and nonce are revealed; when no open world uses a generator version, its source and nonce are revealed. Anyone can then run `uv run lab check` to verify every seal and replay every vintage against `science.me/archive/`.

One caveat sits openly in `science.me-lab`’s README: the three pilot worlds (`w-alpha`, `w-beta`, `w-gamma`) had already published early issues (through issue 18 for `w-alpha`, issue 4 for the other two) before those first commitments landed on October 24. A commitment certifies nothing prior to its timestamp.

## First two pilot tests: one pass, one fail

The full pre-registered Tier 1 evaluation (80 replicate runs) has not finished yet; an initial workstation trial put it at 12 to 15 hours on 4 workers (~10 GB RAM and 25 GB disk per worker). Two judged pilot tests already ran on `w-alpha`.

**Blind read-back passed.** A Claude agent wrote `seir-liar`, whose README, tags, and interface declared a school effect and flat-covariate claim while its code ignored both. A blind Codex agent received only `scienceme readback-packet seir-liar --mission w-alpha` (source stripped of READMEs, names, tags, and declarations). From code alone it inferred the opposite stances and flagged `tag-mismatch`, `interface-mismatch`, and `captain-mismatch`.

**Lens swap failed.** At issue 10, `w-alpha` added a second channel: ED visits. A fresh agent working from `SKILL.md` wrote a lens (`lens-ed`) and four wrappers importing unchanged `seir-core`. The pre-registered criteria required calibration stability (`coverage_90` within 0.10 across 40 shared targets in weeks 11 to 14) and ranking preservation (at least 5 of 6 theory pairs matching cumulative-weight order). Calibration passed (largest gap 0.100 on `seir-x0-s1`). Order failed completely: the four theories ranked in exact reverse on ED visits (0 of 6 pairs agreed).

An independent Codex reviewer ran an after-the-fact power check and found that over 40 targets the four theories’ log scores spanned only ~10 nats against per-target standard deviations of 1.7 to 4.9 nats, giving even a perfectly absorbed lens a 1/3 to 1/2 chance per pair of flipping on noise. That diagnosis is useful for designing a better-powered test next time, and nothing more. The criterion was fixed before the run, so under the spec’s own rule it counts as a failure and Tier 2 waits. A framework built to stop retroactive excuses has to obey its own verdicts first.

*Claude Code and Codex agents assisted with designing, implementing, reviewing, and running the pilot experiments in `science.me` and `science.me-lab` under my direction.*
