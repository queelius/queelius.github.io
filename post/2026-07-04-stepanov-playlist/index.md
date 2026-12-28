---
title: "Watch: Algorithms Arise from Algebraic Structure"
url: "https://metafunctor.com/post/2026-07-04-stepanov-playlist/"
section: "post"
date: "2026-07-04"
description: "The Stepanov series is now a nine-episode animated playlist: declare the algebraic structure, and the algorithms come for free. From the monoid to lattices, in teacher and student dialogue."
tags:
  - "youtube"
  - "video"
  - "generic-programming"
  - "stepanov"
  - "algebra"
---

# Watch: Algorithms Arise from Algebraic Structure

July 4, 2026
Alex Towell
2 min read
Updated:
October 21, 2026
[youtube](https://metafunctor.com/tags/youtube/)
[video](https://metafunctor.com/tags/video/)
[generic-programming](https://metafunctor.com/tags/generic-programming/)
[stepanov](https://metafunctor.com/tags/stepanov/)
[algebra](https://metafunctor.com/tags/algebra/)

The [Stepanov series](/series/stepanov/) is now a playlist. Nine episodes, animated and narrated, built from the same posts and the same code.

The series has one thesis, and it runs through every episode. You do not invent an algorithm for each new type and then hope it generalizes. You go the other way. You declare the algebraic structure a type carries (the operations it supports and the laws they obey), and once that declaration is in place the algorithm is already determined. Write it once against the structure, and it runs correctly on every type that satisfies the laws. The structure does the work; the algorithm is what falls out.

The arc starts where the algebra starts, with the monoid: an operation, an identity, and associativity, which is exactly enough to make repeated combination well defined however you group it. From there the series climbs the lattice of structures, adding one law at a time and watching the set of available algorithms grow with each addition. By the end you are looking at the whole picture at once: a family of structures ordered by strength, and the algorithms sitting at the level where they belong, no lower and no higher than the laws they actually need.

I wrote the whole series as a dialogue between a teacher and a student, and the animation keeps that format. The student asks the questions you would ask, the ones that sound naive and turn out to be the right ones, and the teacher answers by building the structure up in front of you rather than handing it down. Watching the two of them work through it is, I think, closer to how the ideas actually land than a lecture would be.

This is the material Alexander Stepanov spent a career on, the thinking behind the STL and behind generic programming as a discipline rather than a trick. The series is my attempt to teach it from the algebra outward, so the code looks inevitable instead of clever.

## The playlist

[Open the playlist on YouTube](https://www.youtube.com/playlist?list=PLDqx3XgZpNtc) (9 episodes)

Episode list

1. [Algorithms Arise from Algebraic Structure](https://youtu.be/7vqIJUslg98)

2. [One Algorithm, Infinite Powers](https://youtu.be/VnRQvcCeF4g)

3. [Polynomials as Euclidean Domains](https://youtu.be/NBZdDibD4n8)

4. [Forward-Mode Automatic Differentiation via Dual Numbers](https://youtu.be/rK_dFGbpfDk)

5. [Reverse-Mode Automatic Differentiation](https://youtu.be/Cl-OvMNmlco)

6. [Semirings: One Algorithm, Six Graph Problems](https://youtu.be/Ha1i2XeFE8M)

7. [Homomorphisms: Fold Is the Universal Map](https://youtu.be/XveBExQ5XO8)

8. [Free Algebras: Why Lists and Polynomials Are Universal](https://youtu.be/Y76txQRQssY)

9. [Lattices: Fixed Points and Tarski's Theorem](https://youtu.be/SYIE_zzVMp8)
