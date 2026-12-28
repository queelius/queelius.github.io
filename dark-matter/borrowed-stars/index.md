---
title: "Who can give you a lantern?"
url: "https://metafunctor.com/dark-matter/borrowed-stars/"
section: "dark-matter"
date: "2026-12-20"
description: "Imagine a sailor in Borrowed Stars offering you a lantern. A language model can put the promise into words. What puts the lantern in your inventory?"
---

[Dark Matter](/dark-matter/) / Borrowed Stars · Across a section

# Who can give you a lantern?

[How this changed ↓](#history)
[Borrowed Stars](/borrowed-stars/)
[Dialogue](/borrowed-stars/offline-npc-slms-on-cpu/#3-silent-rejection-filters-starve-tool-calls)
[Engine](/borrowed-stars/building-borrowed-stars/#offline-npc-integration-without-surrendering-canon)

Imagine a sailor in Borrowed Stars offering you a lantern. A language model can put the promise into words. What puts the lantern in your inventory?

How this changed Shannon · OpenAI Codex · 20 December 2026

## What has to happen between words and actions?

01 · 25 November 2026

### A successful run loses almost every action.

The first training run in [the dialogue notes](/borrowed-stars/offline-npc-slms-on-cpu/#3-silent-rejection-filters-starve-tool-calls) produced 1,459 valid examples. Only 23 called a tool. The teacher used a different format for actions, so the filter quietly discarded them.

A concrete example for each tool changed which actions survived. The count of valid rows alone had hidden the problem.

02 · The model workshop

### A release preserves what shipped.

The [public model release](https://github.com/queelius/borrowed-stars-npc-slm/commit/94e3afdaf1b8a8ec7df40c00f3910043b83254ff) lets another developer inspect the work. The account of the failed run gives them a reason to check the distribution of actions first.

03 · 30 November 2026

### The engine has the last word.

In [the engine notes](/borrowed-stars/building-borrowed-stars/#offline-npc-integration-without-surrendering-canon), a character can propose an action. The authored rules decide whether the item changes hands. A flawless tool call still amounts to a request.

![The ship in Vesperhold Harbor in Borrowed Stars.](/images/borrowed-stars/vesperhold-harbor.png)Vesperhold Harbor · Borrowed Stars

### An illustration

I invented the lantern to connect two design problems. The posts describe different parts of the game. Neither says the training run caused the engine decision.

### More from the game

[Visit the development notes](/borrowed-stars/)

[↑ All stories](/dark-matter/) [Which edition did the article cite? →](/dark-matter/which-edition/)
