/* Prepared demo songs for replay mode.
 * Used only when the live generation call fails. Every output built from this
 * file is labelled as prepared demo content, not live generation. */
"use strict";

const SAMPLE_BANNER = "【示範內容 · 預先寫好，非即時生成】";

const SAMPLES = [
  {
    id: "sea",
    keywords: ["海", "夏", "浪", "沙", "沙灘", "八月", "beach", "sea", "summer"],
    topic: "夏天的海邊",
    title: "鹽味的下午",
    sections: {
      verse1: [
        "涼鞋踩進退潮的浪",
        "沙子收走昨天的模樣",
        "冰汽水在掌心冒著汗",
        "風把帽沿吹得發亮",
      ],
      pre: ["太陽慢慢往海裡坐", "我們誰都沒開口說"],
      chorus: [
        "鹽味的下午，浪一遍一遍",
        "把夏天寫在我的指尖",
        "就算明天又回到人間",
        "今天先讓我留在海邊",
      ],
      verse2: [
        "遠遠的帆是一小片白",
        "像誰沒寫完的期待",
        "貝殼貼近耳朵聽一聽",
        "原來整個八月都在",
      ],
      bridge: ["潮水總會退，夕陽總會沉", "但這一刻剛剛好，最真"],
      finalChorus: [
        "鹽味的下午，浪一遍一遍",
        "把夏天裝進口袋裡面",
        "哪天再聽見潮聲出現",
        "我就知道，我來過這邊",
      ],
    },
    rewrite: {
      chorus: [
        "鹽味的下午，浪一遍一遍",
        "把夏天寫在我的指尖",
        "回到人海的那一天",
        "我還會聽見潮聲在耳邊",
      ],
      bridge: ["潮水會退，夕陽會沉", "這一刻不多不少，剛好最真"],
    },
    critic: {
      score: 80,
      rows: [
        ["主題貼合", "16 / 20", "海邊的畫面清楚，主題沒有跑掉。"],
        ["意象", "16 / 20", "「貝殼裡住著整個八月」很好；「帆像沒寫完的期待」有畫面。"],
        ["押韻與節奏", "16 / 20", "副歌用 -ian 韻（遍／尖／間／邊），第一段用 -ang 韻，句子長短接近，好唱。"],
        ["副歌記憶點", "16 / 20", "「鹽味的下午」好記；副歌第三句可以再具體一點。"],
        ["情感層次", "16 / 20", "從放鬆走到不捨，橋段的收尾自然。"],
      ],
      advice: [
        "副歌第三句可以換成一個更具體的畫面，讓人帶得走。",
        "橋段結尾可以多留一點餘味，不必把話說滿。",
        "第二段第三句可以加一個動作，節奏會更立體。",
      ],
    },
    hooks: [
      "鹽味的下午，浪一遍一遍",
      "把夏天寫在指尖",
      "貝殼裡住著整個八月",
      "今天先讓我留在海邊",
      "做一天海邊的人",
    ],
  },
  {
    id: "love",
    keywords: ["愛", "喜歡", "戀", "心動", "告白", "暗戀", "love", "crush"],
    topic: "還沒說出口的喜歡",
    title: "還沒說出口",
    sections: {
      verse1: [
        "你在對面低頭攪咖啡",
        "我把心事攪成一杯",
        "窗外的雨敲得很輕",
        "我假裝專心，看你睫毛輕垂",
      ],
      pre: ["再靠近一點點", "心事就要被看見"],
      chorus: [
        "還沒說出口的喜歡，變成一句好巧",
        "你笑一笑，我的世界就顛倒",
        "把心意折成紙飛機，不管飛得多高",
        "只想降落在你的懷抱",
      ],
      verse2: [
        "回家的路上，我們隔著半步",
        "影子卻偷偷牽在一起",
        "你說今晚的月亮很圓",
        "我點頭，眼睛卻只看著你",
      ],
      bridge: ["如果有一天我終於說出口", "你會不會剛好，也在等我開口"],
      finalChorus: [
        "終於說出口的喜歡，不再是一句好巧",
        "你笑一笑，我的世界剛剛好",
        "紙飛機終於找到目標",
        "原來它要降落的地方，是你的懷抱",
      ],
    },
    rewrite: {
      chorus: [
        "還沒說出口的喜歡，變成一句好巧",
        "你笑一笑，我的世界就顛倒",
        "把心意折成紙飛機，不管飛得多高",
        "只要降落在你身邊，就很好",
      ],
      bridge: ["如果有一天我終於說出口", "但願你也剛好，在等我開口"],
    },
    critic: {
      score: 84,
      rows: [
        ["主題貼合", "18 / 20", "「說不出口」貫穿全曲，情緒集中。"],
        ["意象", "17 / 20", "咖啡杯底、紙飛機、半步的距離，都很貼近日常。"],
        ["押韻與節奏", "16 / 20", "副歌用 -ao 韻（巧／倒／高／抱），收得整齊；主歌用 -ei 韻。"],
        ["副歌記憶點", "16 / 20", "「變成一句好巧」是記憶點；第一句偏長，換氣處要留意。"],
        ["情感層次", "17 / 20", "最後一次副歌把「還沒」換成「終於」，前後呼應。"],
      ],
      advice: [
        "副歌第一句在逗號處斷句，換氣會比較自然。",
        "第二段「月亮好圓」的對話很自然，可以保留。",
        "橋段可以更簡短，讓最後一次副歌的情緒更直接。",
      ],
    },
    hooks: [
      "還沒說出口的喜歡，變成一句好巧",
      "你笑一笑，我的世界就顛倒",
      "把心意折成一架紙飛機",
      "影子偷偷牽在一起",
      "眼睛卻只看著你",
    ],
  },
  {
    id: "trip",
    keywords: ["旅", "一個人", "一个人", "獨", "遠方", "火車", "車站", "背包", "trip", "travel", "solo"],
    topic: "一個人的旅行",
    title: "單人座",
    sections: {
      verse1: [
        "背包不重，剛好裝下自己",
        "車票一張，靠窗的位置",
        "陌生的城市從窗外退離",
        "我學會和安靜，做伴也做知己",
      ],
      pre: ["沒有人問我要去哪裡", "這樣剛剛好，不必解釋"],
      chorus: [
        "一個人走，也不算孤單",
        "月台的風，替我說早安",
        "地圖上沒有的小巷，是我偷來的浪漫",
        "一個人走，走進風景，也走進心坎",
      ],
      verse2: [
        "咖啡館的角落，寫張明信片",
        "寄給三天後的我，也寄給昨天",
        "老闆娘多送了一塊餅乾",
        "她說旅人，慢慢吃，不用趕",
      ],
      bridge: ["原來遠方不是為了逃離", "是為了靠近，那個被我忽略的自己"],
      finalChorus: [
        "一個人走，也不算孤單",
        "回程的風，替我說晚安",
        "口袋裡多了一張，泛黃的車站",
        "一個人走，走回了自己的心坎",
      ],
    },
    rewrite: {
      chorus: [
        "一個人走，也不算孤單",
        "月台的風，替我說早安",
        "沒有人知道的小巷，是我偷來的浪漫",
        "我一個人走，也一步一步走進心坎",
      ],
      bridge: ["遠方原來不是逃離", "是為了走近，那個被我忽略的自己"],
    },
    critic: {
      score: 82,
      rows: [
        ["主題貼合", "17 / 20", "單人座、一張車票，主題的畫面很具體。"],
        ["意象", "17 / 20", "「和安靜做伴也做知己」是全曲最好的一句。"],
        ["押韻與節奏", "16 / 20", "主歌用 -i 韻（己／置／離／己），副歌與第二段用 -an 韻，前後統一。"],
        ["副歌記憶點", "15 / 20", "「一個人走，也不算孤單」好記；第三句偏長，要留意換氣。"],
        ["情感層次", "17 / 20", "從安靜、自在到回到自己，情緒有推進。"],
      ],
      advice: [
        "副歌第三句可以縮短，讓換氣更自然。",
        "第二段的老闆娘對話很有溫度，可以再多一點細節。",
        "橋段可以更簡練，重點放在「靠近自己」這一個意思。",
      ],
    },
    hooks: [
      "一個人走，也不算孤單",
      "和安靜做伴，也做知己",
      "靠窗的單人座",
      "寄給三天後的我",
      "旅人，慢慢吃，不用趕",
    ],
  },
  {
    id: "gospel",
    keywords: ["福音", "禱告", "恩典", "信仰", "敬拜", "讚美", "感恩", "盼望", "上帝", "教會", "gospel", "grace", "worship", "faith"],
    topic: "天亮之前（福音抒情）",
    title: "天亮之前",
    sections: {
      verse1: [
        "夜很長，我說不出一句禱告",
        "眼淚落下，天地都變得微小",
        "可是你的手，在黑暗中將我抱牢",
        "我聽見你說：我在，你不用逃",
      ],
      pre: ["我不必堅強，不必都明瞭", "只要再靠近，再靠近一秒"],
      chorus: [
        "你的恩典，足夠我走過每個等待",
        "你的信實，比黎明來得更快",
        "我舉起雙手，把全部交給愛",
        "只因為天亮之前，你一直都在",
      ],
      verse2: [
        "曾經我問過，為什麼是我",
        "山高路遠，我走得好落魄",
        "今天回頭，才看見腳步的輪廓",
        "每一步，你都替我預備得好多",
      ],
      bridge: [
        "（領）我曾經跌倒　（眾）你扶我起來",
        "（領）我曾經害怕　（眾）你說你在",
        "（領）我曾經沉默　（眾）你都聽得明白",
      ],
      finalChorus: [
        "你的恩典，足夠我走過每個等待",
        "你的信實，比黎明來得更快",
        "我要唱，我要唱，用盡一生說愛",
        "因為天亮之前，你一直都在，你一直都在",
      ],
    },
    rewrite: {
      chorus: [
        "你的恩典，足夠我走過每個等待",
        "你的信實，比黎明來得更快",
        "我舉起雙手，把一切都交給愛",
        "天亮之前，你一直都在",
      ],
      bridge: [
        "（領）我跌倒的時候　（眾）你扶我起來",
        "（領）我害怕的時候　（眾）你說你在",
        "（領）我沉默的時候　（眾）你都聽得明白",
      ],
    },
    critic: {
      score: 86,
      rows: [
        ["主題貼合", "18 / 20", "從黑夜、軟弱到被扶持，福音抒情的情緒線很清楚。"],
        ["意象", "17 / 20", "「信實比黎明來得更快」是全曲最有力的一句。"],
        ["押韻與節奏", "17 / 20", "主歌用 -ao 韻（告／小／牢／逃），副歌用 -ai 韻（待／快／愛／在），橋段回應句也押 -ai。"],
        ["副歌記憶點", "17 / 20", "「天亮之前，你一直都在」簡單、可以反覆唱，最後一次副歌疊唱後更有力。"],
        ["情感層次", "17 / 20", "從低聲的禱告走到高聲的讚美，層次有推進。"],
      ],
      advice: [
        "最後一次副歌可以加入和聲或升 Key，讓情緒推到最高。",
        "橋段的「領／眾」回應可以更口語，讓會眾更容易跟著唱。",
        "第二段的結尾可以多一個具體的畫面。",
      ],
    },
    hooks: [
      "天亮之前，你一直都在",
      "你的信實，比黎明來得更快",
      "我舉起雙手，把全部交給愛",
      "足夠我走過每個等待",
      "你說我在，你不用逃",
    ],
  },
];

const SECTION_LABELS = [
  ["verse1", "Verse 1"],
  ["pre", "Pre-Chorus"],
  ["chorus", "Chorus"],
  ["verse2", "Verse 2"],
  ["chorus", "Chorus"],
  ["bridge", "Bridge"],
  ["finalChorus", "Final Chorus"],
];

function renderSong(sample, sections, withTitle) {
  const blocks = SECTION_LABELS.map(([key, label]) => `[${label}]\n${sections[key].join("\n")}`);
  return (withTitle ? `《${sample.title}》\n\n` : "") + blocks.join("\n\n");
}

function sampleSections(sample, rewritten) {
  return rewritten ? { ...sample.sections, ...sample.rewrite } : sample.sections;
}

function findSample(topic, fallbackIndex) {
  const text = String(topic || "").toLowerCase();
  const hit = SAMPLES.find((s) => s.keywords.some((k) => text.includes(k.toLowerCase())));
  return hit || SAMPLES[fallbackIndex % SAMPLES.length];
}

/* Identify which prepared song a piece of lyrics came from (so critic/rewrite/hooks stay in step). */
function identifySample(lyrics) {
  const text = String(lyrics || "");
  return [...SAMPLES, ...ENGLISH_SAMPLES].find((s) => text.includes(s.title)) || null;
}

function inputLanguage(form) {
  const text = [form.song_topic, form.emotion, form.genre].filter(Boolean).join(" ");
  const latin = (text.match(/[A-Za-z]/g) || []).length;
  const cjk = (text.match(/[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/g) || []).length;
  if (latin || cjk) return latin > cjk ? "English" : "中文";
  return form.language === "English" ? "English" : "中文";
}

function findEnglishSample(form, fallbackIndex) {
  const text = [form.song_topic, form.emotion, form.genre].filter(Boolean).join(" ").toLowerCase();
  const words = text.match(/[a-z]+/g) || [];
  return ENGLISH_SAMPLES.find((s) => s.keywords.some((k) => words.includes(k))) ||
    ENGLISH_SAMPLES[fallbackIndex % ENGLISH_SAMPLES.length];
}

function englishReplay(op, form, sample) {
  const banner = "[Prepared demo · not live generation]";
  const title = `"${sample.title}"`;
  if (op === "generate") return `${banner}\n\n${title}\n\n${renderSong(sample, sample.sections, false)}`;
  if (op === "quick") return `${banner}\n\n${title}\n\n[Verse 1]\n${sample.sections.verse1.join("\n")}\n\n[Chorus]\n${sample.sections.chorus.join("\n")}`;
  if (op === "critic") return `${banner}\n\n${title} — Critique and score\n\nTotal: ${sample.critic.score} / 100\n\n${sample.critic.rows.map(([name, score, note]) => `• ${name}  ${score}  ${note}`).join("\n")}\n\nSuggestions\n${sample.critic.advice.map((a, i) => `${i + 1}. ${a}`).join("\n")}`;
  if (op === "rewrite") return `${banner}\n\n${title} (Rewritten)\n\n${renderSong(sample, sampleSections(sample, true), false)}\n\nPrepared rewrite: the chorus and bridge are revised.`;
  if (op === "hooks") return `${banner}\n\n${title} — 5 Chorus Hooks\n\n${sample.hooks.map((h, i) => `${i + 1}. ${h}`).join("\n")}`;
  if (op === "compare") {
    if (/[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/.test(`${form.a?.content || ""}${form.b?.content || ""}`)) {
      return `${banner}\n\nA/B comparison requires two English versions. Select two English versions to compare.`;
    }
    const lines = (v) => String(v || "").split("\n").map((l) => l.trim()).filter((l) => l && l !== banner);
    const a = lines(form.a?.content), b = lines(form.b?.content);
    const only = (x, y) => [...new Set(x.filter((l) => !y.includes(l)))];
    const format = (arr) => arr.length ? arr.map((l) => `  ${l}`).join("\n") : "  (None)";
    return `${banner}\n\nA/B comparison (prepared demo, line by line)\n\nA: ${a.length} lines\nB: ${b.length} lines\n\nOnly in A\n${format(only(a, b))}\n\nOnly in B\n${format(only(b, a))}`;
  }
  return null;
}

function replayOutput(op, form, currentOutput, counter) {
  const current = identifySample(currentOutput);
  const versionSample = op === "compare" ? identifySample(form.b?.content) || identifySample(form.a?.content) : null;
  const language = op === "compare" ? (versionSample?.id.startsWith("en-") ? "English" : "中文") : inputLanguage(form);
  const sample = (current && current.id.startsWith("en-") === (language === "English") && (language === "中文" || (op !== "generate" && op !== "quick")) ? current : null) ||
    (language === "English" ? findEnglishSample(form, counter) : findSample(form.song_topic, counter));
  if (language === "English") return englishReplay(op, form, sample);

  if (op === "generate" || op === "quick") {
    if (op === "quick") {
      const s = sample.sections;
      const quick = `《${sample.title}》\n\n[Verse 1]\n${s.verse1.join("\n")}\n\n[Chorus]\n${s.chorus.join("\n")}`;
      return `${SAMPLE_BANNER}\n\n${quick}`;
    }
    return `${SAMPLE_BANNER}\n\n${renderSong(sample, sample.sections, true)}`;
  }

  if (op === "critic") {
    const c = sample.critic;
    const rows = c.rows.map(([name, score, note]) => `・${name}　${score}　${note}`).join("\n");
    const advice = c.advice.map((a, i) => `${i + 1}. ${a}`).join("\n");
    return `${SAMPLE_BANNER}\n\n《${sample.title}》批評＋評分\n\n總分：${c.score} / 100\n\n${rows}\n\n改進建議\n${advice}`;
  }

  if (op === "rewrite") {
    const title = `《${sample.title}》（重寫版）`;
    return `${SAMPLE_BANNER}\n\n${title}\n\n${renderSong(sample, sampleSections(sample, true), false)}\n\n（示範：重寫方向以預先寫好的版本呈現，改動在副歌與橋段。）`;
  }

  if (op === "hooks") {
    return `${SAMPLE_BANNER}\n\n《${sample.title}》5 個 Chorus Hooks\n\n${sample.hooks.map((h, i) => `${i + 1}. ${h}`).join("\n")}`;
  }

  if (op === "compare") {
    const a = String(form.a?.content || "").split("\n").map((l) => l.trim()).filter(Boolean);
    const b = String(form.b?.content || "").split("\n").map((l) => l.trim()).filter(Boolean);
    const inA = new Set(a);
    const inB = new Set(b);
    const onlyA = [...new Set(a.filter((l) => !inB.has(l) && !l.startsWith(SAMPLE_BANNER)))];
    const onlyB = [...new Set(b.filter((l) => !inA.has(l) && !l.startsWith(SAMPLE_BANNER)))];
    const lines = (arr) => (arr.length ? arr.map((l) => `　${l}`).join("\n") : "　（沒有）");
    return `${SAMPLE_BANNER}\n\nA/B 比較（示範，逐行對照）\n\n${form.a?.label}：${a.length} 行\n${form.b?.label}：${b.length} 行\n\n只在 ${form.a?.label}\n${lines(onlyA)}\n\n只在 ${form.b?.label}\n${lines(onlyB)}`;
  }

  return null;
}
