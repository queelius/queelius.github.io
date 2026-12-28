---
title: "Hardening My Personal Archive Stack"
url: "https://metafunctor.com/post/hardening-arkiv-ctk-longecho/"
section: "post"
date: "2026-10-23"
description: "A week of boundary audits across longecho, arkiv, ctk, and crier: plaintext and SQLite round-trip contracts, durable format registries, path confinement, and receipt-fenced publishing."
tags:
  - "longecho"
  - "arkiv"
  - "ctk"
  - "crier"
  - "sqlite"
  - "digital-preservation"
  - "cli"
---

# Hardening My Personal Archive Stack

October 23, 2026
Alexander Richard Towell
6 min read
[longecho](https://metafunctor.com/tags/longecho/)
[arkiv](https://metafunctor.com/tags/arkiv/)
[ctk](https://metafunctor.com/tags/ctk/)
[crier](https://metafunctor.com/tags/crier/)
[sqlite](https://metafunctor.com/tags/sqlite/)
[digital-preservation](https://metafunctor.com/tags/digital-preservation/)
[cli](https://metafunctor.com/tags/cli/)

Personal archive software fails along two independent axes: **complexity** and **time**. Complexity is having notes, conversations, bookmarks, email, and photos trapped in incompatible silos. Time is what happens twenty years later when the program that wrote your database no longer builds.

I split those axes across two libraries with no runtime dependency on each other. [arkiv](https://github.com/queelius/arkiv) handles complexity through an isomorphism: a human-readable JSONL directory on one side, a queryable SQLite database on the other, and `arkiv convert` moving between them. [longecho](https://github.com/queelius/longecho) handles time through self-describing directories, durable formats, and recursive composition (an archive of archives follows the same rules as each archive inside it). They meet at one minimal unit: a directory with a `README.md`.

Around that core sit domain tools that ingest, browse, and publish from my data, including [ctk](https://github.com/queelius/ctk) for AI conversation archives and [crier](https://github.com/queelius/crier) for cross-posting static-site articles. Over the past week I paused new features across all four repositories to audit their invariants. Almost every real bug lived at a boundary: a round trip that silently mutated state, an untrusted path that escaped its folder, a viewer mistaken for source data, or a partial failure that repeated a side effect.

## Drawing the line in longecho 0.5.0 and 0.6.0

In `longecho` 0.5.0 (October 19) and 0.6.0 (October 21), I wrote down the exact contract with `arkiv`. `longecho` owns compliance, the durable format registry, tree discovery (`longecho query`), and archive-of-archives site generation (`longecho build`). `arkiv` owns producing compliant archive directories, `schema.yaml`, and transport bundles. Neither imports the other at runtime; coupling lives solely in `arkiv`’s test suite, which can assert that its output passes `longecho.check_compliance()` cleanly.

The centerpiece of 0.6.0 is a single durable format registry (`longecho.formats.FORMATS`) grounded in Library of Congress sustainability factors. Each entry records extensions, MIME type (plus aliases such as `audio/x-wav` via `is_durable_mimetype()`), which readers open it (standard tools, browser, text editor), and why it qualifies. That added `.pdf`, `.epub`, `.eml`, `.mbox`, `.svg`, `.tif`/`.tiff`, `.wav`, `.flac`, `.mp3`, `.ogg`, `.opus`, `.mp4`, and `.webm`, inspectable via `longecho formats` and `longecho formats --json`.

`longecho check` also gained non-fatal warnings for three quiet data-loss hazards:

- Files neither in a durable format nor UTF-8 text (checked lazily on the first 4 KB, so plain `longecho query` reads no file contents)

- SQLite databases with a non-empty `-wal` or `-journal` sidecar sitting uncommitted next to the main file

- Owned directories nested below the two-level scan depth (`not-inspected`), instead of silently skipping them

The audit also caught bugs that broke `longecho`’s own rules. Durable files inside `site/` or tool folders like `node_modules` used to make an empty directory pass compliance (a viewer is not source data). Generated site links were computed relative to the archive root rather than `site/`, so data links 404ed; they are now page-relative and percent-encoded. `longecho build` stamps `site/README.md` with `generator: longecho build ...`, refuses to overwrite an unstamped `site/` without `--force`, and refuses any `--output` pointing at or containing the archive. README HTML sanitization also moved from regexes to an `HTMLParser` allowlist after an entity-encoded `jav&#97;script:` link got past the old filter.

## arkiv 0.4.1 and the producer contract

If a JSONL directory and a SQLite database are isomorphic peers, converting between them cannot follow symlinks outside the tree, trust hostile archive members, or leave partial state on failure. `arkiv` 0.4.1 (October 21) closed those gaps without changing the on-disk format:

- **One confined walk.** `pack_bundle` and `import_assets` now share a single `iter_source_files` walk that skips symlinked `media/` files and directories. README `contents` paths and top-level `README.md` files resolving outside the archive are refused, and exported assets stay confined under `media/`.

- **Hostile bundles and queries.** Tar scans cap header chains and refuse duplicate names (including case-only and Unicode normalization collisions), link members, and sparse members. Read-only SQLite opens use escaped `file:` URIs, and the MCP `sql_query` tool bounds execution time and cell size.

- **Atomic writes and schema healing.** Databases and zip64-safe bundles share one atomic-replace policy. Rebuilds start from scratch rather than clobbering unexported writes, and `_schema` separates example values from curated enum values so high-cardinality fields heal across round trips.

One structural gap remains, and I wrote the design and plan for `arkiv` 0.5.0 on October 21 to close it. `arkiv`’s spec says archives are “longecho-compliant by construction,” which holds today only for `arkiv convert`. Six `*-memex` exporters still hand-assemble `README.md` and `schema.yaml` in incompatible shapes (collection-keyed versus kind-keyed). The 0.5.0 design replaces that habit with one `write_archive()` function, one JSONL file per record kind, preserved producer `generator` metadata, and direct compliance tests against `longecho`. That code is designed, not shipped yet.

## Data-loss and security fixes in ctk 2.20.1

`ctk` is the tool I use daily for AI conversation archives. A full review produced the 2.20.1 hotfix on October 22, and several bugs were uncomfortably sharp:

- **`db init --force` deleted the wrong directory.** It called `rmtree` on the database’s parent folder instead of resetting only the database.

- **Silent filter drops.** `QueryBuilder.where()` ignored keys that were not ORM attributes, so `where(starred=True)` (the column is `starred_at`) matched every conversation and turned `.where(starred=True).delete_all()` into a wipe. Unknown keys now raise `ValueError`.

- **Orphaned rows and clobbered timestamps.** In-place dedupe used bulk SQL deletes that skipped ORM cascades, leaving orphaned messages, embeddings, and FTS rows. Worse, `save_conversation` and `load_conversation` let `onupdate=func.now()` and `add_message()` overwrite real `updated_at` values with current UTC or local time, breaking merge recency checks and dropping rows on second-truncated keyset cursors. Everything now uses one Python clock format and real `datetime` cursors.

- **Untrusted imports and exports.** HTML export previously escaped only lowercase `</script>` in embedded JSON and interpolated captions into `innerHTML`. It now escapes `<`, `>`, `&`, `U+2028`, and `U+2029` as `\uXXXX`, sanitizes Markdown with pinned SRI DOMPurify, and builds gallery nodes via DOM APIs. Path helpers confine media refs and conversation IDs; user SQL runs on a fresh authorizer-guarded read-only connection; `OPENAI_API_KEY` falls back only for `api.openai.com`; and TUI chat turns stay bound to the conversation they started in so switching mid-stream stops misfiling replies.

## Publishing invariants in crier 2.1.0

`crier` cross-posts Markdown articles to platforms like Mastodon, Bluesky, Dev.to, Hashnode, and Nostr while tracking state in a local registry. Version 2.1.0 (October 18) moved the CLI, MCP server, and scheduler onto one typed `prepare -> execute -> record` publishing core.

The motivating bug was a classic partial failure: if a remote publish succeeded and writing the local registry failed afterward, an agent retrying `crier_publish` through MCP saw `already_published: false` and posted a duplicate. A recovery receipt now fences the retry: step 1 surfaces the unrecorded publication from the receipt, and step 2 records it locally without a second remote write. Reconciliation also requires complete listings before recording remote deletions.

On October 21, I fixed one last Hugo mismatch: `infer_canonical_url` had derived URLs purely from file paths (ignoring `slug` and `url` front matter), and `resolve_relative_links` joined page-bundle assets against the site root instead of the page URL.

## What comes next

None of this adds a headline feature, and that is fine. If personal archives are going to stay readable decades from now, the boundary invariants matter more than another subcommand. Next up are implementing `arkiv` 0.5.0’s `write_archive()`, migrating the `*-memex` exporters onto it, and adding `FIXITY.sha256` manifests to `longecho`.

*Claude Code assisted with the codebase audits, bug fixes, and regression tests across these releases under my review; every change was verified against the repositories’ test suites.*
