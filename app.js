/* AI Lyrics Generator — static demo.
 * Plays four prepared songs (see samples.js). No server, no API call, no key. */
"use strict";

const $ = (id) => document.getElementById(id);

const state = { versions: [], busy: false, replays: 0 };

const FIELDS = ["song_topic", "emotion", "genre", "language", "reference_style",
  "song_structure", "rhyme_level", "chorus_hook_required", "critic_enabled",
  "auto_rewrite_enabled", "quality_threshold", "output_mode"];

function collectForm() {
  const fd = {};
  for (const f of FIELDS) {
    const el = $(f);
    fd[f] = el.type === "checkbox" ? String(el.checked) : el.value;
  }
  return fd;
}

function setBusy(busy, label) {
  state.busy = busy;
  for (const id of ["btnGenerate", "btnQuick", "btnCritic", "btnRewrite", "btnHooks", "btnCompare"]) {
    $(id).disabled = busy;
  }
  $("statusLine").textContent = busy ? (label || "處理中…") : "";
  $("statusLine").className = "status-line";
}

function renderMode(mode, language) {
  const dot = $("statusDot");
  const text = $("modeText");
  if (mode === "deepseek") {
    dot.className = "dot ok";
    text.textContent = "DeepSeek AI";
  } else if (mode === "replay") {
    dot.className = "dot warn";
    text.textContent = language === "English" ? "Prepared demo" : "示範回放（預先寫好）";
  } else if (mode === "offline-fallback") {
    dot.className = "dot warn";
    text.textContent = "離線模板（備援）";
  } else {
    dot.className = "dot";
    text.textContent = "—";
  }
}

function showError(msg) {
  const line = $("statusLine");
  line.textContent = msg;
  line.className = "status-line error";
}

function appendOutput(text) {
  $("output").textContent = text;
}

/* Every output is a prepared demo song, labelled as such (see samples.js). */
function replay(op, payload) {
  if (op !== "compare") {
    const language = inputLanguage(payload);
    if ($("language").value !== language) {
      $("language").value = language;
      $("languageHint").textContent = language === "English" ? "Language switched to English to match your input." : "已依輸入切換為中文。";
    }
    payload.language = language;
  }
  const isGen = op === "generate" || op === "quick";
  const picked = isGen ? pickSampleForForm(payload, state.replays) : null;
  const out = replayOutput(op, payload, $("output").textContent, state.replays);
  if (!out) return false;
  if (isGen) state.replays += 1;
  const english = out.startsWith("[Prepared demo · not live generation]");
  renderMode("replay", english ? "English" : "中文");
  appendOutput(out);
  if (op === "compare") $("compareReport").textContent = out;
  const line = $("statusLine");
  if (isGen && picked && !picked.matched) {
    line.textContent = english
      ? "No keyword matched: showing the closest prepared demo, not generated for your topic."
      : "未命中關鍵字：這是最接近的示範，非針對你的主題生成。";
  } else {
    line.textContent = english ? "This is a prepared demo song, not live generation." : "這是預先寫好的示範內容，不是即時生成。";
  }
  line.className = "status-line";
  return true;
}

async function run(op, payload) {
  if (state.busy) return;
  setBusy(true, op === "compare" ? "比較中…" : "整理示範內容…");
  await new Promise((r) => setTimeout(r, 450));
  setBusy(false);
  if (!replay(op, payload)) showError("暫時無法顯示，請重新整理再試。");
}

/* ----- version history (session-only, mirrors desktop behavior) ----- */
function refreshVersionUi() {
  const list = $("versionList");
  const ca = $("compareA");
  const cb = $("compareB");
  const items = state.versions.map((v, i) => `<option value="${i}">${v.label}</option>`).join("");
  list.innerHTML = items;
  ca.innerHTML = items;
  cb.innerHTML = items;
  if (state.versions.length > 0) {
    ca.value = "0";
    cb.value = String(state.versions.length - 1);
  }
}

function saveVersion() {
  const content = $("output").textContent;
  if (!content || content.includes("填好歌曲設定")) return showError("輸出是空的，先產生一段歌詞。");
  const label = `v${state.versions.length + 1} · ${new Date().toLocaleTimeString("zh-Hant", { hour: "2-digit", minute: "2-digit" })}`;
  state.versions.push({ label, content });
  refreshVersionUi();
  showError(`已存為版本「${label}」`); // reuse error line as transient info line
}

function loadVersion() {
  const idx = parseInt($("versionList").value, 10);
  if (isNaN(idx) || !state.versions[idx]) return showError("沒有可載入的版本。");
  appendOutput(state.versions[idx].content);
}

async function compareVersions() {
  const a = state.versions[parseInt($("compareA").value, 10)];
  const b = state.versions[parseInt($("compareB").value, 10)];
  if (!a || !b) return showError("請先存兩個版本再比較。");
  await run("compare", {
    a: { label: a.label, content: a.content },
    b: { label: b.label, content: b.content },
  });
}

function exportTxt() {
  const content = $("output").textContent;
  if (!content) return showError("沒有可匯出的內容。");
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `lyrics-${Date.now()}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

/* ----- wiring ----- */
$("btnGenerate").addEventListener("click", () => run("generate", collectForm()));
$("btnQuick").addEventListener("click", () => run("quick", collectForm()));
$("btnCritic").addEventListener("click", () => run("critic", { ...collectForm(), lyrics: $("output").textContent }));
$("btnRewrite").addEventListener("click", () => run("rewrite", { ...collectForm(), lyrics: $("output").textContent, rewrite_mode: $("rewrite_mode").value }));
$("btnHooks").addEventListener("click", () => run("hooks", { ...collectForm(), lyrics: $("output").textContent }));
$("btnSave").addEventListener("click", saveVersion);
$("btnLoad").addEventListener("click", loadVersion);
$("btnCompare").addEventListener("click", compareVersions);
$("btnExport").addEventListener("click", exportTxt);
$("language").addEventListener("change", () => { $("languageHint").textContent = ""; });

renderMode("replay");
