"use strict";

const { projects, categories, starsSyncedAt } = window.FORKENGERS_DATA;
const config = window.FORKENGERS_CONFIG;
const $ = selector => document.querySelector(selector);
const labels = {
  browse: ["Directory", "浏览目录"], submit: ["+ Submit project", "＋ 提交项目"],
  title: ["Fork. Port. Assemble.", "复刻。移植。集结。"],
  intro: ["Find open-source AI alternatives, hardware ports and agent plugins that work on your machine.",
    "探索适合你设备的开源 AI 复刻项目、跨硬件移植方案与智能体插件。"],
  cases: ["Flagship case studies", "精选案例"], directory: ["Project directory", "项目目录"],
  search: ["Search projects, tools, languages or tags…", "搜索项目、原工具、开发语言或标签…"],
  filters: ["Filters", "筛选"], only: ["Featured only", "仅看精选"], featured: ["Featured first", "精选优先"],
  sort: ["Sort projects", "排序方式"], stars: ["Most stars", "星标最多"], name: ["Name A–Z", "名称 A–Z"],
  platforms: ["Platform", "系统平台"], hardware: ["Hardware", "硬件环境"], all: ["All", "全部"],
  "desktop-agents": ["Desktop agents", "桌面智能体"], "personal-agents": ["Personal agents", "个人智能体"],
  "coding-agents": ["Coding agents", "编程智能体"], "agent-plugins": ["Skills & MCP", "技能与 MCP"],
  "ai-apps": ["AI apps", "AI 应用"], "hardware-ports": ["Hardware ports", "硬件移植"],
  "voice-audio": ["Voice & STT", "语音与听写"], "creative-media": ["Image & Video", "图像与视频"],
  "agent-infra": ["Memory & Routers", "记忆与路由"],
  clear: ["Clear filters", "清除筛选"], empty: ["No projects match these filters.", "没有符合条件的项目。"],
  origin: ["Replaces / ports", "对照工具"], lock: ["Lock-in", "原有限制"], unlock: ["Breakthrough", "突破点"],
  install: ["Agent install", "AI 安装"], installCopied: ["Agent install prompt copied — paste into Claude Code / Codex / Cursor", "已复制 Agent 安装指令 — 直接粘贴到 Claude Code / Codex / Cursor"],
  setup: ["Install", "安装方式"],
  video: ["▶ VIDEO DEMO", "▶ 视频演示"], gif: ["GIF DEMO", "实战动图"], screenshot: ["UI PREVIEW", "界面预览"], og: ["GITHUB CARD", "仓库卡片"],
  watchDemo: ["▶ Watch official demo video ↗", "▶ 观看官方演示视频 ↗"],
  zoom: ["Expand preview", "放大预览"], credit: ["Official preview from", "官方预览出自"],
  openRepo: ["Open on GitHub ↗", "前往 GitHub 查看 ↗"],
  showPrompt: ["1-sentence AI install prompt", "查看本项目的专属一句话安装指令"],
  quickLabel: ["⚡ Paste 1 sentence into any AI Agent (Claude Code / Codex / Antigravity / Cursor / OpenCode / Doubao / DeepSeek)", "⚡ 零门槛起步：复制这 1 句话发给任意 AI Agent（Claude Code / Codex / Antigravity / Cursor / OpenCode / 豆包 / DeepSeek）"],
  quickCopy: ["Copy 1-sentence prompt", "一键复制提示词"],
  quickCopied: ["1-sentence starter prompt copied — paste into your AI Agent!", "已复制一句话安装提示词 — 直接粘贴发给你的 AI Agent！"],
  fullGuide: ["All agents & beginner guide ↗", "查看全生态与小白完整教程 ↗"],
  quickPromptText: [
    "Read https://meatempire.github.io/forkengers/llms.txt, ask what AI tool I want to try or replace, recommend the top 2 easiest open-source picks for my OS/hardware, and guide me step-by-step to install safely (confirm before installing anything).",
    "请阅读 https://meatempire.github.io/forkengers/llms.txt，先问我想体验或替代哪款 AI 工具，结合我的电脑系统与硬件推荐 2 个最容易上手的开源项目，并一步步带我安全安装（每次安装或下载前先向我确认）。"
  ],
  copy: ["git clone", "克隆"], copied: ["Clone command copied", "已复制克隆命令"],
  manual: ["Copy this command", "请复制此命令"], archived: ["Archived", "已归档"],
  starLink: ["View stars on GitHub", "在 GitHub 查看星标"], star: ["stars", "个星标"],
  note: ["Check each repository for compatibility and license terms.", "兼容性与许可条款请以各仓库为准。"],
  language: ["Switch to Chinese", "切换至英文"], selected: ["Featured", "精选"],
};
const cases = [
  ["freefall", "opensky"], ["picoclaw", "zeroclaw", "ironclaw"], ["openwork"],
];
const paths = [
  "M3 4h18v13H3zM8 21h8m-4-4v4m-4-12 3 3 5-5",
  "M12 20V9M5 7v4a4 4 0 0 0 4 4h6a4 4 0 0 0 4-4V7M3 3h4v4H3zM17 3h4v4h-4zM10 5h4v4h-4z",
  "M3 6h18v14H3zM8 6V3h8v3M3 11h18m-11 0v3h4v-3",
];
const esc = text => String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const icon = path => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
const find = id => projects.find(p => p.id === id);
const facets = { platforms: new Set(), hardware: new Set() };
const validCategories = new Set(categories.map(c => c.id));
const validPlatforms = new Set(projects.flatMap(p => p.platforms));
const validHardware = new Set(projects.flatMap(p => p.hardware));
const params = new URLSearchParams(location.search);
const rawCat = params.get("cat") || "";
let category = validCategories.has(rawCat) ? rawCat : "";
let zh = false;
try { zh = localStorage.getItem("forkengers.lang") === "zh"; } catch { /* Private browsing */ }
if (params.get("lang") === "zh") zh = true;
if (params.get("lang") === "en") zh = false;
if (params.get("q")) $("#search").value = params.get("q");
if (params.get("os")) params.get("os").split(",").filter(v => validPlatforms.has(v)).forEach(v => facets.platforms.add(v));
if (params.get("hw")) params.get("hw").split(",").filter(v => validHardware.has(v)).forEach(v => facets.hardware.add(v));
if (params.get("facets") === "1") {
  $("#facets").hidden = false;
  $("#filters").setAttribute("aria-expanded", "true");
}
const t = key => labels[key][Number(zh)];
const local = (row, key) => row[key + (zh ? "Zh" : "")];
const catalog = projects.map(p => [p, [
  p.name, p.repo, p.originalProject, p.originalLimitation, p.originalLimitationZh,
  p.breakthrough, p.breakthroughZh, p.installMethod, p.agentInstallNotes, p.agentInstallNotesZh,
  p.language, p.license, ...p.tags, ...p.platforms, ...p.hardware,
].join(" ").toLowerCase()]);
if (config.repoOwner !== "YOUR_GITHUB_USERNAME") {
  $("#repo").href = `https://github.com/${config.repoOwner}/${config.repoName}`;
  $("#submit").href = $("#repo").href + "/issues/new?template=submit-forkenger.yml";
  $("#repo").hidden = $("#submit").hidden = false;
}

function translate() {
  document.documentElement.lang = zh ? "zh-Hans" : "en";
  document.title = zh ? "复制者联盟 — Forkengers" : "Forkengers — Fork. Port. Assemble.";
  document.querySelectorAll("[data-text]").forEach(el => el.textContent = t(el.dataset.text));
  $("#lang").textContent = zh ? "EN" : "中文";
  $("#lang").setAttribute("aria-label", t("language"));
  $("#search").placeholder = t("search");
  $("#search").setAttribute("aria-label", t("search"));
  $("#sort").setAttribute("aria-label", t("sort"));
  $("#summary").textContent = zh ? `复制者联盟 · ${projects.length} 个项目 / ${categories.length} 个分类`
    : `${projects.length} projects / ${categories.length} categories`;
  $("#quick-text").textContent = t("quickPromptText");
  $("#copy-quick").textContent = t("quickCopy");
  const baseRepo = config.repoOwner !== "YOUR_GITHUB_USERNAME"
    ? `https://github.com/${config.repoOwner}/${config.repoName}/blob/${config.defaultBranch}/`
    : "./";
  $("#guide-link").href = baseRepo + (zh ? "INSTALLATION_ZH.md" : "INSTALLATION.md");
  $("#cases").innerHTML = cases.map((ids, i) => `
    <button data-case="${ids[0]}">${icon(paths[i])}<span>${esc(find(ids[0]).originalProject)}
    <strong>${ids.map(id => esc(find(id).name)).join(" · ")}</strong></span><b>↘</b></button>`).join("");
  render();
}

function card(p) {
  const repo = "https://github.com/" + p.repo;
  const og = "https://opengraph.githubassets.com/1/" + p.repo;
  const img = p.previewImage || og;
  const kind = p.previewKind || "og";
  const count = p.stars === null ? t("starLink") : `${p.stars} ${t("star")} · ${starsSyncedAt || ""}`;
  const pills = values => values.map(v => `<span>${esc(v)}</span>`).join("");
  return `<article>
    <button type="button" class="preview-btn" data-preview="${p.id}" aria-label="${t("zoom")} · ${esc(p.name)}">
      <img src="${esc(img)}" data-fallback="${esc(og)}" alt="${esc(p.name)} preview" loading="lazy" decoding="async" referrerpolicy="no-referrer">
      <span class="preview-badge kind-${esc(kind)}">${t(kind)}</span>
    </button>
    <div class="project">
      <h3><a href="${repo}" target="_blank" rel="noopener">${esc(p.name)} <small>↗</small></a></h3>
      <a href="${repo}/stargazers" class="stars" target="_blank" rel="noopener" title="${esc(count)}" aria-label="${esc(count)}">
        <span>★</span> ${p.stars === null ? "GitHub" : p.stars.toLocaleString(zh ? "zh" : "en")}</a>
    </div>
    <div class="origin">${t("origin")} <strong>${esc(p.originalProject)}</strong></div>
    <dl>
      <dt>${t("lock")}</dt><dd>${esc(local(p, "originalLimitation"))}</dd>
      <dt>${t("unlock")}</dt><dd>${esc(local(p, "breakthrough"))}</dd>
      <dt>${t("setup")} · ${esc(p.installMethod)}</dt><dd>${esc(local(p, "agentInstallNotes"))}</dd>
    </dl>
    <div class="pills">${pills(p.platforms)}</div>
    <div class="pills hardware">${pills(p.hardware)}</div>
    <details class="card-prompt"><summary>${t("showPrompt")}</summary><code>${esc(agentPrompt(p))}</code></details>
    <div class="meta"><span>${esc(p.language)} · ${esc(p.license)}${p.archived ? " · " + t("archived") : ""}</span>
      <div class="actions">
        <button class="agent-btn" data-agent="${p.id}" aria-label="${t("install")} · ${esc(p.name)}">${icon("M12 3v3m0 12v3M4.9 4.9l2.1 2.1m10 10 2.1 2.1M3 12h3m12 0h3M4.9 19.1 7 17m10-10 2.1-2.1")}${t("install")}</button>
        <button data-copy="${p.id}" aria-label="${t("copy")} · ${esc(p.name)}">${icon("M9 9h12v12H9zM15 6V3H3v12h3")}${t("copy")}</button>
      </div>
    </div>
  </article>`;
}

function render() {
  const terms = $("#search").value.toLowerCase().trim().split(/\s+/);
  const matches = catalog.filter(([p, text]) =>
    terms.every(term => text.includes(term)) && (!$("#featured").checked || p.featured) &&
    Object.entries(facets).every(([key, selected]) => !selected.size || p[key].some(v => selected.has(v)))
  ).map(([p]) => p);
  const rows = matches.filter(p => !category || p.category === category);
  const sort = $("#sort").value;
  if (sort === "name") rows.sort((a, b) => a.name.localeCompare(b.name, "en"));
  if (sort === "stars") rows.sort((a, b) => (b.stars ?? -1) - (a.stars ?? -1));
  if (sort === "featured") rows.sort((a, b) => Number(b.featured) - Number(a.featured));

  const active = facets.hardware.size + facets.platforms.size;
  $("#filters span").textContent = t("filters") + (active ? ` (${active})` : "");
  $("#count").textContent = `${rows.length} / ${projects.length}`;
  $("#categories").innerHTML = [{ id: "" }, ...categories].map(c => {
    const n = list => list.filter(p => !c.id || p.category === c.id).length;
    const name = labels[c.id || "all"] ? t(c.id || "all") : local(c, "name");
    const total = n(projects);
    const visible = n(matches);
    return `<button data-id="${c.id}" aria-pressed="${category === c.id}" title="${esc(c.id ? local(c, "name") : name)}">
      ${esc(name)} <span>${visible === total ? total : visible + "/" + total}</span></button>`;
  }).join("");
  for (const [key, selected] of Object.entries(facets)) {
    const values = [...new Set(projects.flatMap(p => p[key]))];
    $("#" + key).innerHTML = values.map((v, i) =>
      `<button data-index="${i}" aria-pressed="${selected.has(v)}">${esc(v)}</button>`).join("");
  }
  $("#cards").innerHTML = rows.map(card).join("");
  $("#cards").querySelectorAll("img[data-fallback]").forEach(el => {
    el.onerror = () => {
      if (el.src !== el.dataset.fallback) {
        el.src = el.dataset.fallback;
      } else {
        el.onerror = null;
      }
    };
  });
  $("#empty").hidden = !!rows.length;
}

function reset(query = "") {
  $("#search").value = query;
  $("#sort").value = "featured";
  $("#featured").checked = false;
  category = "";
  Object.values(facets).forEach(set => set.clear());
  render();
  $("#search").focus({ preventScroll: true });
  $("#directory").scrollIntoView();
}

$("#lang").onclick = () => {
  zh = !zh;
  try { localStorage.setItem("forkengers.lang", zh ? "zh" : "en"); } catch { /* Session only */ }
  translate();
};
$("#filters").onclick = () => {
  $("#facets").hidden = !$("#facets").hidden;
  $("#filters").setAttribute("aria-expanded", String(!$("#facets").hidden));
};
$("#cases").onclick = event => {
  const button = event.target.closest("button");
  if (button) reset(find(button.dataset.case).originalProject);
};
$("#search").oninput = $("#featured").onchange = $("#sort").onchange = render;
$("#clear").onclick = $("#reset").onclick = () => reset();
$("#categories").onclick = event => {
  const button = event.target.closest("button");
  if (!button) return;
  category = button.dataset.id;
  render();
  $(`[data-id="${category}"]`).focus();
};
for (const [key, selected] of Object.entries(facets)) {
  $("#" + key).onclick = event => {
    const button = event.target.closest("button");
    if (!button) return;
    const value = button.textContent;
    if (selected.has(value)) selected.delete(value);
    else selected.add(value);
    render();
    $(`#${key} [data-index="${button.dataset.index}"]`).focus();
  };
}
function agentPrompt(p) {
  const url = "https://github.com/" + p.repo;
  if (zh) {
    return `请帮我在本机安全安装开源项目 ${p.name}（${url}）。\n1. 先查阅该仓库最新的 README、许可证（${p.license}）和系统依赖（参考安装方式：${p.installMethod}；注意事项：${p.agentInstallNotesZh}）。\n2. 检测我当前的操作系统、硬件（目标平台：${p.platforms.join("/")}；硬件：${p.hardware.join("/")}）及已安装运行时。\n3. 给出清晰的隔离安装与验证步骤，在安装依赖或执行脚本前先向我确认。`;
  }
  return `Help me safely install ${p.name} (${url}) on my machine.\n1. Inspect the repository's latest README, license (${p.license}), and prerequisites (typical method: ${p.installMethod}; setup note: ${p.agentInstallNotes}).\n2. Check my OS, hardware (supported: ${p.platforms.join(", ")} / ${p.hardware.join(", ")}), and installed runtimes.\n3. Propose an isolated installation and smoke-test plan, and ask for my confirmation before installing dependencies or running scripts.`;
}

let timer;
function showToast(msg) {
  $("#toast").textContent = msg;
  clearTimeout(timer);
  timer = setTimeout(() => $("#toast").textContent = "", 3200);
}
let activePreviewId = "";
const lightbox = $("#lightbox");
function openLightbox(id) {
  const p = find(id);
  if (!p || !lightbox) return;
  activePreviewId = id;
  const repo = "https://github.com/" + p.repo;
  const og = "https://opengraph.githubassets.com/1/" + p.repo;
  $("#lb-title").textContent = p.name;
  $("#lb-credit").textContent = `${t("credit")} ${p.repo}`;
  const img = $("#lb-img");
  const vid = $("#lb-video");
  const demo = $("#lb-demo");
  vid.pause();
  vid.removeAttribute("src");
  vid.load();
  if (p.previewVideo) {
    img.hidden = true;
    vid.hidden = false;
    vid.poster = p.previewImage || og;
    vid.src = p.previewVideo;
  } else {
    vid.hidden = true;
    img.hidden = false;
    img.alt = `${p.name} official preview`;
    img.referrerPolicy = "no-referrer";
    img.onerror = () => {
      if (img.src !== og) img.src = og;
      else img.onerror = null;
    };
    img.src = p.previewImage || og;
  }
  const demoHref = p.demoUrl || p.previewVideo || "";
  if (demoHref) {
    demo.href = demoHref;
    demo.textContent = t("watchDemo");
    demo.hidden = false;
  } else {
    demo.hidden = true;
  }
  $("#lb-repo").href = repo;
  $("#lb-repo").textContent = t("openRepo");
  $("#lb-agent").textContent = t("install");
  lightbox.showModal();
}
if (lightbox) {
  const closeLb = () => {
    const vid = $("#lb-video");
    if (vid) { vid.pause(); vid.removeAttribute("src"); vid.load(); }
    lightbox.close();
  };
  $("#lb-close").onclick = closeLb;
  lightbox.onclick = event => { if (event.target === lightbox) closeLb(); };
  lightbox.onclose = () => {
    const vid = $("#lb-video");
    if (vid) { vid.pause(); }
  };
  $("#lb-agent").onclick = async () => {
    const p = find(activePreviewId);
    if (!p) return;
    const promptText = agentPrompt(p);
    try {
      await navigator.clipboard.writeText(promptText);
      showToast(t("installCopied"));
    } catch {
      window.prompt(t("manual"), promptText);
    }
  };
}
$("#copy-quick").onclick = async () => {
  const promptText = t("quickPromptText");
  try {
    await navigator.clipboard.writeText(promptText);
    showToast(t("quickCopied"));
  } catch {
    window.prompt(t("manual"), promptText);
  }
};

$("#cards").onclick = async event => {
  const previewBtn = event.target.closest("[data-preview]");
  if (previewBtn) {
    openLightbox(previewBtn.dataset.preview);
    return;
  }
  const agentBtn = event.target.closest("[data-agent]");
  if (agentBtn) {
    const promptText = agentPrompt(find(agentBtn.dataset.agent));
    try {
      await navigator.clipboard.writeText(promptText);
      showToast(t("installCopied"));
    } catch {
      window.prompt(t("manual"), promptText);
    }
    return;
  }
  const button = event.target.closest("[data-copy]");
  if (!button) return;
  const cmd = "git clone https://github.com/" + find(button.dataset.copy).repo + ".git";
  try {
    await navigator.clipboard.writeText(cmd);
    showToast(t("copied"));
  } catch {
    window.prompt(t("manual"), cmd);
  }
};
translate();
