import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import assert from "node:assert/strict";

const code = readFileSync("english-samples.js", "utf8") + "\n" + readFileSync("samples.js", "utf8") + `
globalThis.api = { SAMPLES, ENGLISH_SAMPLES, inputLanguage, findSample, findEnglishSample, pickSampleForForm, replayOutput };
`;
const api = runInNewContext(code, {});
const { SAMPLES, ENGLISH_SAMPLES, inputLanguage, findSample, findEnglishSample, pickSampleForForm, replayOutput } = api;

assert.equal(SAMPLES.length, 8);
assert.equal(ENGLISH_SAMPLES.length, 6);

// Existing 4 Chinese + 3 English song identities remain intact in original order
assert.deepEqual(Array.from(SAMPLES.slice(0, 4), ({ id, title }) => [id, title]), [
  ["sea", "鹽味的下午"], ["love", "還沒說出口"], ["trip", "單人座"], ["gospel", "天亮之前"],
]);
assert.deepEqual(Array.from(ENGLISH_SAMPLES.slice(0, 3), ({ id, title }) => [id, title]), [
  ["en-sea", "A Pocket Full of Tide"], ["en-love", "Half a Step Behind"], ["en-trip", "Window Seat for One"],
]);

const cjk = /[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/;
const englishSentence = /[A-Za-z]+(?:\s+[A-Za-z]+){2,}/;
const seenIds = new Set();
const seenTitles = new Set();
const NEW_IDS = new Set(["insomnia", "farewell", "homecooking", "graduation", "en-insomnia", "en-home-train", "en-graduation"]);

for (const song of [...SAMPLES, ...ENGLISH_SAMPLES]) {
  assert.ok(song.id && song.topic && song.title && Array.isArray(song.keywords) && song.keywords.length > 0);
  assert.equal(seenIds.has(song.id), false, `duplicate id: ${song.id}`);
  assert.equal(seenTitles.has(song.title), false, `duplicate title: ${song.title}`);
  seenIds.add(song.id);
  seenTitles.add(song.title);

  if (NEW_IDS.has(song.id)) {
    assert.ok(song.keywords.length >= 8 && song.keywords.length <= 12, `keyword count for ${song.id}: ${song.keywords.length}`);
  }

  for (const key of ["verse1", "pre", "chorus", "verse2", "bridge", "finalChorus"]) {
    assert.ok(Array.isArray(song.sections[key]) && song.sections[key].length > 0, `missing section ${key} in ${song.id}`);
  }
  for (const key of ["chorus", "bridge"]) {
    assert.ok(song.rewrite[key]?.length && JSON.stringify(song.rewrite[key]) !== JSON.stringify(song.sections[key]), `rewrite.${key} unchanged in ${song.id}`);
  }
  assert.equal(song.critic.rows.length, 5, `critic rows count in ${song.id}`);
  assert.ok(song.critic.score >= 70 && song.critic.score <= 88, `critic score out of range in ${song.id}: ${song.critic.score}`);
  const rowSum = song.critic.rows.reduce((sum, [, pts]) => sum + Number(String(pts).split("/")[0].trim()), 0);
  assert.equal(rowSum, song.critic.score, `critic row sum (${rowSum}) != score (${song.critic.score}) in ${song.id}`);
  assert.ok(song.critic.advice.length >= 3 && song.hooks.length === 5, `advice/hooks check failed in ${song.id}`);

  if (song.id.startsWith("en-")) {
    assert.equal(cjk.test(JSON.stringify(song)), false, `CJK leaked into English song ${song.id}`);
  } else {
    const lyricBlob = JSON.stringify({ title: song.title, sections: song.sections, rewrite: song.rewrite, critic: song.critic, hooks: song.hooks });
    assert.equal(englishSentence.test(lyricBlob), false, `English sentence leaked into Chinese song ${song.id}`);
  }
}

// Scores across the 7 new songs should not all be identical
const newScores = new Set([...SAMPLES, ...ENGLISH_SAMPLES].filter((s) => NEW_IDS.has(s.id)).map((s) => s.critic.score));
assert.ok(newScores.size >= 5, `expected varied scores across new songs, got ${[...newScores]}`);

// Existing 7 songs keep their exact original selection results
const existingChineseChecks = [
  ["夏天的海邊", "sea"],
  ["海邊", "sea"],
  ["還沒說出口的喜歡", "love"],
  ["一個人的旅行", "trip"],
  ["天亮之前（福音抒情）", "gospel"],
  ["福音", "gospel"],
];
for (const [topic, id] of existingChineseChecks) {
  assert.equal(findSample(topic, 0).id, id, `existing ZH topic "${topic}" changed`);
  const out = replayOutput("generate", { song_topic: topic, language: "中文" }, "", 0);
  const expectedTitle = SAMPLES.find((s) => s.id === id).title;
  assert.ok(out.includes(expectedTitle), `existing ZH replay mismatch for "${topic}"`);
}

const existingEnglishChecks = [
  ["summer beach", "en-sea"],
  ["Summer by the sea", "en-sea"],
  ["a quiet crush", "en-love"],
  ["night train", "en-trip"],
  ["A solo night train", "en-trip"],
];
for (const [topic, id] of existingEnglishChecks) {
  const form = { song_topic: topic, language: "中文" };
  assert.equal(inputLanguage(form), "English");
  assert.equal(findEnglishSample(form, 0).id, id, `existing EN topic "${topic}" changed`);
}

// New 4 Chinese + 3 English songs hit by topic and keywords, and all 5 operations match language
const newChineseChecks = [
  ["失眠的深夜", "insomnia"],
  ["凌晨睡不著看手機", "insomnia"],
  ["月台上的再見", "farewell"],
  ["列車離別道別", "farewell"],
  ["家裡的飯菜香", "homecooking"],
  ["想家媽媽的晚餐", "homecooking"],
  ["畢業前的最後一個夏天", "graduation"],
  ["教室友情黑板操場", "graduation"],
];
for (const [topic, id] of newChineseChecks) {
  const form = { song_topic: topic, language: "中文" };
  const picked = pickSampleForForm(form, 0);
  assert.equal(picked.matched, true, `expected match for "${topic}"`);
  assert.equal(picked.sample.id, id, `expected "${topic}" -> ${id}, got ${picked.sample.id}`);
  const out = replayOutput("generate", form, "", 0);
  const expectedTitle = SAMPLES.find((s) => s.id === id).title;
  assert.ok(out.includes(expectedTitle), `missing title ${expectedTitle} for "${topic}"`);
  for (const op of ["quick", "critic", "rewrite", "hooks"]) {
    const res = replayOutput(op, form, out, 0);
    assert.ok(res.includes(expectedTitle), `${op} lost song identity for ${id}`);
  }
  const rewritten = replayOutput("rewrite", form, out, 0);
  const cmp = replayOutput("compare", { a: { label: "v1", content: out }, b: { label: "v2", content: rewritten } }, rewritten, 0);
  assert.ok(cmp.includes("A/B 比較"), `compare output invalid for ${id}`);
}

const newEnglishChecks = [
  ["A sleepless night in the city", "en-insomnia"],
  ["midnight insomnia awake by the window", "en-insomnia"],
  ["The last train home", "en-home-train"],
  ["homebound commute porch kitchen dinner", "en-home-train"],
  ["Graduation summer", "en-graduation"],
  ["school classroom friends yearbook moving on", "en-graduation"],
];
for (const [topic, id] of newEnglishChecks) {
  const form = { song_topic: topic, language: "中文" };
  assert.equal(inputLanguage(form), "English");
  const picked = pickSampleForForm(form, 0);
  assert.equal(picked.matched, true, `expected match for "${topic}"`);
  assert.equal(picked.sample.id, id, `expected "${topic}" -> ${id}, got ${picked.sample.id}`);
  const output = replayOutput("generate", form, "", 0);
  const expectedTitle = ENGLISH_SAMPLES.find((s) => s.id === id).title;
  assert.ok(output.includes(expectedTitle), `missing title ${expectedTitle} for "${topic}"`);
  assert.equal(cjk.test(output), false);
  for (const op of ["quick", "critic", "rewrite", "hooks"]) {
    const res = replayOutput(op, form, output, 0);
    assert.equal(cjk.test(res), false, `CJK leaked in ${op} for ${id}`);
    assert.ok(res.includes(expectedTitle), `${op} lost song identity for ${id}`);
  }
  const rewritten = replayOutput("rewrite", form, output, 0);
  const cmp = replayOutput("compare", { a: { content: output }, b: { content: rewritten } }, rewritten, 0);
  assert.equal(cjk.test(cmp), false, `CJK leaked in compare for ${id}`);
  assert.ok(cmp.includes("A/B comparison"));
}

// Language detection and unmatched fallback rotation
assert.equal(inputLanguage({ song_topic: "海邊", language: "English" }), "中文");
assert.equal(inputLanguage({ song_topic: "", language: "English" }), "English");
const unmatchedEn = pickSampleForForm({ song_topic: "unmatched xyz", language: "English" }, 1);
assert.equal(unmatchedEn.matched, false);
assert.equal(unmatchedEn.sample.id, "en-love");
assert.equal(findEnglishSample({ song_topic: "unmatched" }, 2).id, "en-trip");
const unmatchedZh = pickSampleForForm({ song_topic: "無關主題測試", language: "中文" }, 0);
assert.equal(unmatchedZh.matched, false);
assert.equal(unmatchedZh.sample.id, "sea");

console.log("Prepared songs (8 ZH + 6 EN), all 5 operations, selection & fallback checks: PASS");
