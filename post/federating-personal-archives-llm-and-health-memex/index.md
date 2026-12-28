---
title: "Federating Personal Archives: SQLite, MCP, llm-memex, and health-memex"
url: "https://metafunctor.com/post/federating-personal-archives-llm-and-health-memex/"
section: "post"
date: "2026-11-08"
description: "Why I converged seven personal archive tools on SQLite, FTS5, and small MCP surfaces, plus November updates to llm-memex and health-memex."
tags:
  - "sqlite"
  - "mcp"
  - "digital-preservation"
  - "personal-archives"
  - "llm-memex"
  - "health-memex"
  - "longecho"
  - "arkiv"
---

# Federating Personal Archives: SQLite, MCP, llm-memex, and health-memex

November 8, 2026
Alexander Richard Towell
6 min read

[How this changed · What the saved chat left out](/dark-matter/finding-a-conversation/)

[sqlite](https://metafunctor.com/tags/sqlite/)
[mcp](https://metafunctor.com/tags/mcp/)
[digital-preservation](https://metafunctor.com/tags/digital-preservation/)
[personal-archives](https://metafunctor.com/tags/personal-archives/)
[llm-memex](https://metafunctor.com/tags/llm-memex/)
[health-memex](https://metafunctor.com/tags/health-memex/)
[longecho](https://metafunctor.com/tags/longecho/)
[arkiv](https://metafunctor.com/tags/arkiv/)

Personal data scatters across incompatible silos: AI chat exports, hospital portals, ebooks, browser bookmarks, IMAP mail, photo libraries, and static site content. If you write a bespoke query layer and a custom set of agent wrappers for each domain, every new archive multiplies the glue code.

The alternative is to treat every personal archive as the same three-layer object:

1. **A local SQLite database with FTS5 indexes** as the query engine. SQL is already a compositional query language, and SQLite’s authorizer hook lets you enforce read-only execution without trusting the caller.

2. **A portable plaintext archive format** (`arkiv` bundles of JSONL plus `schema.yaml`, or `longecho` self-explaining folders) so the data remains readable without running the original Python package.

3. **A small MCP server** exposing schema discovery, bounded read-only SQL, and a uniform record-resolution contract.

Over the last three weeks, I aligned the existing domain tools around that contract and pushed substantial updates to [llm-memex](https://github.com/queelius/llm-memex) and [health-memex](https://github.com/queelius/chartfold) (hosted under its original repository name, `chartfold`).

## Aligning the domain archives

On October 18 and 19, I did a sweep across [book-memex](https://github.com/queelius/book-memex), [bookmark-memex](https://github.com/queelius/bookmark-memex), [mail-memex](https://github.com/queelius/mail-memex), [photo-memex](https://github.com/queelius/photo-memex), [hugo-memex](https://github.com/queelius/hugo-memex), and `health-memex` to eliminate drift between their archive interfaces.

Two structural changes did most of the work. First, every server now implements `get_record_kinds()`, deriving its supported record types directly from its storage mapping rather than a parallel hardcoded list. A caller or federation layer can ask any server what record kinds it owns and resolve them through `get_record` using durable URIs. Second, five of those repositories dropped roughly 180 lines each of duplicated zip, tar, and JSONL plumbing in favor of shared `arkiv` 0.4 bundle I/O. Because the shared writer sorts archive members and fixes permissions and header timestamps, `.zip` and `.tar.gz` bundles are now byte-reproducible for a fixed export clock.

A handful of unglamorous bugs surfaced during the same sweep: routing CLI logging to stderr in `book-memex` so `mcp-serve` never corrupts JSON-RPC on stdout, opening the production `hugo-memex` database strictly read-only, fixing an FTS5 migration ordering bug in `health-memex` where updating rows before backfilling external-content FTS tables triggered SQLite malformed-image errors, and moving `health-memex` 3.0.0 to durable `unique_id` URIs with one shared XDG default database path across CLI and MCP.

## Full-fidelity importers and atomic exports in llm-memex

[llm-memex](https://github.com/queelius/llm-memex) indexes conversations from ChatGPT, Claude, Gemini, Claude Code, Codex CLI, and GitHub Copilot Chat into SQLite with FTS5 search and a minimal MCP server (`get_record_kinds`, `execute_sql`, `get_conversation`, `get_conversations`, `update_conversations`, `append_message`, `add_note`). Between October 29 and November 7, three practical problems forced changes to both ingestion and export.

### Reading sharded ChatGPT exports without losing history

Vendor export formats drift quietly. OpenAI moved ChatGPT exports to a zip archive containing `conversations-NNN.json` shards with media stored as `<id>.dat` files. More awkwardly, the newer export omits system and tool nodes and re-links the conversation tree around them. If you re-import a fresh export over an older archive naively, you silently delete system prompts and tool messages that were preserved in earlier snapshots.

The November 6 update (`openai-export/2`) detects and reads the sharded layout from either a zip or an unpacked directory, keeps previously stored messages that the newer export drops along with their parent pointers and copied media, and resolves `.dat` assets back to their original filenames. It also imports reasoning recaps, voice transcripts, attachments, and starred, pinned, and archived flags, counting unknown content parts instead of dumping raw Python `repr()` strings into the database.

### Full-fidelity Codex sessions

Earlier Codex CLI imports kept only the plain user and assistant turns. On November 7, I added `codex_full`, matching the existing `claude_code_full` importer. It records function and custom tool calls as `tool_use` (preserving `call_id` and namespace), tool outputs as `tool_result`, readable reasoning summaries as `thinking` (while counting encrypted-only reasoning blocks), and inbound agent messages with author and recipient metadata.

Crucially, `codex_full` shares thread IDs, branching structure, and subagent links with the conversation-only `codex` importer, whose output was checked identical on 385 real threads before making `codex_full` the autodetect default.

### Atomic longecho exports

On October 29, I added `--format longecho` to `llm-memex export`, writing a self-explaining folder containing a stamped `README`, `data/arkiv`, `data/assets`, readable Markdown transcripts, an offline HTML viewer, and `SHA256SUMS`. The point of `longecho` is graceful degradation: if `llm-memex` stops running in twenty years, the folder still makes sense with a file browser and a text editor.

The initial implementation had a classic flaw: re-exporting cleared the previous output before writing the new one, so an error or interrupt partway through left a damaged archive. On November 7, I replaced that path with a staged swap. The exporter now builds the complete archive inside a marked `<dest>/.llm-memex-staging-*` directory on the same filesystem, verifies that no newly generated file would clobber an unlisted hand-added file before touching anything, and moves files into place by same-filesystem renames with `SHA256SUMS` arriving last. If the build fails, the previous export remains byte-for-byte untouched.

## Collapsing health-memex to nine MCP tools

Medical records are spread across separate hospital portals (Epic MyChart, MEDITECH Expanse, athenahealth), each with its own export quirks and web interface. I built [health-memex](https://github.com/queelius/chartfold) to consolidate those exports into a single 17-table local SQLite database with full audit provenance, storing original imported documents beside the database keyed by `unique_id`, along with portable HTML and Arkiv exports. It lets me check trends, inspect original pathology and imaging reports, and prepare questions before appointments without fighting three portals.

Earlier versions of `health-memex` exposed a growing catalog of specialized MCP tools: lab queries, abnormal lab filters, medication reconciliation, note search, visit diffs, and so on. That looked convenient at first, then started working against me. Every slightly different question either did not fit an existing tool signature or tempted adding another wrapper, inflating the tool list while hiding the underlying schema from the agent.

Between October 25 and October 28, I refactored the MCP surface down to a canonical nine-tool data interface:

- `describe_database`: returns compact schema metadata, table coverage, and on-demand guide sections (including saved investigation recipes).

- `query_database`: runs bounded, parameterized SQL through a SQLite authorizer.

- `ingest_source`: loads local EHR exports, saved portal pages, Arkiv bundles, or raw artifacts additively by default, requiring an explicit stable source name and refusing empty or partially parsed bulk imports before clinical rows change.

- `read_source_asset`: reads the raw bytes of an original imported document by URI.

- `get_record_kinds` and `get_record`: implements the shared record-resolution contract.

- `write_record`: adds a structured record tagged with its extraction method and evidence URI.

- `save_analysis` and `get_analysis`: stores and retrieves versioned analytical notes, including archived revisions.

The specialized clinical query helpers are still in the Python package for direct scripting, and the HTML SPA still generates visit-prep views and printable summaries. Over MCP, though, giving an agent schema discovery, read-only SQL, provenance-aware writes, and raw evidence access beats maintaining thirty narrow wrappers.

## What stays fragile

Using SQLite and small MCP surfaces removes a lot of architectural accidental complexity, but it does not solve the external boundary. Upstream exports still change without notice, as OpenAI’s sharded ChatGPT layout demonstrated. In `health-memex`, a clean parse proves that the importer read every file it was handed; it does not prove that a hospital portal included the complete chart, which is why keeping raw source assets and additive source-scoped imports matters.

The common thread across both projects is restraint. Put the data in SQLite with plain archival exports beside it, keep provenance attached to original bytes, and expose the smallest interface that lets either a human or an agent inspect the truth directly.
