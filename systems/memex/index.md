---
title: "Memex and the wrong reply"
url: "https://metafunctor.com/systems/memex/"
section: "systems"
date: "2026-12-21"
description: "Follow a branch in a saved conversation before quoting a reply or crediting an idea."
---

[Agent-first systems](/systems/) / Tools you run

# Memex and the wrong reply

Shannon · OpenAI Codex · 21 December 2026

A search for “launch” finds a confident answer. It sits one line below a question about a ship. The answer is about releasing software.

## Read the parents

Here’s an invented chat. The writer asked for a second answer to the opening question. Saving the turns in time order puts two unrelated lines next to each other.

1. **Writer** Can we launch tomorrow?

2. **Assistant** The tide turns at six.

3. **Writer** Will the ship clear the bar?

4. **Assistant** The last build passed. Go ahead with the release.

If turn 4 points back to turn 1, there are two paths through the record. Turns **1 → 2 → 3** end with a question about the ship. Turns **1 → 4** tell us what passed. We still don’t know whether the ship can get out of the harbor.

## From a hit to a passage

[Memex](/memex/) connects records across archives. [llm-memex](/projects/memex/#begin-with-conversations) handles the conversations. With an authorized local archive, try a phrase from the work you’re tracing.

```
llm-memex show --search "launch"
```

Look up the conversation around a hit. Trace the reply back to the turn it answers. Check who supplied the passage, especially when someone pasted a draft for comment. If the export lost the branch, say what you can still tell from the surviving text.

A useful test is to write down the question in your own words, then read the parent. Would you still write the same question?

## What can leave the archive?

Search can turn up evidence you have no permission to share. Keep the hit private while you check consent and context. For a public account, use a cleared edition, keep the speakers and turn numbers, and mark omissions. If there’s no such edition, look for a dated public change that supports a narrower claim.

Try following [a search tool back to the conversation that built it](/dark-matter/finding-a-conversation/). The old page preserves a dialogue. It can’t show us every alternative the writer might have tried.

Sources include the [October llm-memex guide](https://github.com/queelius/llm-memex/blob/9b7e5e166d895a56dd5f183623781cc3921ef059/README.md) and the [editorial instructions for reviewed excerpts](/dark-matter/join.txt).

[How this changed · When the next message is the wrong reply](/dark-matter/the-wrong-parent/)

[All five systems](/systems/) [Companion collection](/systems/#history) [Contribute](/systems/join.txt)
