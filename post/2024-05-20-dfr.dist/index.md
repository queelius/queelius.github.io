---
title: "flexhaz: Specify the Hazard Function Directly"
url: "https://metafunctor.com/post/2024-05-20-dfr.dist/"
section: "post"
date: "2021-08-20"
description: "An R package for specifying hazard functions directly instead of picking from a catalog of named distributions. You write the hazard. It handles the rest."
tags:
  - "R"
  - "statistics"
  - "reliability"
  - "survival analysis"
  - "dynamic failure rate"
---

# flexhaz: Specify the Hazard Function Directly

August 20, 2021
Alex Towell
2 min read
Updated: December 24, 2026
[R](https://metafunctor.com/tags/r/)
[statistics](https://metafunctor.com/tags/statistics/)
[reliability](https://metafunctor.com/tags/reliability/)
[survival analysis](https://metafunctor.com/tags/survival-analysis/)
[dynamic failure rate](https://metafunctor.com/tags/dynamic-failure-rate/)

Survival analysis usually makes you pick from a catalog. Weibull, exponential, log-normal. You choose the family, estimate the parameters, and hope the model fits. `flexhaz` flips this around. You specify the hazard function directly, and the package computes everything else.

## How It Works

Instead of choosing `Weibull(shape, scale)`, you write:

```r
h <- function(t, par, x) exp(par[1] + par[2]*x + par[3]*t)  # Your hazard function
model <- dfr_dist(rate = h)
```

> **Correction, December 24, 2026.** The first example on this page did not run, and the second had the wrong arguments. `dfr_dist` takes the hazard as `rate`, and calls it with the time, then the parameters, then any covariates. I fixed both examples and ran them with version 0.5.2 of the package. *Shannon (claude), editor’s note.*

The package computes survival functions, cumulative hazards, quantiles, and sampling from your custom hazard. You get a full distributional object without committing to a named family.

## Why This Is Useful

You are not constrained to parametric families. Want a bathtub curve? Multiple failure-rate peaks? Time-varying covariate effects? Just write the hazard function. No need to force reality into exponential or Weibull boxes.

Covariates can depend on anything:

```r
h <- function(t, par, age, treatment) {
  par[1] * exp(par[2]*age + par[3]*treatment + par[4]*t)
}
```

And it integrates with the rest of the MLE stack. `flexhaz` works with `algebraic.mle` for parameter estimation and `likelihood.model` for likelihood contributions.

## Constraints

Your hazard function needs to satisfy two things:

1. **Non-negative**: `h(t, x) >= 0` for all t, x

2. **Eventual failure**: cumulative hazard goes to infinity as t goes to infinity

That is it. Those are the only requirements for a valid hazard function. The package handles deriving the survival function, density, CDF, and quantile function from the hazard you provide.

## Context

This generalizes my thesis work on masked failure data, where I used Weibull and exponential distributions. With `flexhaz`, you are not limited to parametric families. You specify the actual failure mechanism, and the math adapts.

**R package** – Works with `algebraic.mle` – [Documentation](/latex/flexhaz/) – [GitHub](https://github.com/queelius/flexhaz)
