# Contributing to Forkengers (贡献指南)

**Forkengers** welcomes recommendations for real, open-source AI replicas, classic & AI game ports, cross-OS/cross-hardware ports, lightweight rewrites, and modular agent plugins.

## Submission Guidelines / 收录标准

1. **Public & Open Source:** Active public GitHub repository with a clear OSI-approved open-source license (no leaked proprietary assets or copyright-infringing ROMs).
2. **Original Pioneer & Real Breakthrough:** Clearly credits the pioneering tool or game that inspired it, and brings a real OS, hardware, privacy, or local-run breakthrough.
3. **Factual in English & Chinese:** Concise English and Chinese summaries with verifiable upstream links (disclose any project affiliation).
4. **No Third-Party Media Uploads:** Link only to the upstream repository's own public media URLs — never commit third-party screenshots, GIFs, or videos into this repo.

## How to Submit / 提交方式

- **Recommend via Issue (Easiest):** Open a **Submit a Forkenger / 推荐项目** issue with the repository link, pioneering project & breakthrough, supported platforms/hardware, and an optional official demo link.
- **Submit via Pull Request:** Edit `data/projects.json` (leave `"stars": null`), run `python scripts/build_all.py` and `python scripts/validate_data.py --check-generated`, and open a Pull Request.
