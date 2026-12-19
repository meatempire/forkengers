window.FORKENGERS_DATA = {
  "schemaVersion": "1.0.0",
  "projectName": "Forkengers",
  "projectNameZh": "复制者联盟",
  "tagline": "Fork. Port. Assemble. — The open-source league of AI replicas, cross-OS/hardware ports, and modular agent plugins breaking platform lock-in.",
  "taglineZh": "复刻、移植、集结 —— 打破平台、系统与硬件限制的开源 AI 复刻项目、跨端魔改与智能体插件联盟。",
  "lastUpdated": "2026-12-19",
  "starsSyncedAt": "2026-12-19",
  "categories": [
    {
      "id": "desktop-agents",
      "icon": "🖥️",
      "name": "Desktop & Computer-Use Replicas",
      "nameZh": "桌面与屏幕操控智能体复刻",
      "description": "Open-source clones and cross-OS ports of proprietary screen-control and desktop operator agents like OpenAI Skydive and Claude Cowork.",
      "descriptionZh": "针对 OpenAI Skydive、Claude Cowork 等受限于 macOS 或高价订阅的桌面智能体，由社区打造的开源复刻与跨系统移植版。"
    },
    {
      "id": "personal-agents",
      "icon": "🤖",
      "name": "Personal & Autonomous Agent Rewrites",
      "nameZh": "个人常驻智能体与轻量魔改重写",
      "description": "Ultra-lightweight rewrites, edge/embedded ports, and security-hardened forks of viral autonomous agents like OpenClaw and Manus.",
      "descriptionZh": "围绕 OpenClaw、Manus 等现象级自主智能体衍生的超轻量重写版、端侧/嵌入式移植版与安全沙箱魔改版。"
    },
    {
      "id": "coding-agents",
      "icon": "⚡",
      "name": "Coding Agent & AI Workspace Clones",
      "nameZh": "AI 编程智能体与跨端工作台复刻",
      "description": "Open-source rivals and multi-agent orchestrators breaking vendor lock-in from Claude Code, Cursor, and Devin.",
      "descriptionZh": "打破 Claude Code、Cursor、Devin 等闭源编程工具绑定的开源复刻版、终端代理与多智能体编排工作台。"
    },
    {
      "id": "agent-plugins",
      "icon": "🧩",
      "name": "Agent Plugins, Skills & Middleware",
      "nameZh": "智能体插件、Skills 与中间件生态",
      "description": "Portable agent skills, MCP tool servers, browser engines, and plan-review interceptors that supercharge any AI agent across platforms.",
      "descriptionZh": "跨平台可插拔的智能体 Skills 技能库、MCP 插件服务、浏览器控制内核与计划审查拦截器。"
    },
    {
      "id": "ai-apps",
      "icon": "🚀",
      "name": "AI Product Open-Source Clones",
      "nameZh": "热门闭源 AI 产品开源复刻平替",
      "description": "Self-hostable, BYOK, and local-first replicas of breakout AI apps such as Perplexity, NotebookLM, Lovable, and v0.",
      "descriptionZh": "Perplexity、NotebookLM、Lovable、v0 等爆款 AI 产品的自托管、自带 Key 与本地优先开源平替。"
    },
    {
      "id": "hardware-ports",
      "icon": "🔧",
      "name": "Cross-Hardware & Edge AI Ports",
      "nameZh": "跨硬件与端侧推理移植引擎",
      "description": "Community-driven runtimes and ports liberating AI models from NVIDIA-only constraints to Apple Silicon MLX, AMD ROCm, Vulkan, CPU, and mobile.",
      "descriptionZh": "打破 NVIDIA CUDA 单一硬件依赖，将大模型移植至 Apple Silicon MLX、AMD ROCm、Vulkan、纯 CPU 与手机端侧的开源引擎。"
    }
  ],
  "projects": [
    {
      "id": "freefall",
      "name": "Freefall",
      "repo": "walidboulanouar/freefall",
      "category": "desktop-agents",
      "featured": true,
      "originalProject": "OpenAI Skydive",
      "originalLimitation": "Closed-source, macOS-only at launch, gated behind paid ChatGPT/Codex tiers",
      "originalLimitationZh": "闭源、首发仅限 macOS，且绑定高价订阅套餐",
      "breakthrough": "MIT open-source dual-brain voice & screen agent for macOS (with Windows/Linux previews), adding BYOK/Ollama local models, non-intrusive background mode, dry-run safety, and a built-in MCP server.",
      "breakthroughZh": "面向 macOS（提供 Windows/Linux 预览版）的 MIT 开源“双脑”语音与屏幕控制智能体，支持自带 Key / Ollama 本地模型、不抢鼠标的后台模式、干跑安全确认与内置 MCP 服务。",
      "platforms": [
        "macOS"
      ],
      "hardware": [
        "Apple Silicon",
        "CPU",
        "Local LLM"
      ],
      "language": "Python",
      "license": "MIT",
      "tags": [
        "skydive-clone",
        "computer-use",
        "voice-agent",
        "mcp",
        "byok",
        "local-first"
      ],
      "stars": 30670,
      "archived": false,
      "pushedAt": "2026-12-18T07:10:27Z"
    },
    {
      "id": "opensky",
      "name": "Opensky",
      "repo": "saadkamal/opensky",
      "category": "desktop-agents",
      "featured": true,
      "originalProject": "OpenAI Skydive",
      "originalLimitation": "macOS-only restriction & mandatory cloud API dependency",
      "originalLimitationZh": "仅限 macOS 且强依赖云端闭源服务",
      "breakthrough": "Native cross-platform (macOS/Windows/Linux) MIT desktop operator with numbered UI element overlays, workflow macros, and offline Ollama + Whisper support.",
      "breakthroughZh": "原生跨平台（macOS / Windows / Linux）MIT 桌面操控应用，支持界面元素编号叠加控制、工作流录制回放与 Ollama + Whisper 完全离线运行。",
      "platforms": [
        "macOS",
        "Windows",
        "Linux"
      ],
      "hardware": [
        "Apple Silicon",
        "x86_64",
        "Local LLM"
      ],
      "language": "TypeScript",
      "license": "MIT",
      "tags": [
        "skydive-clone",
        "cross-os",
        "offline",
        "whisper",
        "workflows"
      ],
      "stars": 5687,
      "archived": false,
      "pushedAt": "2026-12-18T13:35:21Z"
    },
    {
      "id": "spacedive",
      "name": "Spacedive",
      "repo": "abuzar0013/spacedive",
      "category": "desktop-agents",
      "featured": false,
      "originalProject": "OpenAI Skydive",
      "originalLimitation": "Locked to OpenAI proprietary models and subscription quotas",
      "originalLimitationZh": "绑定 OpenAI 闭源模型与订阅额度",
      "breakthrough": "Native Swift macOS desktop voice agent re-engineered around Gemini Live native audio-in/audio-out and low-latency function calling.",
      "breakthroughZh": "基于原生 Swift 重构的 macOS 语音桌面智能体，接入 Gemini Live 原生实时语音与低延迟桌面操控调用。",
      "platforms": [
        "macOS"
      ],
      "hardware": [
        "Apple Silicon"
      ],
      "language": "Swift",
      "license": "MIT",
      "tags": [
        "skydive-clone",
        "gemini-live",
        "swift",
        "voice-agent"
      ],
      "stars": 33,
      "archived": false,
      "pushedAt": "2026-12-15T19:44:21Z"
    },
    {
      "id": "localdive",
      "name": "Localdive",
      "repo": "EschatiaLabs/localdive",
      "category": "desktop-agents",
      "featured": false,
      "originalProject": "OpenAI Skydive",
      "originalLimitation": "Streams private screen frames and voice to cloud servers",
      "originalLimitationZh": "需将隐私屏幕画面与语音上传至云端服务器",
      "breakthrough": "Apache-2.0 privacy-first replica running speech recognition, UI element detection, and action planning fully on-device via Ollama.",
      "breakthroughZh": "Apache-2.0 隐私优先复刻版，通过 Ollama 在本机端到端完成语音识别、界面元素感知与操作决策，屏幕数据不出设备。",
      "platforms": [
        "macOS",
        "Linux",
        "Windows"
      ],
      "hardware": [
        "Local LLM",
        "CPU",
        "GPU"
      ],
      "language": "Python",
      "license": "Apache-2.0",
      "tags": [
        "skydive-clone",
        "privacy",
        "on-device",
        "ollama"
      ],
      "stars": 422,
      "archived": false,
      "pushedAt": "2026-12-19T00:50:31Z"
    },
    {
      "id": "openskydive",
      "name": "openSkydive",
      "repo": "ThinkFlowLab/openSkydive",
      "category": "desktop-agents",
      "featured": false,
      "originalProject": "OpenAI Skydive",
      "originalLimitation": "Closed-source macOS-only launch gated behind paid subscriptions",
      "originalLimitationZh": "官方首发闭源、仅限 macOS 且绑定付费订阅",
      "breakthrough": "Apache-2.0 cross-platform real-time voice & screen control loop for macOS, Windows, and Linux (X11) with $0 local Ollama support.",
      "breakthroughZh": "Apache-2.0 跨平台实时语音与屏幕操控闭环，支持 macOS、Windows 与 Linux（X11）并可零成本接入本地 Ollama 模型。",
      "platforms": [
        "macOS",
        "Windows",
        "Linux"
      ],
      "hardware": [
        "Apple Silicon",
        "x86_64",
        "GPU",
        "Local LLM"
      ],
      "language": "Python",
      "license": "Apache-2.0",
      "tags": [
        "skydive-clone",
        "cross-os",
        "ollama",
        "zero-cost"
      ],
      "stars": 128,
      "archived": false,
      "pushedAt": "2026-12-19T00:14:16Z"
    },
    {
      "id": "openwork",
      "name": "OpenWork",
      "repo": "different-ai/openwork",
      "category": "desktop-agents",
      "featured": true,
      "originalProject": "Claude Cowork",
      "originalLimitation": "Platform-restricted and tied to Anthropic official ecosystem",
      "originalLimitationZh": "受限于官方客户端生态与单一模型绑定",
      "breakthrough": "Local-first cross-platform (Windows/macOS/Linux) GUI agent powered by OpenCode, supporting 50+ LLM providers, local servers, shared skills, and MCP.",
      "breakthroughZh": "基于 OpenCode 构建的跨平台本地优先桌面工作区，支持 50+ 模型供应商、本地推理服务、团队共享 Skills 与 MCP 插件。",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "hardware": [
        "x86_64",
        "Apple Silicon",
        "Local LLM"
      ],
      "language": "TypeScript",
      "license": "MIT (Core) / EE",
      "tags": [
        "cowork-clone",
        "cross-os",
        "mcp",
        "skills",
        "local-first"
      ],
      "stars": 24822,
      "archived": false,
      "pushedAt": "2026-12-18T23:48:36Z"
    },
    {
      "id": "open-cowork",
      "name": "Open Cowork",
      "repo": "OpenCoworkAI/open-cowork",
      "category": "desktop-agents",
      "featured": false,
      "originalProject": "Claude Cowork",
      "originalLimitation": "Closed execution sandbox and limited Windows parity",
      "originalLimitationZh": "封闭沙箱环境且 Windows 生态适配受限",
      "breakthrough": "Cross-platform desktop agent with isolated WSL2 (Windows) / Lima (macOS) sandboxes, built-in Office document generators (PPTX/DOCX/XLSX), and MCP.",
      "breakthroughZh": "提供 Windows WSL2 与 macOS Lima 隔离沙箱的桌面协作智能体，内置 PPTX/DOCX/XLSX 文档生成与 MCP 扩展。",
      "platforms": [
        "Windows",
        "macOS"
      ],
      "hardware": [
        "x86_64",
        "Apple Silicon"
      ],
      "language": "TypeScript",
      "license": "MIT",
      "tags": [
        "cowork-clone",
        "sandbox",
        "wsl2",
        "office-docs",
        "mcp"
      ],
      "stars": 2313,
      "archived": false,
      "pushedAt": "2026-10-20T10:08:13Z"
    },
    {
      "id": "open-claude-cowork",
      "name": "Open Claude Cowork",
      "repo": "ComposioHQ/open-claude-cowork",
      "category": "desktop-agents",
      "featured": false,
      "originalProject": "Claude Cowork",
      "originalLimitation": "Lacks turnkey cross-OS SaaS tool routing",
      "originalLimitationZh": "缺少跨平台开箱即用的外部 SaaS 工具路由",
      "breakthrough": "Cross-platform Electron desktop replica bridging agent workflows with 250+ external SaaS actions via Composio Tool Router.",
      "breakthroughZh": "跨平台 Electron 桌面复刻版，通过 Composio Tool Router 打通桌面工作流与海量外部 SaaS 工具调用。",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "hardware": [
        "x86_64",
        "Apple Silicon"
      ],
      "language": "TypeScript",
      "license": "MIT",
      "tags": [
        "cowork-clone",
        "electron",
        "saas-tools",
        "plugins"
      ],
      "stars": 4330,
      "archived": false,
      "pushedAt": "2026-05-23T11:52:19Z"
    },
    {
      "id": "goose",
      "name": "Goose",
      "repo": "aaif-goose/goose",
      "category": "desktop-agents",
      "featured": false,
      "originalProject": "Proprietary Desktop Agents",
      "originalLimitation": "Vendor-locked desktop and terminal agent runtimes",
      "originalLimitationZh": "受限于特定厂商的封闭桌面与终端智能体运行时",
      "breakthrough": "Open-source extensible general AI agent (CLI + Desktop) governed under the Agentic AI Foundation with first-class MCP toolkits and any-LLM support.",
      "breakthroughZh": "支持命令行与桌面端的开源通用智能体，原生态兼容 MCP 插件扩展与任意大语言模型。",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "hardware": [
        "x86_64",
        "Apple Silicon",
        "Local LLM"
      ],
      "language": "Rust",
      "license": "Apache-2.0",
      "tags": [
        "desktop-agent",
        "mcp",
        "rust",
        "cross-os"
      ],
      "stars": 57868,
      "archived": false,
      "pushedAt": "2026-12-18T17:32:08Z"
    },
    {
      "id": "picoclaw",
      "name": "PicoClaw",
      "repo": "sipeed/picoclaw",
      "category": "personal-agents",
      "featured": true,
      "originalProject": "OpenClaw",
      "originalLimitation": "Heavy TypeScript runtime (~430k LOC) unsuitable for low-RAM or embedded hardware",
      "originalLimitationZh": "原版 TypeScript 体量庞大（约 43 万行代码），难以在低内存或嵌入式设备运行",
      "breakthrough": "Go-based edge/embedded port shrinking memory footprint to <10 MB RAM so an always-on personal AI agent runs on $10 SBCs and old Android phones.",
      "breakthroughZh": "基于 Go 语言重写的极致轻量移植版，内存占用压至 10MB 以内，可在十美元级开发板与老旧安卓手机上常驻运行。",
      "platforms": [
        "Linux",
        "Android",
        "macOS",
        "Windows"
      ],
      "hardware": [
        "ARM",
        "SBC / Edge",
        "x86_64"
      ],
      "language": "Go",
      "license": "MIT",
      "tags": [
        "openclaw-port",
        "edge-ai",
        "low-ram",
        "go",
        "embedded"
      ],
      "stars": 30220,
      "archived": false,
      "pushedAt": "2026-11-26T17:15:31Z"
    },
    {
      "id": "zeroclaw",
      "name": "ZeroClaw",
      "repo": "zeroclaw-labs/zeroclaw",
      "category": "personal-agents",
      "featured": true,
      "originalProject": "OpenClaw",
      "originalLimitation": "High Node.js overhead and monolithic coupling",
      "originalLimitationZh": "Node.js 运行时开销偏高、模块耦合较重",
      "breakthrough": "Zero-overhead Rust rewrite with trait-driven modular architecture for blazing startup speed, tiny binary size, and swappable memory/tool providers.",
      "breakthroughZh": "零开销 Rust 架构重写版，采用 Trait 驱动的可插拔模块化设计，极速冷启动、极小体积并支持自由替换组件。",
      "platforms": [
        "Linux",
        "macOS",
        "Windows"
      ],
      "hardware": [
        "x86_64",
        "ARM",
        "Apple Silicon"
      ],
      "language": "Rust",
      "license": "MIT",
      "tags": [
        "openclaw-port",
        "rust",
        "modular",
        "zero-overhead"
      ],
      "stars": 33823,
      "archived": false,
      "pushedAt": "2026-12-19T00:48:57Z"
    },
    {
      "id": "ironclaw",
      "name": "IronClaw",
      "repo": "nearai/ironclaw",
      "category": "personal-agents",
      "featured": false,
      "originalProject": "OpenClaw",
      "originalLimitation": "Broad host permissions & prompt-injection attack surface",
      "originalLimitationZh": "原版宿主机权限过大、存在提示词注入与执行安全风险",
      "breakthrough": "Security-first Rust re-implementation adding WASM-sandboxed tools, Docker isolation, and prompt-injection guardrails.",
      "breakthroughZh": "安全优先的 Rust 魔改重构版，引入 WASM 工具沙箱、Docker 隔离与提示词注入防护机制。",
      "platforms": [
        "Linux",
        "macOS",
        "Windows"
      ],
      "hardware": [
        "x86_64",
        "ARM"
      ],
      "language": "Rust",
      "license": "Apache-2.0",
      "tags": [
        "openclaw-port",
        "security",
        "wasm-sandbox",
        "rust"
      ],
      "stars": 12724,
      "archived": false,
      "pushedAt": "2026-11-09T17:36:48Z"
    },
    {
      "id": "nanobot",
      "name": "NanoBot",
      "repo": "HKUDS/nanobot",
      "category": "personal-agents",
      "featured": false,
      "originalProject": "OpenClaw",
      "originalLimitation": "Massive codebase barrier for researchers and custom hackers",
      "originalLimitationZh": "代码库过于庞大，科研人员与极客二次魔改门槛高",
      "breakthrough": "Ultra-clean Python distillation (~4,000 LOC) preserving core OpenClaw autonomous assistant mechanics in an easily readable, hackable codebase.",
      "breakthroughZh": "港大数据科学实验室推出的约 4,000 行 Python 极简精炼复刻版，完整保留核心智能体机制，极易阅读与二次魔改。",
      "platforms": [
        "Linux",
        "macOS",
        "Windows"
      ],
      "hardware": [
        "CPU",
        "GPU"
      ],
      "language": "Python",
      "license": "MIT",
      "tags": [
        "openclaw-port",
        "minimal",
        "python",
        "research"
      ],
      "stars": 50859,
      "archived": false,
      "pushedAt": "2026-12-18T18:27:21Z"
    },
    {
      "id": "nanoclaw",
      "name": "NanoClaw",
      "repo": "qwibitai/nanoclaw",
      "category": "personal-agents",
      "featured": false,
      "originalProject": "OpenClaw",
      "originalLimitation": "Complex deployment and unisolated host file access",
      "originalLimitationZh": "部署链路复杂且缺乏容器级文件隔离",
      "breakthrough": "Minimalist TypeScript personal assistant replica designed for clarity and strict container/filesystem isolation.",
      "breakthroughZh": "主打清晰可读与容器文件系统隔离的极简 TypeScript 个人智能体复刻版。",
      "platforms": [
        "Linux",
        "macOS",
        "Windows"
      ],
      "hardware": [
        "x86_64",
        "Apple Silicon"
      ],
      "language": "TypeScript",
      "license": "MIT",
      "tags": [
        "openclaw-port",
        "container-isolation",
        "minimal"
      ],
      "stars": 31313,
      "archived": false,
      "pushedAt": "2026-12-18T21:30:42Z"
    },
    {
      "id": "openmanus",
      "name": "OpenManus",
      "repo": "FoundationAgents/OpenManus",
      "category": "personal-agents",
      "featured": true,
      "originalProject": "Manus",
      "originalLimitation": "Invite-only closed SaaS with strict credit limits",
      "originalLimitationZh": "早期邀请码准入、闭源 SaaS 且算力额度受限",
      "breakthrough": "Rapidly built open-source multi-agent replica combining planning, code execution, web browsing, and MCP tooling with any LLM.",
      "breakthroughZh": "爆火社区开源复刻版，整合任务规划、代码执行、网页浏览与 MCP 工具链，支持任意模型本地部署。",
      "platforms": [
        "Linux",
        "macOS",
        "Windows"
      ],
      "hardware": [
        "CPU",
        "GPU",
        "Local LLM"
      ],
      "language": "Python",
      "license": "MIT",
      "tags": [
        "manus-clone",
        "general-agent",
        "mcp",
        "python"
      ],
      "stars": 59116,
      "archived": false,
      "pushedAt": "2026-11-02T08:38:21Z"
    },
    {
      "id": "agenticseek",
      "name": "AgenticSeek",
      "repo": "Fosowl/agenticSeek",
      "category": "personal-agents",
      "featured": false,
      "originalProject": "Manus",
      "originalLimitation": "Cloud-hosted autonomous agents require paid APIs and send private browsing/files off-device",
      "originalLimitationZh": "云端自主智能体依赖付费 API 且需将隐私浏览与本地文件上传至外部服务器",
      "breakthrough": "100% local GPL-3.0 Manus alternative combining autonomous web browsing, code execution, file tasks, and voice control strictly on your own hardware.",
      "breakthroughZh": "完全本地运行的 GPL-3.0 Manus 开源替代品，在自有硬件上离线整合自主网页浏览、代码执行、文件处理与语音交互。",
      "platforms": [
        "Linux",
        "macOS",
        "Windows"
      ],
      "hardware": [
        "Apple Silicon",
        "GPU",
        "Local LLM"
      ],
      "language": "Python",
      "license": "GPL-3.0",
      "tags": [
        "manus-clone",
        "local-first",
        "privacy",
        "browser-agent"
      ],
      "stars": 27759,
      "archived": false,
      "pushedAt": "2026-12-09T19:42:15Z"
    },
    {
      "id": "hermes-agent",
      "name": "Hermes Agent",
      "repo": "NousResearch/hermes-agent",
      "category": "personal-agents",
      "featured": false,
      "originalProject": "Closed Personal Agent Daemons",
      "originalLimitation": "Proprietary always-on agent ecosystems tied to closed weights",
      "originalLimitationZh": "常驻后台智能体大多与闭源模型强绑定",
      "breakthrough": "Self-hosted autonomous agent runtime from Nous Research tuned for open-weight models, persistent memory, and cross-channel chat integration.",
      "breakthroughZh": "Nous Research 开源的自托管常驻智能体运行时，深度适配开源权重模型、持久化记忆与多聊天渠道接入。",
      "platforms": [
        "Linux",
        "macOS",
        "Windows"
      ],
      "hardware": [
        "GPU",
        "Apple Silicon",
        "Local LLM"
      ],
      "language": "Python",
      "license": "MIT",
      "tags": [
        "autonomous-agent",
        "open-weights",
        "self-hosted"
      ],
      "stars": 274273,
      "archived": false,
      "pushedAt": "2026-12-19T00:56:29Z"
    },
    {
      "id": "opencode",
      "name": "OpenCode",
      "repo": "anomalyco/opencode",
      "category": "coding-agents",
      "featured": true,
      "originalProject": "Claude Code",
      "originalLimitation": "Locked to a single closed-source model provider",
      "originalLimitationZh": "绑定单一闭源模型提供商",
      "breakthrough": "Open-source terminal & desktop coding agent bringing sleek TUI editing, LSP awareness, skills, and MCP support across 75+ LLM providers.",
      "breakthroughZh": "高口碑开源终端与桌面编程智能体，支持 LSP 代码感知、Skills 与 MCP 插件，自由切换 75+ 云端及本地模型。",
      "platforms": [
        "macOS",
        "Linux",
        "Windows"
      ],
      "hardware": [
        "x86_64",
        "Apple Silicon",
        "Local LLM"
      ],
      "language": "TypeScript",
      "license": "MIT",
      "tags": [
        "claude-code-clone",
        "coding-agent",
        "tui",
        "mcp"
      ],
      "stars": 234248,
      "archived": false,
      "pushedAt": "2026-12-19T00:58:42Z"
    },
    {
      "id": "openhands",
      "name": "OpenHands",
      "repo": "All-Hands-AI/openhands",
      "category": "coding-agents",
      "featured": true,
      "originalProject": "Devin",
      "originalLimitation": "Expensive closed-source SaaS autonomous software engineer",
      "originalLimitationZh": "高价闭源云端自主软件工程师服务",
      "breakthrough": "Leading open-source autonomous software engineering platform (formerly OpenDevin) with sandboxed bash, browser, and code editing across any LLM.",
      "breakthroughZh": "原 OpenDevin，社区最具影响力的开源自主软件工程平台，提供沙箱终端、浏览器与多模型全自动编码闭环。",
      "platforms": [
        "Linux",
        "macOS",
        "Windows"
      ],
      "hardware": [
        "x86_64",
        "ARM"
      ],
      "language": "Python",
      "license": "MIT",
      "tags": [
        "devin-clone",
        "swe-agent",
        "sandbox",
        "autonomous"
      ],
      "stars": 95846,
      "archived": false,
      "pushedAt": "2026-12-19T00:03:54Z"
    },
    {
      "id": "cline",
      "name": "Cline",
      "repo": "cline/cline",
      "category": "coding-agents",
      "featured": false,
      "originalProject": "Cursor Agent",
      "originalLimitation": "Requires switching to a proprietary VS Code fork and subscription",
      "originalLimitationZh": "需迁移至闭源 IDE 分支并支付订阅费",
      "breakthrough": "Open-source autonomous coding agent directly inside stock VS Code with human-in-the-loop approvals, MCP server builder, and local/BYOK models.",
      "breakthroughZh": "直接运行在原生 VS Code 内的开源自主编程插件，支持人工逐步审批、自动构建 MCP 服务与本地/BYOK 模型。",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "hardware": [
        "x86_64",
        "Apple Silicon",
        "Local LLM"
      ],
      "language": "TypeScript",
      "license": "Apache-2.0",
      "tags": [
        "cursor-clone",
        "vscode-plugin",
        "mcp",
        "byok"
      ],
      "stars": 72270,
      "archived": false,
      "pushedAt": "2026-12-18T12:41:03Z"
    },
    {
      "id": "continue",
      "name": "Continue",
      "repo": "continuedev/continue",
      "category": "coding-agents",
      "featured": false,
      "originalProject": "Cursor / GitHub Copilot",
      "originalLimitation": "Closed autocomplete/chat pipelines limited to one editor or cloud model",
      "originalLimitationZh": "补全与对话链路封闭、局限于单一编辑器或云端模型",
      "breakthrough": "Open-source AI coding assistant plugin for both VS Code and JetBrains with customizable tab-autocomplete, agent mode, and local Ollama/vLLM backends.",
      "breakthroughZh": "同时覆盖 VS Code 与 JetBrains 的开源 AI 编程助手插件，支持本地 Ollama/vLLM 驱动的 Tab 补全与 Agent 模式。",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "hardware": [
        "x86_64",
        "Apple Silicon",
        "Local LLM"
      ],
      "language": "TypeScript",
      "license": "Apache-2.0",
      "tags": [
        "cursor-clone",
        "jetbrains",
        "vscode",
        "local-llm"
      ],
      "stars": 36701,
      "archived": false,
      "pushedAt": "2026-12-09T10:05:43Z"
    },
    {
      "id": "aider",
      "name": "Aider",
      "repo": "Aider-AI/aider",
      "category": "coding-agents",
      "featured": false,
      "originalProject": "Proprietary AI Pair Programmers",
      "originalLimitation": "Heavy Electron IDEs with opaque diffs and lock-in",
      "originalLimitationZh": "重型闭源 IDE 绑定、代码改动不透明",
      "breakthrough": "Git-native terminal AI pair programmer that edits multi-file repos cleanly with automatic commits, repo maps, and broad cloud/local model support.",
      "breakthroughZh": "Git 原生终端 AI 结对编程工具，支持代码库索引映射、多文件精准修改与自动提交，兼容几乎所有主流与本地模型。",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "hardware": [
        "x86_64",
        "Apple Silicon",
        "Local LLM"
      ],
      "language": "Python",
      "license": "Apache-2.0",
      "tags": [
        "coding-agent",
        "git-native",
        "cli",
        "byok"
      ],
      "stars": 50521,
      "archived": false,
      "pushedAt": "2026-05-22T14:02:20Z"
    },
    {
      "id": "swe-agent",
      "name": "SWE-agent",
      "repo": "princeton-nlp/SWE-agent",
      "category": "coding-agents",
      "featured": false,
      "originalProject": "Devin",
      "originalLimitation": "Closed-source autonomous issue-fixing agent pipelines",
      "originalLimitationZh": "闭源自动修复 GitHub Issue 的黑盒流程",
      "breakthrough": "Research-backed open-source Agent-Computer Interface (ACI) turning any LLM into an autonomous GitHub issue resolver and debugger.",
      "breakthroughZh": "普林斯顿团队开源的 Agent-Computer Interface（ACI）框架，让任意大模型自动定位、修复并验证 GitHub Issue。",
      "platforms": [
        "Linux",
        "macOS"
      ],
      "hardware": [
        "x86_64",
        "ARM"
      ],
      "language": "Python",
      "license": "MIT",
      "tags": [
        "devin-clone",
        "benchmark",
        "issue-solver"
      ],
      "stars": 21008,
      "archived": false,
      "pushedAt": "2026-12-14T22:56:36Z"
    },
    {
      "id": "t3code",
      "name": "T3 Code",
      "repo": "pingdotgg/t3code",
      "category": "coding-agents",
      "featured": true,
      "originalProject": "Single-Vendor Agent Clients",
      "originalLimitation": "Fragmented per-vendor CLI/desktop tools with no unified multi-device workspace",
      "originalLimitationZh": "各厂商编码智能体客户端割裂，缺乏跨端统一协作入口",
      "breakthrough": "Cross-platform desktop, web, and mobile command center aggregating multiple local and cloud coding agents into one unified interface.",
      "breakthroughZh": "跨桌面、网页与移动端的开源编码智能体统一工作台，在一个界面内聚合调度多个本地与云端智能体。",
      "platforms": [
        "Windows",
        "macOS",
        "Linux",
        "Web",
        "Mobile"
      ],
      "hardware": [
        "x86_64",
        "Apple Silicon"
      ],
      "language": "TypeScript",
      "license": "MIT",
      "tags": [
        "orchestrator",
        "multi-agent",
        "cross-platform",
        "workspace"
      ],
      "stars": 104927,
      "archived": false,
      "pushedAt": "2026-12-19T00:58:51Z"
    },
    {
      "id": "orca",
      "name": "Orca",
      "repo": "stablyai/orca",
      "category": "coding-agents",
      "featured": false,
      "originalProject": "Single-Session Coding Agents",
      "originalLimitation": "Running parallel coding agents locally risks git conflicts and environment clashes",
      "originalLimitationZh": "本地并行运行多个编程智能体易产生分支冲突与环境污染",
      "breakthrough": "Cross-platform desktop runner to orchestrate and supervise multiple coding agents concurrently in isolated sandboxes.",
      "breakthroughZh": "跨平台多智能体桌面调度器，在隔离沙箱中并行运行并实时监控多个编程智能体。",
      "platforms": [
        "macOS",
        "Windows",
        "Linux"
      ],
      "hardware": [
        "x86_64",
        "Apple Silicon"
      ],
      "language": "TypeScript",
      "license": "MIT",
      "tags": [
        "multi-agent",
        "sandbox",
        "orchestrator"
      ],
      "stars": 194485,
      "archived": false,
      "pushedAt": "2026-12-19T00:57:45Z"
    },
    {
      "id": "superpowers",
      "name": "Superpowers",
      "repo": "obra/superpowers",
      "category": "agent-plugins",
      "featured": true,
      "originalProject": "Ad-hoc Coding Agent Prompts",
      "originalLimitation": "Coding agents skip specs, TDD, and structured review without repeatable workflow plugins",
      "originalLimitationZh": "缺乏可复用的工程化插件，智能体容易跳过方案设计与测试直接乱改代码",
      "breakthrough": "Modular open-source agent skills framework adding rigorous brainstorming, TDD execution, subagent dispatch, and systematic code review to major coding agents.",
      "breakthroughZh": "爆款开源智能体工程技能框架，为主流编程智能体注入结构化规划、严格 TDD、子代理拆解与分步代码审查插件能力。",
      "platforms": [
        "macOS",
        "Windows",
        "Linux"
      ],
      "hardware": [
        "Cross-Platform"
      ],
      "language": "Markdown",
      "license": "MIT",
      "tags": [
        "agent-skills",
        "plugin",
        "tdd",
        "workflow"
      ],
      "stars": 340443,
      "archived": false,
      "pushedAt": "2026-12-18T17:52:18Z"
    },
    {
      "id": "mattpocock-skills",
      "name": "Skills for Real Engineers",
      "repo": "mattpocock/skills",
      "category": "agent-plugins",
      "featured": true,
      "originalProject": "Proprietary IDE Workflow Templates",
      "originalLimitation": "Engineering alignment workflows locked inside individual editors or undocumented prompts",
      "originalLimitationZh": "高质量需求对齐与交接流程分散在私有模板中，无法跨智能体复用",
      "breakthrough": "Portable `.agents` skill pack (including viral `grill-me` spec interrogation and `handoff` session transfer) pluggable across coding agents.",
      "breakthroughZh": "跨智能体可移植的 `.agents` 工程技能包，内置广受好评的 `grill-me` 需求拷问与 `handoff` 会话交接插件。",
      "platforms": [
        "macOS",
        "Windows",
        "Linux"
      ],
      "hardware": [
        "Cross-Platform"
      ],
      "language": "Markdown",
      "license": "MIT",
      "tags": [
        "agent-skills",
        "plugin",
        "grill-me",
        "portable"
      ],
      "stars": 352062,
      "archived": false,
      "pushedAt": "2026-12-18T14:01:40Z"
    },
    {
      "id": "anthropics-skills",
      "name": "Agent Skills",
      "repo": "anthropics/skills",
      "category": "agent-plugins",
      "featured": false,
      "originalProject": "Monolithic System Prompts",
      "originalLimitation": "Static system prompts bloat context windows and cannot be packaged cleanly",
      "originalLimitationZh": "庞大静态提示词占用上下文且难以标准化封装分发",
      "breakthrough": "Reference open-source skill repository introducing portable SKILL.md packaging, Skill Creator benchmarking, and office/document capability modules.",
      "breakthroughZh": "定义可移植 `SKILL.md` 规范的开源技能仓库，包含 Skill Creator 评测工具与文档处理等即插即用能力模块。",
      "platforms": [
        "macOS",
        "Windows",
        "Linux"
      ],
      "hardware": [
        "Cross-Platform"
      ],
      "language": "Python",
      "license": "Apache-2.0",
      "tags": [
        "agent-skills",
        "standard",
        "plugin"
      ],
      "stars": 209520,
      "archived": false,
      "pushedAt": "2026-12-17T21:38:31Z"
    },
    {
      "id": "mcp-servers",
      "name": "MCP Reference Servers",
      "repo": "modelcontextprotocol/servers",
      "category": "agent-plugins",
      "featured": true,
      "originalProject": "Proprietary Tool Integrations",
      "originalLimitation": "Every AI app rebuilt incompatible custom tool plugins for files, git, and memory",
      "originalLimitationZh": "不同 AI 应用的插件互不兼容，文件、Git、记忆等能力被迫重复造轮子",
      "breakthrough": "Canonical open-source Model Context Protocol (MCP) plugin servers enabling any MCP-compatible agent to safely access filesystems, Git, web fetch, and memory.",
      "breakthroughZh": "Model Context Protocol（MCP）官方参考插件集合，一套协议让所有兼容智能体安全接入文件系统、Git、抓取与知识记忆。",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "hardware": [
        "Cross-Platform"
      ],
      "language": "TypeScript",
      "license": "Apache-2.0 / MIT",
      "tags": [
        "mcp",
        "plugin",
        "standard",
        "tools"
      ],
      "stars": 92999,
      "archived": false,
      "pushedAt": "2026-12-18T07:16:32Z"
    },
    {
      "id": "context7",
      "name": "Context7 MCP",
      "repo": "upstash/context7",
      "category": "agent-plugins",
      "featured": true,
      "originalProject": "Stale LLM Training Cutoffs",
      "originalLimitation": "Coding agents hallucinate deprecated SDK APIs when documentation changes",
      "originalLimitationZh": "大模型知识滞后导致编写新版 SDK 代码时频繁产生幻觉",
      "breakthrough": "Drop-in MCP plugin that injects live, version-accurate library documentation and code examples directly into any coding agent's prompt.",
      "breakthroughZh": "即插即用的 MCP 文档插件，实时将最新版本框架文档与代码示例注入任意编程智能体，大幅消除 API 幻觉。",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "hardware": [
        "Cross-Platform"
      ],
      "language": "TypeScript",
      "license": "MIT",
      "tags": [
        "mcp",
        "plugin",
        "docs",
        "coding-agent"
      ],
      "stars": 66629,
      "archived": false,
      "pushedAt": "2026-12-18T21:17:19Z"
    },
    {
      "id": "browser-use",
      "name": "Browser Use",
      "repo": "browser-use/browser-use",
      "category": "agent-plugins",
      "featured": true,
      "originalProject": "OpenAI Operator / Cloud Browsers",
      "originalLimitation": "Closed cloud-only web-browsing agents locked behind high subscription fees",
      "originalLimitationZh": "闭源云端网页操控智能体收费昂贵且无法接入本地浏览器会话",
      "breakthrough": "Cross-platform open-source browser automation layer giving any vision/tool LLM reliable click, type, tab, and extraction control over local or headless browsers.",
      "breakthroughZh": "跨平台开源 AI 浏览器控制内核与插件层，让任意视觉/工具大模型精准操控本地或无头浏览器完成复杂网页任务。",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "hardware": [
        "x86_64",
        "Apple Silicon"
      ],
      "language": "Python",
      "license": "MIT",
      "tags": [
        "operator-clone",
        "browser-agent",
        "plugin",
        "playwright"
      ],
      "stars": 123854,
      "archived": false,
      "pushedAt": "2026-12-16T19:51:26Z"
    },
    {
      "id": "stagehand",
      "name": "Stagehand",
      "repo": "browserbase/stagehand",
      "category": "agent-plugins",
      "featured": false,
      "originalProject": "Brittle Automation Scripts & Closed Web Agents",
      "originalLimitation": "Pure CSS selectors break on UI updates while pure cloud agents lack code control",
      "originalLimitationZh": "传统选择器易因页面改版失效，纯云端智能体又难以精细可控",
      "breakthrough": "Open-source AI browser SDK built on Playwright combining natural-language `act`/`extract`/`observe` primitives with deterministic code.",
      "breakthroughZh": "构建在 Playwright 之上的开源 AI 浏览器插件框架，融合自然语言操控与确定性脚本控制。",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "hardware": [
        "Cross-Platform"
      ],
      "language": "TypeScript",
      "license": "MIT",
      "tags": [
        "browser-agent",
        "playwright",
        "sdk",
        "plugin"
      ],
      "stars": 26368,
      "archived": false,
      "pushedAt": "2026-12-19T00:18:21Z"
    },
    {
      "id": "firecrawl",
      "name": "Firecrawl",
      "repo": "firecrawl/firecrawl",
      "category": "agent-plugins",
      "featured": false,
      "originalProject": "Proprietary Web Search & Extraction Pipelines",
      "originalLimitation": "Agents choke on JS-heavy HTML pages and anti-scrape bloat",
      "originalLimitationZh": "动态渲染网页结构混乱，智能体难以稳定提取高质量上下文",
      "breakthrough": "Self-hostable web-to-Markdown crawler, search API, and MCP plugin delivering clean LLM-ready context from any website.",
      "breakthroughZh": "可自托管的网页转 Markdown 抓取引擎与 MCP 插件，将任意动态站点转化为干净的智能体可读上下文。",
      "platforms": [
        "Linux",
        "macOS",
        "Windows"
      ],
      "hardware": [
        "x86_64",
        "ARM"
      ],
      "language": "TypeScript",
      "license": "AGPL-3.0",
      "tags": [
        "mcp",
        "scraping",
        "plugin",
        "web-data"
      ],
      "stars": 221731,
      "archived": false,
      "pushedAt": "2026-12-18T23:07:23Z"
    },
    {
      "id": "plannotator",
      "name": "Plannotator",
      "repo": "backnotprop/plannotator",
      "category": "agent-plugins",
      "featured": false,
      "originalProject": "Opaque Terminal Plan Approvals",
      "originalLimitation": "Reviewing long agent plans and diffs inside raw terminal scrollback is error-prone",
      "originalLimitationZh": "在纯终端里审阅智能体的长篇计划和 Diff 体验极差且容易漏错",
      "breakthrough": "Open-source interceptor plugin popping up a visual web UI to annotate, critique, and approve coding-agent plans and diffs before execution.",
      "breakthroughZh": "开源计划审查拦截器插件，在智能体动手改代码前弹出可视化批注界面，让开发者精准评审并修订执行计划。",
      "platforms": [
        "macOS",
        "Windows",
        "Linux"
      ],
      "hardware": [
        "Cross-Platform"
      ],
      "language": "TypeScript",
      "license": "MIT",
      "tags": [
        "plugin",
        "plan-review",
        "coding-agent",
        "middleware"
      ],
      "stars": 17575,
      "archived": false,
      "pushedAt": "2026-12-19T00:58:41Z"
    },
    {
      "id": "vane-perplexica",
      "name": "Vane (formerly Perplexica)",
      "repo": "ItzCrazyKns/Vane",
      "category": "ai-apps",
      "featured": true,
      "originalProject": "Perplexity",
      "originalLimitation": "Closed cloud AI search engine with usage caps and query tracking",
      "originalLimitationZh": "闭源云端 AI 搜索引擎，存在次数限制与检索隐私顾虑",
      "breakthrough": "Self-hostable open-source AI answer engine pairing SearxNG metasearch with local Ollama or cloud LLMs for private cited research.",
      "breakthroughZh": "原 Perplexica，可自托管的开源 AI 搜索引擎，结合 SearxNG 元搜索与本地 Ollama / 云端模型实现带引用的私密深度检索。",
      "platforms": [
        "Linux",
        "macOS",
        "Windows",
        "Web"
      ],
      "hardware": [
        "CPU",
        "GPU",
        "Local LLM"
      ],
      "language": "TypeScript",
      "license": "MIT",
      "tags": [
        "perplexity-clone",
        "ai-search",
        "self-hosted",
        "ollama"
      ],
      "stars": 38577,
      "archived": false,
      "pushedAt": "2026-12-01T18:45:16Z"
    },
    {
      "id": "open-notebook",
      "name": "Open Notebook",
      "repo": "lfnovo/open-notebook",
      "category": "ai-apps",
      "featured": true,
      "originalProject": "Google NotebookLM",
      "originalLimitation": "Cloud-only workspace tied to Google accounts and closed model stack",
      "originalLimitationZh": "仅限云端使用、强绑定单一生态且文档需上传第三方服务器",
      "breakthrough": "Privacy-first open-source NotebookLM replica supporting multi-provider LLMs, local models, grounded research notes, and AI podcast generation.",
      "breakthroughZh": "隐私优先的开源 NotebookLM 复刻版，支持多模型/本地模型接入、多源文档问答与 AI 播客音频生成。",
      "platforms": [
        "Linux",
        "macOS",
        "Windows",
        "Web"
      ],
      "hardware": [
        "CPU",
        "GPU",
        "Local LLM"
      ],
      "language": "Python",
      "license": "MIT",
      "tags": [
        "notebooklm-clone",
        "rag",
        "podcast",
        "self-hosted"
      ],
      "stars": 43000,
      "archived": false,
      "pushedAt": "2026-12-18T12:52:32Z"
    },
    {
      "id": "surfsense",
      "name": "SurfSense",
      "repo": "MODSetter/SurfSense",
      "category": "ai-apps",
      "featured": false,
      "originalProject": "NotebookLM / Perplexity",
      "originalLimitation": "No self-hosted personal knowledge agent syncing Slack, Notion, Linear, and local docs",
      "originalLimitationZh": "缺少可自托管且打通 Slack、Notion、Linear 与本地资料的个人研究代理",
      "breakthrough": "Open-source personal AI research agent uniting NotebookLM-style document synthesis with external workspace connectors and local LLM support.",
      "breakthroughZh": "融合 NotebookLM 与 Perplexity 理念的开源个人知识研究代理，可对接多平台外部数据源与本地模型。",
      "platforms": [
        "Linux",
        "macOS",
        "Windows",
        "Web"
      ],
      "hardware": [
        "CPU",
        "GPU",
        "Local LLM"
      ],
      "language": "Python",
      "license": "Apache-2.0",
      "tags": [
        "notebooklm-clone",
        "knowledge-agent",
        "self-hosted"
      ],
      "stars": 17520,
      "archived": false,
      "pushedAt": "2026-12-19T00:34:28Z"
    },
    {
      "id": "anything-llm",
      "name": "AnythingLLM",
      "repo": "Mintplex-Labs/anything-llm",
      "category": "ai-apps",
      "featured": false,
      "originalProject": "Closed Enterprise RAG & Custom GPTs",
      "originalLimitation": "Document chat and agent workflows trapped in paid cloud workspaces",
      "originalLimitationZh": "企业文档问答与自定义智能体受限于付费云端平台",
      "breakthrough": "All-in-one desktop & Docker local RAG workspace with built-in document ingestion, MCP/no-code agent builder, and full cross-OS installers.",
      "breakthroughZh": "一站式跨平台桌面端与 Docker 本地知识库工作台，内置文档解析、无代码智能体与 MCP 工具接入。",
      "platforms": [
        "Windows",
        "macOS",
        "Linux",
        "Web"
      ],
      "hardware": [
        "CPU",
        "GPU",
        "Apple Silicon",
        "Local LLM"
      ],
      "language": "JavaScript",
      "license": "MIT",
      "tags": [
        "rag",
        "desktop-app",
        "local-first",
        "mcp"
      ],
      "stars": 69393,
      "archived": false,
      "pushedAt": "2026-12-19T00:54:50Z"
    },
    {
      "id": "bolt-diy",
      "name": "bolt.diy",
      "repo": "stackblitz-labs/bolt.diy",
      "category": "ai-apps",
      "featured": false,
      "originalProject": "Bolt.new / v0 / Lovable",
      "originalLimitation": "Cloud token paywalls and single-provider lock-in for AI full-stack generation",
      "originalLimitationZh": "AI 全栈应用生成受限于云端 Token 计费与单一模型绑定",
      "breakthrough": "Official community open-source fork of Bolt letting you prompt, preview, and export full-stack apps using Ollama, OpenRouter, Claude, Gemini, or OpenAI.",
      "breakthroughZh": "Bolt 开源社区版，支持本地 Ollama 与主流云端 API 自由切换，在浏览器沙箱中即时生成并导出全栈应用。",
      "platforms": [
        "Windows",
        "macOS",
        "Linux",
        "Web"
      ],
      "hardware": [
        "x86_64",
        "Apple Silicon",
        "Local LLM"
      ],
      "language": "TypeScript",
      "license": "MIT",
      "tags": [
        "lovable-clone",
        "v0-clone",
        "app-builder",
        "byok"
      ],
      "stars": 20221,
      "archived": false,
      "pushedAt": "2026-12-04T22:45:46Z"
    },
    {
      "id": "dyad",
      "name": "Dyad",
      "repo": "dyad-sh/dyad",
      "category": "ai-apps",
      "featured": false,
      "originalProject": "Lovable / v0",
      "originalLimitation": "Cloud-hosted app builders lock source code and runtime inside remote sandboxes",
      "originalLimitationZh": "云端应用生成器将源码与运行环境锁在远程沙箱内",
      "breakthrough": "Free, local-first open-source AI app builder running natively on your machine with full ownership of code, git history, and BYOK/local models.",
      "breakthroughZh": "免费、本地优先的开源 AI 应用构建桌面工具，完全掌控本地源码与 Git 历史，摆脱云端锁定。",
      "platforms": [
        "macOS",
        "Windows",
        "Linux"
      ],
      "hardware": [
        "x86_64",
        "Apple Silicon",
        "Local LLM"
      ],
      "language": "TypeScript",
      "license": "Apache-2.0 (Core) / FSL-1.1",
      "tags": [
        "lovable-clone",
        "local-first",
        "app-builder",
        "desktop"
      ],
      "stars": 22615,
      "archived": false,
      "pushedAt": "2026-12-17T03:23:13Z"
    },
    {
      "id": "llama-cpp",
      "name": "llama.cpp",
      "repo": "ggml-org/llama.cpp",
      "category": "hardware-ports",
      "featured": true,
      "originalProject": "CUDA-Only PyTorch LLM Stacks",
      "originalLimitation": "Frontier inference stacks required datacenter NVIDIA GPUs and heavy Python/CUDA setups",
      "originalLimitationZh": "传统大模型推理强依赖高端 NVIDIA CUDA 显卡与沉重的 Python 环境",
      "breakthrough": "Pure C/C++ cross-hardware inference engine porting modern LLMs & VLMs to AVX/NEON CPUs, Apple Metal, AMD ROCm, Vulkan GPUs, and edge devices via GGUF.",
      "breakthroughZh": "纯 C/C++ 跨硬件推理基石，通过 GGUF 量化将前沿大语言与视觉模型移植至 CPU、Apple Metal、AMD ROCm、Vulkan 显卡及各类端侧硬件。",
      "platforms": [
        "Windows",
        "macOS",
        "Linux",
        "Android",
        "iOS"
      ],
      "hardware": [
        "CPU",
        "Apple Silicon",
        "NVIDIA CUDA",
        "AMD ROCm",
        "Vulkan",
        "ARM"
      ],
      "language": "C++",
      "license": "MIT",
      "tags": [
        "hardware-port",
        "gguf",
        "vulkan",
        "rocm",
        "cpu-inference"
      ],
      "stars": 139766,
      "archived": false,
      "pushedAt": "2026-12-19T00:47:46Z"
    },
    {
      "id": "mlx-lm",
      "name": "MLX LM",
      "repo": "ml-explore/mlx-lm",
      "category": "hardware-ports",
      "featured": true,
      "originalProject": "CUDA-First LLM Inference & Fine-Tuning",
      "originalLimitation": "PyTorch/CUDA model repos underutilized Apple Silicon unified memory bandwidth",
      "originalLimitationZh": "原生 CUDA 生态无法充分发挥 Apple Silicon 统一内存架构优势",
      "breakthrough": "Apple Silicon native LLM inference, quantization, and LoRA fine-tuning toolkit built directly on MLX unified memory.",
      "breakthroughZh": "专为 Apple Silicon 统一内存打造的原生 MLX 大模型推理、量化与 LoRA 微调工具链。",
      "platforms": [
        "macOS"
      ],
      "hardware": [
        "Apple Silicon"
      ],
      "language": "Python",
      "license": "MIT",
      "tags": [
        "hardware-port",
        "apple-silicon",
        "mlx",
        "fine-tuning"
      ],
      "stars": 8015,
      "archived": false,
      "pushedAt": "2026-12-17T04:38:29Z"
    },
    {
      "id": "exo",
      "name": "exo",
      "repo": "exo-explore/exo",
      "category": "hardware-ports",
      "featured": true,
      "originalProject": "Datacenter Multi-GPU Clusters",
      "originalLimitation": "Running huge models required expensive homogeneous server racks",
      "originalLimitationZh": "运行超大参数模型通常需要昂贵的同构机房多卡集群",
      "breakthrough": "Peer-to-peer distributed AI runtime pooling multiple Apple Silicon Macs (via MLX) or Linux nodes (separate clusters; Linux GPU support in development) into a home AI cluster.",
      "breakthroughZh": "去中心化家庭 AI 集群引擎，可将多台 Apple Silicon Mac（基于 MLX）或 Linux 节点分别组网为统一推理集群（Mac 与 Linux 暂不可混组，Linux GPU 支持开发中）。",
      "platforms": [
        "macOS",
        "Linux"
      ],
      "hardware": [
        "Apple Silicon",
        "MLX",
        "Distributed Cluster"
      ],
      "language": "Python",
      "license": "Apache-2.0",
      "tags": [
        "hardware-port",
        "distributed",
        "cluster",
        "mlx"
      ],
      "stars": 48865,
      "archived": false,
      "pushedAt": "2026-11-06T22:00:57Z"
    },
    {
      "id": "pocketpal-ai",
      "name": "PocketPal AI",
      "repo": "a-ghorbani/pocketpal-ai",
      "category": "hardware-ports",
      "featured": false,
      "originalProject": "Desktop-Only Local LLM Runners",
      "originalLimitation": "Offline GGUF models were largely confined to laptops and desktops",
      "originalLimitationZh": "离线本地大模型主要局限于桌面电脑，缺少顺手的手机端移植",
      "breakthrough": "Open-source iOS & Android pocket assistant running quantized LLMs & VLMs completely offline on mobile SoCs via llama.cpp (Metal/Vulkan).",
      "breakthroughZh": "开源 iOS 与 Android 掌上离线大模型应用，基于 llama.cpp（Metal/Vulkan）在手机端完全断网运行量化语言与视觉模型。",
      "platforms": [
        "iOS",
        "Android"
      ],
      "hardware": [
        "Mobile SoC",
        "ARM",
        "Vulkan",
        "Metal"
      ],
      "language": "TypeScript",
      "license": "MIT",
      "tags": [
        "hardware-port",
        "mobile",
        "offline",
        "gguf"
      ],
      "stars": 10504,
      "archived": false,
      "pushedAt": "2026-12-18T20:03:09Z"
    }
  ]
};
window.FORKENGERS_CONFIG = {
  "repoOwner": "meatempire",
  "repoName": "forkengers",
  "defaultBranch": "main",
  "pagesUrl": "https://meatempire.github.io/forkengers/"
};
