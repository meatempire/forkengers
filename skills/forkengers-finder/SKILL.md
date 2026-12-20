---
name: forkengers-finder
description: >-
  Recommend verified open-source AI tools, classic & AI game ports, cross-OS/hardware replicas, and modular agent plugins from the Forkengers catalog tailored to a user's goal, OS, RAM/GPU, and privacy constraints. Use when a user asks for an open-source, local, or cross-platform project inspired by pioneering AI tools or classic games (e.g., OpenAI Skydive, Claude Cowork, OpenClaw, Manus, Perplexity, NotebookLM, ElevenLabs, Wispr Flow, Cursor, Devin, Sora, CS:GO, Pokémon, Zelda 64, RollerCoaster Tycoon 2, Morrowind, Red Alert, or Minecraft).
---

# Forkengers Finder — Match the Right Open-Source Replica to Any Machine

Help developers and beginners find verified open-source alternatives that run on their actual OS and hardware instead of hitting macOS-only, CUDA-only, or subscription paywalls.

## Workflow

1. **Load the Verified Catalog**
   - If you are inside a cloned `forkengers` repository, read `data/projects.json`.
   - If installed standalone as a skill/plugin without the local repo, fetch the live JSON catalog from:
     `https://meatempire.github.io/forkengers/data/projects.json`
     (or read `https://meatempire.github.io/forkengers/llms.txt` for a compact summary).
   - Never fabricate repositories, star counts, or platform claims outside verified data.

2. **Understand the User in Plain Language**
   - Identify:
     - What proprietary or restricted tool/workflow they want to replace (e.g., Skydive, NotebookLM, ElevenLabs, local video, coding agent, MCP plugin).
     - Their operating system (`Windows`, `macOS`, `Linux`, `Android`, `iOS`) and hardware (`Apple Silicon`, `NVIDIA GPU + VRAM`, `AMD ROCm`, `CPU-only`, or `SBC/Edge`).
     - Whether they want **100% offline/local** (`Ollama` / `GGUF` / `MLX`) or **BYOK** (bring your own API key).
   - If the user is a beginner, do not overwhelm them with jargon — ask at most 1–2 simple questions (e.g., "Are you on Windows, Mac, or Linux?").

3. **Recommend Top 1–3 Matches Clearly**
   For each recommended project from `data/projects.json`, present:
   - **Project & Link:** `name` (`https://github.com/<repo>`) and license (`license`)
   - **Why It Fits Your Machine:** How `breakthrough` removes `originalLimitation` on their OS/hardware
   - **Easiest Install Path:** `installMethod` and key prerequisite from `agentInstallNotes`
   - **Honest Caveats:** Clearly mention preview status, mixed licenses (e.g., Core MIT / EE or Core Apache-2.0 / FSL), or hardware limits (e.g., Linux-only, Apple Silicon-only).

4. **Offer Seamless Handoff to Installation**
   - End by asking: *"Want me to install one of these step-by-step on your machine safely?"*
   - If the user says yes, activate `forkengers-installer`.
