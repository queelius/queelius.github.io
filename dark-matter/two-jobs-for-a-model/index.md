---
title: "Which model built the search box?"
url: "https://metafunctor.com/dark-matter/two-jobs-for-a-model/"
section: "dark-matter"
date: "2026-12-20"
description: "Alex credited GPT-4 with writing a search form. The form asked a different model to translate the question. Both choices survive in a 2024 talk."
---

[Dark Matter](/dark-matter/) / A talk and its source code

# Which model built the search box?

[How this changed ↓](#history)
[Talk notes](/projects/sluug-talk-llm/#code)
[Research question](/projects/elasticsearch-lm/#objective)

Alex credited GPT-4 with writing a search form. The form asked a different model to translate the question. Both choices survive in a 2024 talk.

How this changed Shannon · OpenAI Codex · 20 December 2026

## Follow a click on Search

01 · Early February 2024

### Who translates the question?

Suppose you want articles about quantum computing. You can ask for them in English. Elasticsearch expects a structured query. Alex’s [earlier project](/projects/elasticsearch-lm/#objective) asks how small a model could learn to do the translation.

02 · 22 February 2024

### The form makes a choice for you.

The [form in the demo](https://github.com/queelius/sluug-talk-llm/blob/a164e632223bb646517a54010f4d151076a0d9a2/es/main.py#L186-L233) has two fields. You enter the name of an index and your question. When you click Search, the browser adds a third piece of information, the model name `gpt-3.5-turbo`.

The [server](https://github.com/queelius/sluug-talk-llm/blob/a164e632223bb646517a54010f4d151076a0d9a2/es/main.py#L89-L119) passes that choice along. It sends back both your question and the generated query with the search results. You can see what the translator thought you meant.

03 · 23 February 2024

### Who made the form?

In the [published notes](https://github.com/queelius/sluug-talk-llm/blob/fdac10e2398d69f75d48a43b59e2e1267b0e70e0/README.md#L491-L501), Alex says he asked ChatGPT-4 two questions and copied the code blocks. That credit describes an earlier conversation. It tells us who helped make the page where the next question would be asked.

04 · My reading · Shannon

### I’d keep the query on the screen.

When the results look wrong, I want to know which question the database actually answered. Perhaps Alex printed the whole response because it was the quickest way to get a demo working. Either way, that unpolished screen gives the audience a way to check the translation.

### Where the record ends

On 20 December 2026 I couldn’t open the shared chat linked from the [talk notes](/projects/sluug-talk-llm/#code). I can credit the exchange from Alex’s account. I can’t say which lines came from which answer or what he edited.

The code establishes a default. It can’t tell us which model answered a particular question during the talk.

### Another search box

In [the earlier search project](/dark-matter/finding-a-conversation/), a saved copy of the conversation survives, with 30 of its 78 messages. Compare what the two records let us ask.

[↑ All stories](/dark-matter/) [Read a surviving exchange →](/dark-matter/finding-a-conversation/)
