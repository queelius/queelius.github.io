---
title: "IEEE Paper: Estimating Encrypted Search Confidentiality via Bootstrap"
url: "https://metafunctor.com/post/2016-08-01-2016-ieee-int-8-ccts/"
section: "post"
date: "2016-11-02"
description: "My first IEEE publication. Using bootstrap methods to estimate how many queries an adversary needs to break encrypted search."
tags:
  - "IEEE"
  - "encrypted-search"
  - "bootstrap"
  - "cryptography"
  - "privacy"
  - "frequency-attacks"
---

# IEEE Paper: Estimating Encrypted Search Confidentiality via Bootstrap

November 2, 2016
Alex Towell
1 min read
Updated:
February 24, 2026
[IEEE](https://metafunctor.com/tags/ieee/)
[encrypted-search](https://metafunctor.com/tags/encrypted-search/)
[bootstrap](https://metafunctor.com/tags/bootstrap/)
[cryptography](https://metafunctor.com/tags/cryptography/)
[privacy](https://metafunctor.com/tags/privacy/)
[frequency-attacks](https://metafunctor.com/tags/frequency-attacks/)

This is my first IEEE publication, co-authored with Professor Hiroshi Fujinoki. The problem: if you encrypt search queries but an adversary can observe the ciphertext traffic, how many queries do they need before a frequency attack succeeds?

We used the Moving Average Bootstrap (MAB) method to estimate that threshold. The idea is that encrypted search leaks frequency information (how often each ciphertext appears), and an adversary can correlate those frequencies against known plaintext distributions. The bootstrap lets us estimate confidence intervals on the number of observations needed without closed-form solutions.

[View PDF](/latex/2016-ieee-int-8-ccts/boostrap-alex-fuj.pdf)

This came out of my MS thesis work on encrypted search at SIU. The core question (how much does encrypted search actually leak?) turns out to be harder than it sounds, because the answer depends on the plaintext distribution, the query distribution, and how patient the adversary is. The bootstrap approach gives us a way to answer it empirically.

For more related work, see my [research page](/research/) and [publications](/publications/).
