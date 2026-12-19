# Contributing to Forkengers (复制者联盟贡献指南)

**Forkengers** is a community-maintained directory of open-source AI replicas, cross-OS/cross-hardware ports, lightweight rewrites, and modular agent plugins that liberate great tools from platform, hardware, or subscription lock-in.

**复制者联盟（Forkengers）** 由社区共同维护，专门收录打破系统、硬件或订阅锁定的开源 AI 复刻项目、跨端移植版本、轻量重写版与智能体插件。

---

## Inclusion Criteria / 收录标准

Every entry must satisfy all of the following:

1. **Real & Publicly Verifiable:** Active public GitHub repository with an explicit open-source license (`MIT`, `Apache-2.0`, `GPL-3.0`, `AGPL-3.0`, etc.). No vaporware, landing-page-only repos, or broken links.
2. **Clear Lock-In Removed:** Clearly solves a real constraint of an upstream or proprietary tool (e.g. macOS-only → Windows/Linux, CUDA-only → Apple Silicon MLX/Vulkan/ROCm/CPU/mobile, closed paid SaaS → local/BYOK, monolithic runtime → embedded/sandboxed rewrite, or portable agent skill/MCP plugin).
3. **Bilingual Clarity:** Concise, factual English and Chinese (`*Zh`) descriptions without hype or unverified claims.
4. **Honest Metadata:** Leave `"stars": null` for newly added entries — the automated sync workflow (`scripts/sync_stars.py`) fetches live counts directly from the GitHub API.

---

## How to Submit / 提交方式

### Option A: Open an Issue (Fastest)
Use the **Submit a Forkenger / 推荐项目** issue template and fill in the repository URL, upstream comparison, platform/hardware evidence, and suggested bilingual summary.

### Option B: Open a Pull Request (Direct)
`data/projects.json` is the **single source of truth**. Do **not** hand-edit `README.md`, `README_ZH.md`, `docs/data/projects.json`, or `docs/data/projects.js` — they are generated automatically.

1. Fork this repository and create a branch (`git checkout -b add-my-forkenger`).
2. Add your project object to `data/projects.json` (leave `"stars": null`).
3. Regenerate the guides and web directory, then run all verification checks:

```bash
python scripts/build_all.py
python scripts/validate_data.py --check-generated
python scripts/build_all.py --check
python -m unittest discover -s scripts
node --check docs/app.js
```

4. Open `docs/index.html` locally (or serve it via `python -m http.server 8000 --directory docs`) and verify search, category tabs, OS/hardware filters, and EN/中文 toggle.
5. Commit your changes and open a Pull Request using the PR checklist.

---

## Code of Conduct / 社区约定

Be factual, disclose any affiliation with projects you submit, and respect upstream creators as well as community maintainers who port and extend their ideas.
