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
    },
    {
      "id": "voice-audio",
      "icon": "🎙️",
      "name": "Voice, Speech & Dictation Ports",
      "nameZh": "语音合成、听写与实时音频移植",
      "description": "Offline, cross-OS open-source alternatives to ElevenLabs, OpenAI Realtime Voice, and macOS-only dictation apps.",
      "descriptionZh": "ElevenLabs、实时语音 API 与仅限 macOS 听写工具的离线、跨系统开源替代与端侧移植版。"
    },
    {
      "id": "creative-media",
      "icon": "🎨",
      "name": "Image, Video & Low-VRAM Mods",
      "nameZh": "图像、视频与低显存创作魔改",
      "description": "Local creative studios, C++ ports, and low-VRAM optimizations liberating image and video generation from cloud paywalls and 24GB+ GPUs.",
      "descriptionZh": "打破云端付费墙与高端显存门槛的本地图像/视频创作引擎、C++ 移植版与消费级低显存魔改方案。"
    },
    {
      "id": "agent-infra",
      "icon": "🧠",
      "name": "Agent Memory, Gateways & Routers",
      "nameZh": "智能体记忆、本地网关与模型路由",
      "description": "Self-hosted local LLM runners, high-throughput serving engines, unified chat workspaces, and persistent agent memory graphs.",
      "descriptionZh": "自托管本地模型运行环境、高吞吐推理服务、多模型统一工作台与持久化智能体记忆图谱。"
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
      "stars": 31519,
      "archived": false,
      "pushedAt": "2026-12-18T07:10:27Z",
      "installMethod": "Python / Git Clone",
      "agentInstallNotes": "Check macOS Accessibility & Screen Recording permissions; start with dry-run mode before enabling `--live`.",
      "agentInstallNotesZh": "需授予 macOS 辅助功能与录屏权限，建议先用默认干跑模式测试再开启 `--live`。",
      "previewImage": "https://raw.githubusercontent.com/walidboulanouar/freefall/main/assets/freefall-hook-talk-small.gif",
      "previewKind": "gif"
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
      "stars": 5835,
      "archived": false,
      "pushedAt": "2026-12-18T13:35:21Z",
      "installMethod": "Desktop Installer / Node.js",
      "agentInstallNotes": "Check GitHub Releases for signed macOS/Windows/Linux installers, or run locally with Node.js + Ollama/Whisper.",
      "agentInstallNotesZh": "优先查看 GitHub Releases 签名安装包，或用 Node.js 配合本地 Ollama/Whisper 启动。",
      "previewImage": "https://raw.githubusercontent.com/saadkamal/opensky/main/docs/demo/opensky.gif",
      "previewKind": "gif"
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
      "stars": 34,
      "archived": false,
      "pushedAt": "2026-12-15T19:44:21Z",
      "installMethod": "Swift / Xcode (macOS)",
      "agentInstallNotes": "Requires macOS with Swift/Xcode toolchain and a Gemini Live API key; grant screen/microphone permissions.",
      "agentInstallNotesZh": "需 macOS Swift/Xcode 构建环境与 Gemini Live API Key，并授予麦克风与屏幕控制权限。",
      "previewImage": "https://opengraph.githubassets.com/1/abuzar0013/spacedive",
      "previewKind": "og"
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
      "stars": 427,
      "archived": false,
      "pushedAt": "2026-12-19T00:50:31Z",
      "installMethod": "Python / Ollama",
      "agentInstallNotes": "Ensure Ollama is running with a supported local VLM/Whisper stack before launching Localdive.",
      "agentInstallNotesZh": "启动前请确保本地 Ollama 已运行并拉取所需的视觉语言与语音模型。",
      "previewImage": "https://raw.githubusercontent.com/EschatiaLabs/localdive/media/demo/v5/en.webp",
      "previewKind": "gif"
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
      "stars": 133,
      "archived": false,
      "pushedAt": "2026-12-19T00:14:16Z",
      "installMethod": "Python / Git Clone",
      "agentInstallNotes": "Verify OS display-server prerequisites (X11 on Linux) and configure local Ollama or API credentials.",
      "agentInstallNotesZh": "安装前核查桌面控制依赖（Linux 需 X11），并配置本地 Ollama 或模型 API。",
      "previewImage": "https://raw.githubusercontent.com/ThinkFlowLab/openSkydive/main/assets/demo/expense-claim.gif",
      "previewKind": "gif"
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
      "stars": 24821,
      "archived": false,
      "pushedAt": "2026-12-19T06:06:06Z",
      "installMethod": "Desktop Installer / Node.js",
      "agentInstallNotes": "Check official Releases for Windows/macOS/Linux installers and configure your OpenCode/provider keys.",
      "agentInstallNotesZh": "查看官方 Releases 下载跨平台安装包，完成后接入你的模型供应商或本地服务。",
      "previewImage": "https://github.com/user-attachments/assets/66a8dd9b-5260-488c-957d-e54331e78c1c",
      "previewKind": "screenshot"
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
      "pushedAt": "2026-10-20T10:08:13Z",
      "installMethod": "Desktop App / WSL2 or Lima",
      "agentInstallNotes": "Requires WSL2 on Windows or Lima on macOS for isolated sandboxed execution.",
      "agentInstallNotesZh": "Windows 需启用 WSL2、macOS 需配置 Lima 以运行隔离工作区沙箱。",
      "previewImage": "https://opengraph.githubassets.com/1/OpenCoworkAI/open-cowork",
      "previewKind": "og"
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
      "stars": 4331,
      "archived": false,
      "pushedAt": "2026-05-23T11:52:19Z",
      "installMethod": "Node.js / Electron",
      "agentInstallNotes": "Clone and install Node.js dependencies; configure your LLM provider and optional Composio Tool Router key.",
      "agentInstallNotesZh": "克隆后安装 Node.js 依赖，配置模型 Key 及可选的 Composio Tool Router 令牌。",
      "previewImage": "https://opengraph.githubassets.com/1/ComposioHQ/open-claude-cowork",
      "previewKind": "og"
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
      "stars": 57869,
      "archived": false,
      "pushedAt": "2026-12-18T17:32:08Z",
      "installMethod": "CLI / Desktop Installer",
      "agentInstallNotes": "Install via official script, Homebrew, or Desktop release, then run `goose configure` to pick your LLM.",
      "agentInstallNotesZh": "通过官方脚本、Homebrew 或桌面版安装，随后运行 `goose configure` 选择模型。",
      "previewImage": "https://opengraph.githubassets.com/1/aaif-goose/goose",
      "previewKind": "og"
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
      "stars": 30219,
      "archived": false,
      "pushedAt": "2026-11-26T17:15:31Z",
      "installMethod": "Go Binary / Release",
      "agentInstallNotes": "Download a single prebuilt Go binary for Linux/ARM/macOS/Windows or compile with `go build`.",
      "agentInstallNotesZh": "直接下载对应架构（含 ARM/Linux/macOS/Windows）的单文件 Go 二进制或使用 `go build` 编译。",
      "previewImage": "https://raw.githubusercontent.com/sipeed/picoclaw/main/assets/picoclaw_mem.gif",
      "previewKind": "gif"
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
      "stars": 33820,
      "archived": false,
      "pushedAt": "2026-12-19T07:08:47Z",
      "installMethod": "Rust / Cargo / Release",
      "agentInstallNotes": "Download a prebuilt release binary or build from source with `cargo build --release`.",
      "agentInstallNotesZh": "下载预编译发行版或使用 `cargo build --release` 从源码编译。",
      "previewImage": "https://raw.githubusercontent.com/zeroclaw-labs/zeroclaw/master/docs/assets/zeroclaw-banner.png",
      "previewKind": "screenshot"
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
      "stars": 12722,
      "archived": false,
      "pushedAt": "2026-11-09T17:36:48Z",
      "installMethod": "Rust / Docker / WASM",
      "agentInstallNotes": "Verify Rust toolchain and Docker availability if enabling containerized + WASM tool sandboxes.",
      "agentInstallNotesZh": "如需启用容器与 WASM 沙箱隔离，请先确认 Rust 工具链与 Docker 可用。",
      "previewImage": "https://opengraph.githubassets.com/1/nearai/ironclaw",
      "previewKind": "og"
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
      "stars": 50860,
      "archived": false,
      "pushedAt": "2026-12-19T07:11:01Z",
      "installMethod": "Python / pip",
      "agentInstallNotes": "Install in a fresh Python venv and configure your API key or local OpenAI-compatible endpoint.",
      "agentInstallNotesZh": "在独立 Python 虚拟环境中安装，并配置模型 API Key 或本地兼容接口。",
      "previewImage": "https://raw.githubusercontent.com/HKUDS/nanobot/preview/images/nanobot-demo-v10.webp",
      "previewKind": "gif"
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
      "stars": 31314,
      "archived": false,
      "pushedAt": "2026-12-18T21:30:42Z",
      "installMethod": "Node.js / Docker",
      "agentInstallNotes": "Ensure Node.js and Docker (or Apple Container on macOS) are installed for isolated agent runs.",
      "agentInstallNotesZh": "确认已安装 Node.js 与 Docker（或 macOS 容器运行时）以保障隔离执行。",
      "previewImage": "https://opengraph.githubassets.com/1/qwibitai/nanoclaw",
      "previewKind": "og"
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
      "stars": 59114,
      "archived": false,
      "pushedAt": "2026-11-02T08:38:21Z",
      "installMethod": "Python / uv or conda",
      "agentInstallNotes": "Clone repo, create a clean Python environment, and copy `config/config.example.toml` to `config/config.toml`.",
      "agentInstallNotesZh": "克隆仓库并创建独立 Python 环境，从 `config.example.toml` 生成配置文件并填入模型参数。",
      "previewImage": "https://opengraph.githubassets.com/1/FoundationAgents/OpenManus",
      "previewKind": "og"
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
      "stars": 27756,
      "archived": false,
      "pushedAt": "2026-12-09T19:42:15Z",
      "installMethod": "Python / Docker",
      "agentInstallNotes": "Ensure Docker and a local LLM backend (Ollama/LM Studio) are running before starting the local agent stack.",
      "agentInstallNotesZh": "启动前请确保 Docker 与本地模型服务（Ollama/LM Studio）已就绪。",
      "previewImage": "https://opengraph.githubassets.com/1/Fosowl/agenticSeek",
      "previewKind": "og"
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
      "stars": 274352,
      "archived": false,
      "pushedAt": "2026-12-19T07:15:18Z",
      "installMethod": "Python / Git Clone",
      "agentInstallNotes": "Set up an isolated Python environment and configure your open-weight or cloud model provider in upstream config.",
      "agentInstallNotesZh": "创建独立 Python 环境，按上游文档配置开源权重模型或云端接口。",
      "previewImage": "https://raw.githubusercontent.com/NousResearch/hermes-agent/main/assets/banner.png",
      "previewKind": "screenshot"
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
      "stars": 234310,
      "archived": false,
      "pushedAt": "2026-12-19T07:13:54Z",
      "installMethod": "CLI / Homebrew / npm",
      "agentInstallNotes": "Install via `npm`/`brew`/curl script from upstream README and run `opencode` inside your project directory.",
      "agentInstallNotesZh": "按上游文档用 `npm`/`brew` 或安装脚本安装，在项目根目录运行 `opencode` 即可。",
      "previewImage": "https://raw.githubusercontent.com/anomalyco/opencode/dev/services/site/public/v1/docs/assets/lander/screenshot.png",
      "previewKind": "screenshot"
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
      "stars": 95857,
      "archived": false,
      "pushedAt": "2026-12-19T06:50:00Z",
      "installMethod": "Docker / Python",
      "agentInstallNotes": "Requires Docker to launch the sandboxed code-execution runtime; follow upstream `docker run` or CLI instructions.",
      "agentInstallNotesZh": "需安装 Docker 以运行隔离代码执行沙箱，按上游 `docker run` 或 CLI 指引启动。",
      "previewImage": "https://assets.openhands.dev/screenshot/automation-preview.png",
      "previewKind": "screenshot"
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
      "stars": 72231,
      "archived": false,
      "pushedAt": "2026-12-18T12:41:03Z",
      "installMethod": "VS Code Extension",
      "agentInstallNotes": "Install directly from the VS Code Marketplace (or Open VSX) and select your preferred local/BYOK LLM provider.",
      "agentInstallNotesZh": "直接从 VS Code 插件市场（或 Open VSX）安装，并在设置中配置本地或自带 Key 模型。",
      "previewImage": "https://opengraph.githubassets.com/1/cline/cline",
      "previewKind": "og"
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
      "stars": 36697,
      "archived": false,
      "pushedAt": "2026-12-09T10:05:43Z",
      "installMethod": "VS Code / JetBrains Plugin",
      "agentInstallNotes": "Install from VS Code Marketplace or JetBrains Marketplace, then connect Ollama, vLLM, or cloud APIs.",
      "agentInstallNotesZh": "从 VS Code 或 JetBrains 插件市场安装，再接入 Ollama、vLLM 或云端 API。",
      "previewImage": "https://raw.githubusercontent.com/continuedev/continue/main/media/github-readme.png",
      "previewKind": "screenshot"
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
      "stars": 50525,
      "archived": false,
      "pushedAt": "2026-05-22T14:02:20Z",
      "installMethod": "Python / pipx or uv",
      "agentInstallNotes": "Install globally via `pipx`/`uv tool` or in a venv, then run `aider` inside any Git repository.",
      "agentInstallNotesZh": "推荐用 `pipx` 或 `uv tool` 安装，在任意 Git 仓库目录运行 `aider` 即可结对编程。",
      "previewImage": "https://opengraph.githubassets.com/1/Aider-AI/aider",
      "previewKind": "og"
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
      "stars": 21004,
      "archived": false,
      "pushedAt": "2026-12-14T22:56:36Z",
      "installMethod": "Python / Docker",
      "agentInstallNotes": "Requires Docker and Python on Linux/macOS to execute isolated repository evaluation containers.",
      "agentInstallNotesZh": "需在 Linux/macOS 上配合 Docker 与 Python 运行隔离的代码修复容器。",
      "previewImage": "https://raw.githubusercontent.com/princeton-nlp/SWE-agent/main/assets/swe-agent-banner.png",
      "previewKind": "screenshot"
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
      "stars": 105098,
      "archived": false,
      "pushedAt": "2026-12-19T07:14:16Z",
      "installMethod": "Desktop / Node.js",
      "agentInstallNotes": "Check GitHub Releases for desktop builds or clone and run locally via Node.js/pnpm per upstream README.",
      "agentInstallNotesZh": "查看 GitHub Releases 桌面构建，或按上游文档使用 Node.js/pnpm 本地启动。",
      "previewImage": "https://raw.githubusercontent.com/pingdotgg/t3code/main/.github/readme/hero.webp",
      "previewKind": "screenshot"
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
      "stars": 195086,
      "archived": false,
      "pushedAt": "2026-12-19T07:13:21Z",
      "installMethod": "Desktop App / Node.js",
      "agentInstallNotes": "Download the desktop release for your OS and connect your local Git repos and coding agents.",
      "agentInstallNotesZh": "下载对应系统的桌面版，接入本地 Git 仓库与已有编程智能体。",
      "previewImage": "https://raw.githubusercontent.com/stablyai/orca/main/docs/assets/readme-hero.jpg",
      "previewKind": "screenshot"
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
      "stars": 340553,
      "archived": false,
      "pushedAt": "2026-12-18T17:52:18Z",
      "installMethod": "Agent Skills Plugin",
      "agentInstallNotes": "Install via your coding agent's plugin/skills command or clone into your agent's skills directory.",
      "agentInstallNotesZh": "通过编程智能体的插件/Skills 命令安装，或克隆至对应智能体的 skills 目录。",
      "previewImage": "https://opengraph.githubassets.com/1/obra/superpowers",
      "previewKind": "og"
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
      "stars": 352314,
      "archived": false,
      "pushedAt": "2026-12-18T14:01:40Z",
      "installMethod": "Agent Skills Pack",
      "agentInstallNotes": "Copy or install selected `.agents` skills (such as `grill-me`) into your agent's skills folder.",
      "agentInstallNotesZh": "按需复制或安装 `.agents` 中的工程技能（如 `grill-me`）到智能体技能目录。",
      "previewImage": "https://res.cloudinary.com/total-typescript/image/upload/v1777382277/skill-repo-light_2x.png",
      "previewKind": "screenshot"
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
      "stars": 209616,
      "archived": false,
      "pushedAt": "2026-12-17T21:38:31Z",
      "installMethod": "Agent Skills Spec",
      "agentInstallNotes": "Follow upstream instructions to load individual `SKILL.md` folders into any Agent Skills-compatible client.",
      "agentInstallNotesZh": "按上游文档将所需 `SKILL.md` 目录挂载至支持 Agent Skills 规范的客户端。",
      "previewImage": "https://opengraph.githubassets.com/1/anthropics/skills",
      "previewKind": "og"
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
      "stars": 93005,
      "archived": false,
      "pushedAt": "2026-12-18T07:16:32Z",
      "installMethod": "Node.js / npx / Python",
      "agentInstallNotes": "Add desired servers (`filesystem`, `git`, `memory`, etc.) to your agent's MCP config via `npx` or `uvx`.",
      "agentInstallNotesZh": "使用 `npx` 或 `uvx` 将所需参考服务（如 `filesystem`、`git`）添加到智能体 MCP 配置中。",
      "previewImage": "https://opengraph.githubassets.com/1/modelcontextprotocol/servers",
      "previewKind": "og"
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
      "stars": 66650,
      "archived": false,
      "pushedAt": "2026-12-18T21:17:19Z",
      "installMethod": "MCP Server / npx",
      "agentInstallNotes": "Register `@upstash/context7-mcp` in your coding agent's MCP settings for live version-accurate library docs.",
      "agentInstallNotesZh": "在编程智能体的 MCP 配置中注册 `@upstash/context7-mcp` 即可注入最新框架文档。",
      "previewImage": "https://raw.githubusercontent.com/upstash/context7/master/public/cover.png",
      "previewKind": "screenshot"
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
      "stars": 123866,
      "archived": false,
      "pushedAt": "2026-12-16T19:51:26Z",
      "installMethod": "Python / pip + Playwright",
      "agentInstallNotes": "Install `browser-use` in a Python venv and run `playwright install chromium` for browser automation.",
      "agentInstallNotesZh": "在 Python 虚拟环境中安装 `browser-use` 并运行 `playwright install chromium` 安装浏览器内核。",
      "previewImage": "https://github.com/user-attachments/assets/2ccdb752-22fb-41c7-8948-857fc1ad7e24",
      "previewKind": "screenshot"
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
      "stars": 26369,
      "archived": false,
      "pushedAt": "2026-12-19T00:18:21Z",
      "installMethod": "Node.js / npm + Playwright",
      "agentInstallNotes": "Install `@browserbasehq/stagehand` via npm/pnpm with Playwright and configure your LLM provider.",
      "agentInstallNotesZh": "使用 npm/pnpm 安装 `@browserbasehq/stagehand` 与 Playwright，并配置模型密钥。",
      "previewImage": "https://raw.githubusercontent.com/browserbase/stagehand/main/media/stagehand-website-banner.png",
      "previewKind": "screenshot"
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
      "stars": 221782,
      "archived": false,
      "pushedAt": "2026-12-18T23:07:23Z",
      "installMethod": "Docker Compose / MCP",
      "agentInstallNotes": "Self-host with upstream `docker compose` or attach the Firecrawl MCP server to your coding agent.",
      "agentInstallNotesZh": "按上游 `docker compose` 自托管部署，或直接将 Firecrawl MCP 服务接入智能体。",
      "previewImage": "https://raw.githubusercontent.com/firecrawl/firecrawl/main/img/open-source-cloud.png",
      "previewKind": "screenshot"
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
      "stars": 17580,
      "archived": false,
      "pushedAt": "2026-12-19T07:11:01Z",
      "installMethod": "CLI / Agent Hook Plugin",
      "agentInstallNotes": "Install via upstream CLI/hook setup to intercept plan approvals in your supported coding agent.",
      "agentInstallNotesZh": "按上游 CLI 或 Hook 指引安装，即可在智能体提交计划时自动弹出可视化批注页。",
      "previewImage": "https://raw.githubusercontent.com/backnotprop/plannotator/main/.github/assets/banner.webp",
      "previewKind": "screenshot"
    },
    {
      "id": "orkas-videostudio",
      "name": "OrkasVideoStudio",
      "repo": "Orkas-AI/Orkas-VideoStudio",
      "category": "agent-plugins",
      "featured": false,
      "originalProject": "Claude Motion / CapCut",
      "originalLimitation": "Claude Motion is gated to Claude Team/Enterprise plans and closed video editors require subscriptions",
      "originalLimitationZh": "Claude Motion 仅限 Claude Team/Enterprise 套餐，传统云端视频平台多为闭源订阅制",
      "breakthrough": "MIT-licensed local-first video CLI, SKILL.md pack, and stdio MCP server letting Claude Code, Codex, or Cursor build HTML/CSS motion graphics (via HyperFrames) and edit footage with FFmpeg locally—no Team plan or API keys needed for editing/motion.",
      "breakthroughZh": "MIT 开源本地优先视频 CLI、`SKILL.md` 技能包与 stdio MCP 服务，让 Claude Code、Codex 或 Cursor 直接本地制作 HTML/CSS 动态图形并用 FFmpeg 剪辑素材，基础剪辑与动效无需 Team 套餐或额外 API Key。",
      "platforms": [
        "macOS",
        "Windows",
        "Linux"
      ],
      "hardware": [
        "Cross-Platform",
        "CPU"
      ],
      "language": "TypeScript",
      "license": "MIT",
      "tags": [
        "mcp",
        "agent-skills",
        "video-editor",
        "claude-motion-clone",
        "ffmpeg"
      ],
      "stars": 677,
      "installMethod": "Node.js / npx / MCP",
      "agentInstallNotes": "Requires Node.js >= 22, ffmpeg/ffprobe on PATH, and Chrome for HyperFrames rendering; install via `npm install -g @orkas-ai/video-studio` or run `npx --yes --package=@orkas-ai/video-studio ovs-mcp` (editing/motion need no keys; optional AI media generation uses BYOK).",
      "agentInstallNotesZh": "需 Node.js ≥ 22、系统 PATH 中的 `ffmpeg`/`ffprobe` 以及用于 HyperFrames 渲染的 Chrome；可通过 `npm install -g @orkas-ai/video-studio` 安装或用 `npx --yes --package=@orkas-ai/video-studio ovs-mcp` 启动（剪辑与动效无需 Key，可选 AI 生成镜头按需自带 Key）。",
      "previewImage": "https://opengraph.githubassets.com/1/Orkas-AI/Orkas-VideoStudio",
      "previewKind": "video",
      "demoUrl": "https://github.com/Orkas-AI/Orkas-VideoStudio#orkasvideostudio",
      "archived": false,
      "pushedAt": "2026-12-13T10:19:50Z"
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
      "stars": 38578,
      "archived": false,
      "pushedAt": "2026-12-01T18:45:16Z",
      "installMethod": "Docker Compose",
      "agentInstallNotes": "Clone and run via `docker compose up -d` (includes SearxNG), then configure Ollama or cloud LLMs in Settings.",
      "agentInstallNotesZh": "克隆后运行 `docker compose up -d`（内置 SearxNG），在设置页绑定 Ollama 或云端模型。",
      "previewImage": "https://opengraph.githubassets.com/1/ItzCrazyKns/Vane",
      "previewKind": "og"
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
      "stars": 43003,
      "archived": false,
      "pushedAt": "2026-12-18T12:52:32Z",
      "installMethod": "Docker Compose / Python",
      "agentInstallNotes": "Deploy via upstream `docker compose` or Python setup, then add your preferred LLM and TTS providers.",
      "agentInstallNotesZh": "通过上游 `docker compose` 或 Python 方式部署，再配置所需大语言与语音模型。",
      "previewImage": "https://raw.githubusercontent.com/lfnovo/open-notebook/main/docs/assets/asset_list.png",
      "previewKind": "screenshot"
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
      "stars": 17521,
      "archived": false,
      "pushedAt": "2026-12-19T00:34:28Z",
      "installMethod": "Docker Compose / Python",
      "agentInstallNotes": "Follow upstream Docker setup to initialize backend services, Postgres/pgvector, and workspace connectors.",
      "agentInstallNotesZh": "参照上游 Docker 文档启动后端、向量数据库与外部知识源连接器。",
      "previewImage": "https://raw.githubusercontent.com/MODSetter/SurfSense/main/www/public/homepage/banner.png",
      "previewKind": "screenshot"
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
      "stars": 69398,
      "archived": false,
      "pushedAt": "2026-12-19T05:54:02Z",
      "installMethod": "Desktop App / Docker",
      "agentInstallNotes": "Download the native Windows/macOS/Linux desktop installer or run the official Docker image.",
      "agentInstallNotesZh": "下载原生桌面安装包或运行官方 Docker 镜像，即可开箱体验本地 RAG 与 MCP 智能体。",
      "previewImage": "https://opengraph.githubassets.com/1/Mintplex-Labs/anything-llm",
      "previewKind": "og"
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
      "stars": 20222,
      "archived": false,
      "pushedAt": "2026-12-04T22:45:46Z",
      "installMethod": "Node.js / pnpm or Docker",
      "agentInstallNotes": "Clone, install with `pnpm` (or run Docker), and configure Ollama/OpenRouter/API keys in the UI.",
      "agentInstallNotesZh": "克隆后用 `pnpm` 安装或用 Docker 启动，在界面中自由配置 Ollama 或云端 API。",
      "previewImage": "https://opengraph.githubassets.com/1/stackblitz-labs/bolt.diy",
      "previewKind": "og"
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
      "stars": 22617,
      "archived": false,
      "pushedAt": "2026-12-17T03:23:13Z",
      "installMethod": "Desktop App (macOS/Win/Linux)",
      "agentInstallNotes": "Download the official local desktop installer from GitHub Releases and connect your BYOK or local model.",
      "agentInstallNotesZh": "从 GitHub Releases 下载本地桌面安装包，接入自有 API Key 或本地模型即可构建应用。",
      "previewImage": "https://github.com/user-attachments/assets/f6c83dfc-6ffd-4d32-93dd-4b9c46d17790",
      "previewKind": "gif"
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
      "stars": 139800,
      "archived": false,
      "pushedAt": "2026-12-19T07:10:32Z",
      "installMethod": "CMake / Homebrew / Release",
      "agentInstallNotes": "Install via `brew`/`winget`/prebuilt release binaries or compile with CMake for CUDA/ROCm/Vulkan/Metal.",
      "agentInstallNotesZh": "可通过 `brew`/`winget`/预编译包安装，或用 CMake 启用 CUDA/ROCm/Vulkan/Metal 加速编译。",
      "previewImage": "https://github.com/user-attachments/assets/88726b48-1713-48aa-a525-95a02e78afc4",
      "previewKind": "screenshot"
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
      "pushedAt": "2026-12-17T04:38:29Z",
      "installMethod": "Python / pip (Apple Silicon)",
      "agentInstallNotes": "Requires Apple Silicon macOS; install `mlx-lm` in a Python venv to run and fine-tune MLX models natively.",
      "agentInstallNotesZh": "仅限 Apple Silicon macOS，在 Python 虚拟环境中安装 `mlx-lm` 即可原生推理与微调。",
      "previewImage": "https://opengraph.githubassets.com/1/ml-explore/mlx-lm",
      "previewKind": "og"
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
      "stars": 48863,
      "archived": false,
      "pushedAt": "2026-11-06T22:00:57Z",
      "installMethod": "Python / Git Clone",
      "agentInstallNotes": "Requires Python on Apple Silicon Macs (or separate Linux nodes); follow upstream source setup per OS.",
      "agentInstallNotesZh": "按上游文档在多台 Apple Silicon Mac（或独立 Linux 节点）上通过源码环境组网部署。",
      "previewImage": "https://raw.githubusercontent.com/exo-explore/exo/main/docs/imgs/macos-app-one-macbook.png",
      "previewKind": "screenshot"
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
      "stars": 10512,
      "archived": false,
      "pushedAt": "2026-12-18T20:03:09Z",
      "installMethod": "iOS App Store / Android APK",
      "agentInstallNotes": "Install directly from App Store / Google Play / GitHub Releases, or build with React Native per upstream README.",
      "agentInstallNotesZh": "可直接从应用商店或 GitHub Releases 安装移动端，或按上游 React Native 说明自行编译。",
      "previewImage": "https://raw.githubusercontent.com/a-ghorbani/pocketpal-ai/main/src/assets/pocketpal-dark-v2.png",
      "previewKind": "screenshot"
    },
    {
      "id": "whisper-cpp",
      "name": "whisper.cpp",
      "repo": "ggml-org/whisper.cpp",
      "category": "voice-audio",
      "featured": true,
      "originalProject": "Cloud Speech-to-Text APIs",
      "originalLimitation": "PyTorch Whisper required heavy Python/CUDA stacks or paid cloud transcription APIs",
      "originalLimitationZh": "原版 PyTorch Whisper 依赖沉重的 Python/CUDA 环境或付费云端转写 API",
      "breakthrough": "Pure C/C++ zero-dependency Whisper port running offline across CPU, Apple Metal, Core ML, NVIDIA CUDA, Vulkan, Android, and iOS.",
      "breakthroughZh": "纯 C/C++ 零依赖 Whisper 移植版，可在 CPU、Apple Metal、Core ML、CUDA、Vulkan、Android 与 iOS 上离线高速转写。",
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
        "Vulkan",
        "ARM"
      ],
      "language": "C++",
      "license": "MIT",
      "tags": [
        "whisper",
        "stt",
        "offline",
        "ggml",
        "hardware-port"
      ],
      "stars": 56246,
      "installMethod": "CMake / Homebrew",
      "agentInstallNotes": "Build with CMake using the matching hardware flag (Metal, CUDA, Vulkan, or CPU) and download a GGML Whisper model file.",
      "agentInstallNotesZh": "使用 CMake 按本机硬件开启对应后端（Metal/CUDA/Vulkan/CPU）编译，并下载所需 GGML 语音模型文件。",
      "archived": false,
      "pushedAt": "2026-12-11T11:43:49Z",
      "previewImage": "https://user-images.githubusercontent.com/1991296/235238348-05d0f6a4-da44-4900-a1de-d0707e75b763.jpeg",
      "previewKind": "screenshot"
    },
    {
      "id": "handy",
      "name": "Handy",
      "repo": "cjpais/Handy",
      "category": "voice-audio",
      "featured": true,
      "originalProject": "Wispr Flow / Superwhisper",
      "originalLimitation": "Popular AI voice dictation tools are subscription-gated or locked to macOS",
      "originalLimitationZh": "热门 AI 语音输入与听写工具多为订阅制或仅支持 macOS",
      "breakthrough": "Free, offline-first MIT Rust desktop speech-to-text app bringing hotkey dictation to macOS, Windows, and Linux with zero cloud audio uploads.",
      "breakthroughZh": "免费、离线优先的 MIT 开源 Rust 桌面听写工具，将快捷键语音输入带到 macOS、Windows 与 Linux，音频完全不出本地。",
      "platforms": [
        "macOS",
        "Windows",
        "Linux"
      ],
      "hardware": [
        "Apple Silicon",
        "x86_64",
        "CPU"
      ],
      "language": "Rust",
      "license": "MIT",
      "tags": [
        "dictation",
        "offline",
        "rust",
        "cross-os",
        "privacy"
      ],
      "stars": 43128,
      "installMethod": "Desktop Release / Cargo",
      "agentInstallNotes": "Prefer the official GitHub Release installer for your OS; check microphone and accessibility permissions after install.",
      "agentInstallNotesZh": "优先下载对应系统的官方 Release 安装包，安装后按需授予麦克风与辅助功能权限。",
      "archived": false,
      "pushedAt": "2026-12-09T21:32:26Z",
      "previewImage": "https://opengraph.githubassets.com/1/cjpais/Handy",
      "previewKind": "og"
    },
    {
      "id": "chatterbox",
      "name": "Chatterbox TTS",
      "repo": "resemble-ai/chatterbox",
      "category": "voice-audio",
      "featured": true,
      "originalProject": "ElevenLabs",
      "originalLimitation": "Expressive neural TTS and voice cloning are locked behind pricey per-character cloud APIs",
      "originalLimitationZh": "富有表现力的神经网络语音合成与音色克隆长期受限于昂贵的云端按字计费 API",
      "breakthrough": "MIT-licensed open-source neural TTS with emotion exaggeration control and zero-shot voice cloning runnable locally.",
      "breakthroughZh": "MIT 开源神经网络语音合成模型，支持情感强度调节与零样本音色克隆，可在本地完全自主部署。",
      "platforms": [
        "Linux",
        "Windows",
        "macOS"
      ],
      "hardware": [
        "NVIDIA CUDA",
        "Apple Silicon",
        "CPU"
      ],
      "language": "Python",
      "license": "MIT",
      "tags": [
        "elevenlabs-clone",
        "tts",
        "voice-cloning",
        "local-first"
      ],
      "stars": 28941,
      "installMethod": "Python / pip",
      "agentInstallNotes": "Upstream tests on Debian 11 Linux (Windows/macOS via community Python setups); create an isolated venv matching PyTorch before installing `chatterbox-tts`.",
      "agentInstallNotesZh": "上游官方基于 Debian 11 Linux 测试（Windows/macOS 需社区 Python 环境适配）；请先创建独立虚拟环境并匹配 PyTorch 版本后再安装 `chatterbox-tts`。",
      "archived": false,
      "pushedAt": "2026-11-04T18:48:12Z",
      "previewImage": "https://github.com/user-attachments/assets/35cf756b-3506-4943-9c72-c05ddfa4e525",
      "previewKind": "screenshot"
    },
    {
      "id": "kokoro",
      "name": "Kokoro-82M",
      "repo": "hexgrad/kokoro",
      "category": "voice-audio",
      "featured": false,
      "originalProject": "Heavy Cloud TTS Models",
      "originalLimitation": "Natural-sounding speech synthesis typically required multi-gigabyte GPUs or cloud latency",
      "originalLimitationZh": "自然流畅的语音合成往往依赖大显存显卡或承受云端网络延迟",
      "breakthrough": "Apache-2.0 ultra-lightweight 82M-parameter TTS engine delivering crisp real-time speech on modest CPUs, Apple Silicon, and edge devices.",
      "breakthroughZh": "Apache-2.0 仅 82M 参数的超轻量语音合成引擎，在普通 CPU、Apple Silicon 与端侧设备上即可实时生成自然人声。",
      "platforms": [
        "Linux",
        "macOS",
        "Windows"
      ],
      "hardware": [
        "CPU",
        "Apple Silicon",
        "NVIDIA CUDA"
      ],
      "language": "Python",
      "license": "Apache-2.0",
      "tags": [
        "tts",
        "lightweight",
        "cpu-inference",
        "offline"
      ],
      "stars": 10898,
      "installMethod": "Python / pip",
      "agentInstallNotes": "Install in a clean Python venv and check whether `espeak-ng` is needed on your OS for phonemization.",
      "agentInstallNotesZh": "在独立 Python 环境中安装，并根据操作系统检查是否需要安装 `espeak-ng` 音素依赖。",
      "archived": false,
      "pushedAt": "2025-08-06T22:28:53Z",
      "previewImage": "https://opengraph.githubassets.com/1/hexgrad/kokoro",
      "previewKind": "og"
    },
    {
      "id": "realtimestt",
      "name": "RealtimeSTT",
      "repo": "KoljaB/RealtimeSTT",
      "category": "voice-audio",
      "featured": false,
      "originalProject": "Proprietary Real-Time Voice Pipelines",
      "originalLimitation": "Building low-latency wake-word and streaming dictation loops usually meant cloud SDK lock-in",
      "originalLimitationZh": "搭建低延迟唤醒词与流式语音识别链路通常被迫绑定商业云端 SDK",
      "breakthrough": "Apache-2.0 local Python speech-to-text library combining VAD, wake-word detection, and fast streaming transcription for voice agents.",
      "breakthroughZh": "Apache-2.0 本地流式语音识别库，整合语音活动检测、唤醒词与实时转写，可直接驱动开源语音智能体。",
      "platforms": [
        "Windows",
        "Linux",
        "macOS"
      ],
      "hardware": [
        "NVIDIA CUDA",
        "CPU"
      ],
      "language": "Python",
      "license": "Apache-2.0",
      "tags": [
        "stt",
        "voice-agent",
        "wake-word",
        "local-first"
      ],
      "stars": 10287,
      "installMethod": "Python / pip",
      "agentInstallNotes": "Check PortAudio / PyAudio system prerequisites for your OS and verify GPU vs CPU backend for `faster-whisper`.",
      "agentInstallNotesZh": "先核查系统 PortAudio / PyAudio 音频依赖，并确认 `faster-whisper` 选用 GPU 或 CPU 推理后端。",
      "archived": false,
      "pushedAt": "2026-12-18T18:50:52Z",
      "previewImage": "https://opengraph.githubassets.com/1/KoljaB/RealtimeSTT",
      "previewKind": "og"
    },
    {
      "id": "comfyui",
      "name": "ComfyUI",
      "repo": "Comfy-Org/ComfyUI",
      "category": "creative-media",
      "featured": true,
      "originalProject": "Midjourney / Runway / Cloud Studios",
      "originalLimitation": "Closed cloud generators hide pipelines, censor workflows, and charge per generation",
      "originalLimitationZh": "闭源云端图像与视频平台黑盒运行、按次计费且无法自定义底层管线",
      "breakthrough": "GPL-3.0 modular node-based image, video, and audio engine with smart low-VRAM offloading across CUDA, AMD ROCm, Apple Silicon, and Intel GPUs.",
      "breakthroughZh": "GPL-3.0 模块化节点式图像/视频/音频生成引擎，支持智能低显存调度并覆盖 CUDA、AMD ROCm、Apple Silicon 与 Intel 显卡。",
      "platforms": [
        "Windows",
        "Linux",
        "macOS"
      ],
      "hardware": [
        "NVIDIA CUDA",
        "AMD ROCm",
        "Apple Silicon",
        "CPU"
      ],
      "language": "Python",
      "license": "GPL-3.0",
      "tags": [
        "midjourney-clone",
        "node-graph",
        "low-vram",
        "video-ai"
      ],
      "stars": 151966,
      "installMethod": "Desktop App / Python",
      "agentInstallNotes": "Check official Desktop installer vs git clone + venv; match PyTorch wheel to your exact GPU backend (CUDA/ROCm/MPS).",
      "agentInstallNotesZh": "可根据系统选择官方桌面版或源码虚拟环境安装，并按本机显卡类型（CUDA/ROCm/MPS）安装对应 PyTorch。",
      "archived": false,
      "pushedAt": "2026-12-19T06:05:35Z",
      "previewImage": "https://github.com/user-attachments/assets/59232d56-277e-4144-9a77-9fc972925874",
      "previewKind": "screenshot"
    },
    {
      "id": "framepack",
      "name": "FramePack",
      "repo": "lllyasviel/FramePack",
      "category": "creative-media",
      "featured": true,
      "originalProject": "Datacenter Video Generation Models",
      "originalLimitation": "Long-form AI video diffusion required 24GB–80GB server GPUs or expensive cloud subscriptions",
      "originalLimitationZh": "长视频扩散模型通常需要 24GB–80GB 专业显卡或高额云端算力订阅",
      "breakthrough": "Apache-2.0 progressive next-frame compression architecture enabling 13B-scale video generation on consumer 6GB laptop GPUs.",
      "breakthroughZh": "Apache-2.0 渐进式帧上下文压缩魔改架构，让 13B 级视频生成模型可在仅 6GB 显存的消费级笔记本显卡上本地运行。",
      "platforms": [
        "Windows",
        "Linux"
      ],
      "hardware": [
        "NVIDIA CUDA",
        "Low-VRAM GPU"
      ],
      "language": "Python",
      "license": "Apache-2.0",
      "tags": [
        "video-ai",
        "low-vram",
        "sora-clone",
        "optimization"
      ],
      "stars": 17486,
      "installMethod": "Git Clone / Python",
      "agentInstallNotes": "Verify NVIDIA GPU architecture (RTX 30/40/50 series) and install upstream PyTorch + CUDA dependencies in a fresh venv.",
      "agentInstallNotesZh": "先核查本机 NVIDIA 显卡架构（RTX 30/40/50 系列）及显存，在独立虚拟环境中安装上游指定的 PyTorch 与 CUDA 依赖。",
      "archived": false,
      "pushedAt": "2025-10-16T01:28:50Z",
      "previewImage": "https://github.com/user-attachments/assets/2cc030b4-87e1-40a0-b5bf-1b7d6b62820b",
      "previewKind": "screenshot"
    },
    {
      "id": "invokeai",
      "name": "InvokeAI",
      "repo": "invoke-ai/InvokeAI",
      "category": "creative-media",
      "featured": false,
      "originalProject": "Adobe Firefly / Midjourney Web",
      "originalLimitation": "Pro-grade inpainting, outpainting, and unified canvas tools were locked in SaaS suites",
      "originalLimitationZh": "专业级局部重绘、扩图与统一画布体验多封闭在付费云端设计套件中",
      "breakthrough": "Apache-2.0 local creative studio pairing a polished Photoshop-like Unified Canvas with visual workflows across CUDA, ROCm, and Apple Silicon.",
      "breakthroughZh": "Apache-2.0 本地 AI 创作工作台，结合类 Photoshop 统一画布与可视化工作流，适配 CUDA、ROCm 与 Apple Silicon。",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "hardware": [
        "NVIDIA CUDA",
        "AMD ROCm",
        "Apple Silicon"
      ],
      "language": "TypeScript",
      "license": "Apache-2.0",
      "tags": [
        "midjourney-clone",
        "canvas",
        "local-first",
        "creative-ai"
      ],
      "stars": 29383,
      "installMethod": "Launcher / Python",
      "agentInstallNotes": "Use the official Invoke Community Launcher or isolated Python install; verify available disk space for base image models.",
      "agentInstallNotesZh": "推荐使用官方启动器或独立 Python 环境安装，并提前预留足够磁盘空间用于存放模型权重。",
      "archived": false,
      "pushedAt": "2026-12-19T04:07:31Z",
      "previewImage": "https://raw.githubusercontent.com/invoke-ai/InvokeAI/main/.github/readme/hero.webp",
      "previewKind": "screenshot"
    },
    {
      "id": "sd-webui-forge",
      "name": "SD WebUI Forge",
      "repo": "lllyasviel/stable-diffusion-webui-forge",
      "category": "creative-media",
      "featured": false,
      "originalProject": "Stock Stable Diffusion WebUI",
      "originalLimitation": "Baseline Python WebUI struggled with slow inference and OOM crashes on 6GB–8GB cards",
      "originalLimitationZh": "原版 WebUI 在 6GB–8GB 显存显卡上速度偏慢且频繁爆显存",
      "breakthrough": "AGPL-3.0 community-engineered fork overhauling VRAM management and attention backends for dramatic speedups on consumer GPUs.",
      "breakthroughZh": "AGPL-3.0 社区深度魔改分支，重构显存管理与注意力后端，让消费级中低端显卡大幅提速并稳定出图。",
      "platforms": [
        "Windows",
        "Linux"
      ],
      "hardware": [
        "NVIDIA CUDA",
        "Low-VRAM GPU"
      ],
      "language": "Python",
      "license": "AGPL-3.0",
      "tags": [
        "low-vram",
        "fork",
        "image-gen",
        "optimization"
      ],
      "stars": 13217,
      "installMethod": "Git Clone / Package",
      "agentInstallNotes": "Inspect upstream release package vs git clone instructions and confirm matching Python/CUDA versions before first launch.",
      "agentInstallNotesZh": "查阅上游一键包或源码启动说明，确认匹配的 Python 与 CUDA 版本后再启动。",
      "archived": false,
      "pushedAt": "2025-07-31T01:33:17Z",
      "previewImage": "https://github.com/lllyasviel/stable-diffusion-webui-forge/assets/19834515/c49bd60d-82bd-4086-9859-88d472582b94",
      "previewKind": "screenshot"
    },
    {
      "id": "stable-diffusion-cpp",
      "name": "stable-diffusion.cpp",
      "repo": "leejet/stable-diffusion.cpp",
      "category": "creative-media",
      "featured": false,
      "originalProject": "PyTorch-Only Diffusion Pipelines",
      "originalLimitation": "Image generation repos demanded multi-GB PyTorch/CUDA environments",
      "originalLimitationZh": "传统图像生成仓库强依赖数 GB 的 PyTorch 与 CUDA 运行环境",
      "breakthrough": "MIT pure C/C++ GGML diffusion port running FLUX and SD models quantized across CPU, Metal, Vulkan, ROCm, and CUDA with minimal RAM.",
      "breakthroughZh": "MIT 纯 C/C++ GGML 扩散模型移植版，支持量化运行 FLUX/SD 模型，跨 CPU、Metal、Vulkan、ROCm 与 CUDA 极简运行。",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "hardware": [
        "CPU",
        "Apple Silicon",
        "Vulkan",
        "AMD ROCm",
        "NVIDIA CUDA"
      ],
      "language": "C++",
      "license": "MIT",
      "tags": [
        "hardware-port",
        "gguf",
        "vulkan",
        "cpu-inference",
        "image-gen"
      ],
      "stars": 8380,
      "installMethod": "CMake / Release Binary",
      "agentInstallNotes": "Download a prebuilt release binary for your backend (Vulkan/Metal/CUDA/CPU) or compile via CMake per upstream README.",
      "agentInstallNotesZh": "按本机后端（Vulkan/Metal/CUDA/CPU）下载预编译二进制或参照上游文档使用 CMake 编译。",
      "archived": false,
      "pushedAt": "2026-12-19T07:11:59Z",
      "previewImage": "https://opengraph.githubassets.com/1/leejet/stable-diffusion.cpp",
      "previewKind": "og"
    },
    {
      "id": "ollama",
      "name": "Ollama",
      "repo": "ollama/ollama",
      "category": "agent-infra",
      "featured": true,
      "originalProject": "Cloud-Only Model APIs",
      "originalLimitation": "Running open-weight LLMs locally required manual quantization, flags, and custom servers",
      "originalLimitationZh": "本地运行开源大模型过去需要手动处理量化、底层参数与 API 封装",
      "breakthrough": "MIT single-command local LLM runtime and OpenAI-compatible server for macOS, Linux, and Windows powering almost every local Forkenger.",
      "breakthroughZh": "MIT 一键式跨平台本地大模型运行时与 OpenAI 兼容服务，是绝大多数开源本地智能体的默认底层引擎。",
      "platforms": [
        "macOS",
        "Linux",
        "Windows"
      ],
      "hardware": [
        "Apple Silicon",
        "NVIDIA CUDA",
        "AMD ROCm",
        "CPU"
      ],
      "language": "Go",
      "license": "MIT",
      "tags": [
        "local-llm",
        "runtime",
        "openai-compatible",
        "cross-os"
      ],
      "stars": 190669,
      "installMethod": "Official Installer / CLI",
      "agentInstallNotes": "Install via the official OS installer or `brew`/`winget`, start the daemon, and pull a model sized for your RAM/VRAM.",
      "agentInstallNotesZh": "通过官方安装包或 `brew`/`winget` 安装后启动服务，并按本机内存/显存拉取合适尺寸的开源模型。",
      "archived": false,
      "pushedAt": "2026-12-19T07:10:40Z",
      "previewImage": "https://github.com/ollama/ollama/assets/3325447/0d0b44e2-8f4a-4e99-9b52-a5c1c741c8f7",
      "previewKind": "screenshot"
    },
    {
      "id": "vllm",
      "name": "vLLM",
      "repo": "vllm-project/vllm",
      "category": "agent-infra",
      "featured": true,
      "originalProject": "Proprietary High-Throughput LLM APIs",
      "originalLimitation": "Fast batched OpenAI-compatible serving was largely restricted to commercial API clouds",
      "originalLimitationZh": "高并发、低延迟的 OpenAI 兼容推理服务长期被商业 API 云平台垄断",
      "breakthrough": "Apache-2.0 PagedAttention inference engine ported across NVIDIA CUDA, AMD ROCm, Intel XPU, TPU, and CPU for self-hosted production serving.",
      "breakthroughZh": "Apache-2.0 PagedAttention 高吞吐推理引擎，已广泛移植至 CUDA、AMD ROCm、Intel XPU、TPU 与 CPU，支持自托管生产级部署。",
      "platforms": [
        "Linux"
      ],
      "hardware": [
        "NVIDIA CUDA",
        "AMD ROCm",
        "CPU"
      ],
      "language": "Python",
      "license": "Apache-2.0",
      "tags": [
        "serving",
        "rocm",
        "openai-compatible",
        "hardware-port"
      ],
      "stars": 99127,
      "installMethod": "Python / Docker",
      "agentInstallNotes": "Best deployed on Linux (or Docker/WSL2 on Windows); verify GPU driver and CUDA/ROCm version before installing.",
      "agentInstallNotesZh": "推荐在 Linux（或 Windows 的 Docker/WSL2）部署，安装前请核对显卡驱动与 CUDA/ROCm 版本。",
      "archived": false,
      "pushedAt": "2026-12-19T06:48:24Z",
      "previewImage": "https://opengraph.githubassets.com/1/vllm-project/vllm",
      "previewKind": "og"
    },
    {
      "id": "mem0",
      "name": "Mem0",
      "repo": "mem0ai/mem0",
      "category": "agent-infra",
      "featured": true,
      "originalProject": "Vendor-Locked ChatGPT / Claude Memory",
      "originalLimitation": "Persistent user memory was trapped inside single proprietary chat apps",
      "originalLimitationZh": "持久化个人记忆被锁死在单一厂商的聊天应用内部，无法跨智能体共享",
      "breakthrough": "Apache-2.0 self-hostable universal memory layer and MCP connector giving any open-source AI agent persistent, portable user memory.",
      "breakthroughZh": "Apache-2.0 可自托管的通用智能体记忆层与 MCP 连接器，让任意开源智能体共享可迁移的持久化记忆。",
      "platforms": [
        "Linux",
        "macOS",
        "Windows"
      ],
      "hardware": [
        "Cross-Platform",
        "Local LLM"
      ],
      "language": "Python",
      "license": "Apache-2.0",
      "tags": [
        "agent-memory",
        "mcp",
        "self-hosted",
        "plugin"
      ],
      "stars": 70699,
      "installMethod": "Python / pip / Docker",
      "agentInstallNotes": "Install `mem0ai` in an isolated Python venv and configure your preferred local (Ollama/Qdrant) or cloud LLM/vector backend.",
      "agentInstallNotesZh": "在独立 Python 虚拟环境中安装 `mem0ai`，按需配置本地（Ollama/Qdrant）或云端模型与向量库后端。",
      "archived": false,
      "pushedAt": "2026-12-16T11:30:24Z",
      "previewImage": "https://raw.githubusercontent.com/mem0ai/mem0/main/docs/images/banner-sm.png",
      "previewKind": "screenshot"
    },
    {
      "id": "librechat",
      "name": "LibreChat",
      "repo": "LibreChat-AI/LibreChat",
      "category": "agent-infra",
      "featured": false,
      "originalProject": "ChatGPT Plus / Claude / Gemini Web UIs",
      "originalLimitation": "Users paid multiple monthly subscriptions across separate closed web chat interfaces",
      "originalLimitationZh": "用户被迫为多个封闭网页聊天界面重复付费且历史记录互相割裂",
      "breakthrough": "MIT self-hosted all-in-one AI chat workspace unifying OpenAI, Anthropic, Google, Ollama, MCP tools, artifacts, and code interpreter.",
      "breakthroughZh": "MIT 可自托管的一站式多模型对话工作台，统一接入 OpenAI、Anthropic、Google、Ollama、MCP 工具与代码解释器。",
      "platforms": [
        "Linux",
        "macOS",
        "Windows",
        "Web"
      ],
      "hardware": [
        "x86_64",
        "ARM",
        "Local LLM"
      ],
      "language": "TypeScript",
      "license": "MIT",
      "tags": [
        "chatgpt-clone",
        "self-hosted",
        "mcp",
        "byok"
      ],
      "stars": 48371,
      "installMethod": "Docker Compose",
      "agentInstallNotes": "Use upstream `docker compose` setup, copy `.env.example` to `.env`, and configure your chosen API keys or Ollama endpoint.",
      "agentInstallNotesZh": "按上游 `docker compose` 方式部署，从 `.env.example` 复制生成 `.env` 并填入 API Key 或本地 Ollama 地址。",
      "archived": false,
      "pushedAt": "2026-12-19T04:37:43Z",
      "previewImage": "https://opengraph.githubassets.com/1/LibreChat-AI/LibreChat",
      "previewKind": "og"
    },
    {
      "id": "graphiti",
      "name": "Graphiti",
      "repo": "getzep/graphiti",
      "category": "agent-infra",
      "featured": false,
      "originalProject": "Static Vector-Only Agent Memory",
      "originalLimitation": "Flat vector RAG loses temporal history and entity relationships across long agent runs",
      "originalLimitationZh": "普通向量检索缺乏时间演化与实体关系建模，长周期智能体记忆易冲突过时",
      "breakthrough": "Apache-2.0 temporally-aware knowledge graph memory framework with an MCP server so agents track evolving facts over time.",
      "breakthroughZh": "Apache-2.0 时序感知知识图谱记忆引擎与 MCP 服务，让智能体能够随时间准确追踪并更新事实关系。",
      "platforms": [
        "Linux",
        "macOS",
        "Windows"
      ],
      "hardware": [
        "Cross-Platform",
        "Local LLM"
      ],
      "language": "Python",
      "license": "Apache-2.0",
      "tags": [
        "agent-memory",
        "knowledge-graph",
        "mcp",
        "self-hosted"
      ],
      "stars": 33674,
      "installMethod": "Python / Docker / MCP",
      "agentInstallNotes": "Requires a graph database backend (such as Neo4j or FalkorDB via Docker) alongside the `graphiti-core` Python package or MCP server.",
      "agentInstallNotesZh": "需配合图数据库后端（如 Docker 启动 Neo4j 或 FalkorDB）以及 `graphiti-core` Python 包或 MCP 服务使用。",
      "archived": false,
      "pushedAt": "2026-12-18T02:17:41Z",
      "previewImage": "https://raw.githubusercontent.com/getzep/graphiti/main/images/graphiti-graph-intro.gif",
      "previewKind": "gif"
    }
  ]
};
window.FORKENGERS_CONFIG = {
  "repoOwner": "meatempire",
  "repoName": "forkengers",
  "defaultBranch": "main",
  "pagesUrl": "https://meatempire.github.io/forkengers/"
};
