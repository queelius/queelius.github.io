---
title: "Infinigram: Voice as Distributional Prior"
url: "https://metafunctor.com/infinigram/"
section: "infinigram"
date: "2026-04-26"
description: "A suffix-array-backed n-gram model trained on every blog post, running entirely in your browser. Type a prefix and watch what the corpus thinks comes next."
---

# Infinigram

Type a few words and see what this blog would say next. The model is the text of my posts, and it runs entirely in your browser.

### Prefix

### Match

Type something to query.

### Top continuations

### Where this match occurs (sample)

### Auto-extend

Temperature 0.80

## How it works

This is a [variable-length n-gram language model](https://github.com/queelius/infinigram) over the prose of this blog, indexed at the level of [SmolLM2’s tokenizer](https://huggingface.co/HuggingFaceTB/SmolLM2-135M-Instruct). Every word, sentence, and paragraph I’ve published becomes a sequence of token ids; the suffix array indexes every contiguous span that ever occurred. Type a prefix and you see two things: the longest suffix of your input (in tokens) that the corpus has actually seen, and the empirical distribution over what token came next.

The model is the corpus. There is no training; queries are O(m log n) binary searches over a sorted array of token positions. About 6 MB downloads once and is cached. Tokenization uses the same vocabulary SmolLM2 was trained on, so eventually this distribution will mix directly into its logits as a register prior, with no alignment seam.

The point isn’t to be smart. It’s to make voice visible. When the model says “next token is the word ’this’, 12% of the time,” that’s me talking on past evidence. The longest matched span is whatever the corpus has actually seen me write. Sort of a mirror.
