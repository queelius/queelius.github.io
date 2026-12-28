---
title: "pagevault v4: Making Python and the Browser Agree on Every Envelope"
url: "https://metafunctor.com/post/pagevault-v4-envelope-parity/"
section: "post"
date: "2026-10-29"
description: "Unifying pagevault's v4 encrypted HTML envelopes into one layout, closing parser differentials between Python and WebCrypto JavaScript, and stating the real limits of static-site encryption."
tags:
  - "pagevault"
  - "cryptography"
  - "webcrypto"
  - "static-sites"
  - "hugo"
  - "security"
---

# pagevault v4: Making Python and the Browser Agree on Every Envelope

October 29, 2026
Alexander Richard Towell
6 min read
[pagevault](https://metafunctor.com/tags/pagevault/)
[cryptography](https://metafunctor.com/tags/cryptography/)
[webcrypto](https://metafunctor.com/tags/webcrypto/)
[static-sites](https://metafunctor.com/tags/static-sites/)
[hugo](https://metafunctor.com/tags/hugo/)
[security](https://metafunctor.com/tags/security/)

Any client-side encryption tool that encrypts in Python and decrypts in the browser has two parsers reading the same wire format. When those two parsers disagree on an edge case, you get a parser differential, and in cryptography parser differentials turn into security bugs.

[pagevault](https://github.com/queelius/pagevault) password-protects semi-private content on static sites (Hugo blogs, GitHub Pages, standalone HTML reports) without a server. Mark sections with `<pagevault>` tags, or wrap an entire file or static site, and `pagevault lock` replaces the plaintext with a chunked AES-256-GCM envelope plus a self-contained Web Crypto runtime. Over the past week, after several security reviews and real-browser tests, I unified how v4 envelopes sit in HTML and forced Python and JavaScript onto one strict rule set.

## The v4 envelope architecture

Version 4 replaced two older formats (attribute-embedded regions and chunked wraps) with one chunked envelope whose encrypted metadata describes the plaintext:

- **Key derivation:** PBKDF2-HMAC-SHA256 (310,000 iterations, 16-byte salt) derives a 32-byte wrapping key from `password` (or `username:password` in multi-user mode).

- **Key wrapping:** A random 32-byte Content Encryption Key (CEK) is AES-256-GCM wrapped once per user into `keys` (`{iv, ct}`). Because `keys` is independent of the chunk stream, `pagevault sync` adds or revokes users by re-wrapping the CEK without re-encrypting the payload.

- **Chunked payload:** Plaintext splits into 1 MiB chunks (`1,048,576` bytes). Chunk `i`’s 12-byte IV is `iv_base` with the big-endian 32-bit chunk index XORed into bytes 8 through 11.

- **Authenticated metadata:** `kind` (`"html_fragment"`, `"file"`, or `"site"`), `filename`, `mime`, `entry`, unpadded `size`, and a 16-byte truncated SHA-256 `content_hash` are encrypted separately under the CEK (`meta_iv`, `meta_ct`). Moving `content_hash` and unpadded `size` inside the AEAD closed an earlier 0.4.x leak where a cleartext hash let someone confirm guessed contents offline without a password, and lets the browser reject truncated chunk lists.

## One HTML layout for every envelope

Even after v4 unified the cryptography, its HTML serialization stayed split. Encrypted regions kept their scripts inside `<pagevault data-pv-v4>` and called the metadata discriminator `kind`. Wrapped files and sites left `<pagevault data-pv-chunked="true"></pagevault>` empty, placed `<script id="pv-meta">` and `<script id="pv-0">` at document level, and called the discriminator `type`. Five Python readers and two JavaScript paths tried to track both.

Now every v4 envelope lives as direct children of its own `<pagevault>` container:

```html
<pagevault data-pv-v4>
  <script type="application/json" data-pv-meta>{envelope JSON}</script>
  <script type="x-pv" data-pv-chunk="0">{base64 chunk 0}</script>
</pagevault>
```

One Python module (`pagevault/envelope_html.py`) and one JavaScript counterpart (`readV4FromScope` in `runtime/core/chunks.js`) own reading and writing it. Envelope JSON escapes every `<` as `\u003c` so it cannot end its `<script>` tag, and a test guards every inlined runtime file against stray `</script` or `<!--` sequences (comments included).

For backward compatibility, Python still falls back to reading 0.4.0 through 0.4.2 document-level wraps when a wrap container has no child envelope. `pagevault sync` rewrites them into the unified layout while keeping their older metadata and runtime working (tested in Chrome against real 0.4.2 PyPI fixtures). Locking an already-locked wrapped file is now a clean no-op rather than encrypting its container as a region, preserving `lock(lock(html)) == lock(html)`.

## Why Python and browser parity matters

After the layout unification, a Codex review and an automated security review hunted for places where Python and the browser still disagreed. They found four real bugs:

1. **Revocation bypass via a stray envelope.** If a 0.4.x wrapped document held a stray `data-pv-meta` copy alongside `#pv-meta`, `pagevault sync` rotated keys on the ID-based envelope while the file’s older embedded runtime kept opening the stale copy. A removed user could still decrypt (reproduced in Chromium). Now a wrapped document must contain **exactly one** envelope anywhere in the document; any extra or nested envelope script is rejected.

2. **JSON and chunk-index drift.** Python’s `int("00")` accepted leading zeros that JavaScript rejected; Python’s `json.loads` accepted `NaN` and `Infinity` that `JSON.parse` rejected; JavaScript treated `1.0` as `1` while Python’s `isinstance(1.0, int)` refused it. Both readers now enforce one rule set: strict JSON (no `NaN`/`Infinity`), integral `chunk_count` with `1.0 == 1`, and canonical decimal indices `0 .. chunk_count - 1` (`"7"`, never `"07"`) with no duplicates or gaps. A shared corpus of 33 valid and hostile containers runs through both Python and JS tests and must agree on every case.

3. **Untrusted `chunk_count` memory exhaustion.** Validating chunk completeness by allocating a list of length `chunk_count` let a tiny file claiming `10^15` chunks exhaust memory. The check now compares observed indices against `chunk_count` without allocating proportional to the untrusted header.

4. **Validating the wrong container.** `pagevault inspect --check` used to skip a broken wrap container and check a region instead. It now inspects the primary wrap container first and fails if its envelope is invalid.

## Credentials, symlinks, and bundled sites

Three adjacent hardening fixes landed in the same week:

- **Remembering keys, never passwords.** “Remember me” previously stored plaintext passwords in `localStorage` or `sessionStorage`, exposing a reused password to any script on the origin (or any local HTML file on `file://` in Chrome). It now stores a **non-extractable `CryptoKey`** in IndexedDB for persistent remembering (scoped to the envelope’s salt, with expiry and `#pagevault_logout` cleanup), or key bytes in `sessionStorage` for tab-only sessions, purging legacy plaintext entries on load. `sync` passes the configured salt consistently so one remembered key keeps opening sibling regions and pages.

- **Owner-only configs and opt-in symlinks.** Commands writing `.pagevault.yaml` now write atomically with mode `0600` (`0700` for global config directories), and `pagevault audit` flags looser permissions. Symlinks took two tries: first `atomic_write` replaced symlinks everywhere (detaching configs symlinked from a dotfiles repo), then following symlinks everywhere let a planted symlink in `_locked/` or `_unlocked/` redirect writes to any user-writable file. Output writers now always replace symlinks, and `follow_symlinks=True` is opt-in strictly for config files.

- **Site-bundle isolation.** In `lock --site` bundles, the iframe `postMessage` bridge requires a per-render token and same-origin check (blocking foreign pages navigated inside the iframe from reading bundled files), the `fetch()` shim is injected at the top of `<head>` before page scripts run, hidden paths (`.git`, `.env`, `.pagevault.yaml`) are excluded, and zip extraction validates resolved paths against traversal and Windows drive-qualified names.

## Threat-model limits of static-site encryption

Parser parity does not change the hard limits of encrypting content on a static host:

- **Offline brute force is always possible.** Anyone who fetches the HTML gets the salt, the 310,000 PBKDF2 iterations, and the wrapped CEKs. Weak passwords fall to GPUs; use a real passphrase.

- **Metadata still leaks.** Even with encrypted filenames and hashes, an observer sees `total_size` (unless `--pad` is used), `chunk_count`, and the count of entries in `keys`.

- **Revocation is forward-looking only.** `pagevault sync` blocks removed users from newly published versions, never from copies they already downloaded or saved from git history.

- **You still trust the host and origin.** A compromised static host or an XSS bug elsewhere on the same origin can serve altered JavaScript and capture passwords or plaintext at unlock time.

Within those bounds, `pagevault` does its actual job: keeping casual visitors, crawlers, and static-host storage out of semi-private pages without running a server.

*Claude Code and Codex assisted with the security reviews, layout refactor, and Python/browser parity tests under my direction; all changes were verified with pytest, Node unit tests, and Playwright runs in Chrome.*
