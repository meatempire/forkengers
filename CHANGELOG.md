# Changelog

All notable changes to **Forkengers** are documented in this file.

## [2.0.0] - 2026-12-20

- Credit 21 pioneers with creator names, tributes and official links. Browse by pioneer or switch to a flat grid.
- Add nine game projects, bringing the directory to 69 projects across ten categories.
- Choose an operating system and AI agent in one install drawer, then copy a tailored discovery or project prompt.
- Keep filters and previews in place when switching languages, and share filtered views by URL.
- Validate pioneer references and publish attribution in both READMEs and the agent index.

## [1.2.1] - 2026-12-19

### Added
- **Community Addition #1:** Added `Orkas-AI/Orkas-VideoStudio` (MIT) to *Agent Plugins, Skills & Middleware* (60 verified projects across 9 categories).
- **Interactive Directory Video Demo Support:** Added `previewKind: "video"` with optional `previewVideo` (inline HTML5 `<video>` playback in Lightbox) and `demoUrl` (direct official video link for GitHub `user-attachments` videos that cannot be hotlinked outside `github.com`), wired immediately for `OrkasVideoStudio`.
- **Author-First Media & Directory Sync Docs:** Documented the `data/projects.json` → `build_all.py` → `docs/` interactive directory update pipeline and strict author-media priority (`video` > `gif` > `screenshot` > `og` fallback) across `CONTRIBUTING.md`, `AGENTS.md`, Issue form, and PR template.

## [1.2.0] - 2026-12-19

### Added
- **Per-Project Official Visual Previews (Zero Redistribution):**
  - Added live-verified `previewImage` and `previewKind` (`gif` / `screenshot` / `og`) to all 59 projects in `data/projects.json` — covering 8 official animated GIF/WebP demos (`Freefall`, `Opensky`, `Localdive`, `openSkydive`, `PicoClaw`, `NanoBot`, `Dyad`, `Graphiti`), 28 official UI screenshots (`T3 Code`, `OpenWork`, `OpenCode`, `OpenHands`, `ComfyUI`, `FramePack`, `exo`, `PocketPal AI`, etc.), and 23 GitHub OpenGraph preview cards, hotlinked directly from upstream repos with graceful fallback.
  - Added 16:9 visual preview headers (`GIF DEMO` / `UI PREVIEW` / `GITHUB CARD` badges) and an accessible click-to-zoom Lightbox (`<dialog>`) with upstream attribution on every card in the interactive directory (`docs/`).
  - Added a **Visual Showcase** 2×3 gallery near the top of `README.md` and `README_ZH.md` showing flagship Forkengers in action.

## [1.1.0] - 2026-12-19

### Added
- **Multi-Ecosystem Agent Plugin & Skills Support:**
  - Canonical portable skills under `skills/forkengers-finder/SKILL.md` and `skills/forkengers-installer/SKILL.md`, automatically mirrored to `.agents/skills/` for zero-drift workspace discovery.
  - Native plugin manifests for Open Agent Plugins (`plugin.json`), Claude Code (`.claude-plugin/plugin.json` & `.claude-plugin/marketplace.json`), Codex (`.codex-plugin/plugin.json`), and Antigravity (`.antigravity-plugin/plugin.json`).
  - Root agent entrypoints (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`) and auto-generated `llms.txt` / `docs/llms.txt` for zero-install LLM ingestion.
- **Beginner Onboarding Guides:**
  - Added bilingual foolproof installation guides ([INSTALLATION.md](./INSTALLATION.md) and [INSTALLATION_ZH.md](./INSTALLATION_ZH.md)) designed for first-time AI agent users alongside 1-click multi-agent plugin commands.
- **Catalog & Visual Upgrades:**
  - Expanded verified directory from 44 to **59 live-verified projects across 9 categories**, adding *Voice, Speech & Dictation Ports*, *Image, Video & Low-VRAM Mods*, and *Agent Memory, Gateways & Routers*.
  - Added per-project `installMethod` and bilingual `agentInstallNotes` plus 1-click **Agent install** prompt buttons and validated deep-link URL filters (`?q=`, `?cat=`, `?lang=`, `?os=`, `?hw=`, `?facets=1`) in the interactive directory.
  - Added 100% original visual intro assets: `assets/how-it-works.svg` and `assets/directory-demo.gif`.

## [1.0.0] - 2026-12-19

### Added
- Initial launch of **Forkengers (复制者联盟)** with 44 verified open-source AI replicas, cross-OS/hardware ports, and modular agent plugins spotlighting OpenAI Skydive (`Freefall`, `Opensky`), OpenClaw lightweight rewrites (`PicoClaw`, `ZeroClaw`, `IronClaw`, `NanoBot`, `NanoClaw`), and Claude Cowork clones (`OpenWork`, `Open Cowork`).
- Single-source-of-truth Python pipeline (`scripts/build_all.py`, `scripts/validate_data.py`, `scripts/sync_stars.py`, `scripts/test_pipeline.py`) generating bilingual READMEs and a zero-dependency GitHub Pages directory (`docs/`).
- Automated GitHub Actions for PR validation, daily star metadata refresh, and GitHub Pages deployment.
