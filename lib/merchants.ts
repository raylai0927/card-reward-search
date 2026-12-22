// 商家資料庫：沿用使用者既有網站「刷哪張卡比較好」的 161 條商家條目
// [名稱, 分類, tags, 別名, 備註]
export type Merchant = [string, string, string, string, string];
export const MERCHANTS: Merchant[] = [
 [
  "7-ELEVEN",
  "超商量販",
  "rPay38 rDaily cSelect cFormosa noHoliday richartZero",
  "7-11 711 統一超商 seven",
  "Richart 在超商只有台新 Pay 有回饋，其他付款方式（含 LINE Pay）都是 0%。"
 ],
 [
  "全家便利商店",
  "超商量販",
  "rPay38 rDaily cSelect cFormosa noHoliday richartZero",
  "familymart 全家",
  "Richart 在超商只有台新 Pay 有回饋；CUBE 集精選／台塑家刷實體卡 2%。"
 ],
 [
  "萊爾富",
  "超商量販",
  "cFormosa noHoliday richartZero",
  "hi-life hilife",
  "只有 CUBE 台塑家 2%（至 2026/12/31）；Richart 超商非台新 Pay 為 0%。"
 ],
 [
  "全聯福利中心",
  "超商量販",
  "cSelect cPx noHoliday richartZero",
  "pxmart 全聯",
  "Richart 在全聯永遠 0%，不要刷。CUBE 集精選實體卡／PX Pay 綁卡 2%，或全支付方案綁 CUBE 付款 2%。"
 ],
 [
  "大全聯",
  "超商量販",
  "cPx noHoliday richartZero",
  "大潤發 rt-mart",
  "只有 CUBE 全支付方案 2%（全支付 App 綁 CUBE 付款，至 2026/12/31）；集精選不含大全聯，Richart 0%。"
 ],
 [
  "萬家福（家樂福量販）",
  "超商量販",
  "rDaily cSelect linepay",
  "家樂福 carrefour 量販",
  "Richart 天天刷 3.3% 勝 CUBE 集精選 2%。"
 ],
 [
  "樂家康（家樂福超市）",
  "超商量販",
  "rDaily cSelect linepay",
  "家樂福 carrefour 超市",
  "Richart 天天刷 3.3% 勝 CUBE 集精選 2%。"
 ],
 [
  "大買家",
  "超商量販",
  "rDaily linepay",
  "",
  ""
 ],
 [
  "唐吉訶德",
  "超商量販",
  "rDaily linepay",
  "donki don don donki",
  ""
 ],
 [
  "LOPIA",
  "超商量販",
  "rDaily cSelect linepay",
  "樂比亞",
  "Richart 天天刷 3.3% 勝 CUBE 集精選 2%。"
 ],
 [
  "美廉社",
  "超商量販",
  "rPay38 linepay",
  "",
  "台新 Pay（TWQR）付款 3.8%。"
 ],
 [
  "智生活",
  "超商量販",
  "rDaily linepay",
  "",
  "社區智取櫃／團購平台，Richart 天天刷 3.3%。"
 ],
 [
  "50嵐",
  "手搖飲咖啡",
  "rChill10 cFood linepay",
  "五十嵐",
  "Chill刷 10% 只到 2026/12/31；之後改 CUBE 樂饗購。"
 ],
 [
  "得正",
  "手搖飲咖啡",
  "rChill10 cFood linepay",
  "",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "五桐號",
  "手搖飲咖啡",
  "rChill10 cFood linepay",
  "",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "龜記",
  "手搖飲咖啡",
  "rChill10 cFood linepay",
  "龜記茗品",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "UG TEA",
  "手搖飲咖啡",
  "rChill10 cFood linepay",
  "ug",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "叮哥茶飲",
  "手搖飲咖啡",
  "rChill10 cFood linepay",
  "",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "CAFE!N",
  "手搖飲咖啡",
  "rChill10 cFood linepay",
  "硬咖啡",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "% Arabica",
  "手搖飲咖啡",
  "rChill10 cFood linepay",
  "arabica",
  "Chill刷 10% 只到 2026/12/31；限獨立店，百貨內分店不算。"
 ],
 [
  "COMPOSE COFFEE",
  "手搖飲咖啡",
  "rChill10 cFood linepay",
  "compose",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "其他手搖飲／咖啡店",
  "手搖飲咖啡",
  "cFood linepay",
  "手搖飲 咖啡 飲料店 珍奶",
  "非 Chill刷 指定名單的飲料店：Richart 好饗刷多半因小額支付平台不認列，改 CUBE 樂饗購或 LINE Pay。"
 ],
 [
  "詹記麻辣火鍋",
  "餐飲",
  "rChill10 cFood linepay",
  "詹記",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "萬客什鍋",
  "餐飲",
  "rChill10 cFood linepay",
  "",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "海底撈",
  "餐飲",
  "rChill10 cFood linepay",
  "haidilao",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "屋馬燒肉",
  "餐飲",
  "rChill10 cFood linepay",
  "屋馬",
  "Chill刷 10% 只到 2026/12/31，吃燒肉記得先切 Chill刷。"
 ],
 [
  "茶六燒肉堂",
  "餐飲",
  "rChill10 cFood linepay",
  "茶六",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "新村站著吃烤肉",
  "餐飲",
  "rChill10 cFood linepay",
  "新村站著吃",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "燒肉政宗",
  "餐飲",
  "rChill10 cFood linepay",
  "",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "碳佐麻里",
  "餐飲",
  "rChill10 cFood linepay",
  "",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "雞湯大叔",
  "餐飲",
  "rChill10 cFood linepay",
  "",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "gonna 共樂遊",
  "餐飲",
  "rChill10 cFood linepay",
  "gonna",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "BRUN 不然",
  "餐飲",
  "rChill10 cFood linepay",
  "不然 brun",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "CAFE ACME",
  "餐飲",
  "rChill10 cFood linepay",
  "acme",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "The Antipodean",
  "餐飲",
  "rChill10 cFood linepay",
  "antipodean",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "貳樓",
  "餐飲",
  "rChill10 cFood linepay",
  "second floor",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "樂子 the Diner",
  "餐飲",
  "rChill10 cFood linepay",
  "樂子 diner",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "Fake Sober",
  "餐飲",
  "rChill10 cFood linepay",
  "",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "Draft Land",
  "餐飲",
  "rChill10 cFood linepay",
  "draftland",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "臺虎精釀",
  "餐飲",
  "rChill10 cFood linepay",
  "台虎 啜飲室",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "ABV 系列餐酒館",
  "餐飲",
  "rChill10 cFood linepay",
  "abv",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "Bar TCRC",
  "餐飲",
  "rChill10 cFood linepay",
  "tcrc",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "Bar Home",
  "餐飲",
  "rChill10 cFood linepay",
  "",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "Phowa",
  "餐飲",
  "rChill10 cFood linepay",
  "",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "MOONROCK",
  "餐飲",
  "rChill10 cFood linepay",
  "",
  "Chill刷 10% 只到 2026/12/31。"
 ],
 [
  "饗饗 INPARADISE",
  "餐飲",
  "rChill5 rFood cFood linepay",
  "饗饗 inparadise",
  "Chill刷 5% 只到 2026/12/31；之後好饗刷 3.3%。"
 ],
 [
  "NAGOMI",
  "餐飲",
  "rChill5 rFood cFood linepay",
  "nagomi",
  "Chill刷 5% 只到 2026/12/31。"
 ],
 [
  "一般餐廳（獨立店）",
  "餐飲",
  "rFood cFood linepay",
  "餐廳 火鍋 燒肉 餐酒館 小吃 居酒屋",
  "Richart 好饗刷認列全臺餐飲（MCC 5811–5814），但速食連鎖、飲料連鎖等走小額支付平台的不算，百貨／飯店內餐廳也不算。"
 ],
 [
  "麥當勞",
  "餐飲",
  "rPay38 cFood linepay",
  "mcdonalds 麥當勞",
  "注意：Richart 好饗刷不認麥當勞（小額支付平台）；要用台新 Pay（TWQR）3.8%，或 CUBE 樂饗購。"
 ],
 [
  "肯德基等速食連鎖",
  "餐飲",
  "cFood linepay",
  "kfc 肯德基 摩斯 漢堡王 速食",
  "Richart 好饗刷不認小額支付平台的速食連鎖；CUBE 樂饗購認列較寬。"
 ],
 [
  "王品集團（瘋 Pay）",
  "餐飲",
  "rFood cFood linepay",
  "王品 瘋pay 原燒 西堤 陶板屋",
  "Richart 好饗刷含王品瘋 Pay 付款。"
 ],
 [
  "Uber Eats",
  "餐飲",
  "rFood cFood",
  "ubereats 外送",
  "Richart 好饗刷／Chill刷皆 3.3%。"
 ],
 [
  "foodpanda",
  "餐飲",
  "rFood cFood",
  "熊貓 外送",
  ""
 ],
 [
  "錢櫃",
  "餐飲",
  "rFood linepay",
  "ktv 唱歌",
  "Richart 好饗刷指定 KTV。"
 ],
 [
  "好樂迪",
  "餐飲",
  "rFood linepay",
  "ktv",
  "Richart 好饗刷指定 KTV。"
 ],
 [
  "ONCOR / sing!go / 享溫馨",
  "餐飲",
  "rFood linepay",
  "oncor singgo 享溫馨 ktv",
  "Richart 好饗刷指定 KTV。"
 ],
 [
  "拓元售票 / KKTIX",
  "餐飲",
  "rFood",
  "拓元 kktix 售票 演唱會",
  "Richart 好饗刷購票娛樂。"
 ],
 [
  "年代售票 / 寬宏 / OPENTIX / FunNow",
  "餐飲",
  "rFood",
  "年代 寬宏 opentix funnow 售票",
  "Richart 好饗刷購票娛樂。"
 ],
 [
  "寶雅",
  "藥妝生活",
  "rDaily linepay",
  "poya",
  ""
 ],
 [
  "康是美",
  "藥妝生活",
  "rPay38 rDaily cFood linepay",
  "cosmed",
  "台新 Pay 3.8% 最高；天天刷 3.3%、CUBE 樂饗購次之。"
 ],
 [
  "屈臣氏",
  "藥妝生活",
  "rDaily cFood linepay",
  "watsons",
  ""
 ],
 [
  "大樹藥局",
  "藥妝生活",
  "rPay38 rDaily linepay",
  "",
  "台新 Pay（TWQR）3.8%。"
 ],
 [
  "杏一醫療",
  "藥妝生活",
  "rDaily linepay",
  "",
  ""
 ],
 [
  "丁丁藥局",
  "藥妝生活",
  "rDaily linepay",
  "",
  ""
 ],
 [
  "佑全保健藥妝",
  "藥妝生活",
  "rDaily linepay",
  "佑全",
  ""
 ],
 [
  "健康人生藥局",
  "藥妝生活",
  "rDaily linepay",
  "",
  ""
 ],
 [
  "新光三越",
  "百貨購物",
  "rPay38 rBig cFood linepay",
  "skm",
  "台新 Pay 3.8% 最高；大筆刷 3.3%、CUBE 樂饗購次之。百貨內專櫃以簽單特店名認定。"
 ],
 [
  "遠東 SOGO",
  "百貨購物",
  "rBig cFood linepay",
  "sogo",
  ""
 ],
 [
  "遠東百貨",
  "百貨購物",
  "rBig cFood linepay",
  "遠百 fed",
  ""
 ],
 [
  "台北 101",
  "百貨購物",
  "rBig cFood linepay",
  "101",
  "百貨店中櫃（如 101 內的 Apple Store）簽單不是百貨名，不算百貨回饋。"
 ],
 [
  "微風廣場",
  "百貨購物",
  "rBig cFood linepay",
  "微風 breeze",
  ""
 ],
 [
  "誠品生活",
  "百貨購物",
  "rBig cFood linepay",
  "誠品 eslite",
  "含誠品線上。"
 ],
 [
  "京站時尚廣場",
  "百貨購物",
  "rBig cFood linepay",
  "京站 qsquare",
  ""
 ],
 [
  "統一時代百貨 / DREAM PLAZA",
  "百貨購物",
  "rBig cFood linepay",
  "統一時代 dream plaza",
  ""
 ],
 [
  "中友百貨",
  "百貨購物",
  "rBig cFood linepay",
  "中友",
  ""
 ],
 [
  "廣三 SOGO",
  "百貨購物",
  "rBig cFood linepay",
  "",
  ""
 ],
 [
  "遠東巨城 Big City",
  "百貨購物",
  "rBig cFood linepay",
  "巨城 bigcity",
  ""
 ],
 [
  "南紡購物中心",
  "百貨購物",
  "rBig cFood linepay",
  "南紡",
  ""
 ],
 [
  "夢時代",
  "百貨購物",
  "rBig cFood linepay",
  "dream mall",
  ""
 ],
 [
  "漢神巨蛋 / 漢神百貨 / 漢神洲際",
  "百貨購物",
  "rBig cFood linepay",
  "漢神",
  ""
 ],
 [
  "Mitsui Shopping Park LaLaport",
  "百貨購物",
  "rBig cFood linepay",
  "lalaport 三井",
  "南港／台中店。"
 ],
 [
  "三創生活",
  "百貨購物",
  "rBig linepay",
  "三創 syntrend",
  ""
 ],
 [
  "BELLAVITA / NOKE 忠泰 / 大葉高島屋",
  "百貨購物",
  "cFood linepay",
  "bellavita noke 高島屋",
  "CUBE 樂饗購指定百貨。"
 ],
 [
  "ATT 4 FUN / 美麗華 / CITYLINK / 秀泰 / 環球",
  "百貨購物",
  "cFood linepay",
  "att 美麗華 citylink 秀泰 環球購物中心",
  "CUBE 樂饗購指定百貨。"
 ],
 [
  "宏匯廣場 / 台茂 / 大江購物中心",
  "百貨購物",
  "cFood linepay",
  "宏匯 台茂 大江",
  "CUBE 樂饗購指定百貨。"
 ],
 [
  "MITSUI OUTLET PARK",
  "百貨購物",
  "rBig cFood linepay",
  "三井 outlet 林口 台中港 台南",
  ""
 ],
 [
  "華泰名品城",
  "百貨購物",
  "rBig cFood linepay",
  "華泰 outlet gloria",
  ""
 ],
 [
  "SKM Park Outlets",
  "百貨購物",
  "rBig cFood linepay",
  "skm park outlet",
  ""
 ],
 [
  "IKEA",
  "百貨購物",
  "rPay38 rBig cSelect linepay",
  "宜家",
  "台新 Pay 3.8% 最高；大筆刷 3.3%、CUBE 集精選 2%。"
 ],
 [
  "特力屋 / HOLA",
  "百貨購物",
  "rBig linepay",
  "特力屋 hola 和樂",
  ""
 ],
 [
  "宜得利 NITORI",
  "百貨購物",
  "rBig linepay",
  "宜得利 nitori",
  ""
 ],
 [
  "瑪黑家居",
  "百貨購物",
  "rBig linepay",
  "瑪黑",
  ""
 ],
 [
  "UNIQLO",
  "百貨購物",
  "rBig linepay",
  "優衣庫",
  "百貨內分店簽單若為百貨名，改走大筆刷百貨認定，一樣 3.3%。"
 ],
 [
  "GU",
  "百貨購物",
  "rBig linepay",
  "",
  ""
 ],
 [
  "ZARA",
  "百貨購物",
  "rBig linepay",
  "",
  ""
 ],
 [
  "NET",
  "百貨購物",
  "rPay38 rBig linepay",
  "",
  "台新 Pay 3.8% 最高。"
 ],
 [
  "神腦 / 燦坤 / 全國電子",
  "百貨購物",
  "rPay38 linepay",
  "神腦 燦坤 全國電子 3c",
  "台新 Pay（TWQR）3.8%。"
 ],
 [
  "lululemon",
  "百貨購物",
  "rChill5 rBig linepay",
  "",
  "Chill刷 5% 至 2026/12/31；之後大筆刷 3.3%。"
 ],
 [
  "Nike / Adidas / New Balance / PUMA",
  "百貨購物",
  "rChill5 linepay",
  "nike adidas nb puma 運動品牌",
  "Chill刷運動品牌 5% 至 2026/12/31，限獨立店／官網。"
 ],
 [
  "Onitsuka Tiger / HOKA / Salomon",
  "百貨購物",
  "rChill5 linepay",
  "onitsuka hoka salomon 鬼塚虎",
  "Chill刷運動品牌 5% 至 2026/12/31。"
 ],
 [
  "蝦皮購物",
  "網購數位",
  "rDigital cDigital linepay",
  "shopee 蝦皮",
  "Richart 數趣刷 3.3% 勝 CUBE 玩數位。"
 ],
 [
  "momo 購物網",
  "網購數位",
  "rDigital cDigital linepay",
  "momo",
  ""
 ],
 [
  "PChome",
  "網購數位",
  "rDigital cDigital",
  "pchome",
  "CUBE 玩數位注意：購物車含儲值票券整筆降 0.3%。"
 ],
 [
  "酷澎 Coupang",
  "網購數位",
  "rDigital cDigital",
  "coupang 酷澎",
  ""
 ],
 [
  "淘寶",
  "網購數位",
  "rDigital cDigital",
  "taobao 淘寶",
  ""
 ],
 [
  "Amazon",
  "網購數位",
  "rDigital",
  "amazon 亞馬遜",
  "海外網站另有 1.5% 國外交易手續費。"
 ],
 [
  "博客來",
  "網購數位",
  "rDigital linepay",
  "books",
  ""
 ],
 [
  "東森購物 / PayEasy / Richart Mart",
  "網購數位",
  "rDigital linepay",
  "東森 payeasy richart mart",
  ""
 ],
 [
  "iHerb / SHEIN / Farfetch / Olive Young",
  "網購數位",
  "rDigital",
  "iherb shein farfetch oliveyoung",
  "海外網站另有 1.5% 國外交易手續費。"
 ],
 [
  "Pinkoi",
  "網購數位",
  "rChill5 linepay",
  "pinkoi",
  "Chill刷 5% 至 2026/12/31。"
 ],
 [
  "Apple 直營 / Studio A",
  "網購數位",
  "rChill33 linepay",
  "apple studio a straight a 蘋果",
  "Chill刷 3.3% 至 2026/12/31；百貨內 Apple Store 不算百貨回饋。"
 ],
 [
  "DJI / Insta360 / GoPro",
  "網購數位",
  "rChill33",
  "dji insta360 gopro",
  "Chill刷 3.3% 至 2026/12/31。"
 ],
 [
  "Netflix",
  "訂閱影音",
  "rChill5 rDigital cDigital",
  "netflix",
  "Chill刷 5% 至 2026/12/31，之後數趣刷 3.3%。訂閱扣款日當天方案要切對。"
 ],
 [
  "Disney+",
  "訂閱影音",
  "rChill5 rDigital cDigital",
  "disney 迪士尼",
  "Chill刷 5% 至 2026/12/31。"
 ],
 [
  "Spotify",
  "訂閱影音",
  "cDigital",
  "spotify",
  "CUBE 玩數位；訂閱扣款日當天要切在玩數位。"
 ],
 [
  "YouTube Premium",
  "訂閱影音",
  "cDigital",
  "youtube premium yt",
  "CUBE 玩數位；透過 App Store／Google Play 訂閱可能不認列，官網直刷較保險。"
 ],
 [
  "愛爾達",
  "訂閱影音",
  "rChill5",
  "elta 愛爾達",
  "Chill刷 5% 至 2026/12/31。"
 ],
 [
  "巴哈姆特 / Animate",
  "訂閱影音",
  "rChill5 linepay",
  "巴哈姆特 animate 動畫瘋",
  "Chill刷 5% 至 2026/12/31。"
 ],
 [
  "BOOK WALKER / 樂天 KOBO / Readmoo 讀墨",
  "訂閱影音",
  "rChill5",
  "bookwalker kobo readmoo 讀墨 電子書",
  "Chill刷 5% 至 2026/12/31。"
 ],
 [
  "WEVERSE / K-MONSTAR / 微樂客",
  "訂閱影音",
  "rChill5",
  "weverse k-monstar 微樂客 追星",
  "Chill刷應援追星 5% 至 2026/12/31。"
 ],
 [
  "五大唱片 / 仙女樹 / FANME / NOL",
  "訂閱影音",
  "rChill5",
  "五大唱片 仙女樹 fanme nol",
  "Chill刷應援追星 5% 至 2026/12/31。"
 ],
 [
  "ChatGPT",
  "訂閱影音",
  "rDigital cDigital",
  "chatgpt openai ai",
  "官網直刷才算；App 內購（App Store／Google Play）不認列。"
 ],
 [
  "Claude",
  "訂閱影音",
  "rDigital cDigital",
  "claude anthropic ai",
  "官網直刷才算。"
 ],
 [
  "Perplexity / Notion / Canva",
  "訂閱影音",
  "rDigital",
  "perplexity notion canva ai",
  "Richart 數趣刷 AI 服務，官網直刷。"
 ],
 [
  "Steam / PlayStation / Nintendo",
  "訂閱影音",
  "rDigital",
  "steam playstation nintendo 遊戲 ps",
  "Richart 數趣刷遊戲影音。"
 ],
 [
  "MyCard / 遊戲橘子",
  "訂閱影音",
  "rDigital linepay",
  "mycard 遊戲橘子 點數",
  ""
 ],
 [
  "Hahow / PressPlay",
  "訂閱影音",
  "rDigital linepay",
  "hahow pressplay 課程",
  "Richart 數趣刷線上課程。"
 ],
 [
  "知識衛星 / Amazing Talker / TutorABC",
  "訂閱影音",
  "rDigital",
  "知識衛星 amazingtalker tutorabc 課程 英文",
  "Richart 數趣刷線上課程。"
 ],
 [
  "台灣高鐵",
  "交通加油",
  "rDaily cTravel linepay",
  "高鐵 thsr",
  "Richart 天天刷 3.3% 勝 CUBE 趣旅行。"
 ],
 [
  "臺鐵",
  "交通加油",
  "rDaily linepay",
  "台鐵 tra 火車",
  ""
 ],
 [
  "Uber（國內叫車）",
  "交通加油",
  "rDaily cTravel",
  "uber 叫車",
  ""
 ],
 [
  "台灣大車隊 / Yoxi / LINE GO / Bolt",
  "交通加油",
  "rDaily linepay",
  "台灣大車隊 yoxi linego bolt 計程車",
  "Richart 天天刷通勤交通。"
 ],
 [
  "中油直營站",
  "交通加油",
  "rDaily cSelect",
  "中油 cpc 加油 直營",
  "限直營站；加盟站不算。Richart 天天刷 3.3% 勝 CUBE 集精選 2%。"
 ],
 [
  "全國加油站",
  "交通加油",
  "rDaily",
  "全國加油",
  ""
 ],
 [
  "台塑石油 / 台亞 / 福懋加油",
  "交通加油",
  "cFormosa",
  "台塑 台亞 福懋 加油",
  "CUBE 台塑家 2% 至 2026/12/31。"
 ],
 [
  "電動車充電站",
  "交通加油",
  "rDaily cSelect",
  "充電 evoasis evalue upower 特急電 車麻吉 停車",
  "Richart 天天刷含全國特急電／EVOASIS／EVALUE／USPACE／車麻吉；CUBE 集精選含 U-POWER 等充電停車。"
 ],
 [
  "台灣代駕",
  "交通加油",
  "rChill10 linepay",
  "代駕",
  "Chill刷 10% 至 2026/12/31。"
 ],
 [
  "Agoda",
  "旅遊海外",
  "rTravel cTravel",
  "agoda 訂房",
  "到店付款以實際扣款日認定方案，記得那天切對；Richart 玩旅刷 3.3% 勝 CUBE 趣旅行。"
 ],
 [
  "Booking.com",
  "旅遊海外",
  "rTravel cTravel",
  "booking 訂房",
  ""
 ],
 [
  "Klook",
  "旅遊海外",
  "rTravel cTravel linepay",
  "klook 票券",
  ""
 ],
 [
  "KKday",
  "旅遊海外",
  "rTravel cTravel linepay",
  "kkday 票券",
  ""
 ],
 [
  "Trip.com",
  "旅遊海外",
  "rTravel linepay",
  "trip 訂房 機票",
  "Richart 玩旅刷 3.3%。"
 ],
 [
  "Airbnb",
  "旅遊海外",
  "rTravel",
  "airbnb 民宿",
  ""
 ],
 [
  "Hotels.com / Expedia",
  "旅遊海外",
  "rTravel",
  "hotels expedia 訂房",
  ""
 ],
 [
  "航空公司官網機票",
  "旅遊海外",
  "rTravel cTravel",
  "機票 華航 長榮 星宇 虎航 國泰航空 樂桃 阿聯酋 新航 日航",
  "限航空公司官網／臨櫃購票，旅行社與 OTA 買機票不算 CUBE 趣旅行。"
 ],
 [
  "雄獅 / 易遊網 / 東南旅遊等旅行社",
  "旅遊海外",
  "rTravel linepay",
  "雄獅 易遊網 東南 可樂 長汎 五福 喜鴻 易飛 燦星 山富 行健 旅行社",
  "Richart 玩旅刷指定旅行社。"
 ],
 [
  "指定飯店集團",
  "旅遊海外",
  "rFood cTravel linepay",
  "飯店 晶華 雲朗 萬豪 煙波 老爺 福華 漢來 君悅 洲際 寒沐 住宿",
  "Richart 好饗刷指定飯店（不含餐券／住宿券）；CUBE 趣旅行指定飯店。"
 ],
 [
  "海外實體消費",
  "旅遊海外",
  "rTravel cTravel dawayOverseas",
  "海外 出國 日本 韓國 歐洲 實體",
  "Richart 玩旅刷 3.3%、CUBE 趣旅行皆需扣 1.5% 國外交易手續費看實質回饋；日韓可用 LINE Pay 的店 DAWAY 4% 最高。"
 ],
 [
  "SUICA / ICOCA / PASMO / WOWPASS",
  "旅遊海外",
  "rTravel",
  "suica icoca pasmo wowpass 西瓜卡 交通卡",
  "Richart 玩旅刷海外交通。"
 ],
 [
  "Grab / Uber（海外）",
  "旅遊海外",
  "rTravel",
  "grab 海外叫車",
  "Richart 玩旅刷海外交通。"
 ],
 [
  "AIRSIM / 海外 eSIM",
  "旅遊海外",
  "rTravel",
  "airsim esim 網路",
  "Richart 玩旅刷。"
 ],
 [
  "日本主題樂園",
  "旅遊海外",
  "cTravel",
  "迪士尼 環球影城 usj 樂園 日本",
  "CUBE 趣旅行含日本三大樂園。"
 ],
 [
  "World Gym / 健身工廠 / Anytime Fitness",
  "健身營養",
  "rChill5 linepay",
  "worldgym 健身工廠 anytime 健身房",
  "Chill刷體態養成 5% 至 2026/12/31。"
 ],
 [
  "超核心 / KX PILATES / 虎鐵健身 / 17FIT",
  "健身營養",
  "rChill5 linepay",
  "超核心 kx pilates 虎鐵 17fit 健身",
  "Chill刷 5% 至 2026/12/31。"
 ],
 [
  "MYPROTEIN / VITABOX / 營養師輕食",
  "健身營養",
  "rChill5 linepay",
  "myprotein vitabox 營養師輕食 高蛋白 保健",
  "Chill刷營養補給 5% 至 2026/12/31。"
 ],
 [
  "好好生醫 / POPCARE / UrMart",
  "健身營養",
  "rChill5 linepay",
  "好好生醫 popcare urmart 保健",
  "Chill刷營養補給 5% 至 2026/12/31。"
 ],
 [
  "LINE Pay 一般店家",
  "一般消費",
  "linepay",
  "linepay line pay 行動支付",
  "不在指定通路名單、但能用 LINE Pay 的店：Richart Pay著刷 2.3%（需切換）或 DAWAY 2%（免切換）。超商、繳稅費除外。"
 ],
 [
  "一般消費（查不到的店）",
  "一般消費",
  "",
  "一般 其他 店家",
  "不在兩張卡指定通路名單的店：中信 1% 保底，贏過 Richart／CUBE 一般消費 0.3%；能用 LINE Pay 或假日時有更高選擇（見上方開關與 LINE Pay 店家）。"
 ],
 [
  "保險費",
  "一般消費",
  "rIns",
  "保費 保險 壽險 產險",
  "Richart 保費免切換 1.3% 無上限（或分 12 期 0 利率，需登錄）；CUBE 保費只有 0.3%。"
 ],
 [
  "繳稅 / 繳費 / 儲值加值",
  "一般消費",
  "noHoliday noCtbc richartZero",
  "繳稅 水電 電信 學費 悠遊卡加值 儲值 etag",
  "兩張切換卡都是 0%，切任何方案都救不了；這類支出不要為了回饋刷這兩張。"
 ],
 [
  "全支付合作通路",
  "一般消費",
  "cPx linepay",
  "全支付 pxpay",
  "CUBE 全支付方案：全支付 App 綁 CUBE 付款 2%（至 2026/12/31，排除儲值、繳費、乘車碼）。"
 ]
];
