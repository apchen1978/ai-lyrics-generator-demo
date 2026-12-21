import {aiGuide, reveal} from "./ai-guide.js";
const entry=document.querySelector(".ai-entry");
entry.onclick=()=>aiGuide(entry,{
  dark:true,
  title:"選一句歌詞，讓 AI 寫三種版本，最後由你挑。",
  manual:{
    steps:["選一句未鎖定的詞，寫下故事或改寫方向。","核對段落，複製共創指令，貼到 AI 聊天室送出。","貼回三行回答，按「比較三個版本」。試讀後再決定要不要採用。"],
    cta:"前往複製指令"
  },
  gemini:{
    steps:["選一句未鎖定的詞，填入改寫方向。","核對預覽段落，輸入金鑰並按「確認送至 Gemini」。","把新句放回整段試讀，按「採用這句」才改稿。"],
    cta:"前往 Gemini 設定"
  },
  note:"送出的段落包含鎖定的句子。未公開的詞稿請先確認能否分享。",
  sample:"想先試試？在《最初的那個夢》副歌第二句比較三種預寫版本。",
  start(type){
    const tab=document.querySelector('[data-id="'+({manual:"outside",gemini:"gem",demo:"demo"})[type]+'"]');
    if(tab.getAttribute("aria-pressed")!=="true"){
      if((document.querySelector("#answer").value||!document.querySelector("#manual").hidden||!document.querySelector("#approve").hidden)
        &&!confirm("切換會清除未採用的試讀或輸入。已採用的手稿會保留，確定切換嗎？"))return;
      tab.click();
    }
    if(document.getElementById("pencil").disabled)reveal("desk");
    else reveal("partner");
  }
});
