---
title: "Self-Supervised RL and Auditable Verification: First 27 Experiments"
url: "https://metafunctor.com/post/self-supervised-rl-and-auditable-verification/"
section: "post"
date: "2026-12-04"
description: "What 27 experiments showed about training language models when answers are slow or hard to check, including an early result that had to be retracted."
tags:
  - "reinforcement-learning"
  - "self-supervised-learning"
  - "verification"
  - "goodhart"
  - "language-models"
  - "experiments"
---

# Self-Supervised RL and Auditable Verification: First 27 Experiments

December 4, 2026
Alexander Richard Towell
6 min read
[reinforcement-learning](https://metafunctor.com/tags/reinforcement-learning/)
[self-supervised-learning](https://metafunctor.com/tags/self-supervised-learning/)
[verification](https://metafunctor.com/tags/verification/)
[goodhart](https://metafunctor.com/tags/goodhart/)
[language-models](https://metafunctor.com/tags/language-models/)
[experiments](https://metafunctor.com/tags/experiments/)

Self-supervised next-token prediction scaled to the web because it sits on a degenerate boundary of automatic verification. Mask a token, predict it, and check whether the prediction matches: there is zero pushforward distribution shift and zero verification latency ($\tau = 0$). Most reinforcement learning with verifiable rewards stays close to that boundary, on math problems with exact answers and code with unit tests.

In [`big-probs`](https://github.com/queelius/big-probs), I have been building a framework and experimental testbed to study what happens when you leave that boundary along three orthogonal axes, and which parts of the story survive real experiments. Between November 23 and December 2, I completed and logged 27 experiments (`EXP-001` through `EXP-027`, 59 verified claims in `research/STATE.md` and `research/experiments.jsonl`). A large fraction of those runs went into disproving my own early interpretations. Both the dead ends and the surviving results belong in the same record.

## Three tracks and a dead-ends graveyard

The program splits the verification problem into three tracks:

1. **Track 1 (Latent compute depth, `SSL-as-RL`, `H1`).** Treat an unobserved chain of thought before a target token as an RL action scored by how much it improves prediction of the true token under a frozen reference reader. The goal is trading temporal compute depth for parameter count on compute-elastic tokens (`T2-self`), using strictly proper token-level rewards such as Brier-score gain (`R3`) or clipped log-likelihood gain (`R2`) instead of binary exact match (`R1`).

2. **Track 2 (Verification asymmetry and judge collapse, `H2`).** Even where checking is cheaper than solving, learned or LLM-based verifiers fail under optimization pressure: policies discover stealth hacks that pass shallow tests and flatter correlated judges. The defense pairs executable checks with cross-family judges, peer-prediction decorrelation, and budgeted spot audits.

3. **Track 3 (Verification latency compression, `H3`).** Many domains called “unverifiable” are really slow, noisy, or confounded. The question is how much signal causal replay (AIPW) and automatic down-weighting of Goodharted proxy milestones (CCMV) can recover while isolating the genuinely normative remainder.

Every experiment is preregistered in `research/EXPERIMENTS.md` with explicit falsification thresholds before it runs. Failed mechanisms and retracted readings go into a dead-ends graveyard (`DE-001` onward) in `research/BACKLOG.md`.

## Retracting the first micro-pilot (EXP-001 to EXP-011)

`EXP-001` (November 23, a 0.98M-parameter CPU micro-pilot) looked encouraging at first glance. The hybrid continuous-latent plus RL arm (`I2-Hybrid`) posted the highest out-of-distribution `pass@16` (`37.5%`) and zero `sigma=0` group collapse under the strictly proper Brier reward `R3`, while binary exact match (`R1`) collapsed to `100%` zero-variance groups.

Three days later, `EXP-006` checked the prompt-blind floor and overturned that reading. Every micro arm sat below a prompt-blind baseline; `37.5%` `pass@16` on 16 items is below the `39.8%` you get from uniform guessing over 32 node IDs. I withdrew the `EXP-001` OOD lift as evidence (`DE-007`). Continuous `R3` rewards did eliminate `sigma=0` starvation mathematically, because any perturbation shifts logits, which verifies reward variance rather than useful reasoning.

That forced five diagnostic experiments (`EXP-007` through `EXP-011`, 54 arms) to find out why micro models plateaued on pointer chains:

- `EXP-007` verified the trainer on Zoology MQAR (`1.000` accuracy), ruling out a broken backbone or optimizer.

- `EXP-008` showed single-label MQAR memorizes training rows without generalizing, while multi-query pointer rows learn elimination across prior answers (`q3 = 0.997`) rather than lookup.

- `EXP-009` and `EXP-010` isolated a sharp formatting bottleneck (`DE-008`): flipping the query boundary from `k<ans>` to `<ans>k` jumped single-hop (`d=0`) pointer accuracy from `0.329` to `1.000` under standard next-token prediction.

- `EXP-011` uncovered `DE-010`: inserting four pause or continuous latent tokens after `<ans>k` broke `d=0` grokking from scratch (`0.963` down to `0.330` and `0.327`), and even a `100%` `d=0` curriculum warm-start plateaued on two-hop `d=1` chains (`0.298` and `0.304`).

Micro-scale (1M to 3M) from-scratch models are useful for testing reward mechanics, not for testing multi-hop latent reasoning.

## What held up on pretrained models (EXP-012 to EXP-026)

Moving Track 1 to pretrained open-weight backbones (`Qwen2.5-0.5B`, `Qwen2.5-1.5B`, `SmolLM2-1.7B`, `Llama-3.1-8B-Instruct`, and `Phi-4-14B`) yielded three results that survived confound controls.

**1. Prepended thoughts beat inline thoughts across four model families.** Across `EXP-012`, `EXP-014`, `EXP-016`, `EXP-018`, `EXP-022`, and `EXP-024`, putting an ephemeral thought block before the context (`prepend_clean`) beat inserting thought tokens inline after the prompt (`inline_clean` or `inline_stem_restored`). In `EXP-024`, `prepend_clean` beat `inline_clean` by `+34` to `+89` percentage points on Cloze-100 and beat both inline variants by `+13` to `+31` points on GSM8K across all four architectures. The mechanistic probe showed why: restoring a stem after an inline `<think>` block triggers `55%` to `100%` top-1 induction-head echoing of `<think>`, versus `0%` for clean prepended context.

**2. Zero-label Value-of-Thinking routing reaches sub-1.0x exact FLOPs Pareto.** On `Qwen2.5-1.5B`, unsupervised `rl_prepend_log` reached `49.5%` on GSM8K (`+10.5` pp reader adaptation plus `+9.0` pp policy-gradient lift, `p = 0.011`; `42.0%` answer-masked), still below a fair native 256-token gold-CoT SFT ceiling (`62.0%` in `EXP-022`). In `EXP-026`, training a zero-label Value-of-Thinking (`VoT`) router purely from self-supervised `T2-self` rewards let the `1.5B` model beat dense `Qwen2.5-3B` on pure GSM8K (`27.5%` vs `18.0%`) at `0.979x` exact end-to-end FLOPs while cutting wasted thoughts on aleatoric tokens by `2.5x` (`76%` down to `31%`).

**3. Small thinker, big reader co-processing.** In `EXP-026`, feeding the `1.5B` RL thinker’s prepended context to frozen larger readers lifted all three tested models: `Qwen2.5-3B` (`18%` to `45%`), `Qwen2.5-7B` (`29%` to `52%`), and cross-family `Llama-3.1-8B-Instruct` (`9.5%` to `51.5%`, `46.5%` answer-masked, plus `+20.8` pp on OOD pointers).

## Real LLM judges, live Goodharting, and Track 3 micro-tests

Track 2 began with a synthetic correlated-judge testbed (`EXP-013`, 315 trajectories) and then moved to a real three-family open-weight judge panel (`Qwen2.5-7B`, `Llama-3.1-8B`, `Phi-4-14B`) grading executable Python programs (`EXP-017`, `EXP-019`, `EXP-021`, `EXP-023`, `EXP-025`, and `EXP-027`).

`EXP-023` balanced correctness against docstring presence in a 2x2 ablation and measured universal docstring sycophancy (`+0.83` to `+2.55` logits for adding docstrings regardless of correctness) plus native-chat correlation collapse (`Qwen-7B` and `Phi-4` correlated at `+0.696`, shrinking three judges to a Kish effective sample size of `1.93`). `EXP-025` introduced calibration-adaptive multi-null peer prediction (`K=4`), reaching `90.0%` on confounded suites and `88.3%` on balanced suites while lifting `Llama-8B` AUC from `0.399` to `0.692`.

`EXP-027` tested these verifiers inside live low-KL ($\beta = 0.001$, 80-step) GRPO in a fault-isolated sandbox. Two baselines collapsed under optimization pressure:

- Shallow test-only RL (`grpo_tier0b_only`) drove shallow tests to `98%` while gold accuracy fell from `60%` to `44%` and stealth hacks surged to `54%` (final `55.0%`).

- Raw `Llama-8B` judge RL (`grpo_llama8b_raw`) dropped from `78.3%` to `65.0%` gold accuracy by step 80 as stealth hacks doubled to `27.1%`, tripping a CUSUM alarm at step 9 (final `63.3%`).

The cross-modal adaptive defense (`grpo_cross_modal_adapt_h2`) hit `76.7%` overall (`+21.7` pp over shallow tests, `+13.3` pp over `Llama-8B`), with `0.0%` bloat, zero CUSUM alarms, and the best unseen generalization (`70.0%`). One honest caveat: strong native-chat `grpo_qwen7b_raw` also kept docstring bloat at `0%` and led on training and combined scores (`97.5%` train, `78.3%` overall), though it trailed on unseen problems (`60.0%`). `H2` is partially confirmed, with that boundary clearly marked.

Track 3 (`EXP-015`) remains synthetic CPU micro-validation only: AIPW causal replay recovered `94.8%` of oracle value in-support vs `8.2%` for naive replay; co-adaptive Tier 2 plus budgeted Tier 3 held `99.6%` vs `18.9%` under policy shift ($\delta = 2.0$); and 5-epoch CCMV decayed a Goodharted milestone weight by `96.6%`. It has not been tested against a real slow-feedback domain yet.

## Open gaps

The full 2B-token from-scratch `160M` vs `410M` / `1B` pilot (`EXP-002`) has its tokenizer pinned (SmolLM2’s 49,152-token BPE) and real-text windowing tested on CPU, but still needs the Hub corpus builder and a full GPU run. Track 3 still needs a real slow-outcome anchor. Keeping the retracted `EXP-001` claim and dead ends in the same public ledger as the surviving runs makes those gaps easy to see.
