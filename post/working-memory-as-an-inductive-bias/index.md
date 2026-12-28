---
title: "Working Memory as an Inductive Bias"
url: "https://metafunctor.com/post/working-memory-as-an-inductive-bias/"
section: "post"
date: "2023-06-17"
description: "How the limited capacity of human working memory acts as regularization, shaping our reasoning and possibly preventing cognitive overfitting."
tags:
  - "cognitive science"
  - "machine learning"
  - "working memory"
  - "regularization"
  - "abstraction"
---

# Working Memory as an Inductive Bias

June 17, 2023
Alexander Richard Towell
3 min read
Updated:
February 24, 2026

[How this changed · One limit, two essays](/dark-matter/abstractions-and-memory/)

[cognitive science](https://metafunctor.com/tags/cognitive-science/)
[machine learning](https://metafunctor.com/tags/machine-learning/)
[working memory](https://metafunctor.com/tags/working-memory/)
[regularization](https://metafunctor.com/tags/regularization/)
[abstraction](https://metafunctor.com/tags/abstraction/)

*This post came out of a conversation with ChatGPT ([part 1](https://chat.openai.com/share/f298898b-9787-48f4-8959-c8cd04eb98b4), [part 2](https://chat.openai.com/share/0d33ab33-0664-4b25-b1c2-22864b28db48)) about cognitive constraints and machine learning.*

---

![Artwork of a dark, jagged structure floating in space](featured-900.jpg)

## Working memory as an inductive bias

Human cognitive abilities are bounded. Working memory holds and processes only a limited amount of information at once. Cognitive psychology references the “magic number seven”: most adults can hold between five and nine items in working memory. This constraint forces us to use abstractions to understand complex systems.

Suppose we are dealing with variables $(x_1, x_2, x_3, x_4)$. Our brain struggles to process the joint distribution of all four simultaneously because of working memory limits. But if we create an abstraction where $X$ represents $(x_1, x_2)$ and $Y$ represents $(x_3, x_4)$, we simplify the task to handling the joint distribution of $(X,Y)$. Two variables instead of four.

The cost: condensing reality to fit cognitive capacity means losing information. A critical relationship between $x_2$ and $x_4$ (maybe only critical in certain contexts) gets discarded in the simplified model. This is where “the whole is greater than the sum of the parts” comes from. The full understanding of a system may be irreducible, with important behavior emerging only when all variables are considered together. Emergent phenomena are the main challenge when working with abstractions.

## Working Memory and Inductive Bias

Our small working memory shapes how we reason and understand the world. It is an inductive bias, a filter that determines which patterns we detect and which generalizations we form.

This constraint might not be a pure disadvantage. It could be an advantage, given the regularities in our environment. Think of it as regularization in machine learning: constraints that prevent the model from overfitting training data, improving generalization to unseen instances. If we had much larger working memories, we might overfit to our past observations, impairing our ability to adapt and survive in new situations, particularly those out on the long tail of the distribution. Survival depends on avoiding catastrophic mistakes, even after decades of mostly good decisions.

This connects to Occam’s razor and Solomonoff’s theory of inductive inference, which favor simpler models that sufficiently explain the observations. Model complexity is regulated to avoid overfitting and ensure generalization.

### The Limits of Our Understanding

The inductive bias from limited working memory may be advantageous in the human niche, but it has shortcomings worth considering. There may be aspects of reality that remain inaccessible to us because of our cognitive constraints.

Take consciousness. Understanding how self-awareness arises in a system may require accounting for the joint distribution of an astronomical number of variables. If this complexity is irreducible, our cognitive apparatus, bound by its inductive bias, may be inadequate for the job.

It is conceivable that large regions of reality are fundamentally off-limits to human cognition, hidden behind the constraints of our cognitive architecture. The complexity of these phenomena may resist simplification, making them impervious to understanding through abstraction.

As we push the boundaries of understanding, it is worth keeping in mind what our cognitive capacities allow and what they do not.

## Connection to LLMs and Unconscious Cognition

This perspective connects to broader themes in AI and cognitive science. The distinction between conscious working memory (System 2) and unconscious processing (System 1) maps onto modern neural network architectures in interesting ways.

Large language models, particularly transformers, perform a kind of pattern completion that resembles System 1 cognition: fast, automatic, operating over vast implicit knowledge. The attention mechanism in transformers can be viewed as a form of working memory, with its own capacity constraints (context window limits) that may similarly serve as regularization.

Whether these parallels are superficial or point to something deeper about intelligence is an open question. But the observation that constraints can be features, not just limitations, is a useful lens for thinking about both human cognition and artificial intelligence.
