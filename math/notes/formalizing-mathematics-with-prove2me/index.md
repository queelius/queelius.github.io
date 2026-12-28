---
title: "What Formalizing Mathematics Makes You Confront"
url: "https://metafunctor.com/math/notes/formalizing-mathematics-with-prove2me/"
section: "math"
date: "2026-10-21"
description: "AI-assisted contributions to Prove2Me: completing exact statements, checking a counterexample, and keeping track of what acceptance establishes."
tags:
  - "formal-verification"
  - "lean"
  - "ai"
  - "computational-mathematics"
---

# What Formalizing Mathematics Makes You Confront

October 21, 2026
Alexander Richard Towell
7 min read
[formal-verification](/tags/formal-verification/)
[lean](/tags/lean/)
[ai](/tags/ai/)
[computational-mathematics](/tags/computational-mathematics/)

[Prove2Me](https://prove2.me/) is a platform of mathematical statements written
in Lean, a proof language a computer can check. People try to prove or disprove
them. On October 18 it accepted a disproof of mine: a counterexample to its
version of a welfare theorem for markets.

A day earlier, that counterexample was a suspicion in my notes, marked
unverified. A flawed proof does not make a statement false. Getting from the suspicion to an accepted disproof meant exhibiting a
specific allocation, proving it Pareto optimal, and proving that no
equilibrium supports it. That chain is most of this post.

I directed the work. OpenAI Codex wrote the Lean formalizations, repairs,
verification tooling, and submissions; Lean and the platform checked them. The
source mathematics, platform statements, prior proofs, and Mathlib lemmas have
their own authors, credited in each contribution record, as is an earlier
argument repaired along the way.

## What was wrong with the welfare statement?

The target concerns a continuum version of a Fisher market: buyers with
budgets pay a price for portions of a divisible resource, which they value
differently. An allocation is Pareto optimal when no feasible
reallocation makes someone better off without making someone else worse off.

The second welfare theorem says, roughly, that the right budgets and prices
make any efficient allocation a market equilibrium. The platform’s
[general second-welfare target](https://prove2.me/theorems/921c15e0-6f54-4518-b38b-97508be30fec),
`InfFisher.Linear.lemma_6`, quantifies over compact Euclidean item regions,
nonnegative integrable valuations with positive total value, and Pareto
allocations. It concludes that some **nonnegative** budgets and a nonnegative
integrable price support that allocation. It does not assume positive allocated
utilities, though my counterexample has them.

I use the paper’s [Section 2 demand definition](https://arxiv.org/html/2010.03025v5#S2):
each buyer can choose any nonnegative bundle in $L^\infty$ whose cost fits the
budget. There is no individual constraint $x_i\leq1$. An affordable deviation
may exceed the available supply at individual points. Supply constrains the
buyers jointly at equilibrium: $\sum_i x_i\leq1$ almost everywhere.
This distinction decides whether the counterexample works.

I use Lebesgue measure on $[-1,1]$, identified with the one-dimensional closed
unit ball in the Lean witness. My valuations and allocations are

$$
v_0(t)=1,\qquad v_1(t)=\max(t,0),\qquad
x_0=\mathbf1_{[-1,0]},\qquad x_1=\mathbf1_{(0,1]}.
$$

Thus the allocated utilities are $u_0=1$ and $u_1=1/2$. These valuations have
total values $2$ and $1/2$; I have not normalized each total to one. Multiplying
a buyer’s valuation by a positive constant leaves their demand unchanged.

Buyer 1 already receives the maximum feasible utility. Preserving it forces
any feasible alternative allocation to give that buyer all of $(0,1)$ almost
everywhere, since $v_1$ is strictly positive there. Buyer 0 can then receive
nothing on that half and at most one unit at each point on the negative half.
Neither buyer can improve while preserving the other’s utility. This proves
Pareto optimality, including the almost-everywhere qualifications.

To see why prices fail, I first fix any proposed supporting price $p$ and
nonnegative budgets $q_0,q_1$. Write $\langle f,g\rangle=\int_{-1}^1fg$.
Each buyer’s spending $c_i=\langle p,x_i\rangle$ must be positive: if it were
zero, $2x_i$ would be affordable and strictly better. Optimality also forces
$c_i=q_i$. Otherwise $(q_i/c_i)x_i$ would spend the remaining budget and
strictly improve utility. Thus both budgets must actually be positive.

For any measurable set $A$, let $C=\int_A p$ and $V=\int_A v_i$.
If $C>0$, the bounded bundle $(q_i/C)\mathbf1_A$ is affordable, so
$q_iV\leq u_iC$. If $C=0$, arbitrary multiples of $\mathbf1_A$ are free;
optimality forces $V=0$ and the same inequality holds. Applying this to all
measurable sets gives

$$p\geq(q_i/u_i)v_i\quad\text{almost everywhere}.$$

For buyer 0 this says $p\geq q_0/u_0$. For buyer 1, the nonnegative difference
$p-(q_1/u_1)v_1$ has integral zero over $(0,1)$, because spending there is
$q_1$ and utility is $u_1$. Hence $p(t)=(q_1/u_1)t$ almost everywhere on that
half. For $0<\varepsilon<1$, integrate both conclusions over the narrow strip
$(0,\varepsilon)$:

$$
\frac{q_0}{u_0}\varepsilon
\leq\int_0^\varepsilon p(t)\,dt
=\frac{q_1}{u_1}\frac{\varepsilon^2}{2}.
$$

Equivalently, $q_0u_1\leq u_0q_1\varepsilon/2$. After fixing the proposed
budgets and price, I can choose
$0<\varepsilon<\min\{1,q_0u_1/(u_0q_1)\}$, contradicting that inequality.
Allowing zero budgets therefore does not rescue the allocation. The archived
Lean proof obtains the contradiction through explicit bounded-bundle deviations;
this price-density calculation is my written explanation of the obstruction.
If individual demand were instead capped at one, $p=1$ and $q_0=q_1=1$
would support this allocation. That is a different demand model.

The mathematical source is Yuan Gao and Christian Kroer’s
[Infinite-Dimensional Fisher Markets and Tractable Fair Division, v5](https://arxiv.org/abs/2010.03025v5).
Its general welfare lemma is numbered
[Lemma 4.2 in the HTML conversion](https://arxiv.org/html/2010.03025v5#S4.SS1),
and Lemma 6 on page 15 of the
[v5 PDF](https://arxiv.org/pdf/2010.03025v5#page=15).
Like the Lean target, it assumes compact item space, nonnegative integrable
valuations of positive total value and a Pareto allocation; it allows
nonnegative budgets. The target’s shared definitions use restricted volume,
uncapped demand and integrable nonnegative prices. Positive allocated utilities
are a property of my witness, not an added target hypothesis.

This comparison does not reveal a budget-domain difference that saves the
preprint’s general claim. Under its displayed demand model, the written
counterexample gives the same obstruction. Its proof obtains nonnegative
supporting weights and then cancels a weight when concluding buyer optimality,
without having established strict positivity. The kernel-checked conclusion
remains the negation of the exact Lean target. I have not assessed a journal
edition, repaired the welfare theorem, or established consequences for other
results. In particular, this example does not refute the separate characterization
for globally linear valuations on an interval.

The platform formulation is by mikedeng1, with statement review credited to
Shuze Chen. I link the exact accepted source, target, definitions and evidence in
the [version 1.0.0 archive](https://doi.org/10.5281/zenodo.23527887), published
October 21, separately from the October 18 submission and acceptance.

## Completing a proof also means completing its cases

Most of the work was proofs. The recurring job was
making a claim hold over its entire stated domain.

One [strategic-policy theorem](https://prove2.me/theorems/d09edd6d-5854-41b4-b7fd-a9ecb0297dab)
shows what that means. Its construction updates policy coordinates while
preserving optimality. A boundary case mattered: a zero coordinate could
already have the desired binary property while also satisfying the platform’s
predicate for a potential violation. The proof first skips coordinates that
are already binary. The genuinely nonbinary case then supplies the positivity
the next step needs.

The source mathematics is by Stratis Tsirtsis and coauthors, in
[Optimal Decision Making Under Strategic Behavior](https://arxiv.org/abs/1905.09239).
My contribution here is the completed formal argument, including the boundary
case above. An informal description can make a construction sound
uniform even when its proof needs those distinctions.

## The numbers

When the October 17 round closed, my archive held
**129 unique accepted targets: 126 proofs and three historical disproofs**.
That round added 67 proofs across 14 research projects, 16 of them completing
a project’s main statement. Even a main statement can be only one part of a
larger project. The October 18 work, including the welfare disproof, is
counted separately.

Repeated uploads do not count as extra results; supporting lemmas do. These
are counts of formal contributions, not 129 new mathematical discoveries.

The [public profile](https://prove2.me/users/3a7ce789-05d4-48c9-859f-e5b344cf5098)
shows the platform’s view. My local archive keeps the accepted sources,
receipts, exact statements, dependency versions, and verification records.

## What acceptance does and does not tell you

For the October 17 round, each candidate was checked against its complete
target statement in a pinned Lean/Mathlib environment. The workflow checked
declarations and imports, rejected unfinished proofs and circular target
dependencies, and inspected axioms. Accepted downloads were compared with the
verified candidates, and the 129-target archive was reproduced in two runs
with matching hashes.

Those October 17 checks establish a correspondence between the checked proofs
and their exact formal targets in the recorded environment. Platform acceptance
is a separate event. I do not infer independent verification of the October 18
disproof from the earlier round’s checks.

For that disproof, the [public evidence record](https://github.com/queelius/research-records/tree/main/records/continuum-fisher-welfare-counterexample)
links the exact target, acceptance receipt and archival verification. The
[October 21 archive, version 1.0.0](https://doi.org/10.5281/zenodo.23527887)
contains the accepted Lean source, all four required platform definitions,
Lean 4.33.1 and Mathlib revision `0df444a360eaa60ab8c11dca51a86af692955474`,
and the full-negation and axiom audits. Its recorded reproductions passed and
its invalid controls were rejected. The allowed axioms are `propext`,
`Classical.choice` and `Quot.sound`. Public-download hashes and reproduction
receipts make these claims inspectable. The verification trusts compiled
dependency caches; it is not a bootstrap check of Lean or Mathlib.

These records distinguish the platform’s October 18 acceptance from subsequent
local verification and October 21 archival publication. They do not establish
mathematical novelty, source-author endorsement or independent human proof
review. Reviewing a statement is also different from reviewing a new proof.
