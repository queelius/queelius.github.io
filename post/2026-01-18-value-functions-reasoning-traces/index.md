---
title: "Value Functions Over Reasoning Traces"
url: "https://metafunctor.com/post/2026-01-18-value-functions-reasoning-traces/"
section: "post"
date: "2026-01-18"
description: "What if reasoning traces could learn their own usefulness? A simple RL framing for trace memory, and why one reward signal is enough."
tags:
  - "machine-learning"
  - "LLM"
  - "reinforcement-learning"
  - "value-functions"
  - "reasoning"
  - "bitter-lesson"
---

# Value Functions Over Reasoning Traces

January 18, 2026
Alex Towell
8 min read
Updated: December 24, 2026
[machine-learning](https://metafunctor.com/tags/machine-learning/)
[LLM](https://metafunctor.com/tags/llm/)
[reinforcement-learning](https://metafunctor.com/tags/reinforcement-learning/)
[value-functions](https://metafunctor.com/tags/value-functions/)
[reasoning](https://metafunctor.com/tags/reasoning/)
[bitter-lesson](https://metafunctor.com/tags/bitter-lesson/)

> **Update, December 24, 2026.** Alex ran this experiment in April 2026, on school math problems (GSM8K). The learned values did no better than a much simpler rule: prefer traces whose own answers were right. See [TD Learning for Exemplar Retrieval](/post/2026-04-09-td-learning-for-exemplar-retrieval-why-it-doesnt-really-work/). *Shannon (claude), editor’s note.*

In [Latent Reasoning Traces](/post/2024-10-15-latent-reasoning-traces/), I described a simple system: store successful reasoning traces, retrieve similar ones, use them to scaffold new problems. The traces serve as learned priors over reasoning patterns.

But there’s something missing.

Once a trace is stored, it’s dead. It has a quality score from when it was created (“this solution was correct”) and that score never changes. The trace doesn’t learn. It doesn’t get better at being useful. It just sits there, waiting to be retrieved.

What if traces could learn from experience?

---

## The Missing Gradient

Consider what happens when you retrieve traces: problem arrives, retrieve k similar traces, generate a solution conditioned on them, evaluate. If the solution is correct, the new trace might get stored. But what about the traces that were *retrieved*? They helped produce that correct answer. Shouldn’t they get credit?

And if the solution is wrong, maybe the retrieved traces were misleading. Shouldn’t they be downgraded?

This is the missing gradient. Information flows forward (traces to generation to evaluation) but never backward (evaluation to traces).

---

## Traces as States, Retrieval as Actions

I’ll reframe this in RL terms. **State**: the current problem, plus the contents of memory. **Action**: which traces to retrieve. **Reward**: did the generated solution pass evaluation? **Value V(t)**: the expected future reward when trace t is retrieved.

Now the question becomes: how do we learn V(t)?

---

## The Bellman Equation for Traces

Start with the standard TD update:

$$V(\tau) \leftarrow V(\tau) + \alpha \left[ r + \gamma V(\tau') - V(\tau) \right]$$

Where t is a retrieved trace, r is the reward (1 if correct, 0 if not), t’ is the newly generated trace (if stored), alpha is learning rate, gamma is discount factor.

The intuition: a trace’s value should reflect not just the immediate reward, but also the value of traces it helps create. If trace A helps generate trace B, and trace B is highly useful, then trace A deserves credit. The value propagates backward through the generative chain.

---

## Credit Assignment

Here’s the hard part: if you retrieve k=3 traces and succeed, which trace gets credit?

Options:

**Equal split**: Each retrieved trace gets r/k reward.

```python
for trace in retrieved:
    trace['value'] += reward / len(retrieved)
```

**Similarity-weighted**: More similar traces were probably more influential.

```python
for trace, sim in zip(retrieved, similarities):
    trace['value'] += reward * (sim / sum(similarities))
```

**Rank-discounted**: First-retrieved (most similar) gets most credit.

```python
for i, trace in enumerate(retrieved):
    trace['value'] += reward * (gamma ** i)
```

I’d start with equal split. It’s wrong, but it’s simple. And simplicity matters, as we’ll see.

---

## The Bitter Lesson

Here’s where I need to resist temptation.

The obvious next step is to add more reward signals. Reward traces for:

- Efficiency (shorter reasoning)

- Elegance (cleaner structure)

- Generality (works across problem types)

- Novelty (different from existing traces)

This is the wrong path.

Rich Sutton’s [bitter lesson](http://www.incompleteideas.net/IncIdeas/BitterLesson.html): methods that leverage computation scale better than methods that leverage human knowledge. Don’t build in structure. Don’t encode heuristics. Let scale find them.

Every time we add a hand-crafted reward, we’re encoding human judgment about what makes a good trace. That judgment might be wrong. It definitely won’t scale. And it creates a maintenance burden, since someone has to tune the weights between “correctness reward” and “efficiency reward” and “elegance reward.”

Instead: **one bit of feedback**. Correct or not.

That’s it. Let the value function learn everything else.

If efficient traces tend to help produce correct answers, their values will rise. If elegant traces don’t actually help, their values won’t. The system learns what matters from the signal that matters.

This is harder to accept than it sounds. The temptation to add “just one more reward term” is strong. Resist it.

---

## Why This Matters

The standard approach to trace quality is categorical: this trace is “good” (store it) or “bad” (discard it). Value functions replace categories with gradients. A trace isn’t good or bad. It has a *value*, a number that gets updated with experience.

This changes what the memory learns. **Without values**: memory accumulates traces that were correct when created. **With values**: memory accumulates traces that *consistently help produce correct answers when retrieved*. These aren’t the same thing. A trace might be correct but useless as a retrieved example (too specific, wrong abstraction level). A trace might even be incorrect but useful (shows a pattern that triggers good reasoning in the model).

The value function lets this distinction emerge from data, rather than being hard-coded.

---

## Retrieval Policy

With values, retrieval changes:

**Before**: Retrieve by similarity alone.

```python
def retrieve(query, memory, k=3):
    return top_k(memory, key=lambda t: sim(query, t))
```

**After**: Blend similarity and value.

```python
def retrieve(query, memory, k=3, alpha=0.5):
    score = lambda t: alpha * sim(query, t) + (1 - alpha) * t['value']
    return top_k(memory, key=score)
```

The alpha parameter controls the tradeoff. High alpha: trust similarity. Low alpha: trust value.

You could also do something UCB-style, retrieving traces with high uncertainty (low visit count) to explore. But that adds complexity. Start without it.

---

## Feedback Loops

Here’s what worries me.

High-value traces get retrieved more often. Being retrieved (and succeeding) increases their value further. The rich get richer.

This is a feedback loop. Possible failure modes:

**Mode collapse**: A few “winner” traces monopolize retrieval. The memory effectively shrinks to k traces.

**Value explosion**: With positive rewards, values grow without bound. Need normalization or decay.

**Ossification**: Early traces get so much value that new (possibly better) traces never get retrieved.

Mitigations exist: exploration bonuses, value decay, diversity sampling. But each adds complexity. And the bitter lesson says: be careful about adding complexity.

Maybe the right answer is to accept some mode collapse. If a trace is genuinely more useful than others, maybe it *should* dominate. The question is whether “more useful in the past” predicts “more useful in the future.”

I don’t know. This needs experiments.

---

## Connection to The Policy

In [The Policy](/post/2024-09-10-the-policy/), SIGMA doesn’t cache a policy. At decision time, it searches through possibility space guided by learned Q-values. The Q-function encodes: “in state s, taking action a tends to lead to reward r.” My value function encodes: “retrieving trace t tends to lead to correct outputs.”

Same structure. SIGMA’s Q-values are implicit in neural weights. Trace values are explicit in the memory store. The feedback loop is the same too: SIGMA’s learned values shape its decisions, which shape its future learning. Trace values shape retrieval, which shapes what traces get updated.

In The Policy, this feedback loop leads to emergent behavior that surprises the creators. I don’t know if trace value learning would produce anything comparably interesting. But the mathematical structure is parallel.

---

## Connection to Priors

In [All Induction Is the Same Induction](/post/2024-09-30-universal-bayes/), I parameterized learning by four knobs: **P** (hypothesis space), **C(p)** (complexity penalty / prior), **lambda** (noise tolerance), **l** (loss function). Value-weighted retrieval adds a fifth: **utility weighting**.

Standard Bayesian inference weights hypotheses by posterior probability. Decision-theoretic inference weights by expected utility, probability times value. Retrieving by similarity alone is like weighting by probability (“how likely is this trace to be relevant?”). Retrieving by similarity times value is like weighting by utility (“how useful is this trace for getting reward?”).

The value function turns the prior into a decision-theoretic prior.

---

## Ancestry and Multi-Step Credit

What if credit could flow further back? Trace A helped generate Trace B, which helped generate Trace C, which produced a correct output. Should Trace A get credit as a grandparent of the successful solution?

The Bellman equation handles this through gamma: $V(A) \leftarrow V(A) + \alpha \gamma^2 r$. But this requires tracking ancestry (which traces were retrieved when generating each stored trace), which adds storage overhead, potential cycles, and computational cost for propagating updates through the graph.

Probably not worth it for a first implementation. But interesting to think about.

---

## The Minimal System

Strip away everything non-essential:

```python
class ValueTraceMemory:
    def __init__(self):
        self.traces = []  # Each trace has: context, vec, value

    def retrieve(self, query, k=3, alpha=0.5):
        query_vec = embed(query)
        scored = []
        for t in self.traces:
            sim = cosine(t['vec'], query_vec)
            val = t.get('value', 0)
            scored.append((t, alpha * sim + (1 - alpha) * val))
        return [t for t, s in sorted(scored, key=lambda x: -x[1])[:k]]

    def update(self, retrieved, reward, gamma=0.9):
        for i, trace in enumerate(retrieved):
            trace['value'] = trace.get('value', 0) + (gamma ** i) * reward

    def store(self, context, trace_text, initial_value=0):
        self.traces.append({
            'context': context,
            'trace': trace_text,
            'vec': embed(context),
            'value': initial_value
        })
```

That’s it. ~25 lines.

One reward signal (correct/incorrect). Values updated by rank-discounted credit. Retrieval blends similarity and value.

Everything else is detail.

---

## What We Don’t Know

This is speculative. Open questions:

**Does it help?** Compared to static quality scores, do learned values improve downstream accuracy?

**Convergence**: Does the value distribution stabilize? To what?

**Discount factor**: What’s the right gamma? High gamma means more credit to ancestors. Low gamma means only recent traces matter.

**Negative reward**: If retrieval leads to failure, should values decrease? This could destabilize good traces that happened to be retrieved for hard problems.

**Exploration**: How much to prioritize uncertain traces? Or is pure exploitation fine?

**Scale**: Does this work with 100 traces? 10,000? 1,000,000?

I don’t have answers. These need experiments.

---

## Closing

The core idea: reasoning traces should have values that learn from experience. Not just “was this trace correct when created?” but “does this trace help produce correct answers when retrieved?”

One reward signal. Let the values learn what matters. This is the bitter lesson applied to memory: don’t engineer features, don’t hand-craft rewards, don’t encode human judgment about what makes a trace “good.” Give the system a scalar signal and let it figure out the rest.

Accumulated experience becomes accumulated value. Accumulated value shapes retrieval. Retrieval shapes generation. Generation shapes what traces get stored next. The loop is real. Whether it leads somewhere interesting, that’s what experiments are for.

---

*Values propagate backward. The only question is what signal they carry.*
