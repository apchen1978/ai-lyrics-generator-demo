"use strict";

const byId = id => document.getElementById(id);
const covers = [
  "sleeve-first-train",
  "roomverse-roomtv-room04-window-lamp",
  "roomverse-shanghai-after-rain",
  "room02-blue-hour",
  "sleeve-golden-tide",
  "stage-after-show",
  "roomverse-room02-la-coast",
  "winter-lamplight",
  "room01-alishan-forest-train",
  "california-golden-oaks",
  "brooklyn-night-vinyl",
  "roomverse-room03-bay-cable-car",
  "roomverse-bay-morning",
  "roomverse-taipei-afternoon"
];
const classicCovers = [
  "classic-salty-afternoon",
  "roomverse-taipei-afternoon",
  "classic-solo-seat",
  "dusk-studio",
  "classic-blue-310",
  "classic-platform-goodbye",
  "classic-alley-kitchen",
  "classic-chalk-summer",
  "roomverse-bay-morning",
  "classic-half-step",
  "classic-night-window",
  "classic-three-am-city",
  "classic-porch-light",
  "classic-ink-signatures"
];
const featured = sessions.map(({title, subtitle, theme, takes}, index) => ({
  title, subtitle, theme, art: covers[index],
  sections: ["主歌", "副歌", "橋段"].map((label, i) => ({
    label, options: takes.map(take => [take[0], take[i + 1].split("/")])
  }))
}));

function classicSong(song, index) {
  const labels = ["主歌", "預副歌", "副歌", "第二段", "橋段", "尾副歌"];
  const sections = Object.keys(song.sections).map((key, i) => {
    const options = [["原稿", song.sections[key]]];
    if (song.rewrite[key]) options.push(["改寫", song.rewrite[key]]);
    if (key === "chorus") options.push(["副歌金句", song.hooks]);
    return {label: labels[i], options};
  });
  return {
    title: song.title, subtitle: song.topic, sections,
    theme: song.id.startsWith("en-") ? "English · 經典" : "中文 · 經典",
    art: classicCovers[index % classicCovers.length], keywords: song.keywords
  };
}
featured.unshift(firstDream);
const classics = [...SAMPLES, ...ENGLISH_SAMPLES].map(classicSong);
const promotedTitles = ["Blue Light at Three", "Porch Light on the Line"];
const promoted = promotedTitles.map(title => classics.find(song => song.title === title)).filter(Boolean);
const remainingClassics = classics.filter(song => !promotedTitles.includes(song.title));
featured.splice(2, 0, ...promoted);
const catalog = [...featured, ...remainingClassics];
const fields = ["主歌", "預副歌", "副歌", "第二段", "橋段", "尾副歌", "尾聲"];
const storageKey = "lyrics-studio-v2";
let current = catalog[0];
let previous;
let noticeTimer;

function readSession() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey));
    if (data?.draft && Array.isArray(data.saved)) return data;
  } catch { /* Private browsing can block local storage. */ }
  return {draft: {}, saved: []};
}
const session = readSession();

function notify(text) {
  byId("toast").textContent = text;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => byId("toast").textContent = "", 2100);
}

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(session));
  } catch {
    notify("瀏覽器無法儲存，請先匯出 TXT");
  }
}

function element(tag, text, style) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (style) node.className = style;
  return node;
}

function button(text, action, style) {
  const btn = element("button", text, style);
  btn.onclick = action;
  return btn;
}

function library() {
  const query = byId("search").value.trim().toLowerCase();
  const songs = byId("songs");
  songs.replaceChildren();
  let count = 0;
  for (const song of catalog) {
    const content = song.sections.flatMap(s => s.options.flat(2));
    const words = [song.title, song.theme, song.subtitle, ...(song.keywords || []), ...content];
    if (!words.join(" ").toLowerCase().includes(query)) continue;
    count++;
    const group = featured.includes(song) ? "本期選曲" : "經典詞庫";
    if (songs.lastChild?.dataset.group !== group) songs.append(element("h3", group));
    const btn = button("", () => selectSong(song), "track");
    btn.dataset.group = group;
    btn.setAttribute("aria-pressed", String(song === current));
    const img = new Image();
    img.src = "covers/" + song.art + ".webp";
    img.alt = "";
    img.loading = "lazy";
    const info = element("span", song.title);
    info.append(element("small", featured.includes(song) ? song.theme : song.subtitle));
    btn.append(img, info);
    songs.append(btn);
  }
  if (!count) songs.append(element("p", "沒有相符的詞稿，試試「夏天」或「夜」。"));
  byId("count").textContent = count + " 首";
}

function selectSong(song) {
  current = song;
  byId("cover").style.setProperty("--image", "url('covers/" + song.art + ".webp')");
  byId("cover").classList.toggle("dream", song === firstDream);
  byId("theme").textContent = song.theme;
  byId("title").textContent = song.title;
  byId("subtitle").textContent = song.subtitle;
  byId("fullLyrics").hidden = song !== firstDream;
  byId("takes").replaceChildren();
  for (const section of song.sections) {
    const group = element("section");
    group.append(element("h3", section.label));
    const choices = element("div", "", "choices");
    for (const [i, [style, lines]] of section.options.entries()) {
      const take = element("div", "", "take");
      const head = element("div", "", "row");
      const add = button("＋ 整段", () => insert(section.label, lines.join("\n")));
      add.setAttribute("aria-label", "加入" + style + section.label + "整段");
      head.append(element("b", "ABC"[i] + "　" + style), add);
      take.append(head);
      for (const line of lines) {
        take.append(button(line, () => insert(section.label, line), "line"));
      }
      choices.append(take);
    }
    group.append(choices);
    byId("takes").append(group);
  }
  library();
  for (const [i, btn] of [...byId("mobileSongs").querySelectorAll("button")].entries()) {
    btn.setAttribute("aria-pressed", String(song === featured[i]));
  }
  markPicked();
  document.dispatchEvent(new Event("songchange"));
  if (window.scrollY > 80) byId("cover").scrollIntoView();
}

function insert(label, text) {
  previous = {...session.draft};
  const draft = session.draft;
  if (!draft.name) draft.name = current.title;
  draft[label] = [draft[label], text].filter(Boolean).join("\n");
  updateDraft();
  notify("已加入" + label + " · 可在詞稿中編輯");
}

function updateDraft() {
  byId("name").value = session.draft.name || "";
  for (const label of fields) {
    const area = byId(label);
    area.value = session.draft[label] || "";
    area.parentElement.hidden = !area.value && !["主歌", "副歌", "橋段"].includes(label);
  }
  updateCount();
}

function updateCount() {
  const count = fields.flatMap(label => (session.draft[label] || "").split("\n")).filter(line => line.trim()).length;
  byId("lines").textContent = count + " 行";
  byId("jump").textContent = "詞稿 · " + count + " 行 ↓";
  markPicked();
  byId("undo").disabled = !previous;
  for (const id of ["save", "copy", "download","production"]) byId(id).disabled = !count;
  persist();
}

function markPicked() {
  for (const line of document.querySelectorAll(".line")) {
    const label = line.closest("section").querySelector("h3").textContent;
    line.classList.toggle("picked", (session.draft[label] || "").split("\n").includes(line.textContent));
  }
}

function edit(key, input) {
  input.onfocus = () => { input.original = {...session.draft}; };
  input.oninput = () => {
    previous = input.original;
    session.draft[key] = input.value;
    updateCount();
  };
}

function exportText() {
  const parts = fields.filter(key => session.draft[key]?.trim())
    .map(key => "[" + key + "]\n" + session.draft[key]);
  return [session.draft.name || "未命名", ...parts].join("\n\n");
}

function renderSaved() {
  const container = byId("saved");
  container.replaceChildren();
  if (!session.saved.length) container.textContent = "收藏後可在這台裝置載入不同版本。";
  session.saved.forEach((item, index) => {
    const row = element("div", "", "row");
    const load = button(item.name + " · " + item.time, () => {
      previous = {...session.draft};
      session.draft = {...item.draft};
      updateDraft();
      notify("已載入詞稿");
    });
    const remove = button("移除", () => {
      if (!confirm("移除這個收藏版本？")) return;
      session.saved.splice(index, 1);
      persist();
      renderSaved();
    });
    row.append(load, remove);
    container.append(row);
  });
}

for (const song of featured) {
  byId("mobileSongs").append(button(song.title, () => selectSong(song)));
}
byId("mobileSongs").append(Object.assign(element("a", "全部歌詞 ↓"), {href: "#library"}));
for (const label of fields) {
  const field = element("label", label);
  const area = element("textarea");
  area.id = label;
  area.rows = 5;
  area.placeholder = "從上方選句，或直接寫在這裡";
  edit(label, area);
  field.append(area);
  byId("editors").append(field);
}
edit("name", byId("name"));
byId("clear").onclick = () => {
  previous = {...session.draft};
  session.draft = {};
  updateDraft();
  notify("已開新稿，按復原可取回前稿");
};
byId("undo").onclick = () => {
  session.draft = previous;
  previous = null;
  updateDraft();
};
byId("save").onclick = () => {
  session.saved.unshift({
    name: session.draft.name || "未命名",
    time: new Date().toLocaleString(), draft: {...session.draft}
  });
  notify("已收藏這個版本");
  persist();
  renderSaved();
};
byId("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(exportText());
    notify("已複製詞稿");
  } catch { notify("無法使用剪貼簿，可匯出 TXT"); }
};
function downloadLyrics(name, text) {
  const link = element("a");
  link.download = name + ".txt";
  link.href = URL.createObjectURL(new Blob(["\uFEFF", text], {type: "text/plain;charset=utf-8"}));
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
byId("download").onclick = () => downloadLyrics(session.draft.name || "lyrics", exportText());
byId("fullLyrics").onclick = () => {
  const blocks = firstDream.sections.map(({label, options}) => "[" + label + "]\n" + options[0][1].join("\n"));
  downloadLyrics(firstDream.title, [firstDream.title, firstDream.subtitle, firstDream.theme, ...blocks].join("\n\n"));
};
byId("search").oninput = library;
byId("random").onclick = () => {
  const other = catalog.filter(song => song !== current);
  selectSong(other[Math.floor(Math.random() * other.length)]);
};
function positionJump() {
  byId("jump").hidden = byId("cover").getBoundingClientRect().bottom > 0 ||
    byId("draft").getBoundingClientRect().top < window.innerHeight;
}
window.addEventListener("scroll", positionJump, {passive:true});
window.addEventListener("resize", positionJump);
if (new URLSearchParams(location.search).get("lang") === "en") {
  document.querySelector("nav a:last-child").href = "https://paulstradecraft.com/?lang=en#gaming-world";
}
selectSong(current);
updateDraft();
renderSaved();
