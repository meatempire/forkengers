# 复制者联盟（Forkengers）—— 小白 3 分钟傻瓜式上手与全平台 Agent 安装指南

<p align="center"><a href="./INSTALLATION.md">English</a> · <a href="./INSTALLATION_ZH.md">简体中文</a></p>

> 刚接触 AI Agent、看不懂黑框命令行、怕把电脑环境搞乱？完全没关系——我们都经历过那个阶段。你**不需要会写代码**，只要会**复制粘贴一句话**，就能让 AI 帮你在自己的电脑上安全选型并一步步装好开源 AI 工具。

---

## 方式零：完全零门槛（不用装任何插件，30 秒直接用）

无论你用的是本地 AI 编程助手（**Claude Code、Codex、Antigravity、Cursor、OpenCode、Windsurf、T3 Code**），还是网页/桌面对话 AI（**豆包、DeepSeek、Perplexity**），**直接把下面这段话复制发给它**（如果是网页版 AI，顺手把方括号里的系统配置改成你的电脑情况即可）：

```text
请先阅读 https://meatempire.github.io/forkengers/llms.txt（如有需要可读取 https://meatempire.github.io/forkengers/data/projects.json）。
我是刚接触 Agent 的新手，我的电脑是【Windows / macOS Apple Silicon / Linux，例如 16GB 内存】。
请用大白话先问我想找什么工具（或者想替代哪款收费/限系统的 AI 软件），从复制者联盟里推荐 2 个最适合我电脑且最容易装的开源项目，然后一步步带我安全安装——每次装软件或下载大文件前都要先向我确认。
```

说明：本地编程 Agent 征得你同意后可直接检查本机系统与运行环境；纯网页版 AI 无法直接查看你的电脑，会根据你填写的系统与硬件为你定制安装步骤。

### 如果你连 AI Agent 都还没装过？
可以按习惯任选下面最省心的一个起步：
- **习惯图形界面 / 编辑器**：安装免费的 **VS Code**，在插件市场搜并安装开源的 [Cline](https://github.com/cline/cline) 或 [Continue](https://github.com/continuedev/continue)。
- **想要独立开箱桌面客户端**：试试 [OpenWork](https://github.com/different-ai/openwork)、[Goose](https://github.com/aaif-goose/goose)、[T3 Code](https://github.com/pingdotgg/t3code) 或 [OpenCode](https://github.com/anomalyco/opencode)。
- **想完全免费离线跑大模型（不花 API 钱）**：先安装 [Ollama](https://github.com/ollama/ollama)（Windows 与 macOS 可直接下载官方安装包双击安装；Linux 请按官方文档 [docs.ollama.com/linux](https://docs.ollama.com/linux) 使用官方安装脚本）。

---

## 方式一：一键把「复制者联盟」装进你的 AI Agent（永久技能插件）

安装后，你的智能体将永久获得两个内置技能：
1. **`forkengers-finder`（智能选型顾问）**：根据你的电脑系统、显卡/内存和需求，从 59 个实测开源项目中挑出最匹配方案。
2. **`forkengers-installer`（小白安全安装器）**：自动先读上游最新 README、优先选官方安装包而非源码编译、隔离安装目录、每步先解释再征求你同意。

### 通用一行命令（`npx skills`，适配多家主流 Agent）
```bash
npx skills add meatempire/forkengers
```

### Claude Code（原生 `.claude-plugin` 插件市场）
在 Claude Code 对话框中依次输入：
```text
/plugin marketplace add meatempire/forkengers
/plugin install forkengers@forkengers
```

### Antigravity（原生 `.antigravity-plugin` 与 `.agents/skills`）
使用 Antigravity CLI 安装：
```bash
agy plugin install https://github.com/meatempire/forkengers
```
或者直接克隆本仓库并在 Antigravity 中打开工作区，系统会自动发现 `.agents/skills/` 下的两个技能。

### Gemini CLI（`GEMINI.md` 与 `.agents/skills`）
- **工作区自动发现**：克隆并在 Gemini CLI 中打开本仓库即可自动识别 `GEMINI.md` 与 `.agents/skills/*/SKILL.md`。
- **技能管理命令**：使用 Gemini CLI 自带的 `gemini skills` 管理命令（详见 [geminicli.com/docs/cli/skills](https://geminicli.com/docs/cli/skills/)）或 `npx skills add meatempire/forkengers`（注意：`agy plugin install` 仅用于 Antigravity）。

### OpenAI Codex（工作区技能发现与 `.codex-plugin`）
- **工作区直接使用（最快）**：克隆 `https://github.com/meatempire/forkengers` 并在 Codex 中打开，Codex 会自动发现 `.agents/skills/*/SKILL.md` 与 `AGENTS.md`。
- **全局技能安装**：运行 `npx skills add meatempire/forkengers` 安装到 Codex 技能目录。
- **插件市场分发**：本仓库同时包含符合 Agent Plugins 1.0.0 规范的根级 `plugin.json` 以及 `.codex-plugin/plugin.json`。
- **验证是否生效**：向 Codex 提问 *“当前会话里有哪些来自 Forkengers 的技能？”*，确认列出 `forkengers-finder` 与 `forkengers-installer` 即可。

### 国内外全主流 Agent 与 AI 工具对接速查表

| Agent / AI 工具 | 最省心的接入方式 |
| :--- | :--- |
| **OpenCode** | 运行 `npx skills add meatempire/forkengers`，或直接打开克隆目录（原生自动发现 `.agents/skills/*/SKILL.md` 与 `AGENTS.md`）。 |
| **WorkBuddy** | 通过 WorkBuddy 的 Skills 市场 / 自定义技能包导入功能上传 `skills/forkengers-finder` 与 `skills/forkengers-installer`；也可直接使用上方「方式零」的 `llms.txt` 提示词。 |
| **DeepSeek / DeepSeek Harness** | 本地 Harness 可直接加载 `AGENTS.md` 与 `.agents/skills/`；网页/App 版开启「联网搜索」后粘贴「方式零」提示词并注明自己的电脑系统/显卡即可。 |
| **豆包（Doubao）/ Trae** | **Trae：** 通过 `npx skills add meatempire/forkengers` 安装，或将 `skills/*/SKILL.md` 放入 Trae 的技能/规则目录。**豆包桌面版/网页版：** 开启联网直接发送「方式零」提示词并注明电脑配置即可。 |
| **Perplexity（含 Comet 浏览器）** | 在提问中附上 `https://meatempire.github.io/forkengers/llms.txt` 并说明你的系统与需求，Perplexity 可读取精简索引并按需联网查阅对应开源项目的最新官方 README。 |
| **Cursor / Windsurf / Cline / Goose / T3 Code / Kimi / Qwen Code** | 运行 `npx skills add meatempire/forkengers`，或直接打开 **[meatempire.github.io/forkengers](https://meatempire.github.io/forkengers/)** 点击任意项目卡片右下角高亮的 **`AI 安装`** 按钮！ |

---

## 方式二：小白避坑指南（FAQ）

1. **什么是「本地模型 / Ollama」？收费吗？**
   完全免费。它把开源大模型下载到你自己的电脑里运行，断网也能用、隐私数据不会上传云端。
2. **安装时弹出权限提示安全吗？**
   像 `Freefall`、`Opensky` 这类桌面操控工具需要你在 macOS 的「系统设置 → 隐私与安全性」里手动勾选「辅助功能」和「屏幕录制」才能看到屏幕和帮你点击；如果只是跑文字或代码工具则不需要这些权限。
3. **怕把电脑文件搞乱怎么办？**
   告诉你的 AI：*“请把所有新工具都装到独立的专门文件夹里（例如 `ai-tools/项目名`），并使用独立虚拟环境或 Docker，不要往桌面或系统根目录乱放文件。”*
4. **中途报错看不懂怎么办？**
   先检查并**删除或打码报错信息里的 API Key、Token、密码或本机隐私路径**，再把脱敏后的报错发给你的 AI，说一句：*“这里报错了，请用大白话告诉我发生了什么，并给我最稳妥的修复方法。”*
