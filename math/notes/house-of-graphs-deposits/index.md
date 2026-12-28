---
title: "Extremal Graph Witnesses on the House of Graphs"
url: "https://metafunctor.com/math/notes/house-of-graphs-deposits/"
section: "math"
date: "2026-07-03"
description: "Four extremal graphs deposited to the House of Graphs: a minimum C6-saturated graph and three Zarankiewicz witnesses. Plus two new exact saturation values, verified and prepared for deposit."
tags:
  - "House of Graphs"
  - "extremal graph theory"
  - "graph saturation"
  - "Zarankiewicz problem"
  - "SAT solving"
  - "combinatorics"
---

# Extremal Graph Witnesses on the House of Graphs

July 3, 2026
Alex Towell
2 min read
[House of Graphs](/tags/house-of-graphs/)
[extremal graph theory](/tags/extremal-graph-theory/)
[graph saturation](/tags/graph-saturation/)
[Zarankiewicz problem](/tags/zarankiewicz-problem/)
[SAT solving](/tags/sat-solving/)
[combinatorics](/tags/combinatorics/)

I deposited four graphs to the House of Graphs: a minimum C6-saturated graph on 8
vertices, and three extremal bipartite graphs for the Zarankiewicz problem
z(m, n; 3, 4). They are live as entries
[#57145](https://houseofgraphs.org/graphs/57145),
[#56650](https://houseofgraphs.org/graphs/56650),
[#56651](https://houseofgraphs.org/graphs/56651), and
[#56652](https://houseofgraphs.org/graphs/56652).

Why bother? A saturation number or a Zarankiewicz number is a claim that some
graph exists, and the honest form of that claim is the graph itself. A paper can
report the number. The House of Graphs lets anyone fetch the witness, decode it,
and check it. The value stops being something you take on trust.

I found each witness by SAT solving or exhaustive enumeration, then re-verified
it from scratch against its own graph6 encoding before depositing it.

Two of the three Zarankiewicz witnesses need careful wording. The matrix
condition forbids a 3-by-4 all-ones submatrix (three rows, four columns), but
the House of Graphs stores graphs unlabeled and forgets which side was rows.
Those two graphs contain a K_{3,4} the other way around, so I describe them by
the matrix condition, not as “K_{3,4}-free”. Only the third,
z(9, 11; 3, 4) = 66, is genuinely K_{3,4}-free. An earlier description of mine
got this wrong; the public entries now carry the correction.

I also verified two new exact saturation values, sat(9, C6) = 12 and
sat(10, C6) = 13, each with both certificates. They continue the n+3 pattern of
the C6 chain (9, 10, 11, 12, 13 for n = 6 through 10). These two are verified
and ready to deposit, but not deposited yet.

The full write-up, with every witness and the certificates behind it, is at
[/research/hog/](/research/hog/). The backing computations are in the saturation
and Zarankiewicz papers (Zenodo
[10.5281/zenodo.19985046](https://doi.org/10.5281/zenodo.19985046) and
[10.5281/zenodo.19985042](https://doi.org/10.5281/zenodo.19985042)).
