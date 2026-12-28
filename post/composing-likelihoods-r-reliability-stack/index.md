---
title: "Composing Likelihoods Across an R Reliability Stack"
url: "https://metafunctor.com/post/composing-likelihoods-r-reliability-stack/"
section: "post"
date: "2026-11-02"
description: "Hazard functions, additive log-likelihood monoids, nested dual derivatives, and the late-October correctness pass across eight R reliability packages."
tags:
  - "r"
  - "reliability-theory"
  - "maximum-likelihood"
  - "automatic-differentiation"
  - "survival-analysis"
  - "algebra"
---

# Composing Likelihoods Across an R Reliability Stack

November 2, 2026
Alexander Richard Towell
6 min read
[r](https://metafunctor.com/tags/r/)
[reliability-theory](https://metafunctor.com/tags/reliability-theory/)
[maximum-likelihood](https://metafunctor.com/tags/maximum-likelihood/)
[automatic-differentiation](https://metafunctor.com/tags/automatic-differentiation/)
[survival-analysis](https://metafunctor.com/tags/survival-analysis/)
[algebra](https://metafunctor.com/tags/algebra/)

Most statistical software in R bundles each model as a single verb: pick a family, pass a formula, read a summary table. That breaks down in reliability engineering, where one dataset mixes exact failure times, right-censored survivors, left-censored inspections, and components wired into a $k$-out-of-$n$ system.

When I split my reliability code into small packages, I organized the stack around the underlying mathematical objects instead of individual models. Three algebraic structures do the real work.

## Three structures underneath the stack

First, a continuous lifetime distribution on $[0, \infty)$ is determined by its hazard function $h(t; \theta) \ge 0$. From $h$, the cumulative hazard $H(t; \theta) = \int_0^t h(u; \theta)\,du$, survival function $S(t; \theta) = \exp(-H(t; \theta))$, and density $f(t; \theta) = h(t; \theta) S(t; \theta)$ all follow. Specifying a distribution by $h$ lets you write a bathtub or piecewise wear-out curve once and derive survival, quantiles, sampling, and log-likelihoods automatically.

Second, log-likelihoods for independent observations form a commutative monoid under addition, with identity $0$. An exact failure contributes $\log f(t_i; \theta)$, a right-censored survivor contributes $\log S(c_i; \theta)$, a left-censored failure contributes $\log(1 - S(c_i; \theta))$, and a bin of count $n_j$ contributes $n_j$ times its interval term. Changing the observation scheme changes only the per-row map into the monoid; the parameter vector $\theta$ and downstream inference stay fixed.

Third, differentiation and asymptotic estimation each close under composition. An operator $D$ mapping $f: \mathbb{R}^p \to \mathbb{R}$ to another differentiable function yields gradients as $D(f)$, Hessians as $D(D(f))$, and third-order skewness tensors as $D(D(D(f)))$, without tuning finite-difference steps. Downstream, regular MLEs carry a point estimate $\hat{\theta}$ and asymptotic covariance given by inverse Fisher information, so estimators themselves can be stacked across experiments, pooled by precision, or transformed by the delta method.

## How the eight packages line up

Those seams map onto eight public R packages built on [queelius.r-universe.dev](https://queelius.r-universe.dev), with most core layers also on CRAN:

- **[flexhaz](https://github.com/queelius/flexhaz)** defines dynamic failure rate distributions (`dfr_dist`) from any hazard function $h(t, \theta)$, plus built-in prototypes (`dfr_exponential()`, `dfr_weibull()`, `dfr_gompertz()`, `dfr_loglogistic()`) carrying family-specific S3 subclasses.

- **[dist.structure](https://github.com/queelius/dist.structure)** lifts `algebraic.dist` distributions through coherent system topologies (series, parallel, $k$-out-of-$n$, bridge, or custom minimal path sets), so every system is itself a `dist`.

- **[likelihood.model](https://github.com/queelius/likelihood.model)** provides Fisherian inference: log-likelihood, score, Hessian, Fisher information, likelihood ratio tests, and profile intervals.

- **[likelihood.contr](https://github.com/queelius/likelihood.contr)** implements the observation-type monoid via `contr_fn()`, `contr_name()`, `contr_freq()`, and `likelihood_contr()`.

- **[nabla](https://github.com/queelius/nabla)** implements `D` in pure R via nested dual numbers (`dualr`, equivalent to nested truncated Taylor jets) for small statistical models where exact higher derivatives matter.

- **[compositional.mle](https://github.com/queelius/compositional.mle)** treats optimizers as first-class functions returning `solver_result`, composed via `chain()` (`%>>%`), `race()`, and `with_restarts()`.

- **[algebraic.mle](https://github.com/queelius/algebraic.mle)** defines the estimator algebra (`joint()`, `combine()`, `rmap()`, `confint()`, `pred()`), propagating covariance automatically.

- **[kofn](https://github.com/queelius/kofn)** estimates component lifetimes from $k$-out-of-$n$ system failures (1 exact failure, $k - 1$ left-censored, $m - k$ right-censored). In 0.4.0, `kofn()` replaced string family names with `flexhaz` `dfr_dist` prototypes so dispatch lives in S3 classes instead of a lookup table.

```r
library(likelihood.contr)
library(likelihood.model)

model <- likelihood_contr(
  obs_type = "status",
  exact = contr_name("weibull", "exact", ob_col = "t"),
  right = contr_name("weibull", "right", ob_col = "t")
)
```

Splitting the stack this way keeps each repository small enough to reason about. The downside is that bugs hide right at the seams between packages, especially in silent coercions and boundary values.

## What the late-October maintenance pass fixed

On October 28, I ran a coordinated audit and R-devel release check across all eight repositories. None of the commits added flashy features. Almost every one of them closed a silent correctness bug that only showed up once you pushed edge cases through the composition.

**Invalid survival rows in `flexhaz` 0.5.3.** Previously, if a data frame contained a missing or unrecognized censoring code, the log-likelihood silently dropped the row. That is the worst kind of statistical bug because the optimizer still converges and hands you plausible standard errors on a subset of your data. Likelihood, score, Hessian, and fitting methods now reject invalid censoring codes and non-numeric, negative, or non-finite observation times before inference starts.

**Zero powers and higher derivatives in `nabla` 0.7.2.** Nested dual arithmetic had a subtle failure at the origin: differentiating powers at zero past the polynomial degree produced `NaN`, and an early simplification dropped higher-order exponent derivatives whenever the first derivative vanished. Checking all nested dual components before simplifying fixed both, alongside `cummax()` and `cummin()` propagating the identity derivative on scalar duals and erroring cleanly on unsupported vector dual inputs.

**Profile likelihood domains in `likelihood.model` 1.0.2.** Profile likelihood intervals previously inferred positivity constraints for nuisance parameters from the sign of the fitted point estimate. If an unrestricted mean or slope happened to be estimated as positive, profiling quietly constrained it to be positive anyway. Parameter domains now belong to the model likelihood alone. When BFGS probes outside the domain, the shared nuisance optimizer falls back to a derivative-free solver, scales tolerances by parameter uncertainty for small parameter scales, and returns `NA` with a warning on failure instead of letting a finite penalty masquerade as a valid profile log-likelihood.

**Counted contributions in `likelihood.contr` 0.2.0.** Beyond rejecting duplicate contribution names and malformed observation callbacks, version 0.2.0 adds `contr_freq()` for counted independent observations and disjoint histogram bins, preserving analytical derivatives when available. I added a timeout-aware latency benchmarking vignette and demo to show why this matters: a timed-out request is right-censored evidence that latency exceeded the deadline, and dropping timeouts makes a slow service look fast.

**Failure handling in `compositional.mle` 2.0.1.** When a strategy inside `race()` or `with_restarts()` failed, result slots could collapse, dropping earlier successful restarts or raising an out-of-bounds subscript when every attempt failed. Failed solvers now keep their slots, original ordering is preserved in `race()`, and all-failure runs report the actual error.

**Parameter identity in `algebraic.mle` 2.0.3.** Precision-weighted pooling in `combine()` used to match parameters positionally even when estimates carried names. If two models reported `c(scale, shape)` and `c(shape, scale)`, `combine()` would happily pool scale with shape. Named estimates and their Fisher information matrices are now aligned by parameter name, and incompatible, duplicate, or partially named inputs are rejected. I also fixed `rmap()` so extra transformation arguments reach both the point estimate and the variance calculation under both delta and Monte Carlo methods.

**Lifetime support in `dist.structure` 0.5.1 and docs in `kofn` 0.4.0.** Closed-form exponential and Weibull systems in `dist.structure` now enforce non-negative lifetime support consistently with the Gamma and log-normal methods: survival is $1$ before $t = 0$, while CDF, density, and hazard are $0$. On `kofn`, the pass repaired stale quickstart constructors and the censoring explanation in the README to match the 0.4.0 prototype API.

## Limits that remain

Cleaning up edge cases does not remove the structural limits of these tools. `nabla` is pure R and evaluates nested dual structures whose size grows with dimension and derivative order; for ten parameters and a third-order tensor it is comfortable, while for a thousand parameters you want reverse-mode AD in compiled code. Profile likelihood in `likelihood.model` remains local optimization and still requires a feasible starting point. And for standard clinical survival regressions with covariates, established CRAN packages like `survival` and `flexsurv` are still the right default.

What this stack gives me is an honest playground where the mathematical contracts (hazard specification, additive likelihood contributions, exact small-model derivatives, and composable estimators) match the code boundaries. Keeping those boundaries strict is mostly unglamorous work, checking what happens at $t < 0$, $x = 0$, mismatched names, and failed restarts, which is why doing it across all eight packages in one pass was worth the time.
