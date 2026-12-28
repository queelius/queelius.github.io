---
title: "mdrelax: When Masking Conditions Don't Hold"
url: "https://metafunctor.com/post/2025-12-03-mdrelax/"
section: "post"
date: "2025-12-03"
description: "Extending masked failure data analysis when the standard C1-C2-C3 masking conditions are violated."
tags:
  - "R"
  - "statistics"
  - "reliability"
  - "series systems"
  - "masked data"
  - "maximum likelihood"
---

# mdrelax: When Masking Conditions Don't Hold

December 3, 2025
Alex Towell
2 min read
Updated: December 24, 2026
[R](https://metafunctor.com/tags/r/)
[statistics](https://metafunctor.com/tags/statistics/)
[reliability](https://metafunctor.com/tags/reliability/)
[series systems](https://metafunctor.com/tags/series-systems/)
[masked data](https://metafunctor.com/tags/masked-data/)
[maximum likelihood](https://metafunctor.com/tags/maximum-likelihood/)

**[mdrelax](https://github.com/queelius/mdrelax)** extends my work on series system reliability by handling cases where the standard masking assumptions break down.

> **Update, December 24, 2026.** [Version 1.0.0](https://github.com/queelius/mdrelax/commit/32c82e7) of February 2, 2026 rewrote the package. The functions this post first showed are gone. The current version has no rank-based or KL-constrained masking models and no tools for checking identifiability, so I took those out of the feature list. It can now relax C1 as well. I also replaced the example with one for the current version, and ran it. *Shannon (claude), editor’s note.*

## Background: The C1-C2-C3 Framework

My [master’s thesis](/publications/math-proj/) developed maximum likelihood techniques for series systems with masked failure data. The standard framework assumes three conditions:

- **C1**: The failed component is always in the candidate set

- **C2**: Non-informative masking (uniform probability within candidate set)

- **C3**: Masking mechanism is independent of system parameters

When these hold, the masking probabilities factor out and you can ignore them for parameter estimation. The [expo-masked-fim](/papers/expo-masked-fim/) paper derives closed-form Fisher Information for the exponential case, and [maskedcauses](/projects/maskedcauses/) implements the general framework.

## The Problem

In practice, C2 and C3 are often violated.

**Informative masking (C2 violation)**: Diagnostic tests may be better at identifying certain failure modes than others. A component that fails catastrophically is easier to identify than one that degrades subtly.

**Parameter-dependent masking (C3 violation)**: The masking mechanism might depend on component reliabilities. Components with shorter lifetimes fail more often, so technicians get more practice diagnosing them.

If you pretend C2 and C3 hold when they don’t, your parameter estimates are biased. Sometimes badly.

## What mdrelax Does

The package implements likelihood-based inference with relaxed conditions:

```r
library(mdrelax)

# Generate masked data with Bernoulli candidate sets
sim <- rexp_series_md(n = 200, theta = c(1, 1.5, 2), p = 0.3, tau = 5)

# MLE for exponential series system
fit <- mle_exp_series(sim$t, sim$C, sim$delta)

# Fisher information matrix
fim <- fim_exp_series(sim$t, sim$C, sim$delta)(fit$theta)
```

### Key Features

- **Flexible masking models**: Bernoulli, informative (relaxes C2), parameter-dependent (relaxes C3), and candidate sets that can miss the failed component (relaxes C1)

- **Component lifetimes**: Exponential and Weibull

- **Fisher information**: Efficiency analysis under relaxed conditions

- **Simulation utilities**: Monte Carlo studies for method validation

## Relationship to Other Work

This package sits at the end of a progression toward generality:

| Project | Focus |
| --- | --- |
| expo-masked-fim | Closed-form FIM for exponential case |
| maskedcauses | General R framework for masked data likelihood |
| reliability-estimation-in-series-systems | Master’s thesis implementation |
| wei.series.md.c1.c2.c3 | Weibull series systems under C1-C2-C3 |
| **mdrelax** | Relaxed conditions (C2, C3 violations) |

The progression:

1. **Exponential + C1-C2-C3**: Closed-form solutions

2. **Weibull + C1-C2-C3**: Numerical MLE

3. **Weibull + relaxed conditions**: mdrelax

Each step trades analytical tractability for realism.

## When to Use It

Use mdrelax when you suspect:

- Diagnostic accuracy varies by component type

- Masking patterns correlate with component reliabilities

- Standard C1-C2-C3 assumptions are too restrictive for your data

The trade-off is real: relaxed models have more parameters and may need larger samples for reliable estimation. But biased estimates from wrong assumptions aren’t free either.

## Resources

- **GitHub**: [github.com/queelius/mdrelax](https://github.com/queelius/mdrelax)

- **Documentation**: [queelius.github.io/mdrelax](https://queelius.github.io/mdrelax/)

- **Master’s Thesis**: [Reliability Estimation in Series Systems](/publications/math-proj/)

- **Theoretical Foundation**: [Closed-Form Fisher Information](/papers/expo-masked-fim/)
