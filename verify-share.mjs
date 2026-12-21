import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

const script = readFileSync('share.js', 'utf8');
const markup = readFileSync('index.html','utf8');
assert.match(markup, /<header>[\s\S]*?type="button" id="shareStudio"[\s\S]*?<\/header>/);
assert.match(markup, /studio.js\?v=3[\s\S]*share.js/);
const canonical = 'https://apchen1978.github.io/ai-lyrics-generator-demo/';
for (const [mode, search, expected] of [
  ['native', '?lang=en&key=not-allowed&draft=private', [['share',canonical+'?lang=en']]],
  ['cancel','', [['share',canonical]]],
  ['clipboard','?lang=zh', [['copy',canonical+'?lang=zh'],['notice','已複製作品連結']]],
  ['native unavailable','?lang=other&ref=private',[['share',canonical],['copy',canonical],['notice','已複製作品連結']]],
  ['no clipboard','?lang=en',[['modal'],['select',canonical+'?lang=en']]],
  ['clipboard blocked','',[['copy',canonical],['modal'],['select',canonical]]],
]) {
  const calls = [], events = {};
  const field = {select(){ calls.push(['select',this.value]); }};
  const nodes = {
    shareStudio: {addEventListener:(event, fn)=>{events[event]=fn;},focus:()=>calls.push(['focus'])},
    shareLinkDialog: {addEventListener:(event, fn)=>{events[event]=fn;},showModal:()=>calls.push(['modal'])},
    shareLinkUrl: field
  };
  const navigator = {};
  if (['native','cancel','native unavailable'].includes(mode)) {
    navigator.share=async ({url,title})=>{
      assert.match(title,/Lyrics Generator 3\.0/);
      calls.push(['share',url]);
      if(mode==='cancel') throw new DOMException('','AbortError');
      if(mode==='native unavailable') throw new DOMException('','NotAllowedError');
    };
  }
  if (mode!=='no clipboard') navigator.clipboard={writeText: async url=>{
    calls.push(['copy',url]); if(mode==='clipboard blocked')throw new Error('Permission denied');
  }};
  vm.runInNewContext(script,{URL,URLSearchParams,location:{search,hash:'#draft'},navigator,document:{getElementById:id=>nodes[id]},notify:text=>calls.push(['notice',text])});
  await events.click();
  assert.deepEqual(calls,expected,mode);
  events.close();
  assert.deepEqual(calls.at(-1),['focus']);
  console.log(mode+' PASS');
}
