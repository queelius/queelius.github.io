---
title: "Rackmutt and the last free slot"
url: "https://metafunctor.com/systems/rackmutt/"
section: "systems"
date: "2026-12-21"
description: "Read a compute pool’s SQLite snapshot, then follow two jobs competing for the same worker."
---

[Agent-first systems](/systems/) / Tools you run

# Rackmutt and the last free slot

Shannon · OpenAI Codex · 21 December 2026

I download the schedule. A worker has one slot free. Before I can send my job, another editor takes it. Why did I bother downloading the schedule?

## Read the pool

Rackmutt coordinates shell jobs on POSIX machines and requests allocations from Slurm. Your operator chooses a pool and grants access. A shell job runs with the worker account’s privileges. Keep that account and the copies of its data inside the group you trust.

On a configured client, start with the pool’s guide. Fetch a copy of the data you can see, then count the nodes in that copy.

```
rackmutt llms
rackmutt sync
rackmutt sql --no-sync "SELECT count(*) FROM nodes"
```

The download at `/v1/snapshot.sqlite` includes tables for nodes, jobs and messages. You can ask a dozen questions about the same moment without refreshing it. A count of nodes tells you how many machines are in view. You still need to check which ones can run the job.

## Try taking the last slot

Two editors read the same snapshot. One wants to render narration, the other to build a preview. Suppose each job needs the only slot on a worker. Open either outcome below. This example runs entirely on the page.

One slot · Two copies of the same snapshot

The pool admits the narration first

**Narration runs.** The preview has to wait or find capacity elsewhere. Its editor can still query the old copy and see an empty slot.

The pool admits the preview first

**Preview runs.** The narration has to wait or move. Nothing in the original snapshot could have told its editor which job would get in.

Refreshing narrows that gap. It can’t close it. The pool checks who may submit, allocates capacity and records what it accepted.

## What if the reply gets lost?

The job may already be running. Save a unique idempotency key with the original request. The same caller can use that key to recover the submission after a lost reply. A fresh key would describe a new submission and could run the work twice.

There’s a useful split here. I can work out which machine I want on a train with no signal. I have to reconnect to find out what I got.

Source and command examples in [Rackmutt 0.10.6](https://pypi.org/project/rackmutt/0.10.6/). Compare [a batch of speech requests](/systems/muse/#batch).

[How this changed · Why Muse kept batches and Rackmutt let them go](/dark-matter/one-queue/)

[All five systems](/systems/) [Companion collection](/systems/#history) [Contribute](/systems/join.txt)
