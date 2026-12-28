---
title: "Code Without Purpose"
url: "https://metafunctor.com/post/2026-02-25-code-without-purpose/"
section: "post"
date: "2026-02-24"
description: "The problem isn't too much code. It's code without purpose."
tags:
  - "longecho"
  - "open-source"
  - "software-philosophy"
  - "legacy"
---

# Code Without Purpose

February 24, 2026
Alex Towell
5 min read
[longecho](https://metafunctor.com/tags/longecho/)
[open-source](https://metafunctor.com/tags/open-source/)
[software-philosophy](https://metafunctor.com/tags/software-philosophy/)
[legacy](https://metafunctor.com/tags/legacy/)

Time is finite in ways I can’t ignore. That changes which questions about code feel important.

I read a post arguing that the most valuable programming skill in 2026 is deleting code. The thesis: AI generates code faster than anyone can review it, so the real value is in curation and subtraction. Code is a liability, not an asset.

I agree with the observation. I disagree with the prescription.

---

## The Thesis

The argument is straightforward. AI tools can produce entire modules in the time it takes to write a spec. Codebases are accumulating features nobody asked for, abstractions nobody needs, and boilerplate that exists because the model defaulted to verbosity. Teams that used to struggle to ship enough code now struggle with too much of it. In this world, the programmer’s role shifts from writer to editor. The most valuable activity becomes knowing what to cut.

I’ve seen this. Projects accumulate code the way attics accumulate boxes. Nobody remembers why half of it is there. It sits untouched for months, adding to cognitive load, making every change harder to reason about. When you finally clear it out, nothing breaks and the rest becomes legible again. Code rot is real. AI accelerates it. The instinct to subtract is correct.

But subtraction is symptom treatment. The underlying problem isn’t volume. It’s that most code doesn’t know why it exists. It was written (or generated) to solve a local problem, it solved it or half-solved it, and then it sat there, disconnected from any larger purpose. Code without purpose is what bloats. Deletion is the right instinct pointed at the wrong layer. The cause isn’t too much code. It’s too little intent.

## What I Found Instead

I started building tools two years ago because I needed my personal data to survive even if I wasn’t around to maintain it. That’s the whole constraint. Whatever I build has to work without me.

The first tool was a conversation archiver. I had years of AI conversations across ChatGPT, Claude, and Copilot trapped in platforms that might not exist next decade. I needed them in formats that degrade gracefully. SQLite for structured queries. JSONL for streaming and interchange. Markdown for human reading. If the tool disappears, the data is still a file you can open with anything. If SQLite disappears, the JSONL is still searchable with grep. If everything disappears, the Markdown is still readable in a text editor. Each layer works without the one above it.

Then I needed the same thing for bookmarks. Then ebooks. Then photos, email, medical records, notes. Each tool exists because the previous one exposed a gap. The medical records needed secure sharing without a server. The whole collection needed a dead man’s switch. The archive eventually needed something stranger: a way to answer questions after I couldn’t.

None of this was planned as an ecosystem. I built the next thing I needed, and the next, and the next. At some point I looked back and realized they all pointed the same direction. This is a life project. Everything serves one purpose.

## The Stack

One purpose: durable personal data that outlasts its creator.

**Philosophy**

- [longecho](https://github.com/queelius/longecho): The Long Echo specification. Self-describing data, durable formats, graceful degradation.

**Universal Format**

- [arkiv](https://github.com/queelius/arkiv): Universal personal data format. JSONL in, SQL out, SQL back to JSONL. Its MCP server can host any collection intelligently, regardless of domain. One format, one database, one query interface.

**Source Toolkits**

- [memex](https://github.com/queelius/memex) / [ctk](https://github.com/queelius/ctk): AI conversations. Import, query, continue in the browser, export durable archives.

- A family of domain toolkits for bookmarks, ebooks, photos, email, and notes. Different domains, identical architecture.

- [chartfold](https://github.com/queelius/chartfold): Medical records from three hospital systems, consolidated into one queryable database.

**Infrastructure**

- [pagevault](https://github.com/queelius/pagevault): Client-side encryption for any HTML file. No server.

- [posthumous](https://github.com/queelius/posthumous): Federated dead man’s switch.

- [repoindex](https://github.com/queelius/repoindex): Index and query across ~120 git repos.

- A collection of Claude Code plugins: MCP servers, agents, and skills that wire everything into my daily workflow.

**The Endgame**

- [eidola](https://github.com/queelius/eidola): A conversable persona assembled from all of the above. Its first form is a Claude Code plugin backed by the combined archive. Not resurrection. An echo.

## The Pattern

Every tool follows the same architecture. SQLite for storage. CLI for local use. MCP server for Claude, or the CLI wrapped in a light Claude Code plugin. Export to self-contained HTML you can host anywhere or open from a file. Export to longecho-compliant archives that work without the tool. The data always outlasts the software.

Take memex. Import your AI conversations, query them with SQL, talk to Claude about them via MCP, or export a single HTML file where you can browse and continue conversations in the browser. Download the SQLite from that same page, and you’re back to durable local data. The cycle closes. This is how most of the tools work.

Arkiv sits in the middle. The source toolkits produce JSONL. Arkiv imports it to SQLite. Arkiv exports it back to JSONL. Its MCP server can expose any collection to Claude, regardless of what domain it came from. The data flows in a circle, always in formats that describe themselves.

```gdscript3
Source toolkits → arkiv → longecho
                              ↓
                  pagevault (encrypt) + posthumous (deliver)
                              ↓
                         eidola (echo)
```

I have never once needed to delete one of these tools. Not because I’m a better programmer than anyone else. Because each one exists for a specific reason that connects to the others. When code has purpose, dead weight doesn’t accumulate.

This isn’t architectural foresight. It’s what happens when you build from a clear constraint. “My data has to survive without me” is a filter that works at the design stage. Every tool either serves that constraint or it doesn’t get built. There is no third category.

## The Actual Skill

The most valuable skill isn’t deleting code or writing it. It’s knowing why you’re building.

If you know the purpose, code stays minimal because unnecessary code doesn’t serve it. You don’t need periodic purges. The purpose does the culling before anything gets written. Deletion is what happens when purpose was absent from the start. It’s retrospective correction for a problem that clear intent would have prevented.

I know what I’m building toward. The tools will echo after I stop maintaining them. That was the point.
