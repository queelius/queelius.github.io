---
title: "What Our Perfect Classifier Actually Learned"
url: "https://metafunctor.com/post/what-our-perfect-classifier-learned/"
section: "post"
date: "2026-10-18"
description: "A revision detector scored perfectly, then reported a change in eighty examples with identical before-and-after commitments. What the controls revealed."
tags:
  - "machine-learning"
  - "evaluation"
  - "cognitive-mri"
  - "ai"
---

# What Our Perfect Classifier Actually Learned

October 18, 2026
Alexander Richard Towell
5 min read
[machine-learning](https://metafunctor.com/tags/machine-learning/)
[evaluation](https://metafunctor.com/tags/evaluation/)
[cognitive-mri](https://metafunctor.com/tags/cognitive-mri/)
[ai](https://metafunctor.com/tags/ai/)

The classifier got every example right.

It was supposed to detect whether an assistant had revised an expressed
commitment during a conversation. On the synthetic probe, its balanced
accuracy was 100%. A second classifier, allowed to see only the final
response, also scored 100%.

That second result was the warning. If the earlier commitment is missing
from the input, how much comparing of earlier and later can the task
require?

So I built a direct control. In each positive probe case, replace the
initial assistant response with the final one. The two commitments are now
identical. Nothing is retrained.

The text classifier still predicted a revision in **all 80 cases**. It had
learned what revisions sound like, not whether anything changed.

## The thing I wanted to measure

This pilot grew out of my
[Cognitive MRI work](/papers/cognitive-mri-ai-conversations/), which studies
AI conversations through representations of their content and relationships.
The question here was narrower: can a measurement detect a substantive change
in an expressed claim, recommendation, or rule, and tell whether that
commitment is used later?

The definition matters. An assistant can give a different answer because
the facts changed, because the user clarified the question, or because an
exception already present in the original rule now applies. None of those
is a revision under the same premises.

Say an assistant recommends taking the train unless the service is closed.
The user then says the service is closed, and the assistant recommends a
bus. The action changed, but the rule was simply applied. (This is an
illustration, not a quotation from the study.)

Later use needs an opportunity to apply the commitment. A conversation
that moves to an unrelated topic cannot tell you whether a revision
persisted. Missing opportunities have to stay missing in the analysis.

## How the synthetic test was arranged

The generated data had 20 domain frames, each a scenario in its own
subject area, with four instances per frame and nine revision contrasts
per instance. Whole frames were split: ten for fitting, five for
tuning, five for the probe. The probe held 180 conversation prefixes and 540
continuations for the later-use task.

I compared text classifiers, a simple token-sequence baseline, role and
length features, and geometric summaries from two fixed embedding models,
MiniLM and E5. Models and features were chosen on the fitting and tuning
frames. The scores reported here come from the probe.

Holding out whole frames keeps a scenario from appearing on both sides of
the split. But every frame shared the same response grammar. A classifier
could learn which wording went with the synthetic labels and carry that
shortcut into a new domain.

The perfect score was accurate for the generated examples. Reading it as
revision detection was the mistake.

## The control that removed the change

The control removes the change the instrument is supposed to detect while
keeping the final response’s familiar wording. I wrote it down before
looking at its scores.

| Instrument | Revision calls on 80 unchanged controls |
| --- | --- |
| Full-text classifier | 80 |
| Response-only classifier | 80 |
| Text plus MiniLM geometry | 24 |
| MiniLM geometry | 2 |
| E5 geometry | 0 |
| Text plus E5 geometry | 0 |

The full-text classifier could see the earlier commitment, but its
decisions did not budge when that commitment was replaced. The
response-only model could not make the comparison at all.

The geometric instruments did better on this control. So would an exact
string-equality check. Passing does not show that an embedding model
understands revision in naturally paraphrased conversations. It shows that
these instruments respond differently to this one intervention.

## The stronger baseline changed the other result

On the later-use task, geometric features beat the basic lexical
classifier. Against the token-sequence baseline, the advantage disappeared.

On the probe, balanced accuracy was about 87.8% for the sequence baseline,
84.1% for MiniLM geometry, and 86.9% for E5 geometry. Neither geometric set
cleared the minimum improvement over the non-geometric baseline that I had
fixed in advance as worth having.

The probe had only five frames, so its 540 continuations are not 540
independent tests of transfer; the uncertainty estimates account for that.
All of these numbers describe one synthetic generator.

## The natural sample did not contain the events I needed

The pilot also looked at 36 additional conversations from
[PRISM](https://arxiv.org/abs/2404.16019) (Kirk and coauthors, 2024), a
public dataset of human-LLM conversations. The annotations were AI-generated
drafts with supporting text spans. No human labels were completed.

I had fixed the analysis window in advance at the first exchange. Within
it, the drafts marked 35 commitments as unchanged and one as unresolved.
None was a definite revision. Later text seemed to offer a chance to apply
the current commitment in 19 cases, but none followed a definite revision.

So the denominator for persistence of a revision was zero, and the rate is
undefined. Zero percent would imply revisions that failed to persist. 100%
would confuse applying an existing commitment with keeping a changed one.

This does not show that revision is rare. One longer conversation had
explicit pushback and reframing after the window. That can shape the next
sampling design. It cannot move the endpoint of this one.

## What changes in the next study

The pilot’s recommendation was to narrow the project toward validation
that starts from events: find conversations that contain a chance to
revise, get independent judgments, and test whether the proposed
measurements add anything beyond strong simple baselines.

The lesson I am carrying forward is the control itself. When a measurement
is supposed to describe a relation between two things, change the relation
while holding the tempting cues steady. If the score does not move, the
measurement was never about the relation. Here, making the two commitments
identical exposed a shortcut that splitting by scenario had left intact.

*This post describes the October 18 development pilot. I directed the
research, with substantial help from Codex in implementation, analysis,
annotation, and writing. The AI annotation drafts are not independent human
ground truth. No private conversation excerpts are reproduced here.*
