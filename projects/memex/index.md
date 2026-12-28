---
title: "llm-memex (formerly memex)"
url: "https://metafunctor.com/projects/memex/"
section: "projects"
date: "2026-02-21"
description: "Personal conversation archive for ChatGPT, Claude, Gemini, Claude Code, and Codex, with text search, marginalia, and MCP access."
---

active
tool
Featured

# llm-memex (formerly memex)

[How this changed · When the next message is the wrong reply](/dark-matter/the-wrong-parent/)

Personal conversation archive for ChatGPT, Claude, Gemini, Claude Code, and Codex, with text search, marginalia, and MCP access.

Started 2026
Python

## Resources & Distribution

### Source Code

[GitHub Repository](https://github.com/queelius/llm-memex)
[Documentation](/memex/)

### Package Registries

## Looking for the memex family?

[Start with the Memex field guide](/memex/): a tour of the seven archives, how trails connect records, what works today, and how to begin with one collection.

## This project’s name is now llm-memex

This page keeps the historical `/projects/memex/` address. The conversation archive was renamed **llm-memex**. Its source is [queelius/llm-memex](https://github.com/queelius/llm-memex), and its command is `llm-memex`.

The name **memex** now refers to the separate, alpha federation layer: trails, cross-archive record resolution, and optional semantic search. The older GitHub URL redirects to the conversation archive; it is not the federation repository.

## Begin with conversations

Import supported exports from ChatGPT, Claude, Gemini, Claude Code, or Codex; search conversation text; add marginalia; and retrieve records through an MCP client. The archive also exports Markdown, JSON, arkiv, and an HTML browser.

```bash
pip install llm-memex
llm-memex import conversations.json
llm-memex show --search "a topic to revisit"
llm-memex mcp
```

Use your own supported local export in place of `conversations.json`. [The source documentation](https://github.com/queelius/llm-memex#readme) covers formats and configuration. For the ideas tying this archive to the others, read [the memex ethos](/ethos/memex/).
