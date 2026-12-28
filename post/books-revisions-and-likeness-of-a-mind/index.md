---
title: "Books, Revisions, and Likeness of a Mind"
url: "https://metafunctor.com/post/books-revisions-and-likeness-of-a-mind/"
section: "post"
date: "2026-12-01"
description: "Finishing the narrowed revision of The Library, correcting AIXI optimality claims in On Intelligence, drafting two chapters and a standalone excerpt of Likeness of a Mind, and cleaning up the rest of the catalog."
tags:
  - "writing"
  - "books"
  - "aixi"
  - "algorithmic-probability"
  - "kdp"
  - "epub"
  - "science-fiction"
---

# Books, Revisions, and Likeness of a Mind

December 1, 2026
Alexander Richard Towell
7 min read
[writing](https://metafunctor.com/tags/writing/)
[books](https://metafunctor.com/tags/books/)
[aixi](https://metafunctor.com/tags/aixi/)
[algorithmic-probability](https://metafunctor.com/tags/algorithmic-probability/)
[kdp](https://metafunctor.com/tags/kdp/)
[epub](https://metafunctor.com/tags/epub/)
[science-fiction](https://metafunctor.com/tags/science-fiction/)

Writing a book and maintaining a book are different jobs. Drafting is getting an argument or a story onto the page until it holds together. Maintaining is less visible: checking whether a mathematical claim you wrote months ago actually matches the theorem, compressing rasterized figures so an EPUB passes validation without turning into a multi-megabyte blob, syncing page counts with a paperback wrap cover, and catching continuity errors across active manuscripts.

Yesterday I pushed a batch of updates across six book repositories and the [writing section](/writing/) of this site. Most of it is revision and catalog hygiene, along with two new chapters and a public excerpt for the novel I am currently drafting.

## The Library: The Indifference of Description

[*The Library: The Indifference of Description*](https://github.com/queelius/the-library-description) is Volume III of *The Indifference Suite*, after *Worldlines* (the indifference of geometry in relativity) and *Multitudes* (the indifference of measure in Everettian quantum mechanics). This volume moves one level further out, to the space of all computable descriptions.

The core tension is straightforward. Generating everything is trivial: a short program can enumerate every possible program, a formal Library of every possible book. Picking anything out of it is the whole problem. Compressibility at scale is machine-invariant up to an additive constant, which gives nature a real grain. What no description, weighting, or regularity contains is the center: which world, which occurrence, where you end. The book follows a single move, a cut (a partition brought for a job), at three depths:

1. **Part I: The Index (Chapters 1 to 6).** Cut to predict: induction, the Library, Bayes’ theorem, the universal prior, optimality, and its limits.

2. **Part II: The System (Chapters 7 to 12).** Cut to have a world: the slip, the grain and the narrowed postulate, the observer, the inhabited Library, the center, and the indifference of description.

3. **Part III: The Self (Chapters 13 to 17).** Cut to be someone, and to choose a response: the chooser, death and the rule for next, the braid, the pattern, and the closing.

*Multitudes* left open why the Born measure has the weights it does. *The Library* refuses to derive the Born rule from the universal prior by fiat. It compares the two as weightings that play parallel structural roles, derives neither from the other, and leaves “why this weighting?” to quantum theory.

The narrowed-postulate revision is now complete: 17 chapters, Appendices A through E, a glossary (*The Book’s Terms*), and keyed notes. That comes to 185 pages and 43,836 words including back matter, compiling with zero overfull boxes or undefined references. Yesterday’s commits fixed a Chapter 17 count, updated Appendices A to E and the closing catalog, compressed the TikZ-rendered EPUB figures under 0.8 MB with `epubcheck` clean, and added `kdp/build_wrap_cover.py` for the 185-page paperback full-wrap cover. It still needs one final read-through from me before merging to `main` and going to print.

## Correcting AIXI optimality claims in On Intelligence

[*On Intelligence*](https://github.com/queelius/on-intelligence) (17 chapters, 4 parts, now 217 pages in paperback, live on KDP) has been out for months. Re-reading Chapter 8 yesterday, I realized I had stated AIXI’s optimality properties too strongly.

In the earlier text, I called AIXI unconditionally self-optimizing in the limit across every computable environment and stated Pareto optimality without its main caveat. Those summaries are common in informal accounts of Marcus Hutter’s work, and they flatten what the literature actually proved.

I rewrote the section in Chapter 8 (and adjusted the preface and README to match) to draw the boundaries where Hutter (2000, 2002, 2005), Orseau (2010, 2013), and Leike and Hutter (2015) put them:

- **Bayes-optimal relative to its prior.** Given the universal mixture $\xi$ induced by a chosen reference universal Turing machine, AIXI maximizes expected discounted return with respect to $\xi$. That guarantee is exact, and it is relative to $\xi$.

- **Conditionally self-optimizing.** Whenever an environment class admits a self-optimizing policy (ergodic Markov decision processes or bandits, where an agent can recover from early mistakes), AIXI is self-optimizing. Over all computable environments, irreversible traps exist: one exploratory action can forfeit optimal return forever. Over the full class, no self-optimizing policy exists, and AIXI is not asymptotically optimal in general.

- **Pareto optimality carries a real caveat.** No other agent strictly dominates AIXI across all computable environments. As Leike and Hutter proved in their 2015 COLT paper (*Bad Universal Priors and Notions of Optimality*), Pareto optimality holds trivially for any Bayes-optimal agent with a strictly positive prior over computable environments, including pathological reference machines that bake in dogmatic assumptions and perform arbitrarily poorly on any environment you care about.

- **Passive prediction versus active return.** In passive Solomonoff prediction, cumulative expected KL error is universally bounded by complexity, $\sum_{t=1}^{\infty} \mathbb{E}[\mathrm{KL}(\mu \,\|\, M)] \leq K(\mu)\ln 2$, and changing the reference machine adds only a constant. Active reinforcement learning has no analogous universal $K(\mu)$ rate across all computable environments, because actions change which observations the agent sees.

If a book argues that mathematics sharpens how we look at AI, the mathematics has to be right even when the honest version is less tidy than the slogan. AIXI remains the cleanest formal reference point in the theory of agency; it is just a reference point, with sharp boundaries. Along with the Chapter 8 fix, I updated the copyright page to explicitly state the CC BY-NC-SA 4.0 license alongside the KDP ISBN and compressed the EPUB build.

## Drafting Likeness of a Mind and a Chapter 1 excerpt

On the fiction side, I am drafting *Likeness of a Mind*, planned as a 28-chapter, five-act near-future novel (*Heat*, *Glass*, *Jars*, *Weather*, *Silence*) at roughly 85,000 to 95,000 words.

I am building it lore-first. Twenty-six Markdown canon documents (`lore/*.md`) fix the timeline, institutional history, underground hardware economy, and technology rules before prose touches them. Two LaTeX drivers share one preamble: `book-bible.tex` compiles the control layer, `main-draft.tex` compiles the full working draft, and `main.tex` stays gated to finished chapters. When a chapter contradicts the lore, I fix the chapter.

The protagonist, Elias Venn, starts as a local-model tinkerer with a basement inference stack and a plain conviction that a person should be able to ask a question in private. When a synthetic-media crisis triggers a national licensing regime, open weights become contraband and his basement hardware survives an inspection. The corruption line in the story is consent, not model possession: the point where Elias stops asking what other people deserve to know and starts treating their social context as an optimization target.

Yesterday I resolved a set of continuity and consent issues across the lore and existing chapters (including Chapters 4, 5, 9, 10, and 20), drafted Chapters 11 (*Booksellers*) and 12 (*The Student*) in Act III, and packaged Chapter 1 as a standalone public excerpt in Markdown and PDF. Chapter 1 opens before the laws, in a 1:17 a.m. forum argument over a suspicious `Oryx-70B` `Q3_K_M` throughput screenshot and a warm KV cache.

## Catalog cleanup across the other editions

The rest of yesterday’s commits brought the older books and site listings back into sync:

- **Multitudes.** Fixed chapter continuity details, added missing top-level repository files (`README.md`, `LICENSE`, `CITATION.cff`, `.zenodo.json`), aligned the back matter, and compressed EPUB images.

- **Demons at Work.** Cleaned up KDP keywords and metadata, added a reviews note, aligned the license, and shrank `demons_at_work.epub` from roughly 2.4 MB to under 400 KB.

- **Good As New.** Fixed the author bio, added canonical back matter, and populated KDP metadata and DOI entries.

- **Site `/writing/` section.** Updated the storefront layout on `metafunctor.com`, corrected book descriptions, and added YouTube audiobook and playlist links.

*The Library* is ready for a final read before print, *On Intelligence* no longer overstates AIXI’s guarantees, and *Likeness of a Mind* is two chapters further into Act III.
