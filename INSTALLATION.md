# Forkengers — Foolproof Beginner & Multi-Agent Installation Guide

<p align="center"><a href="./INSTALLATION.md">English</a> · <a href="./INSTALLATION_ZH.md">简体中文（小白傻瓜式教程）</a></p>

New to AI agents or tired of fighting terminal errors? You do **not** need to be a senior engineer to use Forkengers or any of the 59 open-source AI tools inside it.

Pick the path that matches your comfort level below.

---

## Path 0 — Total Beginner (Zero Commands Required! 30 Seconds)

If you already have an AI coding agent (**Claude Code**, **Codex**, **Antigravity**, **Cursor**, **OpenCode**, **Windsurf**, or **T3 Code**) or a web AI assistant (**Perplexity**, **Doubao**, **DeepSeek**), you do not need to install any plugin first.

**Just copy and paste this message (fill in your OS/hardware if using a web chat assistant that cannot inspect your computer):**

```text
Read https://meatempire.github.io/forkengers/llms.txt (and https://meatempire.github.io/forkengers/data/projects.json if needed).
I am a beginner using [Windows / macOS Apple Silicon / Linux, e.g. 16GB RAM].
First ask me what AI tool or task I want to try (or replace), recommend the top 2 easiest open-source options from Forkengers for my machine, and walk me through installing my pick step by step — asking before you install anything.
```

Local coding agents can check your OS and runtimes directly (with your permission); web-only chat assistants will tailor the steps from the OS/hardware you share.

### Don't Have an AI Agent Yet?
Start with any friendly open-source or desktop client from our directory:
- **Prefer a familiar editor UI?** Install **VS Code** + the free [Cline](https://github.com/cline/cline) or [Continue](https://github.com/continuedev/continue) extension.
- **Prefer a clean standalone app?** Try [OpenWork](https://github.com/different-ai/openwork), [Goose](https://github.com/aaif-goose/goose), [T3 Code](https://github.com/pingdotgg/t3code), or [OpenCode](https://github.com/anomalyco/opencode).
- **Want $0 completely offline AI models first?** Install [Ollama](https://github.com/ollama/ollama) (official desktop installer on Windows/macOS; official install script on Linux per [docs.ollama.com/linux](https://docs.ollama.com/linux)).

---

## Path 1 — Install Forkengers as a Skill / Plugin in Your AI Agent

Installing Forkengers gives your agent two built-in skills permanently:
1. **`forkengers-finder`** — Matches your OS, GPU/RAM, and goal to verified open-source replicas & ports.
2. **`forkengers-installer`** — Safely checks your machine, reads live upstream READMEs, prefers official installers, isolates environments, and confirms every step before mutating your system.

### Universal CLI (`npx skills` — Multi-Agent Skill Installer)
```bash
npx skills add meatempire/forkengers
```

### Claude Code (`.claude-plugin`)
Inside Claude Code, run:
```text
/plugin marketplace add meatempire/forkengers
/plugin install forkengers@forkengers
```

### Antigravity (`.antigravity-plugin` & `.agents/skills`)
Install via the Antigravity CLI:
```bash
agy plugin install https://github.com/meatempire/forkengers
```
Or open a cloned copy of this repository in Antigravity — workspace discovery loads `.agents/skills/forkengers-finder/` and `.agents/skills/forkengers-installer/` automatically.

### Gemini CLI (`GEMINI.md` & `.agents/skills`)
- **Workspace discovery:** Clone and open `forkengers` in Gemini CLI (`GEMINI.md` and `.agents/skills/*/SKILL.md` are discovered in the workspace).
- **Skill management:** Use Gemini CLI's built-in `gemini skills` management commands (see [geminicli.com/docs/cli/skills](https://geminicli.com/docs/cli/skills/)) or `npx skills add meatempire/forkengers`.

### OpenAI Codex (Workspace Skills & `.codex-plugin`)
- **Workspace skills (fastest):** Clone `https://github.com/meatempire/forkengers` and open it in Codex — Codex discovers `.agents/skills/*/SKILL.md` and `AGENTS.md` automatically.
- **Global skill install:** Run `npx skills add meatempire/forkengers` to install into your Codex skills directory.
- **Plugin packaging / marketplace:** This repo includes both the portable `plugin.json` (Agent Plugins 1.0.0 schema) and `.codex-plugin/plugin.json` for Codex plugin marketplaces.
- **Verify installation:** Ask Codex *"Which Forkengers skills are available in this session?"* and confirm `forkengers-finder` and `forkengers-installer` are listed.

### Full Multi-Agent Compatibility Matrix (OpenCode, WorkBuddy, DeepSeek Harness, Doubao/Trae, Perplexity & More)

| Agent / Tool | Recommended Way to Connect Forkengers |
| :--- | :--- |
| **OpenCode** | Run `npx skills add meatempire/forkengers`, or open a clone (auto-discovers `.agents/skills/*/SKILL.md` and `AGENTS.md`). |
| **WorkBuddy** | Import the `skills/forkengers-finder` or `skills/forkengers-installer` skill package via WorkBuddy's Skills Market / custom skill import, or paste the **Path 0** prompt. |
| **DeepSeek / DeepSeek Harness** | In a local coding harness, load `AGENTS.md` and `.agents/skills/*/SKILL.md`; in DeepSeek web/app, enable web search and paste the **Path 0** prompt with your OS/hardware. |
| **Doubao (豆包) / Trae** | **Trae:** install via `npx skills add meatempire/forkengers` or copy `skills/*/SKILL.md` into your Trae workspace rules/skills directory. **Doubao web/desktop:** enable web search and paste the **Path 0** prompt with your OS/hardware. |
| **Perplexity (incl. Comet)** | Include `https://meatempire.github.io/forkengers/llms.txt` alongside your OS/hardware question so Perplexity can read the compact index and fetch relevant upstream GitHub READMEs on demand. |
| **Cursor / Windsurf / Cline / Goose / T3 Code / Qwen Code** | Run `npx skills add meatempire/forkengers`, open a clone (`AGENTS.md` + `.agents/skills/`), or click **`Agent install`** on any card at **[meatempire.github.io/forkengers](https://meatempire.github.io/forkengers/)**. |

---

## Path 2 — Beginner Safety Checklist & FAQ

- **What is a "local LLM" / Ollama?**
  A free program that runs open-weight AI models directly on your own computer — no monthly subscription and your files stay private.
- **Why does my agent ask before running commands?**
  Good installation workflows never silently modify your system or download multi-GB models without permission. Always review the short summary before approving.
- **Why do macOS screen-control tools (like Freefall or Opensky) ask for Accessibility & Screen Recording permissions?**
  macOS blocks apps from reading your screen or clicking buttons unless you explicitly enable them in **System Settings → Privacy & Security**.
- **What if an installation fails?**
  First **remove or redact any API keys, access tokens, passwords, or private paths** from the error output. Then paste the cleaned error message back into your AI agent and say: *"This failed with the error above. Explain why in simple words and give me the safest fix."*
- **Need to keep your computer tidy?**
  Ask your agent to put every tool in a dedicated subfolder (for example `~/ai-tools/<project-name>`) instead of your Desktop or home folder.
