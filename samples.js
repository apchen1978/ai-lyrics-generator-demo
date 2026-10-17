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
        "涼鞋踩進退潮的線",
        "沙子把昨天的腳印收走了",
        "冰汽水在掌心冒著汗",
        "風把帽沿吹成一首歌",
      ],
      pre: ["太陽慢慢往海裡坐", "我們誰也沒有說話"],
      chorus: [
        "鹽味的下午，浪一遍又一遍",
        "把夏天寫在我的手臂",
        "就算明天要回到人海",
        "今天先讓我做海邊的人",
      ],
      verse2: [
        "遠遠的帆是一小片白",
        "你笑著說像誰沒寫完的信",
        "貝殼貼近耳朵聽一聽",
        "裡面住著整個八月",
      ],
      bridge: ["潮水總會退，夕陽總會沉", "可是這一刻，剛剛好，不多也不少"],
      finalChorus: [
        "鹽味的下午，浪一遍又一遍",
        "把夏天留在我的口袋",
        "等到有一天聽見海聲",
        "我就知道，我來過這裡",
      ],
    },
    rewrite: {
      chorus: [
        "鹽味的下午，浪一遍又一遍",
        "把夏天寫在我的手臂",
        "回到人海的那一天，我會再聽見",
        "此刻的潮聲，替我記得這片海",
      ],
      bridge: ["潮水會退，夕陽會沉", "可是這一刻不多也不少，剛好是夏天的樣子"],
    },
    critic: {
      score: 78,
      rows: [
        ["主題貼合", "16 / 20", "海邊的畫面清楚，主題沒有跑掉。"],
        ["意象", "16 / 20", "「貝殼裡住著整個八月」很好；「帆像沒寫完的信」有畫面。"],
        ["押韻與節奏", "14 / 20", "第一段句長不一，唱起來前後有點不穩。"],
        ["副歌記憶點", "15 / 20", "「鹽味的下午」好記，但副歌後兩句比較平。"],
        ["情感層次", "17 / 20", "從放鬆走到不捨，橋段的收尾自然。"],
      ],
      advice: [
        "副歌最後兩句可以更具體，讓人帶得走一個畫面。",
        "第一段第二句偏長，可以縮短，讓節奏更平均。",
        "橋段結尾可以再留一點餘味，不必把話說滿。",
      ],
    },
    hooks: [
      "鹽味的下午，我什麼都不想說",
      "把夏天寫在手臂上",
      "貝殼裡住著整個八月",
      "做一天海邊的人",
      "浪一遍又一遍，帶走昨天",
    ],
  },
  {
    id: "love",
    keywords: ["愛", "喜歡", "戀", "心動", "告白", "暗戀", "love", "crush"],
    topic: "還沒說出口的喜歡",
    title: "還沒說出口",
    sections: {
      verse1: [
        "你在對面低頭攪著咖啡",
        "我把想說的話，攪進了杯底",
        "雨打在窗上像誰在敲門",
        "我假裝專心，看你的睫毛",
      ],
      pre: ["再靠近一點點", "就要藏不住了"],
      chorus: [
        "還沒說出口的喜歡，卡在喉嚨變成一句好巧",
        "你笑一下，我整個世界都往你那邊傾斜",
        "還沒說出口的喜歡，我把它折成紙飛機",
        "不知道要飛向哪裡，只知道降落在你身邊就好",
      ],
      verse2: [
        "回家的路上我們隔著半步",
        "影子卻偷偷牽在一起",
        "你說今晚月亮好圓",
        "我說對啊，眼睛卻沒有看月亮",
      ],
      bridge: ["如果有一天我終於開口", "你會不會也剛好，正想對我說"],
      finalChorus: [
        "終於說出口的喜歡，不再是一句好巧",
        "你笑一下，我整個世界剛好站在你這邊",
        "終於說出口的喜歡，紙飛機找到了方向",
        "原來它一直想降落的地方，就是你身邊",
      ],
    },
    rewrite: {
      chorus: [
        "還沒說出口的喜歡，卡在喉嚨變成一句好巧",
        "你笑一下，我整個世界都往你那邊傾斜",
        "把喜歡折成紙飛機，不知道要飛向哪裡",
        "只知道降落在你身邊，就是我的答案",
      ],
      bridge: ["如果有一天我終於開口", "但願你，也剛好正想對我說"],
    },
    critic: {
      score: 84,
      rows: [
        ["主題貼合", "18 / 20", "「說不出口」貫穿全曲，情緒集中。"],
        ["意象", "17 / 20", "咖啡杯底、紙飛機、半步的距離，都很貼近日常。"],
        ["押韻與節奏", "15 / 20", "副歌句子偏長，換氣的地方要留意。"],
        ["副歌記憶點", "16 / 20", "「卡在喉嚨變成一句好巧」是記憶點；後半句可以再短一些。"],
        ["情感層次", "18 / 20", "最後一次副歌把「還沒」換成「終於」，前後呼應。"],
      ],
      advice: [
        "副歌每行拆成兩小句，會比較好唱。",
        "第二段「月亮好圓」的對話很自然，可以保留。",
        "橋段可以更簡短，讓最後一次副歌的情緒更直接。",
      ],
    },
    hooks: [
      "還沒說出口的喜歡，變成一句好巧",
      "你笑一下，我整個世界都往你那邊傾斜",
      "把喜歡折成一架紙飛機",
      "影子偷偷牽在一起",
      "眼睛沒有看月亮",
    ],
  },
  {
    id: "trip",
    keywords: ["旅", "一個人", "一个人", "獨", "遠方", "火車", "車站", "背包", "trip", "travel", "solo"],
    topic: "一個人的旅行",
    title: "單人座",
    sections: {
      verse1: [
        "背包不重，剛好裝下我自己",
        "車票只有一張，窗邊的單人座",
        "陌生的城市在玻璃上流過",
        "我學會把安靜，當成同行的人",
      ],
      pre: ["沒有人問我要去哪裡", "這樣，也很好"],
      chorus: [
        "一個人走，也不算孤單",
        "月台的風，替我說了早安",
        "地圖上沒有的小巷，是我偷來的浪漫",
        "一個人走，把自己慢慢走回來",
      ],
      verse2: [
        "咖啡館的角落寫下明信片",
        "寄給三天後的自己",
        "老闆娘多送了一塊餅乾",
        "說旅人，慢慢吃，不趕",
      ],
      bridge: ["原來遠方不是為了逃離", "是為了更靠近，那個一直被我忽略的自己"],
      finalChorus: [
        "一個人走，也不算孤單",
        "回程的風，替我說了晚安",
        "口袋裡多了一張泛黃的地圖",
        "一個人走，我終於回到了自己",
      ],
    },
    rewrite: {
      chorus: [
        "一個人走，也不算孤單",
        "月台的風，替我說了早安",
        "沒有人知道的小巷，是我偷來的浪漫",
        "我一個人走，一步一步走回自己",
      ],
      bridge: ["遠方原來不是逃離", "是為了走近那個一直被我忽略的自己"],
    },
    critic: {
      score: 81,
      rows: [
        ["主題貼合", "17 / 20", "單人座、一張車票，主題的畫面很具體。"],
        ["意象", "17 / 20", "「把安靜當成同行的人」是全曲最好的一句。"],
        ["押韻與節奏", "14 / 20", "節奏平穩，但副歌第三行偏長。"],
        ["副歌記憶點", "15 / 20", "「一個人走，也不算孤單」好記，但開頭稍微平淡。"],
        ["情感層次", "18 / 20", "從安靜、自在到回到自己，情緒有推進。"],
      ],
      advice: [
        "副歌第三行可以縮短，讓換氣更自然。",
        "第二段的老闆娘對話很有溫度，可以再多一點細節。",
        "橋段可以更簡練，把重點放在「靠近自己」這一個意思。",
      ],
    },
    hooks: [
      "一個人走，也不算孤單",
      "把安靜，當成同行的人",
      "窗邊的單人座",
      "寄給三天後的自己",
      "旅人，慢慢吃，不趕",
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
        "眼淚落下，連名字都模糊了",
        "可是你的手，在黑暗裡沒有放開",
        "我聽見，你輕輕說：我在",
      ],
      pre: ["我不必堅強，不必明白", "只要再靠近一點"],
      chorus: [
        "你的恩典，足夠我走過每一個夜",
        "你的信實，比黎明來得更早",
        "我舉起雙手，不為了什麼",
        "只因為我知道，天亮之前，你一直都在",
      ],
      verse2: [
        "曾經我問過，為什麼是我",
        "路上的山，高過我的力氣",
        "今天我回頭，才看見",
        "每一步，都有人替我預備",
      ],
      bridge: [
        "（領）我曾經跌倒　（眾）你扶我起來",
        "（領）我曾經懼怕　（眾）你說不要怕",
        "（領）我曾經沉默　（眾）你仍然聽見",
      ],
      finalChorus: [
        "你的恩典，足夠我走過每一個夜",
        "你的信實，比黎明來得更早",
        "我要唱，我要唱，用盡一生去唱",
        "因為天亮之前，你一直都在，你一直都在",
      ],
    },
    rewrite: {
      chorus: [
        "你的恩典，足夠我走過每一個夜",
        "你的信實，比黎明來得更早",
        "我舉起雙手，不問為什麼",
        "天亮之前，你一直都在",
      ],
      bridge: [
        "（領）我跌倒的時候　（眾）你扶我起來",
        "（領）我害怕的時候　（眾）你說不要怕",
        "（領）我沉默的時候　（眾）你仍然聽見",
      ],
    },
    critic: {
      score: 86,
      rows: [
        ["主題貼合", "18 / 20", "從黑夜、軟弱到被扶持，福音抒情的情緒線很清楚。"],
        ["意象", "17 / 20", "「信實比黎明來得更早」是全曲最有力的一句。"],
        ["押韻與節奏", "16 / 20", "副歌每行長度接近，適合大合唱；橋段的領唱與回應形式很自然。"],
        ["副歌記憶點", "18 / 20", "「天亮之前，你一直都在」簡單、可以反覆唱，最後一次副歌疊唱後更有力。"],
        ["情感層次", "17 / 20", "從低聲的禱告走到高聲的讚美，層次有推進。"],
      ],
      advice: [
        "最後一次副歌可以加入和聲或升 Key，讓情緒推到最高。",
        "橋段的「領／眾」回應可以更口語，讓會眾更容易跟著唱。",
        "第二段的結尾比較平，可以多一個具體的畫面。",
      ],
    },
    hooks: [
      "天亮之前，你一直都在",
      "你的信實，比黎明來得更早",
      "我舉起雙手，不為了什麼",
      "足夠我走過每一個夜",
      "你說不要怕，我就不怕",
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
  return SAMPLES.find((s) => text.includes(s.title)) || null;
}

function replayOutput(op, form, currentOutput, counter) {
  const current = identifySample(currentOutput);
  const sample = current || findSample(form.song_topic, counter);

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
