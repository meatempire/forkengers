# AGENTS.md — Forkengers Agent Instructions

Welcome, AI Agent! **Forkengers** (`meatempire/forkengers`) is a structured, verified directory of open-source AI replicas, cross-OS/cross-hardware ports, and modular agent plugins.

## Key Files
- `data/projects.json` — Single source of truth for all curated projects (categories, original lock-in, breakthroughs, platforms, hardware, licenses, and install notes).
- `skills/forkengers-finder/SKILL.md` — Procedure for matching a user's OS, hardware, and goal to the best verified Forkengers.
- `skills/forkengers-installer/SKILL.md` — Beginner-safe, step-by-step installation workflow (live upstream README check, OS/runtime pre-flight, isolated environments, explicit confirmations).
- `llms.txt` — Compact plain-text directory overview for rapid context ingestion.
- `INSTALLATION.md` / `INSTALLATION_ZH.md` — Human-readable setup guides for beginners and all major agent ecosystems.

## Working in This Repository (Contributors & Agents)
1. **Never hand-edit generated files** (`README.md`, `README_ZH.md`, `llms.txt`, `docs/llms.txt`, `docs/data/*`, `docs/assets/*`, `.agents/skills/*`). Edit `data/projects.json`, `skills/*/SKILL.md`, or `scripts/build_all.py` instead.
2. **After any change, run:**
   ```bash
   python scripts/build_all.py
   python scripts/validate_data.py --check-generated
   python scripts/build_all.py --check
   python -m unittest discover -s scripts -v
   node --check docs/app.js
   ```
3. **Truthfulness:** Leave `"stars": null` for newly submitted projects and verify every repository URL and license against upstream before adding.
