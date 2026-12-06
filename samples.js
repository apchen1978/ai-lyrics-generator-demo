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
  {
    id: "insomnia",
    keywords: ["失眠", "深夜", "凌晨", "睡不著", "熬夜", "窗外", "手機", "藍光", "城市", "夜深"],
    topic: "失眠的深夜",
    title: "三點十分的藍光",
    sections: {
      verse1: [
        "天花板印著路燈的微亮",
        "冰箱在客廳低聲地響",
        "翻了三次身還是對著窗",
        "腦袋卻還在算白天的帳",
      ],
      pre: ["樓下超商的門開了又關", "鬧鐘離天亮只剩一小段"],
      chorus: [
        "三點十分的藍光，照在臉上",
        "滑過誰的動態，在螢幕裡亂逛",
        "心卻還在外頭的街口閒晃",
        "整座城市還醒著，只有我在逞強",
      ],
      verse2: [
        "床頭那杯開水早就涼透",
        "我坐起身，喝了安靜的一口",
        "對面巷子還有一盞燈在五樓",
        "原來還沒睡的，不止我這頭",
      ],
      bridge: ["把手機翻面，放回床頭櫃旁邊", "就算什麼都沒想完，也會迎來明天"],
      finalChorus: [
        "三點十分的藍光，暗在桌上",
        "窗外的車聲慢慢變得空曠",
        "明天煩的事就留給天亮",
        "今晚先放過自己，別再逞強",
      ],
    },
    rewrite: {
      chorus: [
        "三點十分的藍光，照在臉上",
        "滑過誰的動態，在螢幕裡亂逛",
        "指尖停在草稿，沒寄出的那行",
        "整座城市還醒著，我先不再逞強",
      ],
      bridge: ["把手機翻面，推到枕頭另一邊", "聽著冷氣慢慢轉，等天色泛白一點"],
    },
    critic: {
      score: 79,
      rows: [
        ["主題貼合", "16 / 20", "冰箱聲、超商門與藍光把深夜失眠的細節寫得很貼近生活。"],
        ["意象", "16 / 20", "對面五樓那盞還沒關的燈很有共鳴，讓孤單不那麼刻意。"],
        ["押韻與節奏", "16 / 20", "主歌一與副歌皆押 -ang，主歌二轉 -ou，念起來順口。"],
        ["副歌記憶點", "15 / 20", "「三點十分的藍光」有畫面，但第三句突然跳到街口閒晃，與前兩句的室內場景略斷裂。"],
        ["情感層次", "16 / 20", "橋段第二句「也會迎來明天」偏口號，少了前段的貼身感。"],
      ],
      advice: [
        "副歌第三句回到手機螢幕上的具體動作，畫面會更連貫。",
        "橋段少講道理，改成一個聽得見或摸得到的室內細節。",
        "保留第二段對面五樓亮燈的呼應。",
      ],
    },
    hooks: [
      "三點十分的藍光，照在臉上",
      "原來還沒睡的，不止我這頭",
      "指尖停在沒寄出的那行",
      "今晚先放過自己，別再逞強",
      "冰箱在客廳低聲地響",
    ],
  },
  {
    id: "farewell",
    keywords: ["月台", "再見", "離別", "道別", "列車", "送別", "分別", "揮手", "末班車", "車門"],
    topic: "月台上的再見",
    title: "車門關上之前",
    sections: {
      verse1: [
        "廣播催了第二次，腳步還是很慢",
        "你提著行李箱，笑得有點淡",
        "我們並肩走到黃線前面一站",
        "口袋裡準備好的話，突然忘了一半",
      ],
      pre: ["進站的風吹得頭髮不太安靜", "有些想說的字，卡在喉嚨講不清"],
      chorus: [
        "車門關上之前，我只說了句再見",
        "把沒說完的話，折進手心裡面",
        "列車往前開，把你的臉拉遠",
        "我站在月台上，又在心裡補說一遍",
      ],
      verse2: [
        "車窗映出月台燈，拉成細細一條",
        "你隔著玻璃指了指手機，嘴角彎著笑",
        "我點頭說到了傳訊息，路上小心就好",
        "其實最想問，下次見面還要等多久才到",
      ],
      bridge: ["原來真正的道別，不是轉身就走", "是列車不見了，還捨不得放下揮動的手"],
      finalChorus: [
        "車門關上之前，我只說了句再見",
        "把沒說完的話，寄在晚風裡面",
        "列車往前開，把距離慢慢拉遠",
        "直到下一次重逢，我再親口說一遍",
      ],
    },
    rewrite: {
      chorus: [
        "車門關上之前，我只說了句再見",
        "把沒說完的話，折進手心裡面",
        "列車往前開，把你的臉拉遠",
        "站在月台上，對著背影又補說一遍",
      ],
      bridge: ["原來道別不是看著列車開走", "是月台空了，手還停在半空沒收"],
    },
    critic: {
      score: 81,
      rows: [
        ["主題貼合", "17 / 20", "黃線、廣播、車門與隔窗示意把月台送別寫得很具體。"],
        ["意象", "17 / 20", "「到了傳訊息，路上小心就好」是非常真實的台灣日常口氣。"],
        ["押韻與節奏", "15 / 20", "副歌第四句字數略多，連唱下來換氣較趕。"],
        ["副歌記憶點", "16 / 20", "「車門關上之前」有時間壓力，自然帶出沒說完的遺憾。"],
        ["情感層次", "16 / 20", "橋段「揮動的手」略顯書面，收得不夠乾脆。"],
      ],
      advice: [
        "精簡副歌第四句並加上視覺焦點，讓尾音更好停。",
        "把橋段改成更口語、有定格感的動作。",
        "維持第二段隔著車窗比手機的克制寫法，不必加重哭戲。",
      ],
    },
    hooks: [
      "車門關上之前，我只說了句再見",
      "把沒說完的話，折進手心裡面",
      "到了傳訊息，路上小心就好",
      "月台空了，手還停在半空沒收",
      "對著背影又補說一遍",
    ],
  },
  {
    id: "homecooking",
    keywords: ["回家", "想家", "飯菜", "母親", "媽媽", "晚餐", "廚房", "飯桌", "家鄉", "家裡"],
    topic: "家裡的飯菜香",
    title: "巷口的菜香",
    sections: {
      verse1: [
        "公車過了最後一站，走進熟悉的小巷",
        "三樓陽台還亮著那盞偏黃的光",
        "才剛轉進樓梯間，先聞到鍋裡熬著湯",
        "那是外頭任何館子，都炒不出的香",
      ],
      pre: ["媽媽在廚房問我，最近睡得夠不夠", "嘴上嫌我太晚說，卻早把碗筷擺在右手"],
      chorus: [
        "家裡的飯菜香，不必多鹹多甜",
        "熱騰騰端上桌，就接住一整天",
        "外頭跑再遠，累到不想多言",
        "坐回這張飯桌邊，心就安穩一點",
      ],
      verse2: [
        "電視報著晚間新聞，客廳不靜也不吵",
        "青菜剛起鍋還脆，湯匙敲著碗沿輕輕搖",
        "她把魚肚夾到我碗裡，催我趁熱吃個飽",
        "我點頭扒著飯，什麼煩心都先放到明早",
      ],
      bridge: ["長大以後才懂，回家的那段路", "不是逃回從前，是給明天留個落腳處"],
      finalChorus: [
        "家裡的飯菜香，不必多鹹多甜",
        "一碗熱湯下肚，就鬆開一整天",
        "哪怕明天一早，又要搭車走遠",
        "記得這張飯桌邊，永遠有盞燈在窗前",
      ],
    },
    rewrite: {
      chorus: [
        "家裡的飯菜香，不必多鹹多甜",
        "熱騰騰端上桌，就接住一整天",
        "外頭跑得再遠，撐到不想再演",
        "坐回這張飯桌邊，心就安穩一點",
      ],
      bridge: ["長大以後才懂，回家的那條路", "推開門聞到菜香，整個人才真正停住"],
    },
    critic: {
      score: 85,
      rows: [
        ["主題貼合", "18 / 20", "從樓梯間湯香到飯桌夾菜，溫暖節制、沒有過度煽情。"],
        ["意象", "18 / 20", "三樓偏黃的燈、擺在右手的碗筷與夾魚肚都很真實。"],
        ["押韻與節奏", "16 / 20", "各段尾韻整齊（-ang / -ou / -ian / -ao），句子長短均衡。"],
        ["副歌記憶點", "16 / 20", "「不想多言」偏書面，和前後自然的口語略微脫節。"],
        ["情感層次", "17 / 20", "橋段「落腳處」稍嫌抽象，若拉回推門聞到菜香會更有感。"],
      ],
      advice: [
        "把副歌第三句換成更貼近日常說話的句子。",
        "橋段回到推開門的感官細節，不要用抽象名詞收尾。",
        "保留第二段晚間新聞與夾魚肚的平實溫度。",
      ],
    },
    hooks: [
      "家裡的飯菜香，不必多鹹多甜",
      "熱騰騰端上桌，就接住一整天",
      "外頭跑得再遠，撐到不想再演",
      "嘴上嫌我太晚說，卻早把碗筷擺在右手",
      "推開門聞到菜香，整個人才真正停住",
    ],
  },
  {
    id: "graduation",
    keywords: ["畢業", "最後一個夏天", "夏天", "教室", "友情", "同學", "青春", "黑板", "操場", "各奔東西"],
    topic: "畢業前的最後一個夏天",
    title: "白粉筆與最後一個夏天",
    sections: {
      verse1: [
        "吊扇在教室天花板轉著熱風",
        "操場外傳來蟬鳴一聲接一聲",
        "課本邊角畫滿無聊的塗鴉與夢",
        "原來最怕聽見的，是最後一次下課鐘",
      ],
      pre: ["黑板上的倒數擦掉了，我們排隊拍合照", "嘴裡說著終於解脫，卻誰都沒先往門口跑"],
      chorus: [
        "畢業前的最後一個夏天",
        "把大家的簽名留在襯衫背面",
        "明天過後，我們往不同城市那邊",
        "只希望再見時，還記得今天並肩的笑臉",
      ],
      verse2: [
        "走廊盡頭的飲料機，陪我們撐過多少午後",
        "我們靠在欄杆邊，把沒考好的卷子折成紙舟",
        "你說以後忙起來，還是要常約出來碰個頭",
        "我笑著說一定啊，卻偷偷記下你揮的手",
      ],
      bridge: ["青春原來不是書裡寫的大道理", "是一起走過走廊，然後笑著各奔東西"],
      finalChorus: [
        "畢業前的最後一個夏天",
        "把這間教室的光，存進照片裡面",
        "就算以後我們走在人海兩邊",
        "想起這個午後，你永遠站在我青春最前面",
      ],
    },
    rewrite: {
      chorus: [
        "畢業前的最後一個夏天",
        "把大家的簽名留在襯衫背面",
        "明天以後，各自搭上不同的路線",
        "只希望再見時，還記得今天並肩的笑臉",
      ],
      bridge: ["黑板擦過一遍，粉筆灰落回講台裡", "我們把椅子推好，轉身笑著各奔東西"],
    },
    critic: {
      score: 76,
      rows: [
        ["主題貼合", "16 / 20", "吊扇、黑板倒數、簽名襯衫與飲料機都緊扣畢業前夕。"],
        ["意象", "16 / 20", "把考卷折成紙舟、沒人先往門口跑，寫出了不說破的不捨。"],
        ["押韻與節奏", "15 / 20", "副歌第三句「往不同城市那邊」語氣偏鬆，像為了押韻硬補。"],
        ["副歌記憶點", "14 / 20", "前兩句好記，但第三句力道掉下來，削弱了整段副歌的推進。"],
        ["情感層次", "15 / 20", "橋段「青春原來不是大道理」過於常見，容易流於套話。"],
      ],
      advice: [
        "把副歌第三句改成更俐落的動詞句，拿掉鬆散的「那邊」。",
        "橋段改寫成離開教室前的具體收尾動作。",
        "第二段對話節奏自然，可以完整保留。",
      ],
    },
    hooks: [
      "畢業前的最後一個夏天",
      "把大家的簽名留在襯衫背面",
      "明天以後，各自搭上不同的路線",
      "嘴裡說著終於解脫，卻誰都沒先往門口跑",
      "把椅子推好，轉身笑著各奔東西",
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

function countKeywordHits(text, words, keywords) {
  let hits = 0;
  for (const raw of keywords) {
    const k = raw.toLowerCase();
    if (/^[a-z]+$/.test(k)) {
      if (words.includes(k)) hits += 1;
    } else if (text.includes(k)) {
      hits += 1;
    }
  }
  return hits;
}

function pickBestSample(pool, text, fallbackIndex) {
  const lower = String(text || "").toLowerCase();
  const words = lower.match(/[a-z]+/g) || [];
  let best = null;
  let bestHits = 0;
  for (const s of pool) {
    const hits = countKeywordHits(lower, words, s.keywords);
    if (hits > bestHits) {
      bestHits = hits;
      best = s;
    }
  }
  if (best) return { sample: best, matched: true, hits: bestHits };
  return { sample: pool[fallbackIndex % pool.length], matched: false, hits: 0 };
}

function formText(topicOrForm) {
  if (typeof topicOrForm === "string") return topicOrForm;
  if (!topicOrForm || typeof topicOrForm !== "object") return "";
  return [topicOrForm.song_topic, topicOrForm.emotion, topicOrForm.genre].filter(Boolean).join(" ");
}

function findSample(topicOrForm, fallbackIndex) {
  return pickBestSample(SAMPLES, formText(topicOrForm), fallbackIndex).sample;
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
  return pickBestSample(ENGLISH_SAMPLES, formText(form), fallbackIndex).sample;
}

function pickSampleForForm(form, fallbackIndex) {
  const language = inputLanguage(form);
  const pool = language === "English" ? ENGLISH_SAMPLES : SAMPLES;
  const res = pickBestSample(pool, formText(form), fallbackIndex);
  return { ...res, language };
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
  const keepCurrent = current && current.id.startsWith("en-") === (language === "English") && op !== "generate" && op !== "quick";
  const picked = keepCurrent ? { sample: current, matched: true } : pickSampleForForm(form, counter);
  const sample = picked.sample;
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
