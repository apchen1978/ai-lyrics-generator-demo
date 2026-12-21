"use strict";
(() => {
  const $ = byId;
  const example = firstDream.sections.find(s => s.label === "副歌").options[0][1];
  const trainExample = sessions[0].takes[0][2].split("/");
  const demos = [
    {
      lines: example,
      takes: [
        ["電影感", "那座摩天輪　還在等我們嗎", "把主歌的遊樂場帶回副歌，讓兩句問話互相呼應。"],
        ["青春感", "我們追著風　跑丟了鞋啊", "用一雙跑丟的鞋，寫出當年有多無畏。"],
        ["留白感", "那一扇窗　還留著半邊晚霞", "讓窗和晚霞替你說出捨不得。"]
      ]
    },
    {
      lines: trainExample,
      takes: [
        ["電影感", "讓水光倒退回昨夜的窗", "把雨變成車窗上的倒影，讓清晨出發更有鏡頭感。"],
        ["青春感", "讓昨天的雨追不上我啦", "語氣更輕快，把出發寫成甩開煩惱的瞬間。"],
        ["留白感", "把雨留在上一站", "收短字數留出呼吸，讓「上一站」自己說出告別。"]
      ]
    }
  ];
  const work = new WeakMap();
  const sandbox = {label:"副歌",options:[["示範",example]]};
  let sections, sheet, idx, mode = "demo", pending, controller;
  const line = () => sheet.lines[idx];
  const findDemo = (lines = sheet.lines) => demos.find(d => lines[0] === d.lines[0]);
  const demo = () => {
    const match = findDemo();
    return match && line() === match.lines[1] ? match : null;
  };
  const say = msg => { $("status").textContent = msg; };
  const prompt = () => [
    "你是我的" + $("role").value + "。只重寫第 " + (idx+1) + " 行，其他行都是背景，請保留原語言、語氣與大致字長。不要引用現成歌曲。",
    "提供三種有明顯差異的寫法。恰好輸出三行，不加標題或編號，每行格式為 方向｜新歌詞｜簡短理由。理由用繁體中文，從文字判斷，不假設聽過旋律。",
    "創作方向：" + ($("intent").value.trim() || "更有畫面感，少一點說教。"),
    "段落：" + sheet.label,
    ...sheet.lines.map((l,i) => (i+1) + (sheet.locks.has(i) ? " [鎖定] " : " ") + l)
  ].join("\n");
  function paper() {
    const box = $("paper");
    box.replaceChildren();
    sheet.lines.forEach((l,i) => {
      const row = element("div", "", "lyric" + (i===idx?" focus":""));
      const pick = button(i===idx && pending ? pending : l, () => {
        idx = i;
        reset();
      }, "pick");
      pick.dataset.no = String(i+1).padStart(2,"0");
      pick.setAttribute("aria-pressed",String(i===idx));
      const locked = sheet.locks.has(i);
      const lock = button("", () => {
        if (locked) sheet.locks.delete(i); else sheet.locks.add(i);
        reset();
      }, "lock");
      lock.setAttribute("aria-label", (locked ? "解鎖" : "鎖定")+"第"+(i+1)+"行");
      lock.setAttribute("aria-pressed",String(locked));
      lock.innerHTML = '<svg width="16" height="18" viewBox="0 0 18 20" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round"><rect x="3" y="9" width="12" height="9" rx="2"/><path d="M5 9V6a4 4 0 0 1 8 0'+ (locked?'v3':'')+'M9 13v1"/></svg>';
      row.append(pick,lock);
      box.append(row);
    });
    $("restore").disabled = !sheet.changes.length;
    $("pencil").disabled = sheet.locks.has(idx);
    $("keep").disabled = !!pending;
    $("approve").hidden = !pending;
    $("compare").hidden = !pending;
    $("compare").textContent = pending ? "試讀 · "+pending : "";
    $("history").replaceChildren(...sheet.changes.slice(-3).reverse().map(c =>
      element("div", c.source+" · "+c.before+" → "+c.after)));
  }
  function options(rows,source) {
    $("suggest").replaceChildren();
    rows.forEach(([type,text,why],i) => {
      const choice = button("", () => {
        if (sheet.locks.has(idx)) return;
        pending = text;
        $("manual").hidden = true;
        $("accept").dataset.source = source+" "+"ABC"[i];
        for(const b of $("suggest").children) b.setAttribute("aria-pressed",String(b===choice));
        say("原句 · "+line());
        paper();
        if (matchMedia("(max-width:760px)").matches) $(mode==="demo"?"partner":"status").scrollIntoView({block:"start"});
      }, "idea");
      const body = element("span");
      body.append(element("small",type),element("strong",text),element("span",why));
      choice.append(element("b","ABC"[i]),body,element("em","↗"));
      $("suggest").append(choice);
    });
  }
  function reset(){
    controller?.abort();
    controller = null;
    pending = null;
    $("send").disabled = false;
    $("key").value = $("answer").value = "";
    $("manual").hidden = true;
    $("suggest").replaceChildren();
    paper();
    const locked = sheet.locks.has(idx);
    $("brief").hidden = mode==="demo" || locked;
    $("outside").hidden = mode!=="outside";
    $("gem").hidden = mode!=="gem";
    $("sample").hidden = !demo();
    $("prompt").value = prompt();
    $("target").textContent = sheet.label+"  /  "+String(idx+1).padStart(2,"0")+"　"+line();
    $("modeLabel").textContent = {demo:"預寫示範",gem:"自備金鑰",outside:"手動貼回"}[mode];
    for(const b of document.querySelectorAll(".modes button")) b.setAttribute("aria-pressed",String(b.dataset.id===mode));
    say("");
    if(locked) return say("這一句已鎖定。請先解鎖，或換一句試試。");
    if(mode==="demo") {
      const currentDemo = demo();
      if(currentDemo){
        say("選一版，放回副歌試讀");
        options(currentDemo.takes,"示範");
      }else{
        say("可手寫修改，或選 Gemini、自帶 AI 改寫這一句。");
        $("suggest").append(button("另開《最初的那個夢》示範",()=>{
          selectSong(firstDream);
          sections=firstDream.sections.map(s=>s.label==="副歌"?sandbox:s);
          mode="demo";
          openPart("副歌",true);
          $("desk").scrollIntoView();
        }));
      }
    }
  }
  function openPart(label,fresh=false) {
    const sec = sections.find(s => s.label===label);
    if(!work.has(sec)||fresh){
      const lines = sec.options[0][1].slice();
      work.set(sec,{label,lines,locks:new Set(findDemo(lines)?[0]:[]),changes:[]});
    }
    sheet = work.get(sec);
    $("history").title="本次手稿的最近三次改動";
    $("part").value = label;
    idx = sheet.lines.length>1 && findDemo() ? 1 : 0;
    if(mode!=="gem") mode=demo()?"demo":"outside";
    reset();
  }
  function load(parts){
    sections = parts;
    $("part").replaceChildren(...parts.map(p=>new Option(p.label,p.label)));
    $("intent").value = "";
    mode = "demo";
    openPart(parts.find(p=>p.label==="副歌")?.label || parts[0].label);
  }
  document.addEventListener("songchange",()=>load(current.sections));
  $("part").onchange = () => openPart($("part").value);
  $("fromDraft").onclick = () => {
    const parts = fields.filter(f=>session.draft[f]?.trim()).map(label=>({label,options:[["詞稿",session.draft[label].split("\n")]]}));
    if(!parts.length) return notify("請先寫一句或挑一段詞");
    load(parts);
    $("fullLyrics").hidden = true;
    $("title").textContent = session.draft.name || "我的詞稿";
    $("subtitle").textContent = "From my notebook";
    $("theme").textContent = "我的詞稿 · 副本";
    $("desk").scrollIntoView();
    notify("正在編輯副本，加入詞稿會附在原段之後");
  };
  for(const b of document.querySelectorAll(".modes button")) b.onclick = () => {mode=b.dataset.id;reset()};
  $("intent").oninput = $("role").onchange = () => {
    reset();
  };
  function apply(text,source){
    if(sheet.locks.has(idx)|| !text?.trim() || text===line()) return;
    sheet.changes.push({idx,source,before:line(),after:text});
    sheet.lines[idx]=text;
    reset();
    if(matchMedia("(max-width:760px)").matches) $("desk").scrollIntoView();
    notify("已改寫手稿 · 可復原或加入詞稿");
  }
  $("accept").onclick = () => apply(pending,$("accept").dataset.source);
  $("reject").onclick = () => {pending=null;paper();say("已保留原句，可再選其他版本。");for(const b of $("suggest").children)b.setAttribute("aria-pressed","false")};
  $("pencil").onclick = () => {
    reset();
    $("manual").hidden=false;
    $("custom").value=line();
    $("custom").focus();
  };
  $("write").onclick=()=>apply($("custom").value.trim(),"手寫");
  $("restore").onclick = () => {
    const c=sheet.changes.at(-1);
    if(!c)return;
    if(sheet.locks.has(c.idx))return notify("先解鎖第 "+(c.idx+1)+" 行才能復原");
    sheet.changes.pop();
    idx=c.idx;
    sheet.lines[idx]=c.before;
    reset();
  };
  $("keep").onclick=()=>{
    insert(sheet.label,sheet.lines.join("\n"));
    $("draft").scrollIntoView();
  };
  $("production").onclick=async()=>{
    const brief="請根據以下原創詞稿，為 ROOMVERSE Sound Lab 提兩個不同的編曲方向。分別說明故事、情緒走向、建議速度與拍號、調性、和弦、配器、主副歌與橋段的動態和高潮。註明哪些需要等旋律或試唱才能決定。保留歌詞原文。\n\n"+exportText();
    try {await navigator.clipboard.writeText(brief);notify("已複製編曲指令與詞稿，未送出")}
    catch {downloadLyrics("編曲討論稿",brief)}
  };
  $("copyPrompt").onclick=async()=>{
    try {await navigator.clipboard.writeText(prompt());notify("已複製，請貼到你的 AI 聊天室")}
    catch {$("prompt").focus();$("prompt").select();notify("已選取，請手動複製")}
  };
  function parse(raw,source){
    const rows=raw.trim().split(/\r?\n/).map(l=>l.split(/[｜|]/).map(v=>v.trim()));
    pending=null;
    $("suggest").replaceChildren();
    paper();
    if(rows.length!==3 || rows.some(r=>r.length!==3 || r.some(v=>!v||v.length>160)) || new Set(rows.map(r=>r[1])).size!==3){
      say("請重新整理為三行，每行「方向｜新歌詞｜理由」，歌詞不可重複，每欄最多 160 字。");
      return;
    }
    say(source+" · 點選試讀，確認後才改稿");
    options(rows,source);
  }
  $("parse").onclick=()=>parse($("answer").value,"貼回");
  $("sample").onclick=()=>{const d=demo();if(!d)return;$("answer").value=d.takes.map(r=>r.join("｜")).join("\n");parse($("answer").value,"預寫範例")};
  $("answer").oninput=()=>{pending=null;paper();$("suggest").replaceChildren();say("")};
  $("send").onclick=async()=>{
    const key=$("key").value.trim(),model=$("model").value.trim();
    if(!key||!/^[\w.-]+$/.test(model))return say("請填入模型代號與自己的金鑰。");
    reset();
    const request=controller=new AbortController();
    const timer=setTimeout(()=>request.abort(),30000);
    $("send").disabled=true;
    say("正在等 Gemini 回覆…");
    try{
      const response=await fetch("https://generativelanguage.googleapis.com/v1beta/models/"+model+":generateContent",{
        method:"POST",redirect:"error",credentials:"omit",referrerPolicy:"no-referrer",signal:request.signal,
        headers:{"Content-Type":"application/json","x-goog-api-key":key},
        body:JSON.stringify({contents:[{parts:[{text:prompt()}]}]})
      });
      if(!response.ok)throw Error();
      const data=await response.json();
      if(controller===request)parse(data.candidates[0].content.parts.filter(p=>!p.thought).map(p=>p.text).join(""),"Gemini");
    }catch{
      if(controller===request)say("未取得可用回覆。請核對模型、金鑰與額度，或改用自帶 AI。手稿已保留。");
    }finally{
      clearTimeout(timer);
      if(controller===request){controller=null;$("send").disabled=false}
    }
  };
  window.addEventListener("pagehide",()=>{$("key").value="";controller?.abort()});
  load(current.sections);
})();
