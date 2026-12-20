const firstDream = {
  title: "最初的那個夢",
  subtitle: "The Dream That Started It All",
  theme: "《十二月的依依》第一部 · EP.12",
  art: "first-dream",
  keywords: ["最初的梦", "交響搖滾", "命運號"],
  sections: [
    ["主歌", [
      "我從小就和世界　隔著一扇窗",
      "在人群裡流浪　在心裡築城牆",
      "那座沒有人來過的遊樂場",
      "藏著我最初　對遠方的想像",
      "命運號穿過了　無名的村莊",
      "有時滿身是傷　有時凱旋還鄉",
      "我曾以為騎士就該這樣",
      "一個人　走到沒有路的地方"
    ]],
    ["預副歌", [
      "有多少次　我跌落又重來",
      "有多少話　連自己都不明白",
      "可那扇窄門之外",
      "好像有誰　一直在等待"
    ]],
    ["副歌", [
      "最初的那個夢　你還記得嗎",
      "在世界還沒有　教會我們害怕",
      "那時候的我　兩手空空啊",
      "卻敢相信　能走到天涯",
      "最初的那個夢　你還在嗎",
      "在人們說著　微不足道的地方",
      "我穿過了多少個世界",
      "才認出黑暗裡　那一點光"
    ]],
    ["第二段", [
      "有時飛馳在　永恆的邊疆",
      "有時擱淺在　一瞬間的迷惘",
      "我在夢裡醒來又入夢鄉",
      "分不清哪一個我　還在路上",
      "曾經想把所有的答案收藏",
      "後來連自己的名字都快遺忘",
      "直到那雙看不見的手掌",
      "有了溫度　有了重量"
    ]],
    ["橋段", [
      "原來我握緊的　那一雙手",
      "比我更早　就握住了我",
      "Through every world, through every fall",
      "You held me through it all."
    ]],
    ["尾副歌", [
      "最初的那個夢　我還記得啊",
      "在世界還沒有　教會我們害怕",
      "那時候的我　兩手空空啊",
      "如今有你　陪我走天涯",
      "最初的那個夢　終於開花",
      "在十二月裡　雪白無垠的地方",
      "當命運號抵達世界的盡頭",
      "我看見另一個世界",
      "正在發芽——"
    ]],
    ["尾聲", [
      "原來走了這麼遠",
      "才走回最初的夢"
    ]]
  ].map(([label, lines]) => ({label, options: [["小說改編", lines]]}))
};

// Each take contains a verse, chorus and bridge. Slashes mark line breaks.
const sessions = [
  {
    title: "那盞燈還亮著", subtitle: "Leave the Light On", theme: "雨夜 · 回家",
    takes: [
      ["華語抒情", "雨把巷子拉得好長/我數著騎樓的燈箱/第三家麵店收了攤/剩一扇窗，替我亮著",
        "城市睡了，只有你的窗/還替我留著一點光/我把鑰匙握在手上/剩下的路就不長", "後來換我住在樓上/聽見腳步，就去開窗"],
      ["日系動漫", "末班電車駛出了畫框/傘尖滴落一座小海港/我跳過水裡的月亮/奔向四樓那一格橙黃",
        "末班電車穿過了星河/你的燈火比黎明先到了/就算全世界都熄了燈/我也認得你家的顏色", "有顆星從窗台滑落/落在我濕透的袖口"],
      ["都會 R&B", "凌晨兩點半，雨還在下/耳機只剩左邊有聲響/你傳來的最後一句話/沒打完，停在對話框",
        "留一盞，留一盞/我把晚安唱得很慢/你把燈調暗了一半/剛好夠照亮轉彎", "門後的拖鞋朝外放/你連明天都替我想"]
    ]
  },
  {
    title: "雨霽首班車", subtitle: "First Train After Rain", theme: "清晨 · 出發",
    takes: [
      ["城市流行", "六點零三，車門合上/玻璃把我分成兩半/一半留在熟睡的小巷/一半靠著窗",
        "開往有光的地方/讓雨往昨天流淌/我在第一排靠窗/把太陽別在肩上", "到站前我才發現/手心還握著昨天的票錢"],
      ["K-pop", "滴答，鞋底踩著拍/綠燈閃兩下就走開/車窗一格一格亮起來/新的我，快上來",
        "Ride, ride，迎著晨光/心跳比車輪更響/Right now，手別放/把整座城甩向後方", "靜一拍，等雲散開/我先笑了出來"],
      ["獨立民謠", "月台有人賣早報/報上說雨還停不了/他把零錢找給我/抬頭看著晴天笑",
        "第一班車慢慢搖/搖過濕漉漉的橋/一隻紙鶴留在窗角/替誰飛了這麼早", "我把早報摺成翅膀/讓牠們成雙"]
    ]
  },
  {
    title: "弄堂裡的星期天", subtitle: "Sundays in Shanghai", theme: "咖啡 · 相遇",
    takes: [
      ["輕爵士", "梧桐把影子剪碎/撒進隔壁那杯冷萃/我點的拿鐵還在睡/你先替它解了圍",
        "星期天，慢一些/湯匙繞著杯沿畫個圈/再多一圈就見面/再慢一點就想念", "貓打個呵欠/替我們省了寒暄"],
      ["華語流行", "你說今天不帶傘/我說這場雨不算晚/剛好把兩個人的午餐/拖到街燈都點燃",
        "可不可以再下一點雨/把星期一留在弄堂底/我還想聽你說下去/哪怕是明天的天氣", "雨早停了半個鐘頭/我們誰都沒說要走"],
      ["復古搖擺", "兩顆方糖一頂帽/一張報紙讀了三遭/你在玻璃另一邊笑/我把杯子都拿倒",
        "左一步，右一步/雨點踩著石板路/借我一雙紅舞鞋/跳過今天的結束", "唱針卡住那一句/剛好再邀你一曲"]
    ]
  },
  {
    title: "Rooftop Radio", subtitle: "屋頂電台", theme: "Brooklyn · Midnight",
    takes: [
      ["Neo soul", "You twist the dial with your sleeve/We catch a voice from overseas/Between the static and the breeze/Somebody sings in our old key",
        "Hold it right there on the dial/I haven't heard that laugh in miles/Let the signal come and go/You're my rooftop radio", "The dawn cuts in to sell us cars/We hum the last eight bars"],
      ["Indie rock", "We drag two chairs up sixteen flights/Plug the amp into the lights/The whole block blinks and then goes black/Somebody downstairs claps",
        "Turn it up till the skyline shakes/Play it wrong for old times' sake/If the power never comes back on/We'll sing the wires back to life by dawn", "One match left in a paper sleeve/You strike it on the count of three"],
      ["Lo-fi R&B", "Late shift, half a moon/Your coffee going cold too soon/You tap a beat against the tin/I miss my cue, you let me in",
        "Low, low, keep it down below/The neighbors know the words by now/Slow, slow, let the record roll/Let the city sing us out", "Two cups on the parapet/One song I can't forget"]
    ]
  },
  {
    title: "把夏天寄回來", subtitle: "Return to Summer", theme: "海岸 · 想念",
    takes: [
      ["青春搖滾", "你的單車少一個鈴/我們一路用喊的前進/過了隧道突然安靜/全世界只剩潮汐",
        "把夏天寄回來/寄到第七號月台/我會穿那件褪色的藍/騎著風趕來", "車鈴終於修好那天/你已經去了北邊"],
      ["海岸民謠", "你用鉛筆寫地址/浪花一來就消失/寄不出去的心事/裝滿半個玻璃瓶",
        "海啊，替我跑一趟/問他北方涼不涼/要是窗前沒有浪/寄去一小撮鹽霜", "瓶子又回到腳邊/多了一點別處的沙"],
      ["夢幻流行", "日落卡在快門裡/我們還沒學會別離/沖洗店的玻璃櫥窗裡/你還笑得瞇起眼睛",
        "再曝光一次吧/讓海水慢慢變成霞/你站在那年盛夏/我在底片外等你回答", "照片背後兩行字/一行日期，一行沙"]
    ]
  },
  {
    title: "After the Encore", subtitle: "安可之後", theme: "Stage · Goodbye",
    takes: [
      ["Chamber pop", "Paper stars across the stage/Someone sweeps them into place/In the wings your winter coat/Still holds the shape of one last note",
        "After the encore, after the bows/I hear you better in the empty house/No one to please, no lines to say/Will you walk me home the long way?", "The velvet falls without a sound/Your hand is warm inside the crowd"],
      ["K-pop", "Glitter on the exit sign/One more photo, one more smile/Slip away behind the screen/Meet me where the trucks pull in",
        "Lights out, we're still glowing/Back door, no one knows it/One beat past the final show/That's the part I call my own", "Take my name off the marquee/Say it once just for me"],
      ["Acoustic folk", "I coil the cables two by two/Keep the red guitar for you/Load the van and count the seats/There's one more case beneath my feet",
        "Sing me the one we never played/The one we wrote along the way/No one left to ask for more/Just you and me and the loading door", "The engine turns, the strings go flat/We sing a little lower than that"]
    ]
  },
  {
    title: "沿海公路", subtitle: "The Long Way South", theme: "中英 · 公路搖滾",
    takes: [
      ["中文", "導航催我左轉三次/你把地圖摺成帽子/便利店的冰塊喀啦響/海在右手邊鼓掌",
        "沿海公路多繞一圈/把星期一留在山的背面/你說前面有家店/我說前面還有整個夏天", "油表只剩最後一格/夠我們唱完這首歌"],
      ["English", "You draw a route across my palm/A crooked line from here to dawn/The exit sign slips out of sight/We keep the ocean on our right",
        "Take the long way south with me/Two lanes wide and one day free/Turn the map down, turn the music loud/Take the long way, take the long way south", "The tank runs low, the chorus ends/You tap the dash and start again"],
      ["中英混唱", "車窗搖下一半/Salt on my lips/你用兩根手指/指揮著整片 Pacific",
        "One more mile，再一公里/海浪跟著輪胎換氣/One more mile, just you and me/讓明天自己找過來就行", "你說天快黑了/I say, look at all that gold"]
    ]
  },
  {
    title: "雪落在左肩", subtitle: "First Snow", theme: "中英 · 冬日抒情",
    takes: [
      ["中文", "你把圍巾分我一半/走起路來總得慢半拍/我說今年的雪來得晚/你說別動，它已經來",
        "雪落在左肩，你在右邊/隔著呼吸就能碰面/我怕一回頭，冬天/就化成你指尖的水點", "那條街只有三家店/我們走了快一年"],
      ["English", "One scarf between us, end to end/We take the corner like old friends/You reach across my coat and say/The first one almost got away",
        "Snow on my shoulder, you on my right/We take a whole December night/To walk three doors beneath the blue/So I can stay this close to you", "My key is turning in the door/Your end of winter hits the floor"],
      ["中英混唱", "街燈忽然有了重量/Soft as a feather/你說借我一點肩膀/Just till the weather gets better",
        "Stay right here，雪落左肩/右邊留給你的側臉/Stay right here, a little more/陪我錯過最後一班電車", "手套裡藏著一句話/It's warmer where you are"]
    ]
  },
  {
    title: "山線慢車", subtitle: "Up the Mountain", theme: "中英 · 木吉他民謠",
    takes: [
      ["中文", "阿公把便當綁了兩圈/一圈是菜，一圈是念/他在月台揮了揮煙/說上山要坐左邊",
        "慢慢開，慢慢開/過了竹林就是雲海/我把窗子推開來/山風還叫我小孩", "下山那天換我揮手/他說位子照舊替我留"],
      ["English", "Grandpa tied my lunch with string/Twice around the little tin/He tapped the glass beside my ear/The left side gets the view from here",
        "Easy now, little mountain train/Through the pines and out of the rain/High above the fields we knew/I'm still six when I ride with you", "I save the string, I always do/Two little loops to tie me to you"],
      ["中英混唱", "紅色車廂走走停停/Counting rings on the trees/一張車票對摺成信/寄到雲住的山頂",
        "Take me up，慢慢地/一站一站回到過去/Take me up above the trees/讓我再聽你叫我的乳名", "車笛一響，山谷答應/I can hear you answering"]
    ]
  },
  {
    title: "金色加時賽", subtitle: "Overtime", theme: "中英 · 青春流行",
    takes: [
      ["中文", "草地上兩件外套當球門/鞋帶鬆了也沒人肯等/太陽貼著樹梢往下沉/誰都假裝沒聽見鐘聲",
        "再踢一球，天還沒黑/讓影子替我們往前追/明天你就要搬去台北/今晚這一分算誰的都對", "你走後我才看見/球門還留著你那一邊"],
      ["English", "Two old coats for goalposts down the hill/One bent bike against the fence/Your dad has packed the windowsill/We're down to our last ten minutes",
        "Give us overtime, golden light/Let us play till the stars turn white/You can have the winning goal/If we get one more walk back home", "Your sleeve is tangled in the grass/I pull it free and let you pass"],
      ["中英混唱", "球鞋磨破了一小塊/We play on, we play on/你把夕陽踢出界外/Now the clock is gone",
        "Overtime，再來一場/趁最後一片草還亮/Overtime, stay on my side/明天再學著說 goodbye", "你把外套穿回身上/And half the field is gone"]
    ]
  },
  {
    title: "唱片的另一面", subtitle: "Side B", theme: "中英 · Neo soul",
    takes: [
      ["中文", "你在封套寫了日期/那天的我還不認識你/唱針走過一道刮痕/多唱了一次我們",
        "翻過來，還有另一面/還有你沒唱完的從前/讓我靠近一點點/聽你愛上我以前", "最後一圈只剩沙沙聲/你說那是當年的雨聲"],
      ["English", "Your name in blue across the sleeve/A date two years before we met/A little skip on track thirteen/A second chance at every breath",
        "Play me side B, play it low/All the songs I didn't know/Let the needle tell me who/You were before I danced with you", "The groove runs out, the table spins/You turn it over, I lean in"],
      ["中英混唱", "窗外有人收起雨棚/You put the record on/一個和弦慢了半秒/還好你也沒跟上",
        "Side B, baby，別急著翻頁/把沙沙聲留給這一夜/Side B, baby, dance with me/就讓舊唱片跳針在這裡", "天亮前最後一圈/Let it go around again"]
    ]
  },
  {
    title: "下一站見", subtitle: "Meet Me Down the Hill", theme: "中英 · 都會輕爵士",
    takes: [
      ["中文", "你追不上叮噹車/索性在坡頂唱起歌/我從後窗探出頭/你指指山下的路口",
        "下一站見，下一站見/我替你留著靠海那邊/你跑過一條斜斜的街/比我的心跳快了一些", "車門一開你先問我/剛才唱到哪了"],
      ["English", "A cable car, a paper cup/You miss the step and laugh it off/I watch you cut across the square/Your yellow coat is everywhere",
        "Meet me down the hill at nine/I'll save the bay side, you save time/Take the stairs, I'll take the bend/We'll get to say hello again", "You make the stop with time to spare/And half the city in your hair"],
      ["中英混唱", "叮一聲，拐個彎/Catch me if you can/你抄近路穿過早餐攤/With a coffee in each hand",
        "See you at the next stop，別遲到/我從車窗看你一路小跑/See you at the next stop, honey/一杯給我，一杯給你", "海風把奶泡吹散/Right on time again"]
    ]
  }
];
