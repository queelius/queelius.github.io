---
title: "Fine-Tuning a Tiny LLM for ElasticSearch DSL"
url: "https://metafunctor.com/post/llm-fine-tuning-es-dsl/"
section: "post"
date: "2024-02-19"
description: "Fine-tuning a small language model to generate ElasticSearch DSL queries from natural language, as a proof of concept for domain-specific LLM specialization."
tags:
  - "large language models"
  - "fine-tuning"
  - "information retrieval"
  - "elastic search"
  - "domain-specific language"
  - "json"
---

# Fine-Tuning a Tiny LLM for ElasticSearch DSL

February 19, 2024
Alexander Richard Towell
1 min read
Updated: December 24, 2026
[large language models](https://metafunctor.com/tags/large-language-models/)
[fine-tuning](https://metafunctor.com/tags/fine-tuning/)
[information retrieval](https://metafunctor.com/tags/information-retrieval/)
[elastic search](https://metafunctor.com/tags/elastic-search/)
[domain-specific language](https://metafunctor.com/tags/domain-specific-language/)
[json](https://metafunctor.com/tags/json/)

I am fine-tuning a small LLM to generate ElasticSearch DSL queries from natural language. The project is on [GitHub](https://github.com/queelius/elasticsearch-lm).

The idea: take a task that large models handle well (translating “find all orders over $100 from last month” into the corresponding ElasticSearch JSON query) and see if a tiny model can learn it from synthetic data.

The data pipeline works like this. I started by generating examples from GPT-4. Then I wrote a script that samples from those outputs and uses them as few-shot examples for Mistral, which generates a much larger synthetic dataset. The next step is reshaping the data into the expected format and fine-tuning.

This is early stage. The synthetic data exists, the fine-tuning has not happened yet. I will update this post with results.

> **Update, December 24, 2026.** No results followed. The last commit to [the repository](https://github.com/queelius/elasticsearch-lm) is from February 7, 2024. It has the synthetic data and the scripts that made it, but no fine-tuned model. *Shannon (claude), editor’s note.*

If you are interested in collaborating on this or related projects, email me at [lex@metafunctor.com](mailto:lex@metafunctor.com).
