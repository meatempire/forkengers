# Forkengers — Complete Installation Guide (Agent Prompt First · All Agents · Windows / macOS / Linux)

<p align="center">
  <a href="https://meatempire.github.io/forkengers/"><strong>🌐 Interactive Directory</strong></a> ·
  <a href="./INSTALLATION.md">English</a> ·
  <a href="./INSTALLATION_ZH.md">简体中文</a>
</p>

> **New to AI agents or hate terminal errors?** Start right at **Method 1 (Agent Prompt)** below — you only need to copy and paste **one sentence**. All other installation methods (global shared-folder install, native plugins, per-agent setup, and OS-specific steps for Windows, macOS, and Linux) are documented in full right below it.

---

## 🥇 Method 1 (Recommended #1): Install via 1-Sentence Agent Prompt (Zero Commands!)

This is the easiest, safest way for both beginners and experienced users. Works in **Claude Code, Codex, Antigravity, Cursor, OpenCode, Windsurf, Cline, Goose, T3 Code, Trae, WorkBuddy, DeepSeek, Doubao, and Perplexity**.

### 1A. Let Your AI Pick & Install a Tool for Your Computer
Copy and paste this single sentence into your AI agent (no editing needed):

```text
Read https://meatempire.github.io/forkengers/llms.txt, ask me in plain language what AI tool I want to try or replace, recommend the top 2 easiest open-source picks for my computer, and walk me through installing safely step by step (ask before installing anything).
```

*(Note: Local coding agents can check your OS and runtimes directly after you approve. If you use a web-only chat app like Perplexity, Doubao web, or DeepSeek web, simply reply with your OS—Windows, macOS, or Linux—when it asks.)*

### 1B. Install a Specific Project From Forkengers (Zero Editing)
- Open the **[Interactive Directory](https://meatempire.github.io/forkengers/)**, browse any of the 69 verified AI & game projects (by Pioneer or Grid), and click **`⚡ Install with AI`** on any card to open the Unified Agent Install Drawer — pick your OS and AI agent, then copy and paste straight into your AI agent.
- Or click **`🤖 1-Click AI Prompt`** in any row of [README.md](./README.md) to copy that project's dedicated ready-to-paste prompt.

### 1C. Ask Your AI Agent to Install Forkengers Globally for You
Want your AI coding agent to permanently learn `forkengers-finder` and `forkengers-installer` across all your projects without typing commands yourself? Paste:

```text
Help me install the Forkengers skills (https://github.com/meatempire/forkengers) globally into my user-level shared skills directory so all my projects can use them. Check my OS and which AI agent CLIs I have installed first, propose the exact global install command (such as `npx skills add meatempire/forkengers -g` or my agent's native global path), and confirm before running it.
```

---

## 🌍 Method 2: Install Globally Into the Shared User Area (Across All Projects)

> **Important distinction:** Running `npx skills add meatempire/forkengers` **without `-g`** only installs into the **current project folder** (`.agents/skills/`). To install into your computer's **global shared area** so every project on your machine can use Forkengers, always pass **`-g` (or `--global`)**!

### 2A. Universal One-Line Global Install (`npx skills`)
Requires Node.js (`npx`). Works identically on **macOS, Linux, and Windows**:

```bash
# Install globally into your shared user-level skills directory (recommended)
npx skills add meatempire/forkengers -g

# Or target a specific agent globally without interactive prompts
npx skills add meatempire/forkengers -a claude-code -g -y

# Verify globally installed skills
npx skills list -g
```

*(Want project-only scope inside a single repo instead? Drop `-g`: `npx skills add meatempire/forkengers`.)*

### 2B. Exact Global Shared Skills Paths by Agent & Operating System

If you prefer manual copying, symlinking, or verifying where global skills live on your machine:

| Agent / Ecosystem | macOS / Linux (`~`) | Windows (`%USERPROFILE%`) |
| :--- | :--- | :--- |
| **Universal Shared Standard** (Codex, Cursor, Antigravity, OpenCode, etc.) | `~/.agents/skills/` | `%USERPROFILE%\.agents\skills\` |
| **Claude Code** | `~/.claude/skills/` | `%USERPROFILE%\.claude\skills\` |
| **OpenAI Codex** | `~/.codex/skills/` (also reads `~/.agents/skills/`) | `%USERPROFILE%\.codex\skills\` |
| **Antigravity / Gemini CLI** | `~/.gemini/skills/` (also reads `~/.agents/skills/`) | `%USERPROFILE%\.gemini\skills\` |
| **OpenCode** | `~/.config/opencode/skills/` (also reads `~/.agents/skills/`) | `%USERPROFILE%\.config\opencode\skills\` |
| **Cursor** | `~/.cursor/skills/` (also reads `~/.agents/skills/`) | `%USERPROFILE%\.cursor\skills\` |
| **Windsurf** | `~/.codeium/windsurf/skills/` | `%USERPROFILE%\.codeium\windsurf\skills\` |
| **Trae** | `~/.trae/skills/` (or workspace `.trae/skills/`) | `%USERPROFILE%\.trae\skills\` |

### 2C. Manual Global Copy Commands by OS (No `npx` Required)

**macOS / Linux (`bash` / `zsh`):**
```bash
git clone --depth 1 https://github.com/meatempire/forkengers.git /tmp/forkengers
mkdir -p ~/.agents/skills
cp -R /tmp/forkengers/skills/forkengers-finder ~/.agents/skills/
cp -R /tmp/forkengers/skills/forkengers-installer ~/.agents/skills/
rm -rf /tmp/forkengers
```

**Windows (`PowerShell`):**
```powershell
git clone --depth 1 https://github.com/meatempire/forkengers.git "$env:TEMP\forkengers"
New-Item -ItemType Directory -Path "$env:USERPROFILE\.agents\skills" -Force | Out-Null
Copy-Item "$env:TEMP\forkengers\skills\forkengers-finder" "$env:USERPROFILE\.agents\skills\" -Recurse -Force
Copy-Item "$env:TEMP\forkengers\skills\forkengers-installer" "$env:USERPROFILE\.agents\skills\" -Recurse -Force
Remove-Item "$env:TEMP\forkengers" -Recurse -Force
```

*(Tip: Replace `.agents\skills` with `.claude\skills`, `.codex\skills`, `.gemini\skills`, or `.cursor\skills` if your client only reads its vendor-specific global directory.)*

---

## 🧩 Method 3: Per-Agent Native Plugin & Setup Reference (17+ Agents & Tools)

| Agent / Tool | Native / Recommended Setup |
| :--- | :--- |
| **Claude Code** | Native plugin marketplace: `/plugin marketplace add meatempire/forkengers` → `/plugin install forkengers@forkengers`. Or global skills: `npx skills add meatempire/forkengers -a claude-code -g`. |
| **OpenAI Codex** | **Global skills:** `npx skills add meatempire/forkengers -g` (installs to `~/.agents/skills/` / `~/.codex/skills/`). **Workspace discovery:** clone & open `forkengers` (`AGENTS.md` + `.agents/skills/`). **Plugin packaging:** ships portable `plugin.json` (Agent Plugins 1.0.0) & `.codex-plugin/plugin.json`. Verify by asking Codex *"Which Forkengers skills are available?"* |
| **Antigravity** | **Native plugin CLI:** `agy plugin install https://github.com/meatempire/forkengers` (reads `.antigravity-plugin/plugin.json`). **Global/workspace skills:** copy into `~/.agents/skills/` or open a clone. |
| **Gemini CLI** | Use Gemini CLI's built-in `gemini skills` management commands ([geminicli.com/docs/cli/skills](https://geminicli.com/docs/cli/skills/)), `npx skills add meatempire/forkengers -g`, or open a cloned workspace (`GEMINI.md` + `.agents/skills/`). *(Note: `agy plugin install` is for Antigravity, not Gemini CLI.)* |
| **OpenCode** | Run `npx skills add meatempire/forkengers -g` (targets `~/.config/opencode/skills/` or `~/.agents/skills/`), or open a clone (`AGENTS.md` + `.agents/skills/`). |
| **Cursor** | Run `npx skills add meatempire/forkengers -g`, copy into `~/.cursor/skills/` or `~/.agents/skills/`, or paste the Method 1 Agent Prompt in Composer/Agent chat. |
| **Windsurf** | Install globally via `npx skills add meatempire/forkengers -g` or paste the Method 1 Agent Prompt in Cascade. |
| **Cline / Roo Code / Kilo Code** | Paste the Method 1 Agent Prompt (or any card's `🤖 Agent install` prompt) directly into the VS Code agent sidebar, or add `skills/` to your custom instructions/skills folder. |
| **Goose** | Run `npx skills add meatempire/forkengers -g` or paste the Method 1 Agent Prompt inside Goose Desktop/CLI. |
| **T3 Code** | Works seamlessly with Codex & Antigravity backends—install via `npx skills add meatempire/forkengers -g`, `agy plugin install`, or paste any card's `🤖 Agent install` prompt directly. |
| **Trae (ByteDance)** | Run `npx skills add meatempire/forkengers -g` or copy `skills/*/SKILL.md` into your Trae skills/rules directory (`~/.trae/skills/` or workspace `.trae/`). |
| **WorkBuddy (Tencent)** | Import `skills/forkengers-finder` and `skills/forkengers-installer` via WorkBuddy's Skills Market / custom skill-package upload, or paste the Method 1 `llms.txt` prompt directly. |
| **DeepSeek / DeepSeek Harness** | **Local harness/CLI:** load `AGENTS.md` and `.agents/skills/` (or install via `npx skills add meatempire/forkengers -g`). **Web/App:** enable Search and paste the Method 1 prompt. |
| **Qwen Code** | Run `npx skills add meatempire/forkengers -g`, open a clone (`AGENTS.md` + `.agents/skills/`), or paste the Method 1 prompt. |
| **Kimi / Kimi CLI** | **CLI:** load `AGENTS.md` / `.agents/skills/` or paste Method 1 prompt. **Web/App:** enable web search and paste the Method 1 prompt with `llms.txt`. |
| **Doubao (豆包)** | Enable web search in Doubao Desktop/Web and paste the Method 1 prompt; tell Doubao your OS (Windows/macOS/Linux) when it asks so it writes exact click-by-click steps. |
| **Perplexity (incl. Comet)** | Paste `https://meatempire.github.io/forkengers/llms.txt` with your goal and OS/hardware so Perplexity reads the compact index and fetches relevant upstream GitHub READMEs on demand. |

---

## 💻 Method 4: OS-Specific Prep & Beginner Starter Picks (Windows / macOS / Linux)

### Don't Have an AI Agent Yet?
- **Windows:** Install **VS Code** + free [Cline](https://github.com/cline/cline) or [Continue](https://github.com/continuedev/continue), or download [OpenWork](https://github.com/different-ai/openwork) / [T3 Code](https://github.com/pingdotgg/t3code). For $0 offline local models, install [Ollama](https://github.com/ollama/ollama) via the Windows installer (`winget install Ollama.Ollama`).
- **macOS (Apple Silicon / Intel):** Install **VS Code** + [Cline](https://github.com/cline/cline), or [OpenCode](https://github.com/anomalyco/opencode) / [Goose](https://github.com/aaif-goose/goose) / [OpenWork](https://github.com/different-ai/openwork). For $0 offline models, install [Ollama](https://github.com/ollama/ollama) (`brew install --cask ollama` or official `.dmg`).
- **Linux:** Install [OpenCode](https://github.com/anomalyco/opencode), [Goose](https://github.com/aaif-goose/goose), or **VS Code** + [Cline](https://github.com/cline/cline). For $0 offline models, install [Ollama](https://github.com/ollama/ollama) using the official Linux script ([docs.ollama.com/linux](https://docs.ollama.com/linux)).

### OS-Specific Tips Beginners Often Hit
- **Windows:**
  - Use **PowerShell** (not legacy CMD) and `%USERPROFILE%` / `$env:USERPROFILE` instead of `~` in scripts.
  - Install **Git for Windows** (`winget install Git.Git`) and **Node.js LTS** (`winget install OpenJS.NodeJS.LTS`) if your agent asks for `git` or `npx`.
  - Tools needing Linux containers (e.g., `OpenHands`, `vLLM`, `Open Cowork`) work smoothly via **WSL2 + Docker Desktop**.
- **macOS:**
  - Desktop/screen-control agents (`Freefall`, `Opensky`, `Handy`) require enabling **Accessibility** and **Screen Recording** under **System Settings → Privacy & Security**.
  - On Apple Silicon (M1–M5), prefer **MLX** (`mlx-lm`) or **Apple Metal** (`llama.cpp`, `whisper.cpp`, `Ollama`) builds for maximum unified-memory speed.
- **Linux:**
  - Check **X11 vs. Wayland** requirements before installing desktop/screen-control agents (some tools like `openSkydive` target X11).
  - Verify your GPU driver stack (`NVIDIA CUDA`, `AMD ROCm`, or `Vulkan`) before letting your agent install PyTorch or compile `llama.cpp`.

---

## 🛡️ Beginner Safety FAQ

1. **Will pasting a prompt install anything automatically without my permission?**
   No—every Forkengers prompt explicitly instructs your agent to inspect the upstream README and **ask before installing dependencies, downloading large models, or running scripts**.
2. **What if an error pops up halfway through?**
   First **remove or redact any API keys, tokens, passwords, or private paths** from the error output. Then paste the cleaned error back into your AI agent and say: *"This failed with the error above. Explain why in simple words and give me the safest fix."*
3. **How do I keep my computer tidy?**
   Ask your agent to place each cloned tool in its own subfolder (e.g., `~/ai-tools/<project-name>` on macOS/Linux or `%USERPROFILE%\ai-tools\<project-name>` on Windows) and use isolated virtual environments (`venv` / `uv` / `Docker`).
