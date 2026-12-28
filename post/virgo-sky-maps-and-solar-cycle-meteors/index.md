---
title: "Virgo Sky Areas in O4 and Solar-Cycle Meteor Heights"
url: "https://metafunctor.com/post/virgo-sky-maps-and-solar-cycle-meteors/"
section: "post"
date: "2026-12-06"
description: "Two observational audits of public astronomical archives: why adding Virgo inflates BAYESTAR sky areas relative to Bilby in O4, and how camera drift hides solar-cycle expansion in sporadic video meteors."
tags:
  - "gravitational-waves"
  - "astronomy"
  - "meteors"
  - "observational-studies"
  - "holdout-validation"
  - "reproducible-research"
---

# Virgo Sky Areas in O4 and Solar-Cycle Meteor Heights

December 6, 2026
Alexander Richard Towell
6 min read
[gravitational-waves](https://metafunctor.com/tags/gravitational-waves/)
[astronomy](https://metafunctor.com/tags/astronomy/)
[meteors](https://metafunctor.com/tags/meteors/)
[observational-studies](https://metafunctor.com/tags/observational-studies/)
[holdout-validation](https://metafunctor.com/tags/holdout-validation/)
[reproducible-research](https://metafunctor.com/tags/reproducible-research/)

Observational archives have a reliable way of fooling you when the instruments themselves change over time. If you pool data across different detector networks or drifting cameras, the composition shift can swamp the physical signal or flip its sign entirely.

I recently archived two empirical audits built around public astronomical datasets, using frozen holdout splits and independent replications to keep the analyses honest. The first compares low-latency and full-inference gravitational-wave sky maps in LIGO-Virgo-KAGRA (LVK) Observing Run O4. The second measures how the 11-year solar cycle shifts the ablation heights of sporadic video meteors across two independent camera networks. Both preprints are public on Zenodo with full reproduction archives, and neither has undergone external peer review yet.

## BAYESTAR and Bilby sky areas with and without Virgo in O4

When LVK detects a compact binary merger candidate, astronomers get two public sky maps on GraceDB: a rapid low-latency localization from `BAYESTAR` (Singer and Price 2016) and a slower full Bayesian parameter-estimation map from `Bilby` (Ashton et al. 2019). Intuition says adding a third detector, Virgo (`V1`), should tighten the sky localization. It usually does in absolute terms, yet comparing the two pipelines event by event reveals a systematic divergence.

Across 236 public, non-retracted compact binary merger candidates with paired `BAYESTAR` and `Bilby` maps in O4 (`O4a`, `O4b`, and a locally prespecified untouched holdout `O4c`), `BAYESTAR` closely matches `Bilby` when only the two LIGO interferometers (`H1,L1`) observe. When Virgo participates (`H1,L1,V1` listed in both map headers), `BAYESTAR` systematically reports larger 90% credible sky areas and shifts probability mass into `Bilby`’s low-density tails.

On the untouched `O4c` holdout sample:

- **40 of 41** matched `H1,L1,V1` candidates (97.6%) have larger `BAYESTAR` 90% areas than `Bilby`.

- The median event-by-event 90% area ratio is **1.53x** (group medians $709$ vs. $370\;\mathrm{deg}^2$), compared to **1.11x** across 15 concurrent `H1,L1` pairs (one-sided Mann-Whitney $p = 8.6 \times 10^{-5}$ on log ratios).

- Tail spillage is higher with Virgo as well ($0.651$ vs. $0.580$, $p = 0.0009$).

- All 24 `H1,L1,V1` candidates with `Bilby` 90% area below $500\;\mathrm{deg}^2$ have larger `BAYESTAR` areas.

- Restricting `O4c` to online `Bilby` maps alone preserves the result (37 vs. 14 events, median ratios 1.64 vs. 1.16, $p = 9.0 \times 10^{-5}$).

Why does this happen? One candidate mechanism is `BAYESTAR`’s fixed 0.83 likelihood rescaling factor. A posterior-sharpening sensitivity check tied to that 0.83 factor improves three-detector agreement with `Bilby` while making two-detector agreement worse. That tension is informative, though it is not a proof of root cause.

The crucial statistical distinction here is that **credible area is not calibration or reliability**. This study compares two public sky-map products against each other; it does not know the true sky coordinates of these binary black holes, so it cannot measure true-source frequentist sky coverage. A larger `BAYESTAR` area could reflect conservative `BAYESTAR` broadening, tighter `Bilby` assumptions, Virgo-specific noise or calibration differences in O4, or a combination of all three. Several other limits are spelled out in the archive:

- Because the study does not rerun low-latency pipelines on raw detector strain, it cannot cleanly isolate the 0.83 rescaling factor from O4 Virgo noise or calibration (v1.1.0 also added a sensitivity check around the `S240925n` Hanford calibration issue).

- Exponentiating a marginalized 2D sky posterior is a sharpening sensitivity check, not an exact inversion of `BAYESTAR`’s internal likelihood scaling.

- Conditioning on `Bilby` area below $500\;\mathrm{deg}^2$ conditions on the denominator of the ratio and is reported descriptively.

The dataset and code (unit-tested pure-integer HEALPix/FITS routines plus a 160,000-trial simulation replay) were first disclosed on Zenodo on December 1, 2026 (`10.5281/zenodo.24710966`), revised in v1.1.0 on December 3 (`10.5281/zenodo.24768770`), and updated in v1.2.0 on December 6 ([10.5281/zenodo.24882997](https://doi.org/10.5281/zenodo.24882997), concept DOI [10.5281/zenodo.24710965](https://doi.org/10.5281/zenodo.24710965)). A revised note (`AAS84464R1`) is under moderation at *Research Notes of the AAS*. All input alerts come from LVK/IGWN GraceDB under CC BY 4.0, with predecessor credit to Singer and Price (2016), Ashton et al. (2019), Duverne et al. (2024), and GWTC-4.0 (Abac et al. 2025).

## Solar-cycle height variations of sporadic video meteors

A similar instrumental trap shows up in meteor astronomy. When solar activity increases, higher extreme-ultraviolet radiation (tracked by the 10.7 cm solar radio flux, $F_{10.7}$) heats and expands the upper atmosphere. A meteoroid ablating at a fixed atmospheric density should therefore begin, peak, and end higher up during solar maximum. Shiba (2023, *WGN* 51, 93-105) documented this across five meteor showers in the SonotaCo Network.

Does the same effect appear in sporadic meteors across Solar Cycle 25? I analyzed **2,085,512** clean sporadic trajectories from the Global Meteor Network (GMN, 2019 to 2026; Vida et al. 2021, CC BY 4.0) paired with NASA/GSFC OMNI2 $F_{10.7}$ indices.

The trap is camera sensitivity drift. Within-camera drift in GMN runs roughly $-0.12\;\mathrm{km/yr}$ in begin height and $+0.07\;\mathrm{km/yr}$ in end height. If you run a naive network-wide regression across years while the camera network grows and shifts, that drift flips the estimated solar-cycle slope to the wrong sign.

Once you control for exact station sets using month-matched chains, the atmospheric signal comes through cleanly:

- Peak height slope: $+0.28 \pm 0.06\;\mathrm{km}$ per $100\;\mathrm{sfu}$.

- Begin height slope: $+0.13 \pm 0.06\;\mathrm{km}$ per $100\;\mathrm{sfu}$.

- End height slope: $+0.23 \pm 0.06\;\mathrm{km}$ per $100\;\mathrm{sfu}$.

- Fast sporadics ($V_g \ge 55\;\mathrm{km/s}$): slope steepens to $+0.40 \pm 0.08\;\mathrm{km}$ per $100\;\mathrm{sfu}$, and heights reverse downward as Cycle 25 declined in 2025-2026.

To test whether this survived outside GMN and outside Cycle 25, I ran a frozen independent replication on **129,897** clean sporadics across 126 months of the Japanese SonotaCo Network (2007 to 2020, Solar Cycle 24, datasets SNM2007B through SNM2020A; raw bulk catalogs are not redistributed, and observer credits are preserved in `sonotaco_observers.txt`). Both prespecified tests passed: fast begin height sloped $+0.39 \pm 0.20\;\mathrm{km}$ per $100\;\mathrm{sfu}$ (one-sided $p = 0.025$, placebo-calibrated $\approx 0.09$), and slow $V_g \ge 55$ begin height sloped $+0.56 \pm 0.18\;\mathrm{km}$ per $100\;\mathrm{sfu}$ (0 of 120 placebos exceeded it).

A 2,000-replicate simulation keeps the strength of the evidence in perspective: any single meteor network has modest statistical power here (48.9% power at a true slope of $+0.3\;\mathrm{km}$ per $100\;\mathrm{sfu}$, with a 7.5% false-pass rate at zero). Seeing consistent sign and magnitude across two independent camera networks and two consecutive solar cycles is what makes the estimate credible. The preprint, figures, observer roster, and reproducibility package were archived on December 6, 2026 at concept DOI [10.5281/zenodo.24890128](https://doi.org/10.5281/zenodo.24890128) (v1.0.0: `10.5281/zenodo.24890129`).

## The same pattern elsewhere

I applied the same held-out design to one non-astronomy dataset during the same week: measuring hybrid open-access adoption after the NIH ended its publication embargo (first disclosed December 1, updated in v1.1.0 on December 6 at concept DOI [10.5281/zenodo.24706756](https://doi.org/10.5281/zenodo.24706756), v1.1.0 `10.5281/zenodo.24890134`). Across 75 held-out subscription journals from five large publishers, the hybrid open-access gap for US-affiliated NIH-tagged articles widened by 13.92 percentage points in July-December 2025 relative to 2023-2024 (with a 13.78-point adjusted Crossref licensing shift across 73 eligible journals). There too, the bounds on what the data say matter as much as the point estimate: bibliographic funding and license markers are observable, whereas actual APC invoices and acceptance dates are not.

*All three archives are indexed in [`queelius/research-records`](https://github.com/queelius/research-records). Substantial AI assistance (Antigravity/Gemini, OpenAI Codex, and Claude on the meteor study) was used for analysis code, independent code and manuscript audits, and editing under my direction and verification. None of these preprints is externally peer-reviewed.*
