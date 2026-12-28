---
title: "Model Selection for Weibull Series Systems: When Simpler Models Suffice"
url: "https://metafunctor.com/post/2025-12-03-weibull-model-selection/"
section: "post"
date: "2025-12-03"
description: "When can reliability engineers safely use simpler models? Simulated likelihood ratio tests on Weibull series systems show when the data can tell the difference."
tags:
  - "statistics"
  - "reliability"
  - "weibull-distribution"
  - "model-selection"
  - "likelihood-ratio-test"
  - "series-systems"
  - "masked-data"
---

# Model Selection for Weibull Series Systems: When Simpler Models Suffice

[How this changed · What 30,000 meant](/dark-matter/thirty-thousand/)

December 3, 2025
Alex Towell
3 min read
Updated: December 23, 2026
[statistics](https://metafunctor.com/tags/statistics/)
[reliability](https://metafunctor.com/tags/reliability/)
[weibull-distribution](https://metafunctor.com/tags/weibull-distribution/)
[model-selection](https://metafunctor.com/tags/model-selection/)
[likelihood-ratio-test](https://metafunctor.com/tags/likelihood-ratio-test/)
[series-systems](https://metafunctor.com/tags/series-systems/)
[masked-data](https://metafunctor.com/tags/masked-data/)

When can you safely use a simpler model for a series system? I ran extensive simulation studies with likelihood ratio tests to get a quantitative answer.

> **Correction, December 23, 2026.** An earlier version of this post said that the simpler model could not be rejected even with 30,000 systems. My own saved results say otherwise: at that size, the test rejected it in 44 of 45 runs. An early version of the paper found that it takes nearly 30,000 systems to reject the model in 95% of simulations, and its summary and this post turned that into “cannot”. I have also corrected the table, the simulation settings, and a claim that the simpler model is more precise in small samples. The [current version of the paper](https://doi.org/10.5281/zenodo.20701989) does not make these mistakes.

## The Problem

In series system reliability, you estimate component parameters from masked failure data. For Weibull components, that means estimating \(2m\) parameters: shape \(k_j\) and scale \(\lambda_j\) for each of \(m\) components.

But what if the components have similar failure characteristics? A reduced model with homogeneous shape parameters uses only \(m+1\) parameters (one common \(k\) plus \(m\) scales). This roughly halves the parameter count and has a nice property: the system itself becomes Weibull-distributed.

The question is when this simplification is justified.

## Key Findings

### Robustness of the Reduced Model

The components of my baseline system have similar shapes, from 1.13 to 1.26. With 50 to 500 systems, the test rejected the common-shape model in 5% to 9% of simulated data sets, not much more than the 5% you would expect if the shapes were equal.

The common-shape model is still wrong for this system, and enough data shows it. The test rejected it in 34% of runs at 5,000 systems, 57% at 10,000 and 98% at 30,000 (44 of 45 runs). So with the sample sizes you usually get in practice, the test will rarely tell you that the shapes differ this little.

### When the Test Notices

Here I changed the shape of component 3 and left the others between 1.16 and 1.26. The entries are the fraction of simulated data sets in which the test rejected the common-shape model.

| Shape of component 3 | 100 systems | 500 systems | 1,000 systems |
| --- | --- | --- | --- |
| 0.25 | 1.00 | 1.00 | 1.00 |
| 0.50 | 0.91 | 1.00 | 1.00 |
| 0.75 | 0.30 | 0.96 | 1.00 |
| 1.00 | 0.08 | 0.20 | 0.39 |
| 1.13 (baseline) | 0.09 | 0.07 | 0.10 |
| 1.50 | 0.07 | 0.21 | 0.37 |
| 2.00 | 0.13 | 0.56 | 0.89 |
| 3.00 | 0.21 | 0.74 | 0.96 |

In these runs, a shape well below the others was easier to notice than one equally far above them. Each entry comes from 290 to 786 simulated data sets, so it can be off by a few hundredths.

### Practical Guidance

**Use the reduced model when:**

- Components come from similar manufacturing processes

- Historical data suggests similar wear-out patterns

- Sample sizes are moderate (\(n < 500\)) and you have reason to expect similar shapes

- You need a quick reliability assessment

**Use the full model when:**

- Components have fundamentally different failure modes (infant mortality vs wear-out)

- Large samples are available (\(n > 1000\))

- Precise component-level inference is critical

- Preliminary studies suggest model inadequacy

## Connection to Related Work

This paper fits into a broader program on masked failure data:

| Paper/Package | Focus |
| --- | --- |
| Master’s Thesis | Weibull MLE with masked data |
| expo-masked-fim | Closed-form FIM for exponential case |
| maskedcauses | R framework for masked data likelihood |
| mdrelax | Relaxed masking conditions |
| **This paper** | Model selection via LRT |

The pieces address different aspects of the same problem:

1. **Estimation** (thesis): How to estimate parameters from masked data

2. **Efficiency** (expo-masked-fim): Closed-form variance bounds

3. **Model selection** (this paper): When simpler models suffice

4. **Robustness** (mdrelax): What happens when assumptions break

## Technical Approach

### Likelihood Ratio Test

The test compares:

- **Full model** \(H_1\): Each component has its own shape \(k_j\)

- **Reduced model** \(H_0\): All components share shape \(k\)

Test statistic:

$$\Lambda = -2\left[\ell(\hat{\theta}_0) - \ell(\hat{\theta}_1)\right]$$

Under \(H_0\), asymptotically \(\Lambda \sim \chi^2_{m-1}\).

### Simulation Design

- **System**: 5-component series with Weibull lifetimes

- **Masking**: The failed component is always a candidate, and each other component is added with probability 0.215 (C1-C2-C3 conditions)

- **Censoring**: Observation stops at the time by which 82.5% of systems are expected to fail, so about 17.5% are censored

- **Sample sizes**: 50 to 30,000 for the baseline system, and 50 to 1,000 when I changed component 3

- **Shape of component 3**: Values from 0.25 to 3.0 (1.13 in the baseline)

### Well-Designed Systems

A well-designed series system has component MTTFs within a factor of 2 to 3, shape parameters within 20-30% of each other, and no single dominant weak point. This concept matters: the reduced model predicts system lifetime well for well-designed systems but fails when components have fundamentally different reliability profiles.

## Why This Matters

You would expect a simpler model to have less variance and more bias. For predictions about the whole system, that is not what I found. With 100 systems, the simpler model’s estimate of mean system lifetime had about 20% more variance than the full model’s, even when the shapes really were equal. The [current paper](https://doi.org/10.5281/zenodo.20701989) explains why.

With 500 systems or fewer, ordinary sampling error is much larger than the bias from mild differences in shape, so the choice between the models matters little. The real advantage of the simpler model is that the system lifetime is itself Weibull.

## Resources

- **Paper**: [When Is Model Simplification Safe?](https://doi.org/10.5281/zenodo.20701989) (current version). The [early version on this site](/papers/weibull-series-model-selection/) still makes the wrong claim about 30,000 systems.

- **Master’s Thesis**: [Reliability Estimation in Series Systems](/publications/math-proj/)

- **Related Paper**: [Closed-Form Fisher Information](/papers/expo-masked-fim/)

- **R Package**: [wei.series.md.c1.c2.c3](https://github.com/queelius/wei.series.md.c1.c2.c3)
