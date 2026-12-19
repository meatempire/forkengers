# AGENTS.md — Forkengers Agent Instructions

Welcome, AI Agent! **Forkengers** (`meatempire/forkengers`) is a structured, verified directory of open-source AI replicas, cross-OS/cross-hardware ports, and modular agent plugins.

## Key Files
- `data/projects.json` — Single source of truth for all curated projects (categories, original lock-in, breakthroughs, platforms, hardware, licenses, and install notes).
- `skills/forkengers-finder/SKILL.md` — Procedure for matching a user's OS, hardware, and goal to the best verified Forkengers.
- `skills/forkengers-installer/SKILL.md` — Beginner-safe, step-by-step installation workflow (live upstream README check, OS/runtime pre-flight, isolated environments, explicit confirmations).
- `llms.txt` — Compact plain-text directory overview for rapid context ingestion.
- `INSTALLATION.md` / `INSTALLATION_ZH.md` — Human-readable setup guides for beginners and all major agent ecosystems.

## Working in This Repository (Contributors & Agents)
1. **Never hand-edit generated files** (`README.md`, `README_ZH.md`, `llms.txt`, `docs/llms.txt`, `docs/data/*`, `docs/assets/*`, `docs/index.html`, `.agents/skills/*`). Edit `data/projects.json`, `skills/*/SKILL.md`, `scripts/index.template.html`, or `scripts/build_all.py` instead — running `python scripts/build_all.py` updates the interactive directory (`docs/`) and all markdown outputs together.
2. **Author Media Priority (Interactive Directory):** Never copy third-party images/videos into this repository. Always check the author's official GitHub README first and assign `previewKind` in strict priority order:
   1. `video` (`previewVideo` for direct public `HTTP 200` MP4/WebM playback in Lightbox, or `demoUrl` linking to the author's README video when hosted via GitHub `user-attachments` which returns 404 outside `github.com`; plus `previewImage` poster)
   2. `gif` (author's official animated GIF/WebP demo verified `HTTP 200` + `image/*`)
   3. `screenshot` (author's official UI screenshot or banner verified `HTTP 200` + `image/*`)
   4. `og` (`https://opengraph.githubassets.com/1/<owner>/<repo>`) only as fallback when no author media exists. Reject QR codes, badges, tracking pixels, and sponsor images.
3. **After any change, run:**
   ```bash
   python scripts/build_all.py
   python scripts/validate_data.py --check-generated
   python scripts/build_all.py --check
   python -m unittest discover -s scripts -v
   node --check docs/app.js
   ```
4. **Truthfulness:** Leave `"stars": null` for newly submitted projects and verify every repository URL, media URL, and license against upstream before adding.
