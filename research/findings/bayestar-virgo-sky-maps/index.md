---
title: "Rapid gravitational-wave sky maps widen when Virgo joins the network"
url: "https://metafunctor.com/research/findings/bayestar-virgo-sky-maps/"
section: "research"
date: "2026-12-01"
description: "When gravitational-wave detectors spot a candidate black hole or neutron star merger, the LIGO–Virgo–KAGRA network releases two main sky probability maps. A …"
---

# Rapid gravitational-wave sky maps widen when Virgo joins the network

[How this changed · Which edition did the article cite?](/dark-matter/which-edition/)

December 1, 2026

When gravitational-wave detectors spot a candidate black hole or neutron star merger, the LIGO–Virgo–KAGRA network releases two main sky probability maps. A fast tool called BAYESTAR builds an initial map from arrival times, amplitudes, and phases. Hours to days later, a full Bayesian pipeline called Bilby builds an updated map by modeling the complete gravitational waveform. Because BAYESTAR skips full waveform modeling, it intentionally smooths every fourth-run (O4) sky map with a fixed 0.83 likelihood-rescaling factor. I wanted to know whether that single factor behaves the same way when only the two LIGO detectors observe as when the European Virgo detector joins.

I explored 173 public, non-retracted merger candidates from the first two parts of O4 (O4a and O4b), froze the analysis code and three pass criteria locally, and then tested them on 63 untouched candidates from the final segment (O4c). In O4c, **40 of 41 matched three-detector candidates (97.6%)** had larger BAYESTAR 90% credible sky areas than Bilby, with a median paired ratio of **1.53×** and group medians of 709 versus 370 deg² (Mann–Whitney *p* = 8.6 × 10⁻⁵ against 15 concurrent two-detector candidates, whose medians were 1,701 versus 1,547 deg²). BAYESTAR also shifted extra probability into Bilby’s low-density sky tails (*p* = 0.0009), and every one of the 24 three-detector O4c candidates with a Bilby area under 500 deg² was wider in BAYESTAR.

[![Four-panel summary showing larger BAYESTAR-to-Bilby 90% sky-area ratios and higher tail spillage for three-detector H1,L1,V1 alerts than two-detector H1,L1 alerts in both O4a/O4b exploration and O4c holdout, opposite responses under posterior sharpening, and all 24 O4c three-detector alerts under 500 square degrees lying above parity.](/research/findings/bayestar-virgo-sky-maps/bayestar-virgo-o4.png)](bayestar-virgo-o4.png)

Top panels compare 90% sky-area log ratios and tail spillage across O4a/O4b (exploration) and O4c (holdout). Bottom panels show opposite responses to posterior sharpening in O4c and direct 90% area comparisons.

Raising published O4c BAYESTAR maps to a sharpening exponent tied to 1/0.83² improved agreement with Bilby on three-detector alerts while worsening agreement on concurrent two-detector alerts. Two limits bound the result. True sky positions are unknown for binary black hole candidates, so this measures disagreement between two public map products rather than true-source sky coverage. Because the analysis uses public sky maps rather than rerunning pipelines on raw detector strain, it also cannot cleanly separate the fixed 0.83 rescaling factor from Virgo-specific calibration or noise differences in O4.

[Read the preprint](https://zenodo.org/records/24710966/files/main.pdf) or [download the supplement, data tables, and reproducibility archive](https://doi.org/10.5281/zenodo.24710966). Antigravity/Gemini and OpenAI Codex provided substantial assistance with analysis scripts, independent code and manuscript audits, and prose editing.
