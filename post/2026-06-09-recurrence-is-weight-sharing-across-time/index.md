---
title: "Recurrence Is Weight Sharing Across Time, and It Costs You"
url: "https://metafunctor.com/post/2026-06-09-recurrence-is-weight-sharing-across-time/"
section: "post"
date: "2026-06-09"
description: "A recurrent network reuses one cell at every timestep and carries a state. That buys time-translation equivariance and unbounded reach in principle, and bills you in vanishing gradients."
tags:
  - "neural-networks"
  - "inductive-bias"
  - "recurrent-networks"
  - "backpropagation-through-time"
  - "vanishing-gradients"
---

# Recurrence Is Weight Sharing Across Time, and It Costs You

June 9, 2026
Alex Towell
3 min read
Updated:
October 21, 2026
[neural-networks](https://metafunctor.com/tags/neural-networks/)
[inductive-bias](https://metafunctor.com/tags/inductive-bias/)
[recurrent-networks](https://metafunctor.com/tags/recurrent-networks/)
[backpropagation-through-time](https://metafunctor.com/tags/backpropagation-through-time/)
[vanishing-gradients](https://metafunctor.com/tags/vanishing-gradients/)

A recurrent network is an MLP with one prior wired into it: the same small computation runs at every timestep, and a hidden state carries a running summary of everything seen so far. The cell is

$$h_t = \tanh(W_{xh}\, x_t + W_{hh}\, h_{t-1} + b),$$

and the weights do not depend on $t$. One cell, reused down the whole sequence.

That is the same move the convolution made, with time in place of space. Weight sharing across positions gave translation equivariance for images; weight sharing across timesteps gives time-translation equivariance for sequences. Shift the input in time, the output shifts. And again the backward pass turns the reuse into a sum: the gradient for the shared weights accumulates over every timestep, the same `+=` over a shared axis that showed up for convolution.

## What is new: the output is the next input

The convolution applied its kernel to fixed input positions. The recurrent cell feeds its own output back in as the next step’s state. The dependency is sequential and arbitrarily long, and that changes how you train it. You unroll the cell across the sequence and backpropagate through time. The only twist is that the gradient arriving at step $t$ has two sources, and you add them: what flowed back from this step’s own output, and what flowed back from the future through the next state. That merge is the whole of backpropagation through time. Everything else is the chain rule you already had.

## The price of the prior

Backprop through time is correct and fragile. Each step backward multiplies the gradient by a Jacobian, so the gradient that reaches an early timestep is a long product of them, governed by the spectrum of the recurrent matrix and the slope of the tanh, which is at most one and usually less. If that product shrinks, the gradient to early steps vanishes exponentially and the model gets almost no signal about long-range structure. If it grows, the gradient explodes and one bad sequence wrecks the weights.

This is the vanishing-gradient problem. Read it as the bill for the inductive bias, not as a bug. The architecture has a path from the distant past to the present, through the state. The learning dynamics make that path hard to use. The cell can in principle remember something from a hundred steps ago; in practice a vanilla recurrent network reaches maybe a few dozen.

## What it looks like

Train a character-level recurrent network on the opening of *Alice in Wonderland* and the samples walk a recognizable arc. First random characters. Then a plausible character distribution: vowels and consonants alternate, spaces fall at about the right spacing. Then word-like fragments and short real words. Then text that is locally English and drifts in meaning across longer spans, because the long-range memory is exactly what the vanishing gradient denies it. The arc is the lesson. The absolute quality, at this scale and in pure Python, is modest.

The standard fixes are gated cells, the LSTM and friends, which add a path the gradient can travel without attenuation, and gradient clipping for the exploding side. The same Jacobian-product problem is what motivated gated recurrence and, eventually, attention, which throws out the sequential state entirely.

The cell’s forward and backward-through-time code, the Jacobian argument for vanishing gradients, and the full Alice experiment are in Chapter 5 of the book, [*Inductive Biases in Neural Networks*](/papers/inductive-biases/).

## Watch the Episode

*This post is also a video episode: [Recurrence Is Weight Sharing Across Time, and It Costs You](https://youtu.be/d9Adp6KktOI), part of [the series playlist](https://www.youtube.com/playlist?list=PLQTcXcKfBblU).*
