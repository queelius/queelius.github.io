---
title: "maskedcauses: Maximum Likelihood Estimation for Masked Series System Failures"
url: "https://metafunctor.com/post/2026-02-05-likelihood-model-series-md/"
section: "post"
date: "2026-02-05"
description: "The maskedcauses R package for MLE in series systems with masked component failures, built on composable likelihood contributions and validated through simulation."
tags:
  - "R"
  - "statistics"
  - "reliability"
  - "series systems"
  - "masked data"
  - "maximum likelihood"
  - "CRAN"
  - "MLE"
  - "Weibull"
  - "exponential distribution"
  - "simulation"
  - "bootstrap"
---

# maskedcauses: Maximum Likelihood Estimation for Masked Series System Failures

February 5, 2026
Alex Towell
5 min read
Updated:
February 13, 2026
[R](https://metafunctor.com/tags/r/)
[statistics](https://metafunctor.com/tags/statistics/)
[reliability](https://metafunctor.com/tags/reliability/)
[series systems](https://metafunctor.com/tags/series-systems/)
[masked data](https://metafunctor.com/tags/masked-data/)
[maximum likelihood](https://metafunctor.com/tags/maximum-likelihood/)
[CRAN](https://metafunctor.com/tags/cran/)
[MLE](https://metafunctor.com/tags/mle/)
[Weibull](https://metafunctor.com/tags/weibull/)
[exponential distribution](https://metafunctor.com/tags/exponential-distribution/)
[simulation](https://metafunctor.com/tags/simulation/)
[bootstrap](https://metafunctor.com/tags/bootstrap/)

> **Note (February 2026):** This package has been renamed from `likelihood.model.series.md` to [`maskedcauses`](/projects/maskedcauses/).

Two days ago, I submitted [likelihood.model](/projects/likelihood.model/) to CRAN, the foundation package for composable statistical inference. Next in line: **maskedcauses**, which implements maximum likelihood estimation for series systems where component failure causes are masked.

This package is the practical result of my [master’s thesis](/post/2024-06-15-reliability-estimation-in-series-systems/) work. Three years of theoretical development, now packaged for anyone analyzing masked failure data.

## The Problem: Masked Component Failures

A **series system** fails when *any* of its \(m\) components fails. In reliability testing, you observe the system fail at time \(t\), but two layers of uncertainty obscure the full picture:

1.

**Right-censoring**: Some systems are still running when testing ends. You know they survived at least until time \(\tau\), but not how much longer they would have lasted.

2.

**Masked cause of failure**: When a system fails, you often can’t identify *which* component caused it. Diagnostic tests might narrow it down to a **candidate set** of possible causes, but the true failure component remains ambiguous.

This happens constantly in practice. Electronic systems fail with only board-level diagnostics. Industrial machinery fails without root-cause teardown. Medical devices fail with symptoms pointing to multiple possible subsystems.

The question: given this incomplete information, can you still estimate the lifetime distribution of each component?

## The Package: Three Likelihood Models

`maskedcauses` provides three models with different complexity-accuracy tradeoffs:

| Model | Parameters | Use Case |
| --- | --- | --- |
| `exp_series_md_c1_c2_c3` | \(m\) rates \((\lambda_1, \ldots, \lambda_m)\) | Memoryless components (constant failure rate) |
| `wei_series_md_c1_c2_c3` | \(2m\) params \((k_1, \beta_1, \ldots, k_m, \beta_m)\) | Weibull with per-component shapes |
| `wei_series_homogeneous_md_c1_c2_c3` | \(m+1\) params \((k, \beta_1, \ldots, \beta_m)\) | Weibull with shared shape parameter |

Each model implements the full inference stack: `loglik()`, `score()`, `hess_loglik()`, `rdata()`, and `assumptions()`.

## The C1-C2-C3 Conditions

The models assume three conditions that simplify the likelihood:

- **C1**: The failed component is in the candidate set with probability 1

- **C2**: Given the failed component is in the candidate set, masking probability is uniform across candidates

- **C3**: Masking probabilities are independent of system parameters \(\theta\)

Under these conditions, the masking mechanism factors out of the likelihood. You can estimate component parameters without modeling the diagnostic process itself. That’s why the package name includes “c1_c2_c3”.

When these conditions *don’t* hold, see [mdrelax](/post/2025-12-03-mdrelax/) for relaxed masking models.

## Usage

Basic workflow for exponential series systems:

```r
library(maskedcauses)

# Create the model
model <- exp_series_md_c1_c2_c3()

# Generate synthetic masked data (for validation)
gen <- rdata(model)
df <- gen(theta = c(1.0, 1.1, 0.95), n = 500, tau = 3, p = 0.3)

# Fit via MLE
solver <- fit(model)
mle <- solver(df, par = c(1, 1, 1))

# Results
mle$theta.hat   # estimated failure rates
mle$sigma       # asymptotic standard errors

# Log-likelihood, score, and Hessian at the MLE
ll <- loglik(model)
s  <- score(model)
H  <- hess_loglik(model)

ll(df, par = mle$theta.hat)
s(df, par = mle$theta.hat)   # should be near zero
H(df, par = mle$theta.hat)   # observed information
```

For Weibull components with shared shape:

```r
wmodel <- wei_series_homogeneous_md_c1_c2_c3()
wsolver <- fit(wmodel)
# theta: (shape, scale1, scale2, ...)
wmle <- wsolver(data, par = c(1.2, 1000, 900, 850))
```

## Validation Through Simulation

The package includes a standalone Monte Carlo framework (`simulations/`) for studying MLE properties. Five experiments are pre-configured:

1. **Bias/variance/MSE under censoring**: How censoring rate affects estimation accuracy

2. **Masking probability sensitivity**: Performance as masking becomes more severe

3. **Sample size requirements**: How much data you need for reliable estimates

4. **Confidence interval coverage**: Do BCa intervals achieve nominal 95% coverage?

5. **Model selection**: AIC/BIC for choosing between exponential and Weibull

Key design features:

- **Resumable/checkpointed**: Atomic `.rds` saves let you stop and restart long simulations

- **Deterministic seeding**: Reproducible results across runs

- **Pre-computed results**: Fast vignette builds for CRAN (no waiting 10 minutes for `R CMD check`)

Simulation results feed directly into the package vignette, so the documentation reflects actual validated performance, not just theoretical claims.

## The Ecosystem

This package sits at the top of a layered architecture:

```fallback
algebraic.mle (on CRAN)
    ↓ MLE as algebraic objects with compose/transform operations
likelihood.model (submitted 2026-02-03)
    ↓ Composable statistical inference framework
maskedcauses (next submission)
    ↓ Series systems with masked component failures
```

The key insight: **likelihood contributions compose**. When observations are independent, the total log-likelihood is a sum of individual contributions. This package provides the contributions for masked series system data; `likelihood.model` provides the composition machinery; `algebraic.mle` provides the algebra for working with fitted models.

This design means you’re not locked into my specific models. Define your own likelihood contributions and they plug into the same infrastructure.

## Related Packages

| Package | Role |
| --- | --- |
| algebraic.mle | Core MLE algebra (CRAN) |
| algebraic.dist | Distributions as algebraic objects (CRAN) |
| likelihood.model | Composable inference framework |
| wei.series.md.c1.c2.c3 | Weibull-specific implementations |
| mdrelax | Relaxed masking conditions (C2/C3 violations) |
| md.tools | Masked data encoding/decoding utilities |

## CRAN Journey

The submission timeline:

- **algebraic.mle**: On CRAN since 2024

- **algebraic.dist**: On CRAN since 2024

- **likelihood.model**: Submitted 2026-02-03 (2 days ago)

- **maskedcauses**: Next submission after likelihood.model is accepted

CRAN-ready features:

- Fast vignette builds using pre-computed simulation results

- Clean `R CMD check` with no notes or warnings

- Documented S3 generics with complete examples

- Minimal dependencies (mostly base R + likelihood.model ecosystem)

## Installation

Available now from [r-universe](https://queelius.r-universe.dev):

```r
install.packages("maskedcauses",
                 repos = "https://queelius.r-universe.dev")
```

Or from GitHub:

```r
# install.packages("devtools")
devtools::install_github("queelius/maskedcauses")
```

Documentation: [queelius.github.io/maskedcauses](https://queelius.github.io/maskedcauses/)

## From Thesis to Tools

Three years ago, I was deriving likelihood functions on paper while fighting cancer. The math was interesting (masked data creates a mixture model where the component cause is a latent variable) but the goal was always practical: give engineers tools to estimate component reliability from incomplete field data.

This package is that tool. If you’re analyzing series system reliability with masked failure causes, try it. File issues if something breaks. The [technical paper](/papers/maskedcauses/) has the mathematical details; the vignette has worked examples.

Watch for the CRAN release once `likelihood.model` is accepted.

---

**Resources**:

- [GitHub repository](https://github.com/queelius/maskedcauses)

- [Package documentation](https://queelius.github.io/maskedcauses/)

- [Technical report](/papers/maskedcauses/)

- [Master’s thesis summary](/post/2024-06-15-reliability-estimation-in-series-systems/)

- [Closed-form Fisher Information (exponential case)](/papers/expo-masked-fim/)

- [Series landing page](/series/statistical-reliability/)
