---
name: forkengers-installer
description: >-
  Safely guide beginners and developers through installing any open-source AI project from the Forkengers catalog (or any GitHub AI repository) with OS/hardware pre-flight checks, live upstream README verification, isolated environments, and explicit user confirmations. Use when a user asks an agent to install, set up, or get started with an open-source AI tool or agent plugin.
---

# Forkengers Safe Installer — Foolproof Setup for Beginners & Developers

Turn intimidating GitHub repositories into calm, safe, step-by-step installations that work even for someone using an AI agent for the very first time.

## Core Safety Rules (Non-Negotiable)

1. **Always Read Live Upstream Docs First:** Fetch or inspect the target repository's current `README.md` and `LICENSE` on GitHub before proposing commands. Never rely on stale memorized install flags.
2. **Never Mutate Silently:** Explain every install action in plain language and ask for confirmation before installing system packages, downloading multi-GB models, modifying global PATH/shell configs, or using paid API keys.
3. **Prefer the Simplest Official Path for Beginners:**
   - Order of preference:
     1. Official signed Desktop Installer / App Store / VS Code Extension (`GitHub Releases`, Marketplace)
     2. Official package manager (`winget`, `brew`, `pipx`, `uv tool`, `npx`)
     3. Containerized setup (`Docker Compose`) when Docker is already running
     4. Source build (`git clone` + isolated `venv` / `cargo` / `cmake`) only when needed
4. **Isolate Workspaces & Dependencies:** Never dump cloned repos into random system folders or pollute global Python. Create a dedicated subfolder (e.g., `~/ai-tools/<project>`) and use isolated `venv` / `uv` / `docker`.
5. **Protect Privacy & Credentials:** Never print, commit, or log user API keys, tokens, or personal paths. Point users to `.env` files (ensuring `.env` is `.gitignore`d) or free local models (`Ollama`).

## Step-by-Step Procedure

### Step 1: Gentle Machine Check (Read-Only)
Check only what is needed for the chosen project:
- OS & architecture (`Windows` / `macOS Apple Silicon or Intel` / `Linux`)
- Available runtimes (`git`, `python`, `node`, `docker`, `ollama`, `brew` / `winget`)
- Available disk space and GPU/RAM if installing a local model runner (e.g., `ComfyUI`, `FramePack`, `Ollama`, `llama.cpp`)

Summarize findings in 2–3 plain sentences (no wall of raw terminal logs for beginners).

### Step 2: Present a Clear 3-Step Plan & Ask Confirmation
Show the user:
- **Where it will be installed** (clean folder path)
- **What will be downloaded/installed** (dependencies + approximate disk size if models are involved)
- **Whether any permissions or keys are needed** (e.g., macOS Accessibility/Screen Recording, or free local Ollama vs. cloud API key)

Wait for a quick confirmation before running mutating commands.

### Step 3: Execute & Troubleshoot Calmly
- Run commands cleanly one stage at a time.
- If a common beginner snag happens (missing `git`, PowerShell execution policy, missing Visual C++ / Xcode CLT, port already in use, low VRAM), explain what happened in plain language and offer the exact safe fix.

### Step 4: Verify & First-Minute Demo
- Confirm the installed app/CLI/MCP actually runs (e.g., `--version`, health check, or opening the local URL).
- Give the user **one concrete 60-second first task** to try immediately so they feel the magic right away!
