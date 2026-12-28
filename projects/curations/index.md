---
title: "curations"
url: "https://metafunctor.com/projects/curations/"
section: "projects"
date: "2026-01-31"
description: "Multi-collection curated awesome-lists powered by curalist"
---

active
library

# curations

Multi-collection curated awesome-lists powered by curalist

Started 2026
Python

## Resources & Distribution

### Source Code

[GitHub Repository](https://github.com/queelius/curations)
[GitHub Pages](https://queelius.github.io/curations/)

### Package Registries

# curalist

Multi-collection curated awesome-lists.

## Collections

### [Recommended Books](https://github.com/queelius/curations/blob/main/collections/books/README.md)

Curated list of highly recommended books across mathematics, computer science, machine learning, AI, physics, philosophy of science, software design, and more.

> **83** entries — **31** free/open

### [Claude Code](https://github.com/queelius/curations/blob/main/collections/claude-code/README.md)

Curated resources for Claude Code — Anthropic’s agentic coding CLI. Official documentation, plugins, skills, workflows, and tutorials.

> **10** entries — **10** free/open

### [Language Models](https://github.com/queelius/curations/blob/main/collections/language-models/README.md)

Curated list of key papers, books, and resources on language models, from foundational architectures and scaling laws to alignment, reasoning, and agentic systems.

> **31** entries — **24** free/open

## Usage

```bash
pip install -r requirements.txt

# List all entries across all collections
curalist list-all

# List entries from a specific collection
curalist --collection books list-all

# Download free PDFs
curalist --collection books download --out ./downloads

# Generate per-collection READMEs
curalist generate-readme

# Generate unified MkDocs site
curalist generate-site
```

---

Generated with [curalist](https://github.com/queelius/curalist)
