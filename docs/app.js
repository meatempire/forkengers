"use strict";

const { projects, categories, pioneers, starsSyncedAt } = window.FORKENGERS_DATA;
const config = window.FORKENGERS_CONFIG;
const $ = selector => document.querySelector(selector);
const labels = {
  browse: ["Directory", "浏览目录"], submit: ["+ Submit project", "＋ 提交项目"],
  title: ["Fork. Port.", "复刻。移植。"], assemble: ["Assemble.", "集结。"],
  intro: ["Discover open-source AI tools and game ports, and the pioneers behind them.",
    "探索开源 AI 工具与游戏移植项目，向启发它们的原创者致敬。"],
  quickLabel: ["Install any open-source project in 1 sentence", "一句话安装任意开源项目"],
  directory: ["Directory", "项目目录"], pioneer: ["By Pioneer", "按原作"], grid: ["Grid", "网格"],
  search: ["Search projects, pioneers, languages or tags…", "搜索项目、原作、开发语言或标签…"],
  filters: ["Filters", "筛选"], only: ["Featured only", "仅看精选"], featured: ["Featured first", "精选优先"],
  sort: ["Sort projects", "排序方式"], stars: ["Most stars", "星标最多"], name: ["Name A–Z", "名称 A–Z"],
  platforms: ["Platform", "系统平台"], hardware: ["Hardware", "硬件环境"], all: ["All", "全部"],
  "desktop-agents": ["Desktop agents", "桌面智能体"], "personal-agents": ["Personal agents", "个人智能体"],
  "coding-agents": ["Coding agents", "编程智能体"], "agent-plugins": ["Skills & MCP", "技能与 MCP"],
  "ai-apps": ["AI apps", "AI 应用"], "hardware-ports": ["Hardware", "硬件移植"],
  "voice-audio": ["Voice", "语音与听写"], "creative-media": ["Image & video", "图像与视频"],
  "agent-infra": ["Memory & routers", "记忆与路由"], "game-replicas": ["Games", "游戏复刻"],
  clear: ["Clear filters", "清除筛选"], empty: ["No projects match these filters.", "没有符合条件的项目。"],
  inspired: ["Inspired by", "致敬原作"], official: ["Official ↗", "官网 ↗"], by: ["by", "创作者"],
  install: ["⚡ Install with AI", "⚡ 用 AI 安装"], project: ["Project", "项目"],
  discover: ["Help me choose a project", "帮我挑选项目"], os: ["Operating system", "操作系统"],
  agent: ["AI agent", "AI 助手"], paste: ["Paste this into your agent", "复制后发给 AI 助手"],
  any: ["Any AI Agent", "任意 AI 助手"], chat: ["Doubao / DeepSeek", "豆包 / DeepSeek"],
  copy: ["Copy 1-Sentence Prompt", "复制一句话安装指令"], copied: ["Copied! Paste into your AI agent.", "已复制，请粘贴给你的 AI 助手。"],
  manual: ["Commands & setup guide", "命令与安装指南"], guide: ["Full installation guide ↗", "完整安装指南 ↗"],
  copyManually: ["Select and copy the prompt", "请选择并复制指令"], close: ["Close", "关闭"],
  unavailable: ["Preview unavailable. Visit the project on GitHub.", "暂时无法加载预览，请前往 GitHub 查看项目。"],
  watchDemo: ["Watch official demo ↗", "观看官方演示 ↗"], zoom: ["Expand preview", "放大预览"],
  credit: ["Preview from", "预览来源"], openRepo: ["Open on GitHub ↗", "前往 GitHub ↗"],
  archived: ["Archived", "已归档"], star: ["stars", "个星标"], language: ["Switch to Chinese", "切换至英文"],
  note: ["Check each repository for compatibility and license terms.", "兼容性与许可条款请以各仓库为准。"],
  more: ["Show all platforms and hardware", "显示所有平台和硬件"], less: ["Show fewer", "收起"],
  Mobile: ["Mobile", "移动端"], Web: ["Web", "网页"], "Local LLM": ["Local LLM", "本地大模型"],
  "Low-VRAM GPU": ["Low-VRAM GPU", "低显存 GPU"], "SBC / Edge": ["SBC / Edge", "单板机 / 边缘设备"],
  "Distributed Cluster": ["Distributed Cluster", "分布式集群"], "Cross-Platform": ["Cross-Platform", "跨平台"],
  "Mobile SoC": ["Mobile SoC", "移动端 SoC"],
};
const esc = text => String(text).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const find = id => projects.find(p => p.id === id);
const originals = new Map(pioneers.map(p => [p.id, p]));
const slug = config.repoOwner === "YOUR_GITHUB_USERNAME" ? "meatempire/forkengers" : `${config.repoOwner}/${config.repoName}`;
const repoUrl = project => "https://github.com/" + (project?.repo || slug);
const docsUrl = `${repoUrl()}/blob/${config.defaultBranch}/`;
const indexUrl = (config.pagesUrl || docsUrl) + "llms.txt";
const external = (url, label) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>`;
const og = p => "https://opengraph.githubassets.com/1/" + p.repo;
const drawer = $("#install-drawer");
const lightbox = $("#lightbox");
const language = $("#language");
const params = new URLSearchParams(location.search);
let category = categories.find(c => c.id === params.get("cat"))?.id || "";
let view = params.get("view") === "grid" ? "grid" : "pioneer";
let zh = false;
try { zh = localStorage.getItem("forkengers.lang") === "zh"; } catch { /* Private browsing */ }
if (["zh", "en"].includes(params.get("lang"))) zh = params.get("lang") === "zh";
const t = key => labels[key]?.[Number(zh)] ?? key;
const local = (row, key) => row[key + (zh ? "Zh" : "")];
const facetValues = {};
const facets = {};
for (const [key, param] of [["platforms", "os"], ["hardware", "hw"]]) {
  facetValues[key] = [...new Set(projects.flatMap(p => p[key]))];
  facets[key] = new Set((params.get(param) || "").split(",").filter(v => facetValues[key].includes(v)));
}
$("#search").maxLength = 160;
$("#search").value = (params.get("q") || "").slice(0, $("#search").maxLength);
$("#facets").hidden = params.get("facets") !== "1";
$("#repo").href = repoUrl();
$("#submit").href = repoUrl() + "/issues/new?template=submit-forkenger.yml";
$("#repo").hidden = $("#submit").hidden = false;

function syncUrl() {
  $("#filters").setAttribute("aria-expanded", String(!$("#facets").hidden));
  const url = new URL(location.href);
  const values = {
    q: $("#search").value.trim(), cat: category, lang: zh ? "zh" : "en", view,
    os: [...facets.platforms].join(","), hw: [...facets.hardware].join(","), facets: $("#facets").hidden ? "" : "1",
  };
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  try { history.replaceState(null, "", url); } catch { /* Restricted file origins */ }
}

const catalog = projects.map(p => {
  const original = originals.get(p.pioneerId);
  return [p, [
    p.name, p.repo, original.name, original.creator, p.originalProject, p.originalLimitation, p.originalLimitationZh,
    p.breakthrough, p.breakthroughZh, p.installMethod, p.agentInstallNotes, p.agentInstallNotesZh,
    p.language, p.license, ...p.tags, ...p.platforms, ...p.hardware,
  ].join(" ").toLowerCase()];
});

const motion = matchMedia("(prefers-reduced-motion: reduce)");
const observer = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
  for (const { target, intersectionRatio } of entries) {
    if (!motion.matches && target.isConnected && intersectionRatio >= 0.25) target.play().catch(() => {});
    else target.pause();
  }
}, { threshold: 0.25 }) : null;

function previewImage(p) {
  return `<img src="${esc(p.previewImage)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`;
}
function fallback(img, p) {
  if (img.src !== og(p)) img.src = og(p);
  else img.hidden = true;
}
$("#cards").addEventListener("load", event => {
  if (event.target.tagName === "IMG") event.target.classList.add("loaded");
}, true);
$("#cards").addEventListener("error", event => {
  const el = event.target;
  const p = find(el.closest("[data-preview]")?.dataset.preview);
  if (!p) return;
  if (el.tagName === "VIDEO") {
    observer?.unobserve(el);
    el.outerHTML = previewImage(p);
  } else if (el.tagName === "IMG") fallback(el, p);
}, true);

function pills(p) {
  const platforms = p.platforms.slice(0, 2);
  const visible = [...platforms, ...p.hardware.slice(0, 3 - platforms.length)];
  const extras = [...p.platforms.slice(2), ...p.hardware.slice(3 - platforms.length)];
  const pill = v => `<span>${esc(t(v))}</span>`;
  if (!extras.length) return visible.map(pill).join("");
  return `${visible.map(pill).join("")}<div hidden>${extras.map(pill).join("")}</div>
    <button aria-expanded="false" aria-label="${t("more")}" title="${esc(extras.map(t).join(" · "))}">+${extras.length}</button>`;
}

function card(p) {
  const original = originals.get(p.pioneerId);
  const count = p.stars === null ? "GitHub" : `${p.stars} ${t("star")} · ${starsSyncedAt || ""}`;
  const media = p.previewVideo
    ? `<video class="card-video" src="${esc(p.previewVideo)}" poster="${esc(p.previewImage)}" muted loop playsinline preload="metadata"${motion.matches ? "" : " autoplay"}></video>`
    : previewImage(p);
  const play = p.previewKind === "video" && p.demoUrl && !p.previewVideo;
  const summary = esc(local(p, "breakthrough"));
  return `<article>
    <button class="preview-btn" data-preview="${p.id}" aria-label="${t("zoom")} · ${esc(p.name)}">
      <span class="placeholder">${esc(p.name)}</span>${media}
      ${play ? '<span class="play-circle" aria-hidden="true">▶</span>' : ""}
    </button>
    <div class="body">
      <div class="project">
        <h3>${external(repoUrl(p), p.name)}</h3>
        <a href="${repoUrl(p)}/stargazers" class="stars" target="_blank" rel="noopener" title="${esc(count)}" aria-label="${esc(count)}">
          <span>★</span> ${p.stars === null ? "GitHub" : p.stars.toLocaleString(zh ? "zh" : "en")}</a>
      </div>
      <div class="meta">${esc(p.language)} · ${esc(p.license)}${p.archived ? " · " + t("archived") : ""}</div>
      ${view === "grid" ? `<div class="inspired">${t("inspired")} ${external(original.officialUrl, original.name)}</div>` : ""}
      <p title="${summary}">${summary}</p>
      <div class="pills">${pills(p)}</div>
      <div class="actions">
        <button class="primary" data-agent="${p.id}" aria-label="${t("install")} · ${esc(p.name)}">${t("install")}</button>
        <a class="github" href="${repoUrl(p)}" target="_blank" rel="noopener" aria-label="${t("openRepo")} · ${esc(p.name)}" title="${t("openRepo")}">
          <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 22v-3c-4 1-4-2-6-2m12 5v-4c0-1-.3-1.5-1-2 4-.5 7-2 7-7 0-1.5-.5-3-2-4l-.2-3-4 1.5a13 13 0 0 0-6 0L5 2l-.2 3C3.5 6 3 7.5 3 9c0 5 3 6.5 7 7-.7.5-1 1-1 2"/></svg>↗
        </a>
      </div>
    </div>
  </article>`;
}

function gallery(rows) {
  const grid = items => `<div class="grid">${items.map(card).join("")}</div>`;
  if (view === "grid") return grid(rows);
  const groups = new Map();
  for (const p of rows) {
    if (!groups.has(p.pioneerId)) groups.set(p.pioneerId, []);
    groups.get(p.pioneerId).push(p);
  }
  return [...groups].map(([id, items]) => {
    const p = originals.get(id);
    const count = zh ? `${items.length} 个移植项目` : `${items.length} ${items.length === 1 ? "port" : "ports"}`;
    return `<section class="group">
      <div class="pioneer-band">
        <div class="credit"><h3>${esc(p.name)}</h3><span>${t("by")} ${esc(p.creator)}</span>
          ${external(p.officialUrl, t("official"))}<strong>${count}</strong>
        </div>
        <p>${esc(local(p, "tribute"))}</p>
      </div>${grid(items)}</section>`;
  }).join("");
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
  const active = facets.hardware.size + facets.platforms.size + Number($("#featured").checked);
  $("#filters span").textContent = t("filters") + (active ? ` (${active})` : "");
  $("#clear").hidden = !active && !category && !$("#search").value;
  $("#count").textContent = `${rows.length} / ${projects.length}`;
  document.querySelectorAll("[data-view]").forEach(btn => btn.setAttribute("aria-pressed", btn.dataset.view === view));
  $("#categories").innerHTML = [{ id: "" }, ...categories].map(c => {
    const name = t(c.id || "all");
    const n = matches.filter(p => !c.id || p.category === c.id).length;
    return `<button data-id="${c.id}" aria-pressed="${category === c.id}" title="${esc(c.id ? local(c, "name") : name)}">
      ${esc(name)} <span>${n}</span></button>`;
  }).join("");
  for (const [key, selected] of Object.entries(facets)) {
    $("#" + key).innerHTML = facetValues[key].map((v, i) =>
      `<button data-index="${i}" aria-pressed="${selected.has(v)}">${esc(t(v))}</button>`).join("");
  }
  observer?.disconnect();
  $("#cards").innerHTML = gallery(rows);
  document.querySelectorAll(".card-video").forEach(v => {
    v.muted = true;
    if (!motion.matches) observer?.observe(v);
  });
  $("#empty").hidden = !!rows.length;
  syncUrl();
}

$("#filters").onclick = () => {
  $("#facets").hidden = !$("#facets").hidden;
  syncUrl();
};
$("#search").oninput = $("#featured").onchange = $("#sort").onchange = render;
$("#clear").onclick = $("#reset").onclick = () => {
  $("#search").value = category = "";
  $("#sort").value = "featured";
  $("#featured").checked = false;
  Object.values(facets).forEach(set => set.clear());
  render();
  $("#search").focus();
};
$("#views").onclick = event => {
  const button = event.target.closest("button");
  if (!button) return;
  view = button.dataset.view;
  render();
};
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
    const value = facetValues[key][button.dataset.index];
    if (selected.has(value)) selected.delete(value);
    else selected.add(value);
    render();
    $(`#${key} [data-index="${button.dataset.index}"]`).focus();
  };
}

const systems = ["macOS", "Windows", "Linux"];
const agents = ["any", "Claude Code", "Codex", "Antigravity", "Cursor", "OpenCode", "chat"];
let os = /Windows/i.test(navigator.userAgent) ? "Windows" : /Macintosh|Mac OS/i.test(navigator.userAgent) ? "macOS" : "Linux";
let agent = "any";
const picker = $("#project-select");
let toastTimer;

function agentPrompt(p) {
  const prefix = agent === "any" ? "" : t(agent) + (zh ? "，" : ", ");
  const task = p
    ? (zh ? `查阅 ${p.name}（${repoUrl(p)}）的最新 README 和 ${p.license} 许可证，核对我的 ${os} 系统及硬件是否兼容`
      : `check the latest README and ${p.license} license for ${p.name} (${repoUrl(p)}) and verify compatibility with my ${os} system and hardware`)
    : (zh ? `阅读 ${indexUrl}，询问我的需求和硬件配置，为我的 ${os} 设备推荐两个兼容的项目，等我选定后核对 README 和许可证`
      : `read ${indexUrl}, ask about my goals and hardware, recommend two projects for ${os}, then check the README and license for the one I choose`);
  const gameFiles = p?.category === "game-replicas"
    ? (zh ? "，如需原版游戏文件请提醒我自行提供合法副本" : ", using only my own lawful copies of any required game files")
    : "";
  const steps = agent === "chat" || agent === "any"
    ? (zh ? "逐步指导我隔离安装并验证" : "guide me through isolated setup and testing")
    : (zh ? "帮我在独立环境中安装并验证" : "help me install and test it in an isolated environment");
  return zh ? `${prefix}请${task}${gameFiles}，确认兼容后${steps}，下载、安装或执行命令前先征得我的同意。`
    : `${prefix ? prefix + "please" : "Please"} ${task}${gameFiles}, and if compatible, ${steps}, asking for my approval before any download, installation or command.`;
}

function updatePrompt() {
  const p = find(picker.value);
  const original = p && originals.get(p.pioneerId);
  $("#project-links").hidden = !p;
  $("#project-links").innerHTML = p
    ? `<span>${t("inspired")} ${external(original.officialUrl, original.name + " ↗")}</span> ${external(repoUrl(p), "GitHub ↗")}` : "";
  $("#prompt").textContent = agentPrompt(p);
  $("#clone").textContent = `git clone ${repoUrl(p)}.git`;
  $("#toast").textContent = "";
  for (const button of drawer.querySelectorAll("[data-option]")) {
    const selected = button.parentElement.id === "os-options" ? os : agent;
    button.setAttribute("aria-pressed", button.dataset.option === selected);
  }
}

function fillDrawer() {
  const selected = picker.value;
  picker.replaceChildren(new Option(t("discover"), ""));
  for (const p of [...projects].sort((a, b) => a.name.localeCompare(b.name))) picker.add(new Option(p.name, p.id));
  picker.value = selected;
  for (const [id, values] of [["os-options", systems], ["agent-options", agents]]) {
    $("#" + id).innerHTML = values.map(v => `<button data-option="${v}">${t(v)}</button>`).join("");
  }
  $("#skills").textContent = `npx skills add ${slug} -g`;
  $("#guide").href = docsUrl + (zh ? "INSTALLATION_ZH.md" : "INSTALLATION.md");
  updatePrompt();
}

function openDrawer(id = "") {
  drawer.dataset.trigger = id ? `[data-agent="${id}"]` : "#discover";
  picker.value = id;
  drawer.querySelector("details").open = false;
  updatePrompt();
  $("#drawer-close").before(language);
  drawer.showModal();
  drawer.scrollTop = 0;
}
$("#discover").onclick = () => openDrawer();
picker.onchange = updatePrompt;
$("#os-options").onclick = $("#agent-options").onclick = event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (event.currentTarget.id === "os-options") os = button.dataset.option;
  else agent = button.dataset.option;
  updatePrompt();
};
$("#copy-prompt").onclick = async () => {
  const value = $("#prompt").textContent;
  try {
    await navigator.clipboard.writeText(value);
    if (value !== $("#prompt").textContent) return;
    $("#toast").textContent = t("copied");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("#toast").textContent = "", 3200);
  } catch { window.prompt(t("copyManually"), value); }
};

let preview;
const video = $("#lb-video");
const image = $("#lb-img");
function translatePreview() {
  $("#lb-credit").textContent = `${t("credit")} ${preview.repo}`;
  $("#lb-play-label").textContent = $("#lb-demo").textContent = t("watchDemo");
  $("#lb-repo").textContent = t("openRepo");
  image.alt = preview.name;
}
function openLightbox(id) {
  preview = find(id);
  translatePreview();
  $("#lb-title").textContent = preview.name;
  $("#lb-repo").href = repoUrl(preview);
  const demo = preview.demoUrl || preview.previewVideo;
  $("#lb-demo").hidden = !demo;
  $("#lb-demo").href = demo || "";
  const overlay = $("#lb-play-overlay");
  overlay.hidden = !(preview.previewKind === "video" && preview.demoUrl && !preview.previewVideo);
  overlay.href = preview.demoUrl || "";
  $("#lb-unavailable").hidden = true;
  video.hidden = !preview.previewVideo;
  image.hidden = !!preview.previewVideo;
  const showImage = () => {
    video.hidden = true;
    image.hidden = false;
    image.onerror = () => {
      fallback(image, preview);
      $("#lb-unavailable").hidden = !image.hidden;
    };
    image.src = preview.previewImage;
  };
  if (preview.previewVideo) {
    video.muted = true;
    video.autoplay = !motion.matches;
    video.poster = preview.previewImage;
    video.onerror = showImage;
    video.src = preview.previewVideo;
  } else showImage();
  $("#lb-close").before(language);
  lightbox.showModal();
}
$("#lb-agent").onclick = () => {
  lightbox.close();
  openDrawer(preview.id);
};
$("#cards").onclick = event => {
  const button = event.target.closest("button");
  if (button?.matches(".pills button")) {
    const extra = button.previousElementSibling;
    extra.hidden = !extra.hidden;
    button.setAttribute("aria-expanded", !extra.hidden);
    button.setAttribute("aria-label", t(extra.hidden ? "more" : "less"));
    button.textContent = extra.hidden ? "+" + extra.childElementCount : "−";
  }
  if (button?.dataset.preview) openLightbox(button.dataset.preview);
  if (button?.dataset.agent) openDrawer(button.dataset.agent);
};
for (const dialog of [drawer, lightbox]) {
  dialog.querySelector(".close").onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  };
  dialog.onclose = () => {
    if (dialog.open) return;
    if (dialog.contains(language)) $("#lang-slot").append(language);
    if (!document.querySelector("dialog[open]") && document.activeElement === document.body) {
      const trigger = dialog === lightbox ? `[data-preview="${preview.id}"]` : drawer.dataset.trigger;
      $(trigger)?.focus({ preventScroll: true });
    }
    if (dialog === lightbox) {
      video.onerror = null;
      video.pause();
      video.removeAttribute("src");
      video.load();
      image.removeAttribute("src");
    }
  };
}
motion.onchange = () => {
  if (motion.matches) video.pause();
  render();
};

function translate() {
  document.documentElement.lang = zh ? "zh-Hans" : "en";
  document.title = zh ? "复制者联盟 — Forkengers" : "Forkengers — Fork. Port. Assemble.";
  document.querySelectorAll("[data-text]").forEach(el => el.textContent = t(el.dataset.text));
  document.querySelectorAll(".close").forEach(el => el.setAttribute("aria-label", t("close")));
  language.textContent = zh ? "🌐 EN" : "🌐 中文";
  language.setAttribute("aria-label", t("language"));
  $("#search").placeholder = t("search");
  $("#search").setAttribute("aria-label", t("search"));
  $("#sort").setAttribute("aria-label", t("sort"));
  $("#summary").textContent = zh ? `${pioneers.length} 位先驱 · ${projects.length} 个项目 · ${categories.length} 个分类`
    : `${pioneers.length} pioneers · ${projects.length} projects · ${categories.length} categories`;
  if (lightbox.open) translatePreview();
  fillDrawer();
  render();
}
language.onclick = () => {
  zh = !zh;
  try { localStorage.setItem("forkengers.lang", zh ? "zh" : "en"); } catch { /* Session only */ }
  translate();
};
translate();
