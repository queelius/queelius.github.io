---
title: "Reverse-Process Synthetic Data Generation for Math Reasoning"
url: "https://metafunctor.com/post/rpsdg/"
section: "post"
date: "2024-06-25"
description: "Training LLMs on mathematical reasoning by inverting easy-to-solve problems: generate derivatives, reverse them into integration exercises with full step-by-step solutions."
tags:
  - "artificial intelligence"
  - "machine learning"
  - "mathematics"
  - "algebra"
  - "calculus"
  - "LLMs"
  - "synthetic data"
  - "data generation"
  - "reasoning"
  - "AI training"
  - "explainable AI"
---

# Reverse-Process Synthetic Data Generation for Math Reasoning

[How this changed · Our results show](/dark-matter/our-results-show/)

June 25, 2024
Alexander Richard Towell
3 min read
Updated:
April 5, 2026
[artificial intelligence](https://metafunctor.com/tags/artificial-intelligence/)
[machine learning](https://metafunctor.com/tags/machine-learning/)
[mathematics](https://metafunctor.com/tags/mathematics/)
[algebra](https://metafunctor.com/tags/algebra/)
[calculus](https://metafunctor.com/tags/calculus/)
[LLMs](https://metafunctor.com/tags/llms/)
[synthetic data](https://metafunctor.com/tags/synthetic-data/)
[data generation](https://metafunctor.com/tags/data-generation/)
[reasoning](https://metafunctor.com/tags/reasoning/)
[AI training](https://metafunctor.com/tags/ai-training/)
[explainable AI](https://metafunctor.com/tags/explainable-ai/)

Check out the (early) project and source code on [GitHub](https://github.com/queelius/RPSDG).

## The idea

Some problems are easy in one direction and hard in the other. Taking a derivative is mechanical. Finding an antiderivative can require genuine creativity. Generating a random expression and verifying a proof is easy. Discovering the proof is hard.

RPSDG (Reverse-Process Synthetic Data Generation) exploits this asymmetry. Run the easy direction with full step-by-step work, then reverse the result to get a hard problem with a known solution. You end up with process-supervised training data: not just the answer, but the entire derivation.

Richard Sutton’s “The Bitter Lesson” argues that methods scaling with compute and data will eventually win. The bottleneck is high-quality data. A lot of the world’s data is latent, the processes that generated it are not written down. In math, the way a proof was discovered is usually hidden behind a polished presentation. RPSDG is one way to manufacture that hidden process data.

**December 2026 update.** [Teaching AI to investigate](/research/overviews/learning-to-investigate/) shows what happened when we tried this idea in calculus and circuit diagnosis.

## Derivatives to Integrals

Computing derivatives is mechanical. Integration often is not. That asymmetry gives us a data pipeline.

1.

**Start with known functions.** Pick functions \( f(x) \) with closed-form derivatives: polynomials, trig, exponentials, logarithms. Vary complexity.

2.

**Differentiate with full work shown.** Take the derivative of \( f(x) \) to get \( f'(x) \), recording every step.

3.

**Reverse the process.** Now \( f'(x) \) is the problem and \( f(x) \) is the solution. The recorded steps, read backward, give you a worked integration example.

By composing functions of varying complexity, you get integration problems of graduating difficulty. The training data comes with step-by-step solutions for free, because you generated it by running the easy direction.

## Proofs by Random Walk

The same idea works for theorem proving. Generating proofs is hard. Verifying them is (comparatively) easy.

1.

**Random walks in expression space.** Start with a random expression \( e_{\text{start}} \). Apply rewrite rules \( r_1, r_2, \ldots, r_n \) to get a chain of intermediate expressions ending at \( e_{\text{end}} \).

2.

**Read off the theorem.** The pair \( (e_{\text{start}}, e_{\text{end}}) \) is a theorem. The chain of rewrites is its proof.

3.

**Reverse when useful.** Running the chain backward works too, especially when a complex step in one direction (integration) becomes simple in the other (differentiation).

4.

**Scale it.** Random starting points and random rewrite sequences give you a diverse set of theorems and proofs automatically. No human has to come up with the theorem first.

## What this gets you

The training data has process supervision baked in. Every example includes intermediate steps, not just the final answer. That should help LLMs learn multi-step reasoning rather than pattern-matching to answers.

It also gives you something like explainability for free: the model’s training data literally consists of step-by-step solutions, so the model has a better chance of producing step-by-step reasoning at inference time.

## Limitations and next steps

This is early work. The data generation pipeline exists, but I have not yet run the full fine-tuning experiments and benchmarks. The planned pipeline is:

- Data generation with graduating difficulty (curriculum learning)

- Fine-tuning transformer-based LMs on the generated data

- Self-supervised learning experiments

- Evaluation against standard math reasoning benchmarks

Further out, I want to explore reinforcement learning for rewarding multi-step reasoning even when the solution is not known in advance but can be verified.

## Related

The verification asymmetry exploited here shows up at multiple levels.
At inference time, it enables tree search over LLM solutions:
I Spent $0.48 to Find Out When MCTS Actually Works for LLM Reasoning.
At the level of scientific method, it’s the core of
[Science as Verifiable Search](/post/2025-01-05-science-as-verifiable-search/):
cheap testing enables fast iteration through hypothesis space.
