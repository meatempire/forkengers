# 复制者联盟（Forkengers）—— 完整安装指南（Agent Prompt 首选 · 全生态 · Windows / macOS / Linux）

<p align="center">
  <a href="https://meatempire.github.io/forkengers/?lang=zh"><strong>🌐 在线交互主页面（支持原位平切 EN / 简体中文）</strong></a> ·
  <a href="./INSTALLATION.md">English</a> ·
  <a href="./INSTALLATION_ZH.md">简体中文</a>
</p>

> **刚接触 AI Agent、不想折腾命令行？** 直接看下面的 **方法一（一句话 Agent Prompt 安装法）**，只要会复制粘贴 1 句话就能搞定。如果你还想把它**安装到全局公共技能目录（跨所有项目生效）**、接入某款特定客户端或按 Windows / macOS / Linux 分别配置，下文也全部保留并写清了每种方式。

---

## 🥇 方法一（首选推荐，零门槛起步）：一句话 Agent Prompt 安装法（零命令行！）

不管你用 **Claude Code、Codex、Antigravity、Cursor、OpenCode、Windsurf、Cline、Goose、T3 Code、Trae、WorkBuddy、DeepSeek、豆包 还是 Perplexity**，都不必自己敲命令或先装插件。

### 1A. 还没想好装哪个？直接复制这 1 句话让 AI 帮选并带装
（无需修改任何字词，直接复制粘贴发给你的 AI）：

```text
请阅读 https://meatempire.github.io/forkengers/llms.txt，用最简单的大白话先问我想体验或替代哪款 AI 工具，结合我的电脑推荐 2 个最容易装的开源项目，并一步步带我安全安装（每次装软件或下载大文件前先问我同意）。
```

*（说明：本地编程 Agent 征得你同意后会自动帮你检查系统与环境；如果用的是纯网页版 AI 如豆包网页端、DeepSeek 网页端或 Perplexity，只需在它提问时告诉它你用的是 Windows / macOS / Linux 即可。）*

### 1B. 已经看中某个具体项目？直接一键复制它的专属提示词（零手改）
- 打开 **[在线交互主页面](https://meatempire.github.io/forkengers/?lang=zh)**（顶栏可原位平切 `EN | 简体中文`，不跳转页面），找到 60 个项目里的任意一个，点击卡片右下角亮青色的 **`🤖 AI 一键安装`** 按钮，再粘贴发给你的 AI 即可。
- 也可以在 [README_ZH.md](./README_ZH.md) 表格任意一行点击 **`🤖 一句话 AI 安装`** 直接复制该项目的专属提示词。

### 1C. 想让 AI 帮你把「复制者联盟」技能安装到电脑全局公共区？
连全局安装命令也不想自己敲？直接发给你的本地编程 Agent：

```text
请帮我把 Forkengers 的技能（https://github.com/meatempire/forkengers）全局安装到我电脑的用户级公共技能目录里，让以后所有项目都能直接调用。请先检测我的操作系统和已安装的 Agent 工具，给出准确的全局安装命令（例如 `npx skills add meatempire/forkengers -g` 或对应客户端的全局目录），征得我确认后再执行。
```

---

## 🌍 方法二：安装到电脑「全局公共区域」（跨所有项目通用）

> **注意避坑（公共全局 vs 单项目）：** 直接运行 `npx skills add meatempire/forkengers` **不带 `-g`** 时，只会装到**当前这一个项目文件夹**里面（`.agents/skills/`）。如果要安装到整台电脑共享的**用户级全局公共技能目录**，一定要加上 **`-g`（或 `--global`）**！

### 2A. 通用一行全局安装命令（`npx skills`，跨系统通用）
需本机已装 Node.js（`npx`），在 **Windows PowerShell / macOS / Linux** 均可执行：

```bash
# 全局安装到用户级公共技能目录（推荐，跨所有项目生效）
npx skills add meatempire/forkengers -g

# 或指定特定 Agent 全局静默安装（示例：Claude Code）
npx skills add meatempire/forkengers -a claude-code -g -y

# 查看已全局安装的技能清单
npx skills list -g
```

*（如果只想在单个项目内生效，去掉 `-g` 即可：`npx skills add meatempire/forkengers`。）*

### 2B. 各大 Agent 全局公共技能目录对照表（按操作系统）

想手动复制、建立软链接，或核对全局技能装到了哪里，可直接对照下表：

| Agent / 生态 | macOS / Linux（`~`） | Windows（`%USERPROFILE%`） |
| :--- | :--- | :--- |
| **通用公共标准目录**（Codex / Cursor / Antigravity / OpenCode 等通用） | `~/.agents/skills/` | `%USERPROFILE%\.agents\skills\` |
| **Claude Code** | `~/.claude/skills/` | `%USERPROFILE%\.claude\skills\` |
| **OpenAI Codex** | `~/.codex/skills/`（同时支持 `~/.agents/skills/`） | `%USERPROFILE%\.codex\skills\` |
| **Antigravity / Gemini CLI** | `~/.gemini/skills/`（同时支持 `~/.agents/skills/`） | `%USERPROFILE%\.gemini\skills\` |
| **OpenCode** | `~/.config/opencode/skills/`（同时支持 `~/.agents/skills/`） | `%USERPROFILE%\.config\opencode\skills\` |
| **Cursor** | `~/.cursor/skills/`（同时支持 `~/.agents/skills/`） | `%USERPROFILE%\.cursor\skills\` |
| **Windsurf** | `~/.codeium/windsurf/skills/` | `%USERPROFILE%\.codeium\windsurf\skills\` |
| **Trae** | `~/.trae/skills/`（或项目内 `.trae/skills/`） | `%USERPROFILE%\.trae\skills\` |

### 2C. 不依赖 `npx` 的手动安装到全局公共区命令（分系统）

**macOS / Linux（终端 `bash` / `zsh`）：**
```bash
git clone --depth 1 https://github.com/meatempire/forkengers.git /tmp/forkengers
mkdir -p ~/.agents/skills
cp -R /tmp/forkengers/skills/forkengers-finder ~/.agents/skills/
cp -R /tmp/forkengers/skills/forkengers-installer ~/.agents/skills/
rm -rf /tmp/forkengers
```

**Windows（`PowerShell`）：**
```powershell
git clone --depth 1 https://github.com/meatempire/forkengers.git "$env:TEMP\forkengers"
New-Item -ItemType Directory -Path "$env:USERPROFILE\.agents\skills" -Force | Out-Null
Copy-Item "$env:TEMP\forkengers\skills\forkengers-finder" "$env:USERPROFILE\.agents\skills\" -Recurse -Force
Copy-Item "$env:TEMP\forkengers\skills\forkengers-installer" "$env:USERPROFILE\.agents\skills\" -Recurse -Force
Remove-Item "$env:TEMP\forkengers" -Recurse -Force
```

*（提示：如果你使用的客户端只读取自有目录，把上面命令中的 `.agents\skills` 替换为 `.claude\skills`、`.codex\skills`、`.gemini\skills` 或 `.cursor\skills` 即可。）*

---

## 🧩 方法三：17+ 主流 Agent 与 AI 工具分生态安装速查表

| Agent / AI 工具 | 原生与推荐接入方式 |
| :--- | :--- |
| **Claude Code** | 原生插件市场：`/plugin marketplace add meatempire/forkengers` → `/plugin install forkengers@forkengers`；或全局技能：`npx skills add meatempire/forkengers -a claude-code -g`。 |
| **OpenAI Codex** | **全局公共安装：** `npx skills add meatempire/forkengers -g`（写入 `~/.agents/skills/` 或 `~/.codex/skills/`）；**工作区自动发现：** 克隆并在 Codex 中打开本仓库；**插件清单：** 仓库已提供 Agent Plugins 1.0.0 根级 `plugin.json` 及 `.codex-plugin/plugin.json`。验证方式：问 Codex *“当前会话有哪些 Forkengers 技能？”* |
| **Antigravity** | **原生插件安装：** `agy plugin install https://github.com/meatempire/forkengers`（自动识别 `.antigravity-plugin/plugin.json`）；也可复制到 `~/.agents/skills/` 或直接打开克隆工作区。 |
| **Gemini CLI** | 使用 Gemini CLI 内置的 `gemini skills` 管理命令（详见 [geminicli.com/docs/cli/skills](https://geminicli.com/docs/cli/skills/)）、运行 `npx skills add meatempire/forkengers -g`，或打开克隆工作区（识别 `GEMINI.md` 与 `.agents/skills/`）。*（注：`agy plugin install` 仅适用于 Antigravity。）* |
| **OpenCode** | 运行 `npx skills add meatempire/forkengers -g`（支持 `~/.config/opencode/skills/` 与 `~/.agents/skills/`），或直接打开克隆目录。 |
| **Cursor** | 运行 `npx skills add meatempire/forkengers -g`、手动放入 `~/.cursor/skills/`（或 `~/.agents/skills/`），或在 Composer/Agent 对话框直接发方法一提示词。 |
| **Windsurf** | 运行 `npx skills add meatempire/forkengers -g`，或在 Cascade 对话框直接粘贴方法一提示词。 |
| **Cline / Roo Code / Kilo Code** | 在 VS Code 侧边栏直接粘贴方法一提示词（或任意项目卡片的 `🤖 AI 一键安装` 指令），也可将 `skills/` 加入自定义规则/技能目录。 |
| **Goose** | 运行 `npx skills add meatempire/forkengers -g`，或在 Goose 桌面端/终端直接粘贴方法一提示词。 |
| **T3 Code** | 原生兼容 Codex 与 Antigravity 后端：支持 `npx skills add meatempire/forkengers -g`、`agy plugin install`，或直接粘贴任意项目的 `🤖 AI 一键安装` 指令。 |
| **Trae（字节）** | 运行 `npx skills add meatempire/forkengers -g`，或将 `skills/*/SKILL.md` 复制到 Trae 全局/工作区技能目录（`~/.trae/skills/` 或 `.trae/`）。 |
| **WorkBuddy（腾讯）** | 通过 WorkBuddy 的 Skills 市场 / 自定义技能包上传功能导入 `skills/forkengers-finder` 与 `skills/forkengers-installer`，或直接发送方法一的 `llms.txt` 提示词。 |
| **DeepSeek / DeepSeek Harness** | **本地 Harness / CLI：** 加载 `AGENTS.md` 与 `.agents/skills/`（或 `npx skills add meatempire/forkengers -g`）；**网页/App：** 开启「联网搜索」后发送方法一提示词。 |
| **Qwen Code** | 运行 `npx skills add meatempire/forkengers -g`、打开克隆工作区（`AGENTS.md` + `.agents/skills/`），或直接粘贴方法一提示词。 |
| **Kimi / Kimi CLI** | **CLI：** 加载 `AGENTS.md` / `.agents/skills/` 或粘贴方法一提示词；**网页/App：** 开启联网后发送方法一提示词。 |
| **豆包（Doubao）** | 在豆包桌面端/网页端开启联网搜索并发送方法一提示词，告诉豆包你的系统（Windows/macOS/Linux），它会为你生成一步一步的点选安装指南。 |
| **Perplexity（含 Comet 浏览器）** | 在提问中附上 `https://meatempire.github.io/forkengers/llms.txt` 并说明你的电脑系统与目标，Perplexity 会先读精简索引再按需查阅对应开源项目的官方 README。 |

---

## 💻 方法四：按操作系统准备环境与新手起步推荐（Windows / macOS / Linux）

### 连 AI Agent 都还没装过？按你的系统挑一个最省心的起步：
- **Windows 用户**：安装免费 **VS Code** + 开源插件 [Cline](https://github.com/cline/cline) / [Continue](https://github.com/continuedev/continue)，或直接下载 [OpenWork](https://github.com/different-ai/openwork) / [T3 Code](https://github.com/pingdotgg/t3code)。想零成本离线跑大模型，先装 [Ollama](https://github.com/ollama/ollama)（官网双击安装包或 `winget install Ollama.Ollama`）。
- **macOS 用户（Apple Silicon / Intel）**：安装 **VS Code** + [Cline](https://github.com/cline/cline)，或 [OpenCode](https://github.com/anomalyco/opencode) / [Goose](https://github.com/aaif-goose/goose) / [OpenWork](https://github.com/different-ai/openwork)。想零成本离线跑大模型，先装 [Ollama](https://github.com/ollama/ollama)（官网 `.dmg` 或 `brew install --cask ollama`）。
- **Linux 用户**：安装 [OpenCode](https://github.com/anomalyco/opencode)、[Goose](https://github.com/aaif-goose/goose) 或 **VS Code** + [Cline](https://github.com/cline/cline)。离线大模型按 [docs.ollama.com/linux](https://docs.ollama.com/linux) 使用官方脚本安装 Ollama。

### 各系统新手常见环境注意事项
- **Windows**：
  - 优先使用 **PowerShell**（不要用老旧 CMD），脚本路径请使用 `%USERPROFILE%` 或 `$env:USERPROFILE`。
  - 如需运行 `git` / `npx`，可在 PowerShell 运行 `winget install Git.Git` 与 `winget install OpenJS.NodeJS.LTS`。
  - 依赖 Linux 容器的项目（如 `OpenHands`、`vLLM`、`Open Cowork`）建议开启 **WSL2 + Docker Desktop**。
- **macOS**：
  - 桌面操控与语音听写类工具（`Freefall`、`Opensky`、`Handy`）需在「**系统设置 → 隐私与安全性**」手动授权「辅助功能」与「屏幕录制」。
  - Apple Silicon（M1–M5）优先选用 **MLX**（`mlx-lm`）或 **Apple Metal**（`llama.cpp`、`whisper.cpp`、`Ollama`）后端以吃满统一内存带宽。
- **Linux**：
  - 桌面操控类工具安装前请确认当前桌面会话是 **X11 还是 Wayland**（例如 `openSkydive` 面向 X11）。
  - 安装推理或图视频工具前先确认本机显卡驱动栈（`NVIDIA CUDA` / `AMD ROCm` / `Vulkan`）。

---

## 🛡️ 初次上手安全避坑 FAQ

1. **发了一句话提示词，AI 会偷偷乱装软件吗？**
   不会。复制者联盟的所有提示词都明确要求 AI 先读上游官方 README、列出安装清单，并**在装软件、下载大模型或跑脚本前先征求你的同意**。
2. **安装中途报错看不懂怎么办？**
   先**删掉或打码报错中的 API Key、Token、密码和个人路径**，再把脱敏后的报错发给你的 AI，说：*“这里报错了，请用大白话告诉我原因，并给最安全的修复方法。”*
3. **怎么防止把电脑目录搞乱？**
   直接要求 AI 把每个开源项目装在单独子文件夹里（macOS/Linux：`~/ai-tools/项目名`；Windows：`%USERPROFILE%\ai-tools\项目名`），并使用独立虚拟环境（`venv` / `uv` / `Docker`）。
