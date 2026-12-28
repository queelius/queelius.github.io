---
title: "OEIS Extensions, Exact Enumeration, and Reproducible Witness Ledgers"
url: "https://metafunctor.com/math/notes/oeis-extensions-and-exact-enumeration/"
section: "math"
date: "2026-11-16"
description: "Cross-checking A316533(27) = 1 for Node-Kayles, proof-backed OEIS updates, and keeping a dual-checked witness ledger for House of Graphs."
tags:
  - "oeis"
  - "house-of-graphs"
  - "combinatorics"
  - "graph-theory"
  - "exact-enumeration"
  - "reproducibility"
---

# OEIS Extensions, Exact Enumeration, and Reproducible Witness Ledgers

November 16, 2026
Alexander Richard Towell
6 min read
[oeis](/tags/oeis/)
[house-of-graphs](/tags/house-of-graphs/)
[combinatorics](/tags/combinatorics/)
[graph-theory](/tags/graph-theory/)
[exact-enumeration](/tags/exact-enumeration/)
[reproducibility](/tags/reproducibility/)

Submitting a single integer to the OEIS or uploading a single `graph6` string to House of Graphs takes a few seconds. Making sure that number is not the product of a hash collision, a skipped branch, an off-by-one symmetry reduction, or an already-published value takes most of the actual work.

Over the last month, my sequence and graph-deposit repositories ([oeis](https://github.com/queelius/oeis) and [hog-contrib](https://github.com/queelius/hog-contrib)) have settled into the same three-layer pattern: an exact computation or finite proof certificate, a separate cross-check that shares none of the domain engine, and a structured registry that ties every claim to dated prior art and byte-exact artifacts before anything gets submitted.

## Exact enumeration and cross-checking: A316533 at n = 27

[A316533](https://oeis.org/A316533) records the Sprague-Grundy value (nimber) of Node-Kayles on the generalized Petersen graph $P(n, 2)$. That graph has $2n$ vertices $u_i, v_i$ indexed modulo $n$, with edges $u_i u_{i+1}$, $u_i v_i$, and $v_i v_{i+2}$. A legal move removes a vertex and all of its neighbors. The algebra of impartial games determines the recurrence completely: the empty graph has nimber $0$, a disconnected graph evaluates to the bitwise XOR of its connected components, and a connected graph evaluates to the least nonnegative integer absent from the nimbers of its legal moves.

Because every move strictly shrinks the graph, this is a finite recurrence rather than a heuristic search. The bottleneck is state explosion, and the standard way to tame it is caching connected subgraphs up to isomorphism (already used in Waechter’s Python program on OEIS and in Max Fan’s Rust implementation). The trap is cache key soundness: if you key the memo table with a probabilistic graph hash, a single collision quietly poisons every parent state above it. Both of my implementations store exact canonical graph encodings produced by `nauty` via `pynauty`.

The public OEIS b-file fetched on November 15 ended at $n = 26$. To compute $n = 27$ without trusting one script, I wrote two separate implementations that share no mathematical engine:

- **Producer:** fixed-label bitmasks and sparse edge construction, running under a 300-second cap. On controls it matched $a(23) = 0$ and $a(25) = 0$, and at $n = 27$ it computed **$a(27) = 1$** in 195.052 seconds (peak RSS 462,556 KiB).

- **Independent checker:** normalized adjacency sets, explicit induced subgraphs, and reversed move order. Its first run timed out under the initial limit (that timeout receipt stays in the repository), and an extended run under a 600-second cap matched controls $a(15) = 1$ and $a(21) = 1$ and computed **$a(27) = 1$** in 362.102 seconds (peak RSS 439,108 KiB).

Both implementations visited exactly **122,019 connected isomorphism classes**.

Even with that agreement, the preflight workflow stopped before submitting to OEIS. The November 15 review packet (`a316533-n27.tar.gz`) pins the live b-file prefix through $n = 26$, drafts a b-file appending only `27 1`, and records a preflight status of `blocked-before-submission` pending human review of the programs, queue verification, and compliance with the [OEIS AI policy](https://oeis.org/wiki/Use_of_AI_for_OEIS_Submissions) (packet documentation is for review, not text to paste as OEIS comments). I also want to be clear about the remaining shared dependency: both scripts rely on Python and `pynauty`/`nauty` for canonical labeling, so their agreement is a computational cross-check, not a formally checked nimber proof certificate.

## Isolated proofs, approvals, and keeping negative results

Exact enumeration is only one way a sequence advances. The late-October OEIS work showed three other patterns that fit the same verification discipline.

First, **an exact isolated term can be proved even when an earlier index stays open.** For [A352241](https://oeis.org/A352241) (maximum nonattacking queens on the black squares of an $n \times n$ board), $n = 61$ remains bounded between 47 and 48 even after bounded SAT probes and full square-and-diamond clique LP checks on October 31. At $n = 63$, however, the saved evidence proves **$a(63) = 49$** with a finite dual certificate: an explicit 49-queen placement paired with nonnegative rational line-cover weights covering every black square and summing to $19761/398 < 50$. On October 25, I proposed the isolated formula `a(63) = 49.` together with a [self-contained finite proof](https://oeis.org/A352241/a352241.txt), leaving `DATA` ending at 60 rather than fabricating a contiguous b-file across the unresolved $n = 61$ gap. Vaclav Kotesovec approved it on October 28 (revision 103).

Second, **editorial review sometimes extends the work further.** On October 29, Sean A. Irvine approved the $n = 9$ sandpile terms for [A401195](https://oeis.org/A401195) (`177478`) and [A395521](https://oeis.org/A395521) (`76953`), and wrote a Java implementation that computed the next term $a(10) = 8454052$ for A401195. Keeping local verification metadata separate from external extensions avoids accidentally claiming credit for terms computed by editors.

Third, **inconclusive pilots stay in the record.** Between October 26 and 28, I ran a bounded SAT pilot and radius-two exchange check on [A399138](https://oeis.org/A399138). The pilot did not close the frontier, so it was logged explicitly as inconclusive rather than swept under the rug.

## A self-verifying witness ledger for House of Graphs

The same bookkeeping problem shows up when depositing extremal and saturated graphs to [House of Graphs](https://houseofgraphs.org). A graph witness without its defining property, a reproducible check, and a dated prior-art audit decays quickly into an untrustworthy note.

In late October, I packaged [hog-contrib](https://github.com/queelius/hog-contrib) as `hogledger` and published version **1.0.1** on Zenodo ([10.5281/zenodo.23550687](https://doi.org/10.5281/zenodo.23550687), October 25). The ledger tracks 26 deposited witnesses across $C_6$, $C_5$, $K_4$, $P_4$, and $P_5$ saturation plus three Zarankiewicz numbers $z(m, n; 3, 4)$, and enforces three mechanical gates:

1. **Dual-implementation verification.** `hogledger verify` checks every `graph6` witness through two codebases that share nothing: `hogledger/primary.py` (pure Python inherited from the search code) and `hogledger/crosscheck.py` (built on `networkx` with its own `graph6` decoder and separate bounded path search, maximal-clique enumeration, and neighborhood-intersection algorithms). A witness passes only when both accept it.

2. **Structured, prior-art-backed claims.** Every record in `contributions.yaml` carries one of five claim kinds (`known value`, `new value`, `new classification`, `correction`, `unassessed`), and the loader rejects any assessed claim without a dated prior-art entry naming its source and finding. In v1.0.1, the 26 deposits break down into 17 known values, 6 new values, 2 new classifications, and 1 correction.

3. **Generated documentation.** Every per-graph page under `docs/graphs/`, the README deposit table, and `CITATION.cff` are generated directly from `contributions.yaml`, with `render.py --check` failing in tests if any output drifts from the registry.

That prior-art gate immediately earned its keep. On October 21 and 22, auditing eight previously unassessed saturation records against Kaszonyi-Tuza (1986, as restated by Dudek-Wojda 2004 and Balister-Dogan 2018) and the Jambulapati-Faudree technical report showed that all eight edge counts were already in the literature. In particular, HoG 57145 (`sat(8, C6) = 11`) had carried an overstated novelty note when only its uniqueness classification was new, and HoG 57172 had a wrong attribution. I updated all eight annotations directly on House of Graphs, saved the API read-back receipts in the repository, and minted ledger v1.0.1 with the corrected claims.

The point of building this machinery is not bureaucracy. Computational combinatorics makes it very easy to generate plausible numbers faster than you can verify them or check whether someone proved them in 1986. Dual checkers, finite dual certificates, and registries that reject ungrounded claims slow the loop down just enough to keep the public record honest.

*Substantial AI assistance (OpenAI Codex and Claude Code) was used for solver scripts, cross-checkers, ledger tooling, and documentation under my direction. Computational cross-checks and OEIS editorial acceptances are not formal proofs in a proof assistant and do not establish independent mathematical peer review or priority.*
