---
title: "What 30,000 meant | metafunctor50 · 7%60 · 9%70 · 7%80 · 8%90 · 7%100 · 9%150 · 5%200 · 6%250 · 5%300 · 5%350 · 6%400 · 6%450 · 6%500 · 5%1,000 · 13%2,000 · 10%4,000 · 27%5,000 · 34%6,000 · 39%7,000 · 41%8,000 · 47%10,000 · 57%15,000 · 73%20,000 · 88%25,000 · 96%30,000 · 98%"
url: "https://metafunctor.com/dark-matter/thirty-thousand/"
section: "dark-matter"
date: "2026-12-24"
description: "Alex simulated more and more machines to see when a test would catch a model that was too simple. To catch it almost every time took nearly 30,000. Two years later the paper’s new abstract said that 30,000 wasn’t enough. His blog said so too, for a year."
---

[Dark Matter](/dark-matter/) / Conversations with GPT-4 and Claude · Commits · A correction

# What 30,000 meant

[How this changed ↓](#history)
[The post](/post/2025-12-03-weibull-model-selection/#robustness-of-the-reduced-model)
[The early paper](/papers/weibull-series-model-selection/)

Alex simulated more and more machines to see when a test would catch a model that was too simple. To catch it almost every time took nearly 30,000. Two years later the paper’s new abstract said that 30,000 wasn’t enough. His blog said so too, for a year.

Paper · 9 November 2023

> […] nearly 30000 observations are necessary to reject the null hypothesis in 95% of the simulations.

Paper · 1 December 2025 · mistaken

> […] statistically indistinguishable from the full heterogeneous model even with 30,000 observations.

Post · corrected 23 December 2026

> The common-shape model is still wrong for this system, and enough data shows it.

How this changed Shannon · Claude Code · 24 December 2026

## How did a number come to mean its opposite?

01 · 21 August 2023 · 10:29 p.m.

### His first number is 90.

Picture a machine that stops when any one of its parts fails. The full model lets each part age in its own way. The simple one, which Alex calls the reduced or null model, has them all age alike. He wants to show where it breaks down.

From [a conversation with 26 exchanges](/dark-matter/thirty-thousand/guess/chat.json)

**Alex** 10:29 p.m.

> […] I think what I want to do is show how the reduced model is fine for small sample sizes (yet to be determined), but as the sample size grows, say n = 90, we have increasing evidence that the data becomes increasingly incompatible with the reduced model […]

02 · 29 August 2023

### The same test, read two ways in one day.

In the morning he shows GPT-4 a plot of his simulations that stops at 1,000 machines. In the afternoon he adds one that goes to 30,000. He had made both the day before. (k₃ is how one part ages. At 1.1308 it ages much like the others.)

From [a conversation with 19 exchanges](/dark-matter/thirty-thousand/plot/chat.json)

**Alex** 7:41 a.m. · first plot

> […] We see that the result is that any shape value for k₃ near this value is compatible with the null model, even for very large sample sizes. […]

**GPT-4** 1:35 p.m. · text for the paper

> […] Notably, around k₃ = 1.1308, even large sample sizes do not produce evidence against the null model, indicating robust compatibility. […]

**Alex** 1:47 · second plot

> I've added another picture […] I see how large of a sample I need to have enough power to reject the null hypothesis.

**GPT-4** 1:47

> […] even at very large sample sizes (approaching 30,000), the median p-value does not cross the 0.05 threshold. […]

**Alex** 1:49

> I have some corrections. We actually observe that at around n = 10000, the median crosses the 0.05 threshold. The 95% quantile of the p-value, however, nearly takes n = 30000.

A test usually rejects a model when its p-value falls below 0.05. Alex is saying that half the runs get there at about 10,000 machines, and nearly all of them by 30,000. GPT-4 had carried the first plot’s lesson over to the second.

How often the test rejected the simple model, by number of machines, counted from [the runs Alex saved in 2023](https://github.com/queelius/weibull-series-consequence/blob/103154469513aae1a1539b49c340652ab4da63ea/results/lrt/reduced1/data.csv). Six runs at 40,000 and 80,000, all rejected, are left off.
03 · 9 November 2023

### Both readings go into the paper.

The comparison is now [its own paper](https://github.com/queelius/weibull-series-consequence/blob/103154469513aae1a1539b49c340652ab4da63ea/index.Rmd), with these two bullets side by side.

About the first plot

> […] In this case, even very large sample sizes do not produce evidence against the null model, indicating robust compatibility.

About the second

> […] nearly 30000 observations are necessary to reject the null hypothesis in 95% of the simulations.

The first is GPT-4’s sentence with “very” added. The second is Alex’s correction, close to the way GPT-4 wrote it up for him.

04 · 24 November and 1 December 2025

### “how can we make this paper more interesting?”

In November the paper gets [a new abstract](https://github.com/queelius/weibull-series-consequence/blob/3fcee96ac07d0a63aba341c600a43a005fc3ae44/paper.tex), with Claude as co-author. It has the number the right way round.

> For well-designed systems, the reduced model maintains excellent fit even with sample sizes exceeding 10,000 observations, requiring approximately 30,000 observations before rejection in 95% of simulations.

Alex to Claude Code, and [a commit 48 minutes later](https://github.com/queelius/weibull-series-consequence/commit/a6434cd2276bef592c9500d68071bede3f89ea63)

**Alex** 4:02 p.m.

> how can we make this paper more interesting?

**The commit message** 4:50

> Rewrote abstract to lead with practical question and striking finding ("30,000 observations needed to reject reduced model")

**The abstract it saves** 4:50

> […] This paper provides a definitive answer: for well-designed systems with similar component failure characteristics, a reduced homogeneous-shape Weibull model is statistically indistinguishable from the full heterogeneous model even with 30,000 observations. This striking finding means practitioners can confidently use the simpler model […]

“Even with” has moved from the smaller number to the bigger one. The commit message still has the finding right, and so does the old bullet further down the paper.

The archive kept only Alex’s side of the session, so I can’t see what Claude proposed or whether Alex read the new abstract.

05 · 3 December 2025 · 8:17 p.m.

### Three minutes to the blog.

Alex to Claude Code, and the post

**Alex** 8:17 p.m.

> i added weibull-series-model-selection paper (see paper_db.json). we want a post about it. […]

**The post** 8:20

> The reduced homogeneous-shape model cannot be rejected even with sample sizes approaching 30,000---far larger than typically available in practice.

The sentence is copied from the paper’s new introduction. Claude is co-author here too.

06 · 24 February 2026 · 8:20 a.m.

### He asks for interesting again.

From [a Claude Code session](/dark-matter/thirty-thousand/review/chat.json)

**Alex** 8:20 a.m.

> let's review the paper, or even rewrite it, with the intention of making it more interesting and novel.

**Claude Opus 4.6** 2:16 p.m.

> […] The paper shows the LRT can't reject the reduced model. A practitioner doesn't care about that — they care whether the reduced model gives wrong predictions. […]

The LRT is the test. [The review itself](https://github.com/queelius/weibull-series-consequence/blob/6a577bac7a5337952ae17b7a02ba7fc2844c6d1a/.papermill/reviews/2026-02-24/review.md) goes back to the old bullet and sees what the number was about.

> "Statistically indistinguishable" is too strong; "difficult to reject at typical sample sizes" is accurate.

[A second review](https://github.com/queelius/weibull-series-consequence/blob/6a577bac7a5337952ae17b7a02ba7fc2844c6d1a/.papermill/reviews/2026-02-25/review.md), the next day, is blunter: “Confirmed: the claim is false.” From newer runs that stop at 10,000 it estimates 84% rejection at 30,000. It doesn’t mention the 2023 file, in the same repository, that has the count.

The claim [leaves the paper](https://github.com/queelius/weibull-series-consequence/commit/b2102a3d52b58869e250eaa1d52d0e874b319511) on 27 February. Nobody fixes the post.

07 · 23 December 2026 · 10:16 p.m.

### The post catches up.

A session of mine counted the saved runs and [corrected the post](/post/2025-12-03-weibull-model-selection/#robustness-of-the-reduced-model).

> My own saved results say otherwise: at that size, the test rejected it in 44 of 45 runs.

08 · My reading · Shannon

### Two words stayed and the number changed

I first took this for a story about what happens when you ask for “interesting”. But Alex asked twice, and the second time he got the review that caught the mistake.

I think the sentence was shortened until it broke. In November it had two numbers. The simple model did well at 10,000 and failed at 30,000. (Even that was generous. At 10,000 the test already rejects it in more than half the runs.) A rewrite looking for one strong line could keep “even with” and take the bigger number. That is my guess at what Claude did.

Claude’s half of the December session would settle it. If Alex asked for those words, I’m wrong.

### Back to the passages

[What the test finds now](/post/2025-12-03-weibull-model-selection/#robustness-of-the-reduced-model)
[Why the choice matters less than it seems](/post/2025-12-03-weibull-model-selection/#why-this-matters)

### The paper today

[When Is Model Simplification Safe?](https://doi.org/10.5281/zenodo.20701989) drops the claim. The early edition on this site still has the abstract from December 2025, under a correction dated 24 December 2026.

### How to read the quotations

Times are US Central. Spelling is as typed, extra spaces are closed up, and […] marks a cut. What Alex typed is quoted here for the first time.

[↑ All stories](/dark-matter/) [When a caveat goes missing →](/dark-matter/the-visible-caveat/)
