---
title: "masked-series-companions"
url: "https://metafunctor.com/projects/masked-series-companions/"
section: "projects"
date: "2026-02-14"
description: "Companion research directions for masked series systems likelihood framework"
---

active
library

# masked-series-companions

Companion research directions for masked series systems likelihood framework

Started 2026
TeX

## Resources & Distribution

### Source Code

[GitHub Repository](https://github.com/queelius/masked-series-companions)

### Package Registries

# Companion Research Directions for Masked Series Systems

Research ideas, ablation studies, and companion paper drafts building on the
foundation paper:

> Towell, A. (2025). *Masked Causes of Failure in Series Systems: A Likelihood
> Framework.* [arXiv/Zenodo forthcoming]

## Ecosystem Map

```fallback
                    Foundation Paper
                  (distribution-agnostic
                   C1-C2-C3 likelihood)
                          |
          +-------+-------+-------+-------+
          |       |       |       |       |
        Expo    Weibull  Model  Ident.  Determ.
        Case    FIM      Select  & Info  Masking
        (done)  (draft)  (done)  Loss    (submitted)
                                (draft)
```

### Existing Papers/Repos

| Paper | Repo | Status |
| --- | --- | --- |
| Foundation (C1-C2-C3 framework) | `masked-causes-in-series-systems` | Draft complete |
| Exponential case (closed-form FIM) | `expo-masked-fim` | Draft complete |
| Model selection (LRT, nesting chain) | `masked-series-model-selection` | Paper + simulations; software folded into `maskedcauses` vignette |
| Master’s project (original Weibull treatment) | `reliability-estimation-in-series-systems` | Published |
| Relaxed C1/C2/C3 conditions | `mdrelax/paper` | Draft |

### R Package Stack

```fallback
flexhaz --> serieshaz --> maskedhaz
                              |
                        maskedcauses       mdrelax
```

For the full ecosystem map (all papers, packages, dependencies, and local
paths), see [ECOSYSTEM.md](https://github.com/queelius/masked-series-companions/blob/main/ECOSYSTEM.md).

## Research Directions in This Repo

Each directory contains a research brief, literature notes, and (eventually)
draft content.

| Directory | Working Title | Novelty | Effort |
| --- | --- | --- | --- |
| `weibull-masked-fim/` | Closed-Form FIM for Weibull Series with Masked Failure Causes | Medium | High |
| `deterministic-masking/` | Information Recovery under Deterministic Masking | — | — |

## How to Use This Repo

1. Each research direction has a `brief.md` with the core idea, scope, and open questions

2. As ideas mature, they get promoted to their own paper repo

3. Cross-reference the foundation paper’s theorems and notation throughout
