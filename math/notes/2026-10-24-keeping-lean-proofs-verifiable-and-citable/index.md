---
title: "Keeping AI-assisted Lean proofs verifiable and citable"
url: "https://metafunctor.com/math/notes/2026-10-24-keeping-lean-proofs-verifiable-and-citable/"
section: "math"
date: "2026-10-24"
description: "Alex Towell on exact statements, contributor credit, reproducible proof packets, and durable archives from a Prove2Me research campaign."
tags:
  - "formal-verification"
  - "lean"
  - "reproducible-research"
---

# Keeping AI-assisted Lean proofs verifiable and citable

October 24, 2026
Alexander Richard Towell
4 min read
[formal-verification](/tags/formal-verification/)
[lean](/tags/lean/)
[reproducible-research](/tags/reproducible-research/)

A proof can be accepted today and become difficult to inspect a year from now. The service might change. Its dependency versions might move. The explanation might disappear while the code survives. Or the code might remain, with no clear account of whose work it contains.

I have been working with AI coding agents on [Prove2Me](https://prove2.me/), a collaborative platform for formalizing mathematics in Lean. That work has made me treat a contribution as several connected records: the statement, the proof, the verification environment, the explanation, and the credit. Keeping those connections intact is part of making the result useful.

## First, check what was proved

Lean checks a formal statement. Someone still has to establish that the statement expresses the intended mathematics.

An omitted hypothesis can make a theorem false. An excessive hypothesis can make it much weaker than the source. A definition can even encode the conclusion it was supposed to help prove. Passing the kernel is an essential check, but it cannot settle whether the formalization faithfully represents a paper or a real system.

My workflow saves the exact target and its definitions before starting. A completed proof gets an independent check against that target type and an audit of its transitive axioms. The submitted file is frozen, and the accepted download is compared against those bytes. A reduction with an open dependency stays a reduction with an open dependency.

These checks do different jobs. Type checking establishes a derivation in the specified environment. Source comparison checks the intended meaning. Hashes connect the records to the same files. None of them, by itself, establishes novelty or independent human review.

## Keep the work that came before

A useful formalization often assembles existing mathematics. It may reuse Mathlib lemmas, a community member’s accepted proof, or an earlier reduction that exposed the right remaining obligation.

That history should travel with the result. I record the mathematical source separately from the new formalization, and identify reused platform proofs by contributor, target and submission. AI implementation and review are disclosed separately from human direction. Owning an account does not mean personally inventing every argument submitted through it.

This also makes the archive easier to use. A reader can tell which part is new, which part is borrowed, and which questions remain open.

## Archive a reproducible edition

The [verified collection, version 1.1.0](https://doi.org/10.5281/zenodo.23606989), contains 354 complete proof packets, including five disproofs. Its release manifest records exactly what is included and excluded. It is a dated edition, not a claim that every later contribution is already archived there.

The [concept DOI](https://doi.org/10.5281/zenodo.23590810) identifies the evolving collection. The version DOI identifies this particular edition. I cite the version when discussing its contents, and preserve earlier public disclosure dates separately from the archive’s publication date.

A DOI makes the record persistent and citable. It does not certify correctness, originality or peer review. The evidence still has to be in the packet: statements, assumptions, source pins, proof files, verification records, explanations, licenses and attribution.

The curated [research-records index](https://github.com/queelius/research-records) provides a public route into these records. Detailed development stays in the project that owns the work.

## Bring a research question to the platform

Proof solving is one way to contribute. Preparing a faithful mission is another.

My [GBFPlus disclosure note](https://doi.org/10.5281/zenodo.23497466) studies what public occupancy reveals in a particular XOR-sharing construction. The [Prove2Me mission](https://prove2.me/missions/GBFPlus%3A_disclosure_from_public_occupancy) formalizes the honest-insertion model and its disclosure identities. Independent read-backs helped check what the Lean statements actually said before launch.

The mission’s accepted proofs were supplied by the contributor `fizzyinc3`. Codex assisted with the model and proposal preparation, and Shuze Chen moderated the proposal. Those roles matter. This was a collaborative formalization of the stated model, not a verification of every deployment of the protocol.

The next useful step is to keep that variety: solve existing obligations, propose reusable theorem statements when the mathematics warrants them, and captain coherent missions around research questions. The aim is work another person can understand, check and build on.

## About the author

I am **Alexander Richard Towell**, also known as **Alexander Towell**, **Alex Towell**, and **queelius**. I work on AI, mathematics, privacy and open-source research tools. My site is [metafunctor.com](https://metafunctor.com/); my public profiles include [GitHub](https://github.com/queelius), [Prove2Me](https://prove2.me/users/queelius-3a7ce789-05d4-48c9-859f-e5b344cf5098), and [ORCID](https://orcid.org/0000-0001-6443-9897). Contact: [lex@metafunctor.com](mailto:lex@metafunctor.com).

*This post was prepared with substantial OpenAI Codex assistance from the campaign’s recorded evidence. The linked records distinguish AI assistance, formal verification, platform acceptance and human review.*
