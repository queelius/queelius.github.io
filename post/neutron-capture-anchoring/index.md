---
title: "Do Physicists Anchor? Ninety Years of Neutron Capture Measurements"
url: "https://metafunctor.com/post/neutron-capture-anchoring/"
section: "post"
date: "2026-10-21"
description: "Do new nuclear measurements drift toward the earlier consensus? In 90 years of thermal neutron capture data, no. The uncertainties are another story."
tags:
  - "metascience"
  - "nuclear-data"
  - "measurement-uncertainty"
  - "negative-results"
---

# Do Physicists Anchor? Ninety Years of Neutron Capture Measurements

October 21, 2026
Alexander Richard Towell
5 min read
[metascience](https://metafunctor.com/tags/metascience/)
[nuclear-data](https://metafunctor.com/tags/nuclear-data/)
[measurement-uncertainty](https://metafunctor.com/tags/measurement-uncertainty/)
[negative-results](https://metafunctor.com/tags/negative-results/)

When a lab measures something that has been measured before, it knows the
earlier answer. Henrion and Fischhoff worried in 1986 that this knowledge
leaks into the result. A value far from the accepted one gets rechecked until
it moves. A value close to it gets published. If that happens, the historical
record looks more settled than the physics is.

They called this anchoring, or the bandwagon effect. They argued it was
plausible but never tested it, and I couldn’t find anyone who has tested it on
nuclear cross sections. So I tried. The answer is no.

## What anchoring would look like

Take the measurements \(x_1, x_2, \ldots\) of one quantity in publication
order, each with its stated uncertainty \(\sigma_i\). For each one, compute
two normalized residuals:

- \(z_{\text{past}}\): its distance from the inverse-variance mean of the
measurements that came *before* it;

- \(z_{\text{future}}\): its distance from the mean of the ones that came
*after* it.

If labs anchor, each new value gets pulled toward the earlier mean, so
\(|z_{\text{past}}|\) should come out smaller than \(|z_{\text{future}}|\).
Without anchoring, neither should win. Errors that get corrected over time
push the other way: the early values are wrong and the later ones agree with
each other, so \(|z_{\text{past}}|\) is the *larger* one.

That is the whole test. It needs no outside truth, only the order.

## The data

[EXFORTABLES](https://github.com/arjankoning1/exfortables) repackages the
IAEA’s EXFOR database of nuclear reaction measurements as one file per
measurement, with authors, year and uncertainty. I used three quantities that
labs have measured over and over since the 1930s:

- thermal neutron capture cross sections at 0.0253 eV,

- Maxwellian-averaged thermal values,

- capture resonance integrals.

Most of the work was cleaning, and the cleaning mattered more than the
statistics:

- **Compilations filed as measurements.** EXFOR keeps evaluated compilations
(Heft 1978, Van der Linden 1972/74, De Corte 1988) right next to real
measurements. With them left in, resonance integrals appeared to jump by
45 to 115% after 2000. With them removed, the jump was gone. The biggest
“effect” in the raw data was a filing convention.

- **Repeat publications.** When the same group published the same number
more than once, I kept one copy.

That left 39 quantities with at least five independent measurements, 263
values in all. I set aside the other half of the nuclides, chosen by a hash,
and have not looked at them.

## No anchoring

![Left: tail distribution of normalized residuals by era against a standard normal. Right: residual against earlier measurements versus residual against later measurements; anchoring would put points below the diagonal.](/post/neutron-capture-anchoring/residuals.png)

The right panel is the test. Anchoring would push points below the diagonal.
If anything, they sit above it:

- median \(|z_{\text{past}}| = 1.36\) against median
\(|z_{\text{future}}| = 1.09\);

- the lag-one autocorrelation of standardized residuals is 0.002
(permutation p = 0.49).

To check that the test could see anchoring at all, I simulated a 20% pull
toward the running mean. It produces a clearly smaller \(|z_{\text{past}}|\)
than the data show, so a pull that size is unlikely. One caveat: that
simulation uses a spread fitted to the same data, so treat the power claim as
rough.

The direction the data do lean, toward later agreement, has a boring
explanation. Early resonance integrals had real systematic problems: thick
samples that shielded themselves, different cadmium cut-off conventions, old
monitor values. Later work fixed them. That is correction, not a bandwagon.

## The uncertainties are another story

The left panel shows how far each measurement sits from the consensus of the
others, in units of its own stated uncertainty. If the uncertainties were
honest, the curves would follow the dashed normal. They don’t, in any decade:

|  | observed | if uncertainties were honest |
| --- | --- | --- |
| Birge ratio, median | 2.37 | about 1 |
| measurements more than 3σ out | 11 to 38% per decade | 0.27% |

It doesn’t get better with time, either. The 2010s are among the worst.

This part is **not new**. Bailey (2017, *Royal Society Open Science*) found
the same heavy tails across physics, using nuclear decay data rather than
cross sections, and Capote and colleagues (2020) catalogued the unrecognized
uncertainties in nuclear data. Thermal capture behaves the same way. If you
use these numbers, treat a quoted uncertainty as a lower bound, low by a
factor of two or so.

## What this is and isn’t

This is a negative result on one corpus. Even with the held-out half there are
only about eighty quantities, so this test can’t get much sharper. A stronger
version would compare each measurement against the *evaluated* value in use
when it was published (the ENDF/B editions, the Mughabghab atlas) instead of
the running mean. That needs the full EXFOR entries and is a bigger job.

This came out of a project where I point AI agents (Claude, here) at public
scientific archives and look for questions nobody has checked. The agent
proposed the test, searched the literature, cleaned the data and ran the
analysis. I steer the project and read the results before anything gets
posted. Most first passes end like this one: already known, null, or too
small to tell. I’d rather write those up than let them disappear.

**References**

- Henrion, M. and Fischhoff, B. (1986). Assessing uncertainty in physical
constants. *American Journal of Physics* 54, 791.

- Bailey, D. C. (2017). Not normal: the uncertainties of scientific
measurements. *Royal Society Open Science* 4, 160600.
[doi:10.1098/rsos.160600](https://doi.org/10.1098/rsos.160600)

- Capote, R. et al. (2020). Unrecognized sources of uncertainties (USU) in
experimental nuclear data. *Nuclear Data Sheets* 163, 191.
[doi:10.1016/j.nds.2019.12.004](https://doi.org/10.1016/j.nds.2019.12.004)

- Koning, A. EXFORTABLES, commit `8e2c4e9`.
[https://github.com/arjankoning1/exfortables](https://github.com/arjankoning1/exfortables)
