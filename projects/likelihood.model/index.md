---
title: "likelihood.model"
url: "https://metafunctor.com/projects/likelihood.model/"
section: "projects"
date: "2023-06-03"
description: "Likelihood model framework"
---

active
library

# likelihood.model

Likelihood model framework

Started 2023
R

## Resources & Distribution

### Source Code

[GitHub Repository](https://github.com/queelius/likelihood.model)
[GitHub Pages](https://queelius.github.io/likelihood.model/)

### Package Registries

### Publications

#### Likelihood Model

(2020)

[PDF](/papers/likelihood.model/)
2
Stars

# Likelihood model

# R package: `likelihood.model`

The R package `likelihood.model` is designed for specifying and using
likelihood models for statistical inference.

The basic likelihood model is a concept that, in order for your object
to satisfy, must implement a number of generic functions/methods. The
package provides a class, `likelihood_contr_model`, which implements
these functions and serves as a flexible framework for specifying
likelihood models based on the idea of independent likelihood
contributions for different types of observations, e.g., right-censored
versus exact observations.

The package is designed to be used with the
[`algebraic.mle`](https://github.com/queelius/algebraic.mle) package,
which provides a framework for performing maximum likelihood estimation
(MLE).

## Installation

You can install the development version of `likelihood.model` from
[GitHub](https://github.com/queelius/likelihood.model) with:

```r
if (!require(devtools)) {
    install.packages("devtools")
}
devtools::install_github("queelius/likelihood.model")
```

See the [package website](https://queelius.github.io/likelihood.model/)
for more information.

## Related Resources

Explore related blog posts, projects, and publications

### Blog Posts

[likelihood.model: A Composable Likelihood Framework in R](/post/2024-05-30-likelihood.model/)
[Series Systems with Masked Component Failure Data](/post/2026-02-05-likelihood-model-series-md/)
[Composing Likelihoods Across an R Reliability Stack](/post/composing-likelihoods-r-reliability-stack/)
[Reliability Estimation in Series Systems](/post/2024-06-15-reliability-estimation-in-series-systems/)

### Related Projects

[algebraic.mle](https://metafunctor.com/projects/algebraic.mle/)
[wei.series.md.c1.c2.c3](https://metafunctor.com/projects/wei.series.md.c1.c2.c3/)

### Publications

#### Likelihood Model

(2020)

[PDF](/papers/likelihood.model/)
