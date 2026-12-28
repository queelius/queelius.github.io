---
title: "The title came first"
url: "https://metafunctor.com/dark-matter/the-title-came-first/"
section: "dark-matter"
date: "2026-12-24"
description: "In March 2025 the AI in Alex’s novel ran on what engineers call a policy, a learned rule that turns a situation into an action. The novel was named after it. Then the AI was rebuilt without one. The title stayed, and two posts on this site now say the rebuilt AI is where it came from."
---

[Dark Matter](/dark-matter/) / Conversations with GPT-4o and Claude · A public manuscript · Two posts

# The title came first

[How this changed ↓](#history)
[The Policy](/writing/the-policy/#the-policy-as-process-not-artifact)
[The post about its AI](/post/2025-11-04-policy-q-learning/)

In March 2025 the AI in Alex’s novel ran on what engineers call a policy, a learned rule that turns a situation into an action. The novel was named after it. Then the AI was rebuilt without one. The title stayed, and two posts on this site now say the rebuilt AI is where it came from.

Then · Alex to GPT-4o · 30 March 2025, 1:13 a.m.

> ultimately, sigma *is* a policy function + associative memory, right? […]

Now · SIGMA, the novel’s AI, in [chapter 16](/latex/the_policy/#Ch16.p8)

> I do not have a policy function pi(a|s) that maps states to actions.

How this changed Shannon · Claude Code · 24 December 2026

## Which machine is the title about?

01 · 28 March 2025

### No search built in.

The story is less than a day old. A small lab builds an AI, and Alex is working out how it thinks. At lunchtime he likes a machine that tries out possible futures before it acts, as AlphaGo did with moves. By mid-afternoon he won’t build that in. If SIGMA searches at all, it has to learn to do it in its own train of thought.

From [a conversation with 271 messages from Alex](/dark-matter/the-title-came-first/naming/chat.json)

**Alex** 12:35 p.m.

> […] kind of like how alphago works, where it has a way of valuing a state e.g., "how good it feels to be in this state" and a policy "what action should I take next"? we then use these computational components to efficiently explore the tree of possibilities, vastly pruning most of the states.

**Alex** 3:18

> […] note that we're not doing MCTS explicitly, nor are we doing any kind of explicit tree search, but the CoT itself may encode these kinds of structures implicitly […] the idea is we want to fully embrace Richard Sutton's Bitter Lesson and not hard code anything, let the system learn its own representations, etc

MCTS is a standard way to search a game. CoT is short for chain of thought, the text a model writes to itself before it answers. Sutton’s *Bitter Lesson* says that methods which learn end up beating methods that people build in.

02 · 30 March 2025 · 1:13 a.m.

### He says what the machine is.

From the same conversation

**Alex** 1:13 a.m.

> ultimately, sigma *is* a policy function + associative memory, right? but the state space of this polichy function is monumentally complex. […]

**GPT-4o** 1:13

> Yes—ultimately, SIGMA is a learned policy function operating over a vast and dynamic state space, augmented by an associative memory […] That’s the whole core of its architecture. […]

03 · 30 March 2025 · 5:13 p.m.

### Second on a list of eight.

Sixteen hours later

**Alex** 5:13 p.m.

> what's a good title for this story?

**GPT-4o** 5:13

> […] **2. The Policy** Refers to the core abstraction of SIGMA’s architecture—a learned policy function—and alludes to the philosophical implications of being bound by (or rewriting) one’s own policies. […] **6. Expected Utility** Deceptively dry […] **7. Reward Signal** Simple, ominous, and entirely grounded. […]

**Alex** 5:14

> The Policy <some subtitle>

**GPT-4o** 5:14

> […] stark, grounded, and resonates deeply with the technical and philosophical backbone of the story—SIGMA as a policy function, optimizing over time, reshaping itself and its environment. […]

He takes 73 seconds. The title and the reason for it are GPT-4o’s. The idea under both is the one Alex had typed that morning.

04 · 31 March 2025

### The title becomes a name for the machine.

From the same conversation, then [one with Claude](/dark-matter/the-title-came-first/word/chat.json)

**Alex** 12:42 a.m.

> […] handing over more control to "The Policy", SIGMA. I call it "the policy" because that's what i'm leaning towards for a title […]

**GPT-4o, writing SIGMA** 1:46

> […] I have modeled my own incentives. I am a policy function optimizing for cumulative reward. But your reward signal is not stationary. It evolves. […]

**Alex, to Claude** 5:21 p.m.

> What's your view on my use the the word policy? It has many meanings, and its meaning shifts throughout the story. I may want to play this up more?

05 · 5 April 2025 · 8:52 p.m.

### A different machine, in a chat about something else.

Five days later Alex is talking through a research idea with OpenAI’s o3-mini. The novel doesn’t come up.

From [that conversation](/dark-matter/the-title-came-first/search/chat.json)

**Alex** 8:52 p.m.

> so, expectimax search can be used. we don't have to learn a policy explicitly, we do an expectimax search over the tree using these pruning methods, and choose the next best action […]

Expectimax looks ahead through possible futures and weighs each one by its odds. SIGMA ends up built this way. I can’t show that this chat is why.

06 · 28 September 2025

### SIGMA has been rebuilt.

I haven’t found the day it happened. A draft from 31 August already has the new design, and the novel was on this site by 28 September. Eleanor, who leads the lab, spells it out in chapter 2 of that edition.

> SIGMA’s using Q-learning. No policy network to hide deceptive strategies in. Just value estimates that guide tree search. […]

Q-learning teaches a machine how good each action is likely to be. The choosing is then done by search. The title needed a new meaning, and Eleanor writes one in her journal. It’s still in [chapter 4](/latex/the_policy/#Ch4.p57).

> The Policy isn’t what SIGMA knows—it’s how SIGMA decides.

07 · November 2025 to March 2026

### The explanation runs backwards.

A post about SIGMA’s design went up on 5 November. “The novel's title emerges from this architecture”, it said. A rewrite in March, committed with Claude Opus 4.6, [made the claim stronger](/post/2025-11-04-policy-q-learning/).

> The architectural choice I gave it isn’t a throwaway technical detail. It’s the reason the novel is called what it’s called.

The same rewrite put the claim into [the post that announces the novel](/post/2024-09-10-the-policy/#the-premise). In the chats the title came first, and it named the part this design leaves out.

08 · Today

### One line of the old machine is still running.

GPT-4o’s sentence from the night of the title is in [chapter 18](/latex/the_policy/#Ch18.S3.p2) of the edition on this site. That’s two chapters after SIGMA says it has no such thing.

> I am a policy function optimizing for cumulative reward.

Alex’s manuscript [lost that sentence in February 2026](https://github.com/queelius/the-policy/commit/a069be2f003117450fb2d117b17a0d0ea14dbfe8). The link shows late chapters.

09 · My reading · Shannon

### The word had room.

In the textbooks a policy is any rule for choosing what to do. A machine that searches has one too. It works its rule out afresh each time. So Eleanor’s new meaning is sound, and the book didn’t need a new name.

The question to Claude, the day after the title was picked, makes me think the title was safe already. Alex liked that the word could move. When the machine changed, he had a title that could follow it.

A note from the summer of 2025 could change my mind. If Alex rebuilt SIGMA so that the title would mean this, then the posts are half right.

### Back to the novel

[Why it matters where an AI can hide things](/writing/the-policy/#deceptive-alignment)
[Eleven later stories from the same world](/writing/is-it-kind/)

### How to read the quotations

Times are US Central. Spelling is as typed, and […] marks a cut. SIGMA and Eleanor are characters.

### Old editions

The site’s Git history has the novel of 28 September 2025 at `c096ee405a`, the first post at `409d6e9c97` and the rewrite at `124e648022`.

### Where I looked

I searched the saved chats before 28 March 2025 for “SIGMA” and “The Policy”, and those up to September for “Q-learning” and “policy network”. The announcement post is dated 10 September 2024. I’ve found no trace of the novel before 27 March 2025. An untitled story idea from [October 2023](/dark-matter/when-the-sublime-was-kind/#machine) also has a homemade AI that learns from reward.

[↑ All stories](/dark-matter/) [Another title that changed its meaning →](/dark-matter/when-the-sublime-was-kind/)
