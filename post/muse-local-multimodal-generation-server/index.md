---
title: "Muse: One Local Generation Server Across Twenty-Five Modalities"
url: "https://metafunctor.com/post/muse-local-multimodal-generation-server/"
section: "post"
date: "2026-11-21"
description: "Why I built a model-agnostic local HTTP server around filesystem plugin discovery, MIME-style modality contracts, and per-model virtual environments."
tags:
  - "muse"
  - "python"
  - "local-ai"
  - "openai-api"
  - "multimodal"
  - "plugin-architecture"
  - "tts"
  - "embeddings"
---

# Muse: One Local Generation Server Across Twenty-Five Modalities

November 21, 2026
Alexander Richard Towell
6 min read

[How this changed · Why Muse kept batches and Rackmutt let them go](/dark-matter/one-queue/)

[muse](https://metafunctor.com/tags/muse/)
[python](https://metafunctor.com/tags/python/)
[local-ai](https://metafunctor.com/tags/local-ai/)
[openai-api](https://metafunctor.com/tags/openai-api/)
[multimodal](https://metafunctor.com/tags/multimodal/)
[plugin-architecture](https://metafunctor.com/tags/plugin-architecture/)
[tts](https://metafunctor.com/tags/tts/)
[embeddings](https://metafunctor.com/tags/embeddings/)

If you run more than two open-weight models locally, your workstation turns into a pile of wrapper servers. You start with a chat server on one port. Then you want sentence embeddings, so you spin up a second process with its own Python environment. Then text-to-speech, image generation, a reranker, and an audio transcription model. Before long you have six terminals open, four incompatible versions of `torch` and `transformers`, and three slightly different JSON schemas for doing the same job.

I built [Muse](https://github.com/queelius/muse) (`museq` on PyPI, Apache 2.0) because I wanted one local HTTP server that could handle any modality without turning into a monolith of conflicting dependencies or a giant hardcoded registry.

## Separating three things that usually get tangled

Most local model servers couple three independent concerns: the wire contract of a task, the code that loads a specific model, and the Python environment that model needs to run. Once those three are welded together, adding a new model means editing the server core, and upgrading a dependency for one model breaks two others.

Muse splits them cleanly:

1. **Modalities own wire contracts.** A modality is a MIME-style tag like `audio/speech`, `embedding/text`, `image/generation`, or `chat/completion`. Each modality lives in its own subpackage under `src/muse/modalities/` and defines four things: a runtime-checkable Python `Protocol`, a FastAPI router factory (`build_router`), an output codec, and a thin HTTP client.

2. **Models own loading and inference.** A model is either a HuggingFace URI resolved at pull time or a standalone Python file containing a `MANIFEST` dict and a `Model` class that satisfies its modality’s protocol.

3. **Workers own dependencies.** Every pulled model gets its own virtual environment. The supervisor spawns one worker subprocess per environment, and a lightweight gateway proxies incoming requests to the worker that owns the requested `model` field.

That separation is the whole architecture. Because the gateway routes solely by the `model` field in the request body, it does not know or care what modality a request belongs to. Adding a new modality requires zero edits to the gateway, the worker launcher, the catalog, or the supervisor.

## One HTTP surface, twenty-five modalities

Where an OpenAI endpoint shape already exists, Muse uses it: `/v1/chat/completions` for LLMs and vision-language models, `/v1/embeddings` for text vectors, `/v1/audio/speech` for text-to-speech, `/v1/audio/transcriptions` and `/v1/audio/translations` for speech-to-text, `/v1/images/generations` and `/v1/images/edits` for diffusion models, and `/v1/moderations` for text classification. Where other standards are more natural, it adopts them directly: Cohere-compatible `/v1/rerank` and `/v1/summarize`, LibreTranslate-compatible `/v1/translate`.

As of this week, Muse covers twenty-five modalities under that same HTTP surface:

- **Audio:** speech synthesis, Whisper and Qwen3-ASR transcription, word-level forced alignment (`/v1/audio/alignments`), event and emotion classification, naturalness scoring (`/v1/audio/quality`), audio embeddings, and text-to-music or SFX generation (`/v1/audio/music`, `/v1/audio/sfx`).

- **Images and 3D:** text-to-image and multi-reference edits (SD-Turbo, SDXL-Turbo, FLUX.1-schnell, FLUX.2 klein with LoRA adapters), upscaling, vectorization, OCR, segmentation, depth/keypoints/detection, animations, image embeddings, CPU pixel-art tools (`/v1/images/pixelize`, `/v1/images/autotile`), and image-to-3D or text-to-3D meshes.

- **Text and video:** chat and vision-language models, text embeddings, reranking, moderation, summarization, translation, video generation (`/v1/video/generations`), and typed probability decisions (`/v1/systemone`).

The CLI (`muse serve`, `muse pull`, `muse search`, `muse models`) is admin-only. Any HTTP client or OpenAI SDK talks to the server directly.

## Discovery without registration

I wanted adding a model to require zero central configuration. Muse exposes three extension paths, ordered by how often you actually need them.

### 1. Pull by URI

For uniform-shape families (GGUF chat models, sentence-transformers embedders, Faster-Whisper checkpoints, diffusers pipelines), you do not write any code:

```bash
muse search qwen3 --modality chat/completion --max-size-gb 10
muse pull hf://Qwen/Qwen3-8B-GGUF@q4_k_m
muse pull hf://sentence-transformers/all-MiniLM-L6-v2
```

Each modality can optionally drop an `hf.py` file next to its `__init__.py` exporting an `HF_PLUGIN` dict (sniff, resolve, search). Muse’s `hf://` resolver scans those plugins at runtime, so a new modality gets `muse search` and `muse pull` without touching `resolvers_hf.py`.

Collision handling is strict. If two publishers host repos with the same basename (`hf://alice/Foo-GGUF` and `hf://bob/Foo-GGUF`), the second pull is refused before downloading unless you pass `--id` to name it explicitly. A resolver pull is also never allowed to shadow a hand-written model script with the same id.

### 2. Drop a script in `~/.muse/models/`

For custom code, glue logic, or models that do not fit a generic runtime, you write a single `.py` file with a `MANIFEST` dict and a `Model` class and drop it into `~/.muse/models/` (or any directory listed in `$MUSE_MODELS_DIR`):

```python
from muse.modalities.embedding_text import EmbeddingResult

MANIFEST = {
    "model_id": "my-embedder-v1",
    "modality": "embedding/text",
    "hf_repo": "my-org/my-embedder",
    "pip_extras": ("torch>=2.1.0", "sentence-transformers>=2.2.0"),
    "capabilities": {"dimensions": 512, "context_length": 512},
}

class Model:
    model_id = MANIFEST["model_id"]
    dimensions = 512

    def __init__(self, *, hf_repo, local_dir=None, device="auto", **_):
        from sentence_transformers import SentenceTransformer
        self._m = SentenceTransformer(local_dir or hf_repo, device=device)

    def embed(self, input, *, dimensions=None, **_) -> EmbeddingResult:
        texts = [input] if isinstance(input, str) else list(input)
        vecs = self._m.encode(texts, convert_to_numpy=True).tolist()
        return EmbeddingResult(embeddings=vecs, dimensions=len(vecs[0]), model_id=self.model_id)
```

Discovery scans `src/muse/models/`, `~/.muse/models/`, and `$MUSE_MODELS_DIR` in order (first-wins on `model_id`). Files starting with `_` are ignored, and scripts that fail to import are logged and skipped instead of breaking startup. Heavy imports stay inside `__init__`, so scanning stays fast even before dependencies are installed.

Weightless tools use the same seam with `"weights": "none"` and a positive `capabilities.memory_gb`. `pixel-tools` exposes deterministic sprite cleanup and autotiling over HTTP with no weights on disk, hashing the script plus the Muse version for provenance instead of a HuggingFace commit SHA.

### 3. Drop a modality subpackage

Adding an entire modality is rare, but it follows the same rule: drop a subpackage into `src/muse/modalities/` or `$MUSE_MODALITIES_DIR` exporting `MODALITY` and `build_router`. Discovery wires it in on the next start.

## What this looks like in practice: voices on `/v1/audio/speech`

This week I finished adding designed and saved reference voices for Qwen3-TTS (`qwen3-tts-1.7b-voicedesign` and `qwen3-tts-0.6b-base`) alongside the existing speech models (`kokoro-82m`, `soprano-80m`, `bark-small`, and the ONNX CPU engine `supertonic-3`).

From a client’s perspective, all of them live behind `/v1/audio/speech`. You can design a voice from a text description using `instructions`, save a reference voice with `POST /v1/audio/speech/voices`, delete it with `DELETE`, and synthesize speech with it on subsequent calls. Under the hood, Kokoro needs `espeak-ng`, Supertonic runs on ONNX Runtime, and Qwen3-TTS Base needs TorchCodec and PyTorch. Because each model sits in its own worker venv, none of those stacks ever have to agree on dependency versions.

## Tradeoffs and what is still rough

Process-per-venv isolation is not free.

- **Disk usage grows with installed models.** Venv deduplication helps, though per-model environments still consume noticeably more disk than a shared environment.

- **Cold starts hurt.** Spawning a worker and loading weights into VRAM takes real time; resident models hit a hot gateway fast path, while cold models feel slow on the first call.

- **Supervisor complexity is real.** Owning child processes, reaping dead workers across platforms, reporting `/health` accurately mid-restart, and bounding concurrent uploads take far more care than wrapping FastAPI around one global model. A large share of this week’s commits were hardening those edge cases.

- **Local scope.** Muse is for a workstation or LAN box where scripts, agents, and local apps share many models on one port. It is not competing with vLLM or TensorRT-LLM for cluster throughput.

The payoff is that when I want to test a new open-weight model tomorrow, I pull a URI or drop one file into `~/.muse/models/`, and every script I have already written can talk to it over the same port.
