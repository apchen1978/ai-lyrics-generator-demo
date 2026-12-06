import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import assert from "node:assert/strict";

const code = readFileSync("english-samples.js", "utf8") + "\n" + readFileSync("samples.js", "utf8") + `
globalThis.api = { SAMPLES, ENGLISH_SAMPLES, inputLanguage, findEnglishSample, replayOutput };
`;
const api = runInNewContext(code, {});
const { SAMPLES, ENGLISH_SAMPLES, inputLanguage, findEnglishSample, replayOutput } = api;
assert.equal(ENGLISH_SAMPLES.length >= 3, true);
assert.deepEqual(Array.from(SAMPLES, ({ id, title }) => [id, title]), [
  ["sea", "鹽味的下午"], ["love", "還沒說出口"], ["trip", "單人座"], ["gospel", "天亮之前"],
]);
const cjk = /[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/;
for (const song of ENGLISH_SAMPLES) {
  assert.ok(song.id && song.topic && song.title && song.keywords.length);
  for (const key of ["verse1", "pre", "chorus", "verse2", "bridge", "finalChorus"]) assert.ok(song.sections[key]?.length);
  for (const key of ["chorus", "bridge"]) assert.ok(song.rewrite[key]?.length && JSON.stringify(song.rewrite[key]) !== JSON.stringify(song.sections[key]));
  assert.equal(song.critic.rows.length, 5);
  assert.ok(song.critic.advice.length && song.hooks.length === 5);
  assert.equal(cjk.test(JSON.stringify(song)), false);
}
for (const [topic, id] of [["summer beach","en-sea"], ["a quiet crush","en-love"], ["night train","en-trip"]]) {
  const form = { song_topic: topic, language: "中文" };
  assert.equal(inputLanguage(form), "English");
  assert.equal(findEnglishSample(form, 0).id, id);
  const output = replayOutput("generate", form, "", 0);
  for (const op of ["quick", "critic", "rewrite", "hooks"]) assert.equal(cjk.test(replayOutput(op, form, output, 0)), false);
  const rewritten = replayOutput("rewrite", form, output, 0);
  assert.equal(cjk.test(replayOutput("compare", {a:{content:output}, b:{content:rewritten}}, rewritten, 0)), false);
}
assert.equal(inputLanguage({song_topic:"海邊",language:"English"}), "中文");
assert.equal(inputLanguage({song_topic:"",language:"English"}), "English");
assert.equal(findEnglishSample({song_topic:"unmatched"}, 1).id, "en-love");
assert.equal(findEnglishSample({song_topic:"unmatched"}, 2).id, "en-trip");
assert.ok(replayOutput("generate", {song_topic:"海邊",language:"中文"}, "", 0).includes("鹽味的下午"));
console.log("Prepared English songs, operations, selection and Chinese sample identities: PASS");
