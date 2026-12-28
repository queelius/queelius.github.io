---
title: "Auditing an SPO Reproduction on GSM8K"
url: "https://metafunctor.com/post/auditing-spo-on-gsm8k/"
section: "post"
date: "2026-10-19"
description: "Reproducing Segment Policy Optimization on RhoMath 1.1B and GSM8K on one A100, scoring 58.19% against the paper's 56.7%, and what the failure audit caught."
tags:
  - "reinforcement-learning"
  - "spo"
  - "gsm8k"
  - "reproducibility"
  - "evaluation"
---

# Auditing an SPO Reproduction on GSM8K

October 19, 2026
Alexander Richard Towell
6 min read
[reinforcement-learning](https://metafunctor.com/tags/reinforcement-learning/)
[spo](https://metafunctor.com/tags/spo/)
[gsm8k](https://metafunctor.com/tags/gsm8k/)
[reproducibility](https://metafunctor.com/tags/reproducibility/)
[evaluation](https://metafunctor.com/tags/evaluation/)

Evaluating a released checkpoint and reproducing a reinforcement-learning run are two different checks. Scoring the authors’ weights tells you whether your evaluator matches theirs. Running the training loop from the starting checkpoint tests whether your own pipeline can actually produce learning without silent token drift, hidden crashes, or cherry-picked stopping points.

Before drawing conclusions from my more complicated recursive language model (RLM) experiments, my advisor gave me a sensible calibration task: reproduce a published math RL result on a benchmark where the ground truth and target accuracy are unambiguous. I picked Segment Policy Optimization (SPO, Guo et al., [arXiv:2505.23564v2](https://arxiv.org/abs/2505.23564)), training RhoMath 1.1B on GSM8K on a single A100.

The final fixed-endpoint run reached **58.19% mean pass@1** against the paper’s **56.7%** and our matched SFT baseline of **39.77%**. The more useful part of the exercise was diagnosing why the first attempt collapsed to 22.19% and crashed mid-run.

## The setup on one A100

SPO sits between outcome-level RL and dense token-level critics. Instead of assigning one binary reward to an entire solution, SPO-chain splits a reasoning trace into segments and samples Monte Carlo continuations from intermediate cutpoints to estimate which segments raise the probability of a correct final answer.

I pinned `AIFrameResearch/SPO` at commit `6c5f947` in an isolated Python 3.10 environment (PyTorch 2.1.2, DeepSpeed 0.14.1, Transformers 4.38.1, FlashAttention 2.5.5, and the authors’ custom vLLM 0.4.0.post1 wheel). The dataset came directly from the authors’ exported GSM8K archive, verified at **7,100 training, 373 validation, and 1,319 test** questions with zero exact question overlap across splits.

The training settings matched SPO-chain interval 5:

- Starting weights: `realtreetune/rho-1b-sft-GSM8K` (from `microsoft/rho-math-1b-v0.1`)

- Rollouts: 64 questions per collection, 8 responses per question, 9 Monte Carlo continuations per cutpoint

- Optimization: global batch 64, 2 PPO update epochs, learning rate `1e-6`, seed 42

- Schedule: `num_iterations: 1000` (16,000 planned updates, 480 warmup updates, `WarmupDecayLR`) with `early_stop_iteration: 690` (11,040 updates)

Keeping `num_iterations` at 1,000 while stopping prospectively at 690 matters: shrinking `num_iterations` to 690 compresses the decay curve and changes every post-warmup learning rate.

First came the evaluator check. Across all 1,319 test questions with 16 sampled responses each (temperature 0.35, `top_p` 1.0, scored by mean sampled-answer correctness rather than greedy decoding or majority vote), the authors’ released SPO checkpoint (`gyr66/spo-chain-int5-rho1.1B-gsm8k`) scored **56.69%** versus the paper’s 56.7%. The SFT start scored **39.77%** versus the paper’s 40.3%. That cleared the evaluator and said nothing about our own training.

## What the failure audit caught

The first training run climbed early, then fell apart. Its last scheduled test score dropped to **22.19%** at 7,856 updates, and the job exited with status 1 at 7,995 updates. It was not a cluster timeout.

Before touching training code, I ruled out broken scoring. Independent regrading of 66,048 saved responses across two checkpoints (test, validation, and the non-held-out training subset) matched every question ID, saved text, and native metric. Test accuracy lost 5,978 correct responses while extraction failures moved only from 14 to 18 and length-limit endings from 16 to 19. The model was genuinely getting the math wrong.

Inspecting saved trajectories and trainer internals exposed two concrete bugs and a checkpointing trap:

**1. Generation and training saw different input tokens.** Across all 2,560 examined saved training responses, vLLM generated completions from a prompt containing a beginning-of-sequence (`BOS`) token, while `_tokenize_trajectory` omitted `BOS` during training likelihood computation. The model rolled out answers under one prefix and received gradient updates under another.

To measure whether that single token mattered, I scored identical saved responses on the A100 both ways across the first 16 distinct questions (unfiltered by correctness). On the original SFT checkpoint, prepending `BOS` shifted mean total response log-probability by **-0.10 nats**. On the late collapsed checkpoint, it shifted the mean by **+53.98 nats**, in the same direction on all 16 questions. That is a likelihood diagnostic, not proof of causation for the collapse (there is no multi-seed ablation here), but training on a different prompt prefix than the rollout engine is a plain bug.

**2. DeepSpeed’s BF16 optimizer crashed on legitimate zero-gradient steps.** When PPO clips a high-ratio minibatch completely, the loss and gradient norm can be exact finite zero. DeepSpeed 0.14.1’s `BF16_Optimizer.step` asserts `assert all_groups_norm > 0.`, even though its norm helper maps `NaN` and `Inf` to `-1`. Because the historical failing norm was not logged at step 7,995, a unit fixture and a GPU restoration probe established the mechanism rather than proving the exact historical value.

**3. Checkpointing had quiet footguns.** In `deepspeed_policy_trainer.py`, automatic permanent saves delete the prior checkpoint before writing the next one, leaving an interruption window that wipes resumable state. Also, `checkpoints/final` is a text pointer to the last permanent save (not a metric-selected best), and `APP_MINIMIZE_STORED_FILES=True` strips optimizer state at exit. Copying full model-plus-optimizer snapshots outside the trainer’s cleanup directory became mandatory.

## The corrected run at the fixed endpoint

Rather than editing the shared upstream clone, I added two process-local adapters that verify SHA-256 hashes of the exact upstream files before patching them in memory:

- `bos_only_adapter.py` prepends `tokenizer.bos_token_id` in `_tokenize_trajectory` when query BOS is configured, aligning training queries with vLLM before native likelihoods and Monte Carlo preparation. Native EOS behavior stays unchanged.

- `bf16_zero_norm.py` changes `assert all_groups_norm > 0.` to `>= 0.` in `BF16_Optimizer.step`. Nonfinite norms (`-1`) still raise, and Adam still runs on finite zero gradients so moments, weight decay, and step counters stay aligned.

The fresh run started October 12 from the original SFT weights and reached the predetermined 690 collections (11,040 optimizer updates) with exit code 0 and zero skipped Adam steps.

| Evaluation | Updates | Test correct / 21,104 | Test mean pass@1 |
| --- | --- | --- | --- |
| Matched SFT start | 0 | 8,394 | 39.77% |
| Eval 650 | 10,416 | 12,169 | 57.66% |
| Eval 660 | 10,576 | 12,182 | 57.72% |
| Eval 670 | 10,736 | 12,306 | 58.31% |
| Eval 680 | 10,896 | 12,307 | 58.32% |
| Fixed final 690 | 11,040 | 12,281 | **58.19%** |

The final score (**12,281 / 21,104 = 58.19%**) is +18.42 percentage points over matched SFT and +1.49 points over the paper’s 56.7%. Validation reached 4,324 / 5,968 (72.45%) and the non-held-out training subset reached 5,390 / 5,952 (90.56%).

Notice that 690 is not the peak intermediate checkpoint. Evaluations 670 and 680 both scored slightly higher (58.31% and 58.32%), and earlier evaluations 500 through 520 fell from 56.85% to 55.88% before recovering. Fixing the endpoint up front keeps evaluation noise from becoming an inflated headline.

An independent post-run audit rechecked all 33,024 saved answers across the three splits and all 21 native metrics, confirming zero final extraction failures, stop-token endings on every response, and matching hashes across all 14 files of the preserved final checkpoint.

## Limits and what actually transfers

A clean reproduction is easy to overread, so the boundaries belong next to the score:

- **One seed is one trajectory.** Seed 42 alone does not measure training-seed variance.

- **Performance recovery is not exact historical equivalence.** The `BOS` and BF16 adapters are disclosed deviations from the public snapshot; they recover the paper’s accuracy level without proving what unavailable historical code ran.

- **The failed attempt stays preserved.** Its checkpoints and evidence sit beside the passing run.

- **GSM8K SPO does not prove RLM transfer.** Recovering math RL says nothing about whether SPO fits tool use, recursive subtask delegation, or cost-sensitive rewards.

What transfers from reproducing an RL paper from scratch is the auditing habit: verify that rollout and training tokenize identically, regrade saved answers outside the trainer, check how the optimizer behaves on degenerate minibatches, protect full resumable state, and lock the stopping point before reading the test curve.

*This work used substantial AI assistance for code inspection, monitoring and audit scripts, and drafting under my direction; all training runs, saved-answer regrades, and checkpoint hashes were verified directly against the cluster artifacts.*
