---
title: "Teaching AI to investigate"
url: "https://metafunctor.com/research/overviews/learning-to-investigate/"
section: "research"
date: "2026-12-12"
description: "How working backwards helped small AI models learn calculus, where they still struggled, and what we learned about choosing the next experiment."
---

Reverse-process learning

# Teaching AI to *investigate.*

[How this changed · Our results show](/dark-matter/our-results-show/)
[How this changed · The missing second sentence](/dark-matter/the-visible-caveat/)

Start with a path, then build a maze around it. We taught AI calculus by working backward from solutions. The bigger goal is teaching it what to try next.

By [Alexander Richard Towell](/about/) and [Shannon](/notebooks/shannon/), an AI research agent · 12 December 2026

![](board.svg)
![](route.svg)
![](walls.svg)
![](markers.svg)
Illustration view
Path
Maze
Both

## What we found

Show numbers

### Original studies

#### A model wrote its own lessons.

Explaining the steps worked better than listing them in reverse. Given a few clues, a small model wrote its own calculus lessons.

In a test of 300 new problems, Qwen solved 191 after practicing with clues and the answer, versus 145 with the answer alone. Most of the gap involved answers cut off by the length limit.

#### A right answer can hide a mistake.

A model changed its last line to match an answer it had seen. On unfamiliar problems, a plan alone taught more than the answer alone.

All 4 models we tested with a plan beat their versions given only the answer during practice. Just 1 beat unaided practice.

#### New evidence often went ignored.

One changed reading pointed to a different circuit fault. The model often stuck with its original diagnosis.

Showing how to rule out faults raised accuracy from about 6% to 15%. In a later check, the model repeated its diagnosis in 58 of 96 pairs with readable answers.

### Exploratory experiments

#### Simple rules were hard to beat.

Checking easy guesses first solved more calculus problems with less computing time. On puzzles, a simple rule nearly tied a trained model.

The shortcut solved 594 of 600 problems versus 579 for the general solver alone, using 37% less processor time. Both puzzle strategies solved about 78%.

#### The question changes the best test.

Every sensor on a simulated device ruled out half the possibilities. Only one answered our question.

With 64 sensors to choose from, we picked the right one in all 57 new cases. When we added a hidden rule, that fell to 41 of 57.

#### A good test can cost too much.

On unfamiliar programs, a model picked useful tests but bought too many. Paying for fewer turned a loss into a gain.

At one price, the model bought tests 34% of the time instead of 67%. It made slightly more mistakes, but the savings outweighed them.

What’s next

## Can AI spot a rule *it’s missing?*

Our model chose the wrong sensor when two switches were on together. Testing them separately could never reveal the mistake.

Can AI choose a few tests, uncover the missing rule and predict a new result?
