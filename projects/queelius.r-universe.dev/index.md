---
title: "queelius.r-universe.dev"
url: "https://metafunctor.com/projects/queelius.r-universe.dev/"
section: "projects"
date: "2026-02-01"
description: "R-universe package registry for queelius"
---

active
library

# queelius.r-universe.dev

R-universe package registry for queelius

Started 2026

## Resources & Distribution

### Source Code

[GitHub Repository](https://github.com/queelius/queelius.r-universe.dev)

### Package Registries

# queelius R-universe

[![:registry status](https://queelius.r-universe.dev/badges/:registry)](https://queelius.r-universe.dev/)

This is the package registry for [queelius.r-universe.dev](https://queelius.r-universe.dev/). It defines which R packages are built and distributed as binaries through R-universe.

## Packages

| Package | Description |
| --- | --- |
| femtograd | Automatic differentiation |
| algebraic.mle | Algebraic maximum likelihood estimation |
| algebraic.dist | Algebraic distributions |
| hypothesize | Hypothesis testing |
| likelihood.model | Likelihood models |
| compositional.mle | Compositional MLE |
| nabla | Nabla operator |
| likelihood.model.series.md | Likelihood models for masked series data |

## Installation

To install packages from this universe, add the repository to your R options:

```r
options(repos = c(
  queelius = "https://queelius.r-universe.dev",
  CRAN = "https://cloud.r-project.org"
))
```

Then install any package normally:

```r
install.packages("algebraic.mle")
```

## Adding a package

Edit `packages.json` and add an entry:

```json
{
  "package": "my-package",
  "url": "https://github.com/queelius/my-package"
}
```
