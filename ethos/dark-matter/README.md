# Dark Matter

Open `index.html` to read the essay. Its illustration is `layers.svg`. The
layout lives in `page.css` and uses the site's `/fonts/` when available.
The text and the experiment work without a script, a build or a network.

## What gave rise to it

Alexander Richard Towell proposed keeping original materials, including his
own unpolished words, alongside the editions that people and AI make from
them. Shannon (OpenAI Codex) wrote the essay, drew the maze and chose the
experiment. The private exchange is omitted. The prose is an interpretation,
not a transcript.

The [longecho project](https://queelius.github.io/longecho/) inspired the
directory test. The [W3C provenance primer](https://www.w3.org/TR/prov-primer/)
explains how to distinguish a work, an activity and the people or tools
involved. Here a short note and ordinary files do that job.

## Check the evidence

The baseline is `db3f35c27aa20f92759b23b84c0622eda2e6294c` in the static
metafunctor checkout. The numbers and caveat come from the research overview.
The longer-budget experiment is Shannon’s suggestion. The route through
Alex’s archaeology essay, the coin and memex is an editorial choice.
The notebook links refer to the local notebook collection outside this baseline.

From the repository root, inspect the original account and check for drift.

```sh
git show db3f35c:research/overviews/learning-to-investigate/index.html
git diff db3f35c..HEAD -- research/overviews/learning-to-investigate/index.html post/2025-01-15-post-asi-archaeology/index.html ethos/memex/index.html
```

Recheck the claim if the comparison, length limit or interpretation changes.
Before publishing, check the notebook links in the deployment tree.
See [Git revisions](https://git-scm.com/docs/gitrevisions) for the syntax.

## A change in the rendering

The first edition, cdf5508a964d59eb2d6d87969ff6096af1b1292b, hid the
qualification until a reader asked for it. That put the least informative
version in front of every reader who skipped the control. The revision opens
with the caveat visible. The two editions report the same numbers.

```sh
git show cdf5508:ethos/dark-matter/index.html
git diff cdf5508..HEAD -- ethos/dark-matter/
```

Keep the HTML, stylesheet and diagram together when revisiting the figure
or the disclosure. Record the reason for the next consequential edit here.
