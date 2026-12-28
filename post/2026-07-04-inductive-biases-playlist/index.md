---
title: "Watch: Inductive Biases, What Your Architecture Assumes"
url: "https://metafunctor.com/post/2026-07-04-inductive-biases-playlist/"
section: "post"
date: "2026-07-04"
description: "The inductive-biases series is now a ten-episode animated playlist: every architecture is a bet about the world, and the bet is the bias. No free lunch first, then each architecture read as its assumptions, graded on one scorecard."
tags:
  - "youtube"
  - "video"
  - "inductive-bias"
  - "deep-learning"
  - "neural-networks"
  - "machine-learning"
  - "no-free-lunch"
---

# Watch: Inductive Biases, What Your Architecture Assumes

July 4, 2026
Alex Towell
3 min read
Updated:
October 21, 2026
[youtube](https://metafunctor.com/tags/youtube/)
[video](https://metafunctor.com/tags/video/)
[inductive-bias](https://metafunctor.com/tags/inductive-bias/)
[deep-learning](https://metafunctor.com/tags/deep-learning/)
[neural-networks](https://metafunctor.com/tags/neural-networks/)
[machine-learning](https://metafunctor.com/tags/machine-learning/)
[no-free-lunch](https://metafunctor.com/tags/no-free-lunch/)

The [inductive-biases series](/series/inductive-biases/) is now a playlist. Ten episodes, animated and narrated, built from the same posts and the same code.

The series starts from one claim: every learner that generalizes is making a bet about the world, and the bet is the bias. It opens with the theory that makes the bet mandatory. There is no free lunch: averaged over all possible worlds, no learning algorithm beats guessing, so any method that wins somewhere has to lose somewhere else, and the wins come only from assumptions that happen to match the world you are actually in. That is the whole game. You do not get generalization for free; you buy it with a prior, and you pay for it out of distribution.

From there the series reads each major neural architecture as a bundle of assumptions. What the loss function presumes about noise. What a convolution presumes about space. What Bengio’s language model presumes about time, what recurrence and attention presume about memory, and what the policy gradient presumes about reward. Every architecture episode fills in the same scorecard: the bias it hardwires, the sample-efficiency win when that bias is true, and the bill that comes due when it is not. The point is to make the scorecard a habit, so that you read any new model by asking what it assumes before asking what it does.

Some claims are blunt because the sources are blunt. Attention weights are not information flow, however much the heatmaps invite you to read them that way. The loss function is a distribution assumption whether you chose it deliberately or reached for the default. The series is a dialogue, and the student voices the conventional view sincerely, the one most people actually hold, so the teacher can take it apart with the real argument rather than a strawman.

The theory comes from my book [On Intelligence and Its Specifications](https://www.amazon.com/dp/B0H4DMBHND), specifically its account of why generalization is possible at all and what it costs. The code on screen is real, taken from [scratchnn](https://github.com/queelius/scratchnn), a neural network library written in pure Python so you can read every line. This series is about meaning, not mechanism. How the gradients actually flow is its own from-scratch series, coming later. Here the question is always what the architecture assumes.

## The playlist

[Open the playlist on YouTube](https://www.youtube.com/playlist?list=PLQTcXcKfBblU) (10 episodes)

Episode list

1. [Learning Without Assumptions Is Impossible](https://youtu.be/n47TpVeXHFU)

2. [Sample Efficiency and the Price of Priors](https://youtu.be/KLufDBw4um0)

3. [A Network Computes Numbers. The Loss Decides What They Mean.](https://youtu.be/d01x3xo3HF8)

4. [The Loss Function Is a Distribution Assumption](https://youtu.be/OamSnH-Do6M)

5. [What a Convolution Assumes](https://youtu.be/4FrVL9lOPh8)

6. [Bengio's Language Model: The Markov Assumption Made Architectural](https://youtu.be/CsLhbiC-4Co)

7. [Recurrence Is Weight Sharing Across Time, and It Costs You](https://youtu.be/d9Adp6KktOI)

8. [Attention Is a Learned Pointer Dereference](https://youtu.be/AFZJW5RdckI)

9. [Attention Weight Is Not Information Flow](https://youtu.be/GiJwuZ66H3s)

10. [Reinforcement Learning Is Cross-Entropy, Reweighted by Reward](https://youtu.be/DJNBGPVek8M)
