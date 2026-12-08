const VOCABULARY_DATA = [
  {
    "hk": "零",
    "sixian": "linˇ",
    "hailu": "lin",
    "zh": "零",
    "en": "Zero (0)",
    "ja": "ゼロ／零 (Zero / Rei)",
    "cat": "數字量詞"
  },
  {
    "hk": "一",
    "sixian": "idˋ",
    "hailu": "id",
    "zh": "一",
    "en": "One (1)",
    "ja": "いち (Ichi)",
    "cat": "數字量詞"
  },
  {
    "hk": "二",
    "sixian": "ngi",
    "hailu": "ngi+",
    "zh": "二",
    "en": "Two (2)",
    "ja": "に (Ni)",
    "cat": "數字量詞"
  },
  {
    "hk": "兩",
    "sixian": "liongˋ",
    "hailu": "liongˇ",
    "zh": "兩（量詞前）",
    "en": "Two (before measure word)",
    "ja": "ふたつ (Futatsu)",
    "cat": "數字量詞"
  },
  {
    "hk": "三",
    "sixian": "samˇ",
    "hailu": "samˋ",
    "zh": "三",
    "en": "Three (3)",
    "ja": "さん (San)",
    "cat": "數字量詞"
  },
  {
    "hk": "四",
    "sixian": "si",
    "hailu": "si+",
    "zh": "四",
    "en": "Four (4)",
    "ja": "よん／し (Yon / Shi)",
    "cat": "數字量詞"
  },
  {
    "hk": "五",
    "sixian": "ngˋ",
    "hailu": "ngˇ",
    "zh": "五",
    "en": "Five (5)",
    "ja": "ご (Go)",
    "cat": "數字量詞"
  },
  {
    "hk": "六",
    "sixian": "liugˋ",
    "hailu": "liug",
    "zh": "六",
    "en": "Six (6)",
    "ja": "ろく (Roku)",
    "cat": "數字量詞"
  },
  {
    "hk": "七",
    "sixian": "cidˋ",
    "hailu": "cid",
    "zh": "七",
    "en": "Seven (7)",
    "ja": "なな／しち (Nana / Shichi)",
    "cat": "數字量詞"
  },
  {
    "hk": "八",
    "sixian": "badˋ",
    "hailu": "bad",
    "zh": "八",
    "en": "Eight (8)",
    "ja": "はち (Hachi)",
    "cat": "數字量詞"
  },
  {
    "hk": "九",
    "sixian": "giuˋ",
    "hailu": "giuˇ",
    "zh": "九",
    "en": "Nine (9)",
    "ja": "きゅう／く (Kyū / Ku)",
    "cat": "數字量詞"
  },
  {
    "hk": "十",
    "sixian": "siibˋ",
    "hailu": "shib",
    "zh": "十",
    "en": "Ten (10)",
    "ja": "じゅう (Jū)",
    "cat": "數字量詞"
  },
  {
    "hk": "十一",
    "sixian": "siibˋ idˋ",
    "hailu": "shib id",
    "zh": "十一",
    "en": "Eleven (11)",
    "ja": "じゅういち (Jūichi)",
    "cat": "數字量詞"
  },
  {
    "hk": "十二",
    "sixian": "siibˋ ngi",
    "hailu": "shib ngi+",
    "zh": "十二",
    "en": "Twelve (12)",
    "ja": "じゅうに (Jūni)",
    "cat": "數字量詞"
  },
  {
    "hk": "十五",
    "sixian": "siibˋ ngˋ",
    "hailu": "shib ngˇ",
    "zh": "十五",
    "en": "Fifteen (15)",
    "ja": "じゅうご (Jūgo)",
    "cat": "數字量詞"
  },
  {
    "hk": "二十",
    "sixian": "ngi siibˋ",
    "hailu": "ngi+ shib",
    "zh": "二十",
    "en": "Twenty (20)",
    "ja": "にじゅう (Nijū)",
    "cat": "數字量詞"
  },
  {
    "hk": "三十",
    "sixian": "samˇ siibˋ",
    "hailu": "samˋ shib",
    "zh": "三十",
    "en": "Thirty (30)",
    "ja": "さんじゅう (Sanjū)",
    "cat": "數字量詞"
  },
  {
    "hk": "五十",
    "sixian": "ngˋ siibˋ",
    "hailu": "ngˇ shib",
    "zh": "五十",
    "en": "Fifty (50)",
    "ja": "ごじゅう (Gojū)",
    "cat": "數字量詞"
  },
  {
    "hk": "一百",
    "sixian": "idˋ bagˋ",
    "hailu": "id bag",
    "zh": "一百",
    "en": "One hundred (100)",
    "ja": "ひゃく (Hyaku)",
    "cat": "數字量詞"
  },
  {
    "hk": "兩百",
    "sixian": "liongˋ bagˋ",
    "hailu": "liongˇ bag",
    "zh": "兩百",
    "en": "Two hundred (200)",
    "ja": "にひゃく (Nihyaku)",
    "cat": "數字量詞"
  },
  {
    "hk": "五百",
    "sixian": "ngˋ bagˋ",
    "hailu": "ngˇ bag",
    "zh": "五百",
    "en": "Five hundred (500)",
    "ja": "ごひゃく (Gohyaku)",
    "cat": "數字量詞"
  },
  {
    "hk": "一千",
    "sixian": "idˋ cienˇ",
    "hailu": "id cienˋ",
    "zh": "一千",
    "en": "One thousand (1,000)",
    "ja": "せん (Sen)",
    "cat": "數字量詞"
  },
  {
    "hk": "兩千",
    "sixian": "liongˋ cienˇ",
    "hailu": "liongˇ cienˋ",
    "zh": "兩千",
    "en": "Two thousand (2,000)",
    "ja": "にせん (Nisen)",
    "cat": "數字量詞"
  },
  {
    "hk": "一萬",
    "sixian": "idˋ van",
    "hailu": "id van+",
    "zh": "一萬",
    "en": "Ten thousand (10,000)",
    "ja": "いちまん (Ichiman)",
    "cat": "數字量詞"
  },
  {
    "hk": "兩萬",
    "sixian": "liongˋ van",
    "hailu": "liongˇ van+",
    "zh": "兩萬",
    "en": "Twenty thousand (20,000)",
    "ja": "にまん (Niman)",
    "cat": "數字量詞"
  },
  {
    "hk": "萬事如意",
    "sixian": "van sii iˇ i",
    "hailu": "van+ shii+ iˇ i+",
    "zh": "萬事如意",
    "en": "May everything go well",
    "ja": "万事如意 (Banji nyoi)",
    "cat": "數字量詞"
  },
  {
    "hk": "千山萬水",
    "sixian": "cienˇ sanˇ van suiˋ",
    "hailu": "cienˋ sanˋ van+ shuiˇ",
    "zh": "千山萬水",
    "en": "Thousands of mountains and rivers",
    "ja": "千山万水 (Senzan bansui)",
    "cat": "數字量詞"
  },
  {
    "hk": "一百分",
    "sixian": "idˋ bagˋ funˇ",
    "hailu": "id bag funˋ",
    "zh": "一百分／滿分",
    "en": "One hundred points / Full score",
    "ja": "百点満点 (Hyakuten manten)",
    "cat": "數字量詞"
  },
  {
    "hk": "食飽吂",
    "sixian": "sidˋ bauˋ mangˇ",
    "hailu": "shid bauˇ mangˋ",
    "zh": "吃飽了嗎",
    "en": "Have you eaten?",
    "ja": "ご飯食べましたか (Gohan tabemashita ka)",
    "cat": "問候日常"
  },
  {
    "hk": "恁仔細",
    "sixian": "anˋ ziiˋ se",
    "hailu": "anˇ ziiˇ seˋ",
    "zh": "非常謝謝",
    "en": "Thank you very much",
    "ja": "ありがとうございます (Arigatō gozaimasu)",
    "cat": "問候日常"
  },
  {
    "hk": "承蒙你",
    "sixian": "siinˇ mungˇ ngiˇ",
    "hailu": "shin mung ngi",
    "zh": "承蒙你／多謝你",
    "en": "Much obliged / Thank you",
    "ja": "お世話になります (Osewa ni narimasu)",
    "cat": "問候日常"
  },
  {
    "hk": "朝晨頭",
    "sixian": "zeuˇ siinˇ teuˇ",
    "hailu": "zhauˋ shin teu",
    "zh": "早晨／早上",
    "en": "Morning / Early morning",
    "ja": "朝 (Asa)",
    "cat": "問候日常"
  },
  {
    "hk": "暗晡夜",
    "sixian": "am buˇ ia",
    "hailu": "amˋ buˋ ia+",
    "zh": "晚上／夜晚",
    "en": "Evening / Night",
    "ja": "夜 (Yoru)",
    "cat": "問候日常"
  },
  {
    "hk": "正來尞",
    "sixian": "zang loiˇ liau",
    "hailu": "zhangˋ loi liau+",
    "zh": "再見／有空再來玩",
    "en": "Goodbye / Come visit again",
    "ja": "また遊びに来てね (Mata asobi ni kite ne)",
    "cat": "問候日常"
  },
  {
    "hk": "行尞",
    "sixian": "hangˇ liau",
    "hailu": "hang liau+",
    "zh": "散步／出門走走",
    "en": "Take a walk / Hang out",
    "ja": "散歩する (Sanpo suru)",
    "cat": "問候日常"
  },
  {
    "hk": "無相干",
    "sixian": "moˇ siongˇ gonˇ",
    "hailu": "mo siongˋ gonˋ",
    "zh": "沒關係／不要緊",
    "en": "It doesn't matter / Never mind",
    "ja": "大丈夫です (Daijōbu desu)",
    "cat": "問候日常"
  },
  {
    "hk": "失禮",
    "sixian": "siidˋ liˇ",
    "hailu": "shid li",
    "zh": "不好意思／對不起",
    "en": "Excuse me / Sorry",
    "ja": "すみません (Sumimasen)",
    "cat": "問候日常"
  },
  {
    "hk": "好得人惜",
    "sixian": "hoˋ dedˋ nginˇ siagˋ",
    "hailu": "hoˇ ded ngin siag",
    "zh": "好可愛／討人喜歡",
    "en": "So adorable / Lovely",
    "ja": "とても可愛い (Totemo kawaii)",
    "cat": "問候日常"
  },
  {
    "hk": "煞猛打拚",
    "sixian": "sadˋ mangˇ daˋ biang",
    "hailu": "sad mang daˇ biangˋ",
    "zh": "勤奮努力打拚",
    "en": "Work hard / Strive diligently",
    "ja": "一生懸命頑張る (Isshōkenmei ganbaru)",
    "cat": "問候日常"
  },
  {
    "hk": "共下",
    "sixian": "kiung ha",
    "hailu": "kiung+ ha+",
    "zh": "一起／共同",
    "en": "Together",
    "ja": "一緒に (Issho ni)",
    "cat": "問候日常"
  },
  {
    "hk": "屋下",
    "sixian": "vugˋ haˇ",
    "hailu": "vug haˋ",
    "zh": "家裡／家園",
    "en": "Home / Household",
    "ja": "家／ふるさと (Ie / Furusato)",
    "cat": "問候日常"
  },
  {
    "hk": "阿姆",
    "sixian": "aˇ meˇ",
    "hailu": "aˋ meˋ",
    "zh": "媽媽／母親",
    "en": "Mother / Mom",
    "ja": "お母さん (Okāsan)",
    "cat": "問候日常"
  },
  {
    "hk": "阿爸",
    "sixian": "aˇ baˇ",
    "hailu": "aˋ baˋ",
    "zh": "爸爸／父親",
    "en": "Father / Dad",
    "ja": "お父さん (Otōsan)",
    "cat": "問候日常"
  },
  {
    "hk": "阿公",
    "sixian": "aˇ gungˇ",
    "hailu": "aˋ gungˋ",
    "zh": "爺爺／外公",
    "en": "Grandfather",
    "ja": "おじいさん (Ojīsan)",
    "cat": "問候日常"
  },
  {
    "hk": "阿婆",
    "sixian": "aˇ poˇ",
    "hailu": "aˋ po",
    "zh": "奶奶／外婆",
    "en": "Grandmother",
    "ja": "おばあさん (Obāsan)",
    "cat": "問候日常"
  },
  {
    "hk": "細妹仔",
    "sixian": "se moi eˋ",
    "hailu": "seˋ moiˋ er",
    "zh": "小女孩／姑娘",
    "en": "Young girl / Maiden",
    "ja": "女の子 (Onnanoko)",
    "cat": "問候日常"
  },
  {
    "hk": "細倈仔",
    "sixian": "se lai eˋ",
    "hailu": "seˋ laiˋ er",
    "zh": "小男孩／少年",
    "en": "Young boy / Lad",
    "ja": "男の子 (Otokonoko)",
    "cat": "問候日常"
  },
  {
    "hk": "好朋友",
    "sixian": "hoˋ penˇ iuˇ",
    "hailu": "hoˇ pen iuˋ",
    "zh": "好朋友",
    "en": "Good friend",
    "ja": "親友 (Shin'yū)",
    "cat": "問候日常"
  },
  {
    "hk": "擂茶",
    "sixian": "luiˇ caˇ",
    "hailu": "lui cha",
    "zh": "客家擂茶",
    "en": "Hakka Ground Tea (Lei Cha)",
    "ja": "擂茶／すりはちゃ (Leicha)",
    "cat": "飲食文化"
  },
  {
    "hk": "粄條",
    "sixian": "banˋ tiauˇ",
    "hailu": "banˇ tiau",
    "zh": "客家粄條",
    "en": "Hakka Flat Rice Noodles",
    "ja": "クイティオ／客家麺 (Kishimen-fū men)",
    "cat": "飲食文化"
  },
  {
    "hk": "粢粑",
    "sixian": "ciˇ baˇ",
    "hailu": "ciˋ baˋ",
    "zh": "客家麻糬",
    "en": "Hakka Mochi",
    "ja": "お餅 (Omochi)",
    "cat": "飲食文化"
  },
  {
    "hk": "菜包",
    "sixian": "coi bauˇ",
    "hailu": "coiˋ bauˋ",
    "zh": "客家菜包（豬籠粄）",
    "en": "Hakka Savory Steamed Bun",
    "ja": "客家野菜まん (Yasaiman)",
    "cat": "飲食文化"
  },
  {
    "hk": "艾粄",
    "sixian": "ngie banˋ",
    "hailu": "ngie+ banˇ",
    "zh": "艾草粄",
    "en": "Mugwort Rice Cake",
    "ja": "よもぎ餅 (Yomogimochi)",
    "cat": "飲食文化"
  },
  {
    "hk": "紅粄",
    "sixian": "fungˇ banˋ",
    "hailu": "fung banˇ",
    "zh": "新丁粄／紅龜粿",
    "en": "Red Tortoise Rice Cake",
    "ja": "紅白餅 (Kōhaku mochi)",
    "cat": "飲食文化"
  },
  {
    "hk": "客家小炒",
    "sixian": "hagˋ gaˇ seuˋ cauˋ",
    "hailu": "hag gaˋ seuˇ cauˇ",
    "zh": "客家小炒",
    "en": "Hakka Stir-Fry",
    "ja": "客家風炒め物 (Hakka itamemono)",
    "cat": "飲食文化"
  },
  {
    "hk": "薑絲大腸",
    "sixian": "giongˇ siiˇ tai congˇ",
    "hailu": "giongˋ siiˋ tai+ chong",
    "zh": "薑絲炒大腸",
    "en": "Stir-fried Intestines with Ginger",
    "ja": "モツの生姜炒め (Motsu shōga itame)",
    "cat": "飲食文化"
  },
  {
    "hk": "梅干扣肉",
    "sixian": "moiˇ gonˇ kieu ngiugˋ",
    "hailu": "moi gonˋ kieuˋ ngiug",
    "zh": "梅干扣肉",
    "en": "Braised Pork with Preserved Mustard",
    "ja": "豚バラの高菜蒸し (Butabara takana mushi)",
    "cat": "飲食文化"
  },
  {
    "hk": "福菜",
    "sixian": "fugˋ coi",
    "hailu": "fug coiˋ",
    "zh": "客家福菜",
    "en": "Hakka Preserved Mustard Greens",
    "ja": "客家高菜漬け (Takana-zuke)",
    "cat": "飲食文化"
  },
  {
    "hk": "桔醬",
    "sixian": "gidˋ jiong",
    "hailu": "gid jiongˋ",
    "zh": "客家金桔醬",
    "en": "Hakka Kumquat Sauce",
    "ja": "キンカンソース (Kinkan sōsu)",
    "cat": "飲食文化"
  },
  {
    "hk": "仙草",
    "sixian": "sienˇ coˋ",
    "hailu": "sienˋ coˇ",
    "zh": "關西仙草",
    "en": "Mesona / Grass Jelly",
    "ja": "仙草ゼリー (Sensō zerī)",
    "cat": "飲食文化"
  },
  {
    "hk": "東方美人茶",
    "sixian": "dungˇ fongˇ miˇ nginˇ caˇ",
    "hailu": "dungˋ fongˋ miˋ ngin cha",
    "zh": "東方美人茶（膨風茶）",
    "en": "Oriental Beauty Oolong Tea",
    "ja": "東方美人茶 (Tōhō bijin-cha)",
    "cat": "飲食文化"
  },
  {
    "hk": "食飯",
    "sixian": "siidˋ fan",
    "hailu": "shid fan+",
    "zh": "吃飯",
    "en": "Eat a meal",
    "ja": "ご飯を食べる (Gohan o taberu)",
    "cat": "飲食文化"
  },
  {
    "hk": "好食",
    "sixian": "hoˋ siidˋ",
    "hailu": "hoˇ shid",
    "zh": "好吃／美味",
    "en": "Delicious / Tasty",
    "ja": "美味しい (Oishii)",
    "cat": "飲食文化"
  },
  {
    "hk": "灶下",
    "sixian": "zo haˇ",
    "hailu": "zoˋ haˋ",
    "zh": "廚房",
    "en": "Kitchen",
    "ja": "台所 (Daidokoro)",
    "cat": "飲食文化"
  },
  {
    "hk": "甜粄",
    "sixian": "tiamˇ banˋ",
    "hailu": "tiam banˇ",
    "zh": "年糕／甜粿",
    "en": "Sweet Rice Cake",
    "ja": "甘いお餅 (Amai omochi)",
    "cat": "飲食文化"
  },
  {
    "hk": "水粄",
    "sixian": "suiˋ banˋ",
    "hailu": "shuiˇ banˇ",
    "zh": "碗粿",
    "en": "Savory Rice Pudding",
    "ja": "お椀蒸し餅 (Owan mushimochi)",
    "cat": "飲食文化"
  },
  {
    "hk": "油桐花",
    "sixian": "iuˇ tungˇ faˇ",
    "hailu": "iu tung faˋ",
    "zh": "油桐花",
    "en": "Tung Blossom",
    "ja": "アブラギリの花 (Aburagiri no hana)",
    "cat": "自然風景"
  },
  {
    "hk": "五月雪",
    "sixian": "ngˋ ngiedˋ siedˋ",
    "hailu": "ngˇ ngied sied",
    "zh": "五月雪（桐花落雪）",
    "en": "May Snow (Falling Tung Petals)",
    "ja": "五月の雪 (Gogatsu no yuki)",
    "cat": "自然風景"
  },
  {
    "hk": "山風",
    "sixian": "sanˇ fungˇ",
    "hailu": "sanˋ fungˋ",
    "zh": "山風",
    "en": "Mountain Breeze",
    "ja": "山風 (Yamakaze)",
    "cat": "自然風景"
  },
  {
    "hk": "山路",
    "sixian": "sanˇ lu",
    "hailu": "sanˋ lu+",
    "zh": "山路／古道",
    "en": "Mountain Trail / Path",
    "ja": "山道 (Yamamichi)",
    "cat": "自然風景"
  },
  {
    "hk": "茶園",
    "sixian": "caˇ ienˇ",
    "hailu": "cha ien",
    "zh": "茶園",
    "en": "Tea Plantation",
    "ja": "茶畑 (Chabatake)",
    "cat": "自然風景"
  },
  {
    "hk": "溪水",
    "sixian": "haiˇ suiˋ",
    "hailu": "kaiˋ shuiˇ",
    "zh": "溪水",
    "en": "Stream Water / Brook",
    "ja": "渓流 (Keiryū)",
    "cat": "自然風景"
  },
  {
    "hk": "日頭",
    "sixian": "ngidˋ teuˇ",
    "hailu": "ngid teu",
    "zh": "太陽／陽光",
    "en": "Sun / Sunshine",
    "ja": "太陽 (Taiyō)",
    "cat": "自然風景"
  },
  {
    "hk": "月光",
    "sixian": "ngiedˋ gongˇ",
    "hailu": "ngied gongˋ",
    "zh": "月亮／月光",
    "en": "Moon / Moonlight",
    "ja": "月明かり (Tsukiakari)",
    "cat": "自然風景"
  },
  {
    "hk": "天星",
    "sixian": "tienˇ senˇ",
    "hailu": "tienˋ senˋ",
    "zh": "星星",
    "en": "Stars",
    "ja": "星 (Hoshi)",
    "cat": "自然風景"
  },
  {
    "hk": "落水",
    "sixian": "logˋ suiˋ",
    "hailu": "log shuiˇ",
    "zh": "下雨",
    "en": "Raining",
    "ja": "雨が降る (Ame ga furu)",
    "cat": "自然風景"
  },
  {
    "hk": "雲霧",
    "sixian": "iunˇ vu",
    "hailu": "iun vu+",
    "zh": "雲霧",
    "en": "Clouds and Mist",
    "ja": "雲霧 (Unmu)",
    "cat": "自然風景"
  },
  {
    "hk": "竹林",
    "sixian": "zugˋ limˇ",
    "hailu": "zhug lim",
    "zh": "竹林",
    "en": "Bamboo Forest",
    "ja": "竹林 (Chikurin)",
    "cat": "自然風景"
  },
  {
    "hk": "桂花香",
    "sixian": "gui faˇ hiongˇ",
    "hailu": "guiˋ faˋ hiongˋ",
    "zh": "桂花香",
    "en": "Osmanthus Fragrance",
    "ja": "金木犀の香り (Kinmokusei no kaori)",
    "cat": "自然風景"
  },
  {
    "hk": "田坵",
    "sixian": "tienˇ kiuˇ",
    "hailu": "tien kiuˋ",
    "zh": "田野／稻田",
    "en": "Rice Paddy / Field",
    "ja": "田んぼ (Tanbo)",
    "cat": "自然風景"
  },
  {
    "hk": "火焰蟲",
    "sixian": "foˋ iam cungˇ",
    "hailu": "foˇ iam+ chung",
    "zh": "螢火蟲",
    "en": "Firefly",
    "ja": "蛍 (Hotaru)",
    "cat": "自然風景"
  },
  {
    "hk": "春風",
    "sixian": "cunˇ fungˇ",
    "hailu": "chunˋ fungˋ",
    "zh": "春風",
    "en": "Spring Breeze",
    "ja": "春風 (Harukaze)",
    "cat": "自然風景"
  },
  {
    "hk": "秋風",
    "sixian": "ciuˇ fungˇ",
    "hailu": "ciuˋ fungˋ",
    "zh": "秋風",
    "en": "Autumn Wind",
    "ja": "秋風 (Akikaze)",
    "cat": "自然風景"
  },
  {
    "hk": "花開",
    "sixian": "faˇ koiˇ",
    "hailu": "faˋ koiˋ",
    "zh": "花開",
    "en": "Flowers Blooming",
    "ja": "花が咲く (Hana ga saku)",
    "cat": "自然風景"
  },
  {
    "hk": "𠊎愛你",
    "sixian": "ngaiˇ oi ngiˇ",
    "hailu": "ngai oiˋ ngi",
    "zh": "我愛你",
    "en": "I love you",
    "ja": "愛してる (Aishiteru)",
    "cat": "情感抒發"
  },
  {
    "hk": "想念",
    "sixian": "siongˋ ngiam",
    "hailu": "siongˇ ngiam+",
    "zh": "想念／思念",
    "en": "Miss / Longing for",
    "ja": "恋しい／会いたい (Koishii / Aitai)",
    "cat": "情感抒發"
  },
  {
    "hk": "心肝肚",
    "sixian": "simˇ gonˇ duˋ",
    "hailu": "simˋ gonˋ duˇ",
    "zh": "心裡面／心坎裡",
    "en": "Deep in my heart",
    "ja": "心の中 (Kokoro no naka)",
    "cat": "情感抒發"
  },
  {
    "hk": "歡喜",
    "sixian": "fonˇ hiˋ",
    "hailu": "fonˋ hiˇ",
    "zh": "開心／歡喜",
    "en": "Happy / Joyful",
    "ja": "嬉しい (Ureshii)",
    "cat": "情感抒發"
  },
  {
    "hk": "毋甘",
    "sixian": "mˇ gamˇ",
    "hailu": "m gamˋ",
    "zh": "捨不得／心疼",
    "en": "Reluctant to part / Feel for",
    "ja": "名残惜しい (Nagorioshii)",
    "cat": "情感抒發"
  },
  {
    "hk": "感謝",
    "sixian": "gamˋ sia",
    "hailu": "gamˇ sia+",
    "zh": "感謝",
    "en": "Gratitude / Thankful",
    "ja": "感謝 (Kansha)",
    "cat": "情感抒發"
  },
  {
    "hk": "陪伴",
    "sixian": "poiˇ pan",
    "hailu": "poi pan+",
    "zh": "陪伴",
    "en": "Accompany / Stay by side",
    "ja": "寄り添う (Yorisou)",
    "cat": "情感抒發"
  },
  {
    "hk": "幸福",
    "sixian": "hen fugˋ",
    "hailu": "hen+ fug",
    "zh": "幸福",
    "en": "Happiness / Bliss",
    "ja": "幸せ (Shiawase)",
    "cat": "情感抒發"
  },
  {
    "hk": "希望",
    "sixian": "hiˇ mong",
    "hailu": "hiˋ mong+",
    "zh": "希望",
    "en": "Hope",
    "ja": "希望 (Kibō)",
    "cat": "情感抒發"
  },
  {
    "hk": "夢想",
    "sixian": "mung siongˋ",
    "hailu": "mung+ siongˇ",
    "zh": "夢想",
    "en": "Dream",
    "ja": "夢 (Yume)",
    "cat": "情感抒發"
  },
  {
    "hk": "故鄉",
    "sixian": "gu hiongˇ",
    "hailu": "guˋ hiongˋ",
    "zh": "故鄉／家鄉",
    "en": "Hometown / Homeland",
    "ja": "故郷 (Kokyō)",
    "cat": "情感抒發"
  },
  {
    "hk": "記憶",
    "sixian": "gi idˋ",
    "hailu": "giˋ id",
    "zh": "記憶／回憶",
    "en": "Memory / Reminiscence",
    "ja": "思い出 (Omoide)",
    "cat": "情感抒發"
  },
  {
    "hk": "永遠",
    "sixian": "iunˋ ienˋ",
    "hailu": "iunˇ ienˇ",
    "zh": "永遠",
    "en": "Forever / Always",
    "ja": "永遠 (Eien)",
    "cat": "情感抒發"
  },
  {
    "hk": "溫暖",
    "sixian": "vunˇ nonˇ",
    "hailu": "vunˋ nonˋ",
    "zh": "溫暖",
    "en": "Warm / Warmth",
    "ja": "温かい (Atatakai)",
    "cat": "情感抒發"
  },
  {
    "hk": "孤單",
    "sixian": "guˇ danˇ",
    "hailu": "guˋ danˋ",
    "zh": "孤單／寂寞",
    "en": "Lonely / Solitary",
    "ja": "寂しい (Sabishii)",
    "cat": "情感抒發"
  },
  {
    "hk": "勇敢",
    "sixian": "iungˋ gamˋ",
    "hailu": "iungˇ gamˇ",
    "zh": "勇敢",
    "en": "Brave / Courageous",
    "ja": "勇敢 (Yūkan)",
    "cat": "情感抒發"
  },
  {
    "hk": "祝福",
    "sixian": "zugˋ fugˋ",
    "hailu": "zhug fug",
    "zh": "祝福",
    "en": "Blessing / Best wishes",
    "ja": "祝福 (Shukufuku)",
    "cat": "情感抒發"
  },
  {
    "hk": "緣分",
    "sixian": "ienˇ fun",
    "hailu": "ien fun+",
    "zh": "緣分",
    "en": "Destiny / Fate",
    "ja": "ご縁 (Go-en)",
    "cat": "情感抒發"
  },
  {
    "hk": "天穿日",
    "sixian": "tienˇ conˇ ngidˋ",
    "hailu": "tienˋ chonˋ ngid",
    "zh": "天穿日（全國客家日）",
    "en": "Sky Mending Day (Hakka Day)",
    "ja": "天穿日・客家の日 (Hakka no hi)",
    "cat": "節慶文化"
  },
  {
    "hk": "義民爺",
    "sixian": "ngi minˇ iaˇ",
    "hailu": "ngi+ min ia",
    "zh": "褒忠義民爺",
    "en": "Yimin Martyrs Deity",
    "ja": "義民爺 (Gimin-ya)",
    "cat": "節慶文化"
  },
  {
    "hk": "藍衫",
    "sixian": "lamˇ samˇ",
    "hailu": "lam samˋ",
    "zh": "客家藍衫",
    "en": "Traditional Hakka Blue Blouse",
    "ja": "客家藍染め衣装 (Aizome ishō)",
    "cat": "節慶文化"
  },
  {
    "hk": "花布",
    "sixian": "faˇ bu",
    "hailu": "faˋ buˋ",
    "zh": "客家花布",
    "en": "Hakka Floral Fabric",
    "ja": "客家花布 (Hakka hananuno)",
    "cat": "節慶文化"
  },
  {
    "hk": "油紙遮",
    "sixian": "iuˇ ziiˋ zaˇ",
    "hailu": "iu ziiˇ zhaˋ",
    "zh": "美濃油紙傘",
    "en": "Oil-paper Umbrella",
    "ja": "和傘・油紙傘 (Wagasa)",
    "cat": "節慶文化"
  },
  {
    "hk": "伙房",
    "sixian": "foˋ fongˇ",
    "hailu": "foˇ fong",
    "zh": "客家三合院／伙房",
    "en": "Hakka Traditional Courtyard House",
    "ja": "客家伝統家屋 (Dentō kaoku)",
    "cat": "節慶文化"
  },
  {
    "hk": "伯公",
    "sixian": "bagˋ gungˇ",
    "hailu": "bag gungˋ",
    "zh": "土地公（伯公）",
    "en": "Earth God (Pak Kung)",
    "ja": "土地神 (Tochigami)",
    "cat": "節慶文化"
  },
  {
    "hk": "掛紙",
    "sixian": "gua ziiˋ",
    "hailu": "guaˋ ziiˇ",
    "zh": "掃墓祭祖",
    "en": "Tomb Sweeping",
    "ja": "お墓参り (Ohakamairi)",
    "cat": "節慶文化"
  },
  {
    "hk": "過年",
    "sixian": "go ngienˇ",
    "hailu": "goˋ ngien",
    "zh": "過農曆新年",
    "en": "Lunar New Year",
    "ja": "旧正月 (Kyūshōgatsu)",
    "cat": "節慶文化"
  },
  {
    "hk": "五月節",
    "sixian": "ngˋ ngiedˋ jiedˋ",
    "hailu": "ngˇ ngied zied",
    "zh": "端午節",
    "en": "Dragon Boat Festival",
    "ja": "端午の節句 (Tango no sekku)",
    "cat": "節慶文化"
  },
  {
    "hk": "八月半",
    "sixian": "badˋ ngiedˋ ban",
    "hailu": "bad ngied banˋ",
    "zh": "中秋節",
    "en": "Mid-Autumn Festival",
    "ja": "中秋の名月 (Chūshū no meigetsu)",
    "cat": "節慶文化"
  },
  {
    "hk": "奉茶",
    "sixian": "fung caˇ",
    "hailu": "fung+ cha",
    "zh": "奉茶文化",
    "en": "Serving Hospitality Tea",
    "ja": "お茶のおもてなし (Ocha no omotenashi)",
    "cat": "節慶文化"
  },
  {
    "hk": "硬頸",
    "sixian": "ngang giangˋ",
    "hailu": "ngang+ giangˇ",
    "zh": "硬頸精神（堅毅不屈）",
    "en": "Tenacious Hakka Spirit",
    "ja": "不屈の精神 (Fukutsu no seishin)",
    "cat": "節慶文化"
  },
  {
    "hk": "晴耕雨讀",
    "sixian": "cinˇ gangˇ iˋ tugˋ",
    "hailu": "cin gangˋ iˇ tug",
    "zh": "晴耕雨讀",
    "en": "Farm in sunshine, read in rain",
    "ja": "晴耕雨読 (Seikō udoku)",
    "cat": "節慶文化"
  },
  {
    "hk": "山歌",
    "sixian": "sanˇ goˇ",
    "hailu": "sanˋ goˋ",
    "zh": "客家山歌",
    "en": "Hakka Mountain Song",
    "ja": "客家山歌 (Hakka sanka)",
    "cat": "音樂創作"
  },
  {
    "hk": "唱山歌",
    "sixian": "cong sanˇ goˇ",
    "hailu": "chongˋ sanˋ goˋ",
    "zh": "唱山歌",
    "en": "Sing a mountain song",
    "ja": "山歌を歌う (Sanka o utau)",
    "cat": "音樂創作"
  },
  {
    "hk": "八音",
    "sixian": "badˋ imˇ",
    "hailu": "bad imˋ",
    "zh": "客家八音",
    "en": "Hakka Bayin Traditional Ensemble",
    "ja": "客家八音 (Hakka hachion)",
    "cat": "音樂創作"
  },
  {
    "hk": "弦仔",
    "sixian": "hienˇ eˋ",
    "hailu": "hien er",
    "zh": "胡琴／弦樂器",
    "en": "Bowed String Instrument",
    "ja": "胡弓 (Kokyū)",
    "cat": "音樂創作"
  },
  {
    "hk": "歌聲",
    "sixian": "goˇ sangˇ",
    "hailu": "goˋ shangˋ",
    "zh": "歌聲",
    "en": "Singing Voice",
    "ja": "歌声 (Utagoe)",
    "cat": "音樂創作"
  },
  {
    "hk": "好聽",
    "sixian": "hoˋ tangˇ",
    "hailu": "hoˇ tangˋ",
    "zh": "好聽／悅耳",
    "en": "Melodious / Pleasant to hear",
    "ja": "心地よい響き (Kokochiyoi hibiki)",
    "cat": "音樂創作"
  },
  {
    "hk": "節奏",
    "sixian": "jiedˋ zeu",
    "hailu": "zied zeuˋ",
    "zh": "節奏",
    "en": "Rhythm / Beat",
    "ja": "リズム (Rizumu)",
    "cat": "音樂創作"
  },
  {
    "hk": "旋律",
    "sixian": "sienˇ ludˋ",
    "hailu": "sien lud",
    "zh": "旋律",
    "en": "Melody",
    "ja": "メロディー (Merodī)",
    "cat": "音樂創作"
  },
  {
    "hk": "青春",
    "sixian": "cinˇ cunˇ",
    "hailu": "cinˋ chunˋ",
    "zh": "青春",
    "en": "Youth",
    "ja": "青春 (Seishun)",
    "cat": "音樂創作"
  },
  {
    "hk": "遠方",
    "sixian": "ienˋ fongˇ",
    "hailu": "ienˇ fongˋ",
    "zh": "遠方",
    "en": "Faraway / Horizon",
    "ja": "遠くへ (Tōku e)",
    "cat": "音樂創作"
  },
  {
    "hk": "自由",
    "sixian": "cii iuˇ",
    "hailu": "cii+ iu",
    "zh": "自由",
    "en": "Freedom",
    "ja": "自由 (Jiyū)",
    "cat": "音樂創作"
  },
  {
    "hk": "飛翔",
    "sixian": "fiˇ siongˇ",
    "hailu": "fiˋ siong",
    "zh": "飛翔",
    "en": "Soar / Fly high",
    "ja": "羽ばたく (Habataku)",
    "cat": "音樂創作"
  },
  {
    "hk": "燈火",
    "sixian": "denˇ foˋ",
    "hailu": "denˋ foˇ",
    "zh": "燈火",
    "en": "Lights / Lantern glow",
    "ja": "灯火 (Tomoshibi)",
    "cat": "音樂創作"
  },
  {
    "hk": "時間",
    "sixian": "siiˇ gienˇ",
    "hailu": "shii gienˋ",
    "zh": "時間",
    "en": "Time",
    "ja": "時間 (Jikan)",
    "cat": "音樂創作"
  },
  {
    "hk": "世界",
    "sixian": "se gie",
    "hailu": "seˋ gieˋ",
    "zh": "世界",
    "en": "World",
    "ja": "世界 (Sekai)",
    "cat": "音樂創作"
  },
  {
    "hk": "故事",
    "sixian": "gu sii",
    "hailu": "guˋ shii+",
    "zh": "故事",
    "en": "Story",
    "ja": "物語 (Monogatari)",
    "cat": "音樂創作"
  }
];

const ZH_TO_HAKKA_RULES = [
  {
    "zh": "一萬",
    "hk": "一萬",
    "sixian": "idˋ van",
    "hailu": "id van+",
    "en": "Ten thousand",
    "ja": "一万"
  },
  {
    "zh": "一千",
    "hk": "一千",
    "sixian": "idˋ cienˇ",
    "hailu": "id cienˋ",
    "en": "One thousand",
    "ja": "千"
  },
  {
    "zh": "一百",
    "hk": "一百",
    "sixian": "idˋ bagˋ",
    "hailu": "id bag",
    "en": "One hundred",
    "ja": "百"
  },
  {
    "zh": "一",
    "hk": "一",
    "sixian": "idˋ",
    "hailu": "id",
    "en": "One",
    "ja": "一"
  },
  {
    "zh": "二",
    "hk": "二",
    "sixian": "ngi",
    "hailu": "ngi+",
    "en": "Two",
    "ja": "二"
  },
  {
    "zh": "三",
    "hk": "三",
    "sixian": "samˇ",
    "hailu": "samˋ",
    "en": "Three",
    "ja": "三"
  },
  {
    "zh": "四",
    "hk": "四",
    "sixian": "si",
    "hailu": "si+",
    "en": "Four",
    "ja": "四"
  },
  {
    "zh": "五",
    "hk": "五",
    "sixian": "ngˋ",
    "hailu": "ngˇ",
    "en": "Five",
    "ja": "五"
  },
  {
    "zh": "六",
    "hk": "六",
    "sixian": "liugˋ",
    "hailu": "liug",
    "en": "Six",
    "ja": "六"
  },
  {
    "zh": "七",
    "hk": "七",
    "sixian": "cidˋ",
    "hailu": "cid",
    "en": "Seven",
    "ja": "七"
  },
  {
    "zh": "八",
    "hk": "八",
    "sixian": "badˋ",
    "hailu": "bad",
    "en": "Eight",
    "ja": "八"
  },
  {
    "zh": "九",
    "hk": "九",
    "sixian": "giuˋ",
    "hailu": "giuˇ",
    "en": "Nine",
    "ja": "九"
  },
  {
    "zh": "十",
    "hk": "十",
    "sixian": "siibˋ",
    "hailu": "shib",
    "en": "Ten",
    "ja": "十"
  },
  {
    "zh": "吃飽了嗎",
    "hk": "食飽吂",
    "sixian": "sidˋ bauˋ mangˇ",
    "hailu": "shid bauˇ mangˋ",
    "en": "Have you eaten",
    "ja": "ご飯食べたかな"
  },
  {
    "zh": "非常謝謝",
    "hk": "恁仔細",
    "sixian": "anˋ ziiˋ se",
    "hailu": "anˇ ziiˇ seˋ",
    "en": "Thank you so much",
    "ja": "本当にありがとう"
  },
  {
    "zh": "謝謝你",
    "hk": "承蒙你",
    "sixian": "siinˇ mungˇ ngiˇ",
    "hailu": "shin mung ngi",
    "en": "Thank you",
    "ja": "ありがとう"
  },
  {
    "zh": "感謝",
    "hk": "感謝",
    "sixian": "gamˋ sia",
    "hailu": "gamˇ sia+",
    "en": "Grateful",
    "ja": "感謝してる"
  },
  {
    "zh": "桐花開",
    "hk": "桐花開",
    "sixian": "tungˇ faˇ koiˇ",
    "hailu": "tung faˋ koiˋ",
    "en": "Tung blossoms bloom",
    "ja": "桐の花が咲く"
  },
  {
    "zh": "油桐花",
    "hk": "油桐花",
    "sixian": "iuˇ tungˇ faˇ",
    "hailu": "iu tung faˋ",
    "en": "Tung blossom",
    "ja": "アブラギリの花"
  },
  {
    "zh": "桐花",
    "hk": "桐花",
    "sixian": "tungˇ faˇ",
    "hailu": "tung faˋ",
    "en": "Tung flower",
    "ja": "桐の花"
  },
  {
    "zh": "五月雪",
    "hk": "五月雪",
    "sixian": "ngˋ ngiedˋ siedˋ",
    "hailu": "ngˇ ngied sied",
    "en": "May snow",
    "ja": "五月の雪"
  },
  {
    "zh": "山風",
    "hk": "山風",
    "sixian": "sanˇ fungˇ",
    "hailu": "sanˋ fungˋ",
    "en": "Mountain breeze",
    "ja": "山風"
  },
  {
    "zh": "山路",
    "hk": "山路",
    "sixian": "sanˇ lu",
    "hailu": "sanˋ lu+",
    "en": "Mountain trail",
    "ja": "山道"
  },
  {
    "zh": "媽媽",
    "hk": "阿姆",
    "sixian": "aˇ meˇ",
    "hailu": "aˋ meˋ",
    "en": "Mother",
    "ja": "お母さん"
  },
  {
    "zh": "阿姆",
    "hk": "阿姆",
    "sixian": "aˇ meˇ",
    "hailu": "aˋ meˋ",
    "en": "Mom",
    "ja": "お母さん"
  },
  {
    "zh": "爸爸",
    "hk": "阿爸",
    "sixian": "aˇ baˇ",
    "hailu": "aˋ baˋ",
    "en": "Father",
    "ja": "お父さん"
  },
  {
    "zh": "擂茶",
    "hk": "擂茶",
    "sixian": "luiˇ caˇ",
    "hailu": "lui cha",
    "en": "Hakka tea",
    "ja": "擂茶"
  },
  {
    "zh": "小女孩",
    "hk": "細妹仔",
    "sixian": "se moi eˋ",
    "hailu": "seˋ moiˋ er",
    "en": "Young girl",
    "ja": "女の子"
  },
  {
    "zh": "姑娘",
    "hk": "細妹仔",
    "sixian": "se moi eˋ",
    "hailu": "seˋ moiˋ er",
    "en": "Maiden",
    "ja": "娘さん"
  },
  {
    "zh": "唱歌",
    "hk": "唱山歌",
    "sixian": "cong sanˇ goˇ",
    "hailu": "chongˋ sanˋ goˋ",
    "en": "Sing a song",
    "ja": "歌を歌う"
  },
  {
    "zh": "真好聽",
    "hk": "真好聽",
    "sixian": "ziinˇ hoˋ tangˇ",
    "hailu": "zhinˋ hoˇ tangˋ",
    "en": "Sounds so sweet",
    "ja": "とても綺麗"
  },
  {
    "zh": "好聽",
    "hk": "好聽",
    "sixian": "hoˋ tangˇ",
    "hailu": "hoˇ tangˋ",
    "en": "Melodious",
    "ja": "心地よい"
  },
  {
    "zh": "陪伴",
    "hk": "陪伴",
    "sixian": "poiˇ pan",
    "hailu": "poi pan+",
    "en": "By my side",
    "ja": "寄り添う"
  },
  {
    "zh": "一起",
    "hk": "共下",
    "sixian": "kiung ha",
    "hailu": "kiung+ ha+",
    "en": "Together",
    "ja": "一緒に"
  },
  {
    "zh": "故鄉",
    "hk": "故鄉",
    "sixian": "gu hiongˇ",
    "hailu": "guˋ hiongˋ",
    "en": "Hometown",
    "ja": "故郷"
  },
  {
    "zh": "家鄉",
    "hk": "故鄉",
    "sixian": "gu hiongˇ",
    "hailu": "guˋ hiongˋ",
    "en": "Homeland",
    "ja": "ふるさと"
  },
  {
    "zh": "客家",
    "hk": "客家",
    "sixian": "hagˋ gaˇ",
    "hailu": "hag gaˋ",
    "en": "Hakka",
    "ja": "客家"
  },
  {
    "zh": "歌聲",
    "hk": "歌聲",
    "sixian": "goˇ sangˇ",
    "hailu": "goˋ shangˋ",
    "en": "Singing voice",
    "ja": "歌声"
  },
  {
    "zh": "遠方",
    "hk": "遠方",
    "sixian": "ienˋ fongˇ",
    "hailu": "ienˇ fongˋ",
    "en": "Faraway",
    "ja": "遠くへ"
  },
  {
    "zh": "我愛你",
    "hk": "𠊎愛你",
    "sixian": "ngaiˇ oi ngiˇ",
    "hailu": "ngai oiˋ ngi",
    "en": "I love you",
    "ja": "愛してる"
  },
  {
    "zh": "我們",
    "hk": "𠊎兜",
    "sixian": "ngaiˇ deuˇ",
    "hailu": "ngai deuˋ",
    "en": "We / Us",
    "ja": "私たち"
  },
  {
    "zh": "我",
    "hk": "𠊎",
    "sixian": "ngaiˇ",
    "hailu": "ngai",
    "en": "I / Me",
    "ja": "私"
  },
  {
    "zh": "你",
    "hk": "你",
    "sixian": "ngiˇ",
    "hailu": "ngi",
    "en": "You",
    "ja": "あなた"
  },
  {
    "zh": "愛",
    "hk": "愛",
    "sixian": "oi",
    "hailu": "oiˋ",
    "en": "Love",
    "ja": "愛"
  },
  {
    "zh": "想念",
    "hk": "想念",
    "sixian": "siongˋ ngiam",
    "hailu": "siongˇ ngiam+",
    "en": "Missing you",
    "ja": "恋しい"
  },
  {
    "zh": "月光",
    "hk": "月光",
    "sixian": "ngiedˋ gongˇ",
    "hailu": "ngied gongˋ",
    "en": "Moonlight",
    "ja": "月光"
  },
  {
    "zh": "太陽",
    "hk": "日頭",
    "sixian": "ngidˋ teuˇ",
    "hailu": "ngid teu",
    "en": "Sunshine",
    "ja": "太陽"
  },
  {
    "zh": "星星",
    "hk": "天星",
    "sixian": "tienˇ senˇ",
    "hailu": "tienˋ senˋ",
    "en": "Stars",
    "ja": "星"
  },
  {
    "zh": "夢想",
    "hk": "夢想",
    "sixian": "mung siongˋ",
    "hailu": "mung+ siongˇ",
    "en": "Dream",
    "ja": "夢"
  },
  {
    "zh": "希望",
    "hk": "希望",
    "sixian": "hiˇ mong",
    "hailu": "hiˋ mong+",
    "en": "Hope",
    "ja": "希望"
  },
  {
    "zh": "幸福",
    "hk": "幸福",
    "sixian": "hen fugˋ",
    "hailu": "hen+ fug",
    "en": "Happiness",
    "ja": "幸せ"
  },
  {
    "zh": "努力打拚",
    "hk": "煞猛打拚",
    "sixian": "sadˋ mangˇ daˋ biang",
    "hailu": "sad mang daˇ biangˋ",
    "en": "Work hard",
    "ja": "頑張る"
  },
  {
    "zh": "打拚",
    "hk": "打拚",
    "sixian": "daˋ biang",
    "hailu": "daˇ biangˋ",
    "en": "Strive",
    "ja": "頑張る"
  },
  {
    "zh": "茶園",
    "hk": "茶園",
    "sixian": "caˇ ienˇ",
    "hailu": "cha ien",
    "en": "Tea garden",
    "ja": "茶畑"
  },
  {
    "zh": "溪水",
    "hk": "溪水",
    "sixian": "haiˇ suiˋ",
    "hailu": "kaiˋ shuiˇ",
    "en": "Stream",
    "ja": "せせらぎ"
  },
  {
    "zh": "風",
    "hk": "風",
    "sixian": "fungˇ",
    "hailu": "fungˋ",
    "en": "Wind",
    "ja": "風"
  },
  {
    "zh": "花",
    "hk": "花",
    "sixian": "faˇ",
    "hailu": "faˋ",
    "en": "Flower",
    "ja": "花"
  },
  {
    "zh": "香",
    "hk": "香",
    "sixian": "hiongˇ",
    "hailu": "hiongˋ",
    "en": "Fragrant",
    "ja": "香り"
  },
  {
    "zh": "的",
    "hk": "个",
    "sixian": "ge",
    "hailu": "geˋ",
    "en": "of",
    "ja": "の"
  },
  {
    "zh": "在",
    "hk": "在",
    "sixian": "cai",
    "hailu": "cai+",
    "en": "in / at",
    "ja": "で"
  },
  {
    "zh": "有",
    "hk": "有",
    "sixian": "iuˇ",
    "hailu": "iuˋ",
    "en": "have",
    "ja": "ある"
  },
  {
    "zh": "走",
    "hk": "行",
    "sixian": "hangˇ",
    "hailu": "hang",
    "en": "walk",
    "ja": "歩く"
  },
  {
    "zh": "吹過",
    "hk": "吹過",
    "sixian": "coiˇ go",
    "hailu": "choiˋ goˋ",
    "en": "blows past",
    "ja": "吹き抜ける"
  },
  {
    "zh": "煮",
    "hk": "煮",
    "sixian": "zuˋ",
    "hailu": "zhuˇ",
    "en": "cook / brew",
    "ja": "淹れる"
  }
];

const SONG_TEMPLATES = {
  "tung-blossom": {
    "title": "《五月雪・桐花風》 (May Snow & Tung Breeze)",
    "style_en": "Taiwanese Hakka folk pop, acoustic fingerpicking guitar, soft bamboo flute, warm strings, nostalgic mountain town atmosphere, 88 BPM",
    "lyrics": {
      "sixian-en": "[Intro]\n(Acoustic guitar fingerpicking with gentle mountain breeze)\n\n[Verse 1]\n山風吹過桐花開 (sanˇ fungˇ coiˇ go tungˇ faˇ koiˇ)\n五月雪落滿山路 (ngˋ ngiedˋ siedˋ logˋ manˇ sanˇ lu)\n細妹仔行過竹林邊 (se moi eˋ hangˇ go zugˋ limˇ bienˇ)\n笑聲比溪水還清甜 (siau sangˇ biˋ haiˇ suiˋ hanˇ cinˇ tiamˇ)\n\n[Chorus]\nOh, May snow falling down on the mountain trail\n𠊎愛這片故鄉个天星 (ngaiˇ oi liaˋ pien gu hiongˇ ge tienˇ senˇ)\nCarry my dream across the breeze\n唱出最溫暖个客家山歌 (cong cudˋ zui vunˇ nonˇ ge hagˋ gaˇ sanˇ goˇ)",
      "hailu-zh": "[Verse 1]\n山風吹過桐花開 (sanˋ fungˋ choiˋ goˋ tung faˋ koiˋ)\n五月雪落滿山路 (ngˇ ngied sied log manˇ sanˋ lu+)\n細妹仔行過竹林邊 (seˋ moiˋ er hang goˋ zhug lim bienˋ)\n記憶裡最美的風景\n\n[Chorus]\n白色花瓣隨風飄向遠方\n𠊎兜共下唱山歌 (ngai deuˋ kiung+ ha+ chongˋ sanˋ goˋ)\n把故鄉的溫柔放在心肝肚 (simˋ gonˋ duˇ)",
      "sixian-ja": "[Verse 1]\n山風吹過桐花開 (sanˇ fungˇ coiˇ go tungˇ faˇ koiˇ)\n五月の雪が山道に舞い降りる (Gogatsu no yuki ga yamamichi ni maioriru)\n細妹仔行尞茶園邊 (se moi eˋ hangˇ liau caˇ ienˇ bienˇ)\n\n[Chorus]\n恁仔細，這片土地个溫暖 (anˋ ziiˋ se, liaˋ pien tuˋ ti ge vunˇ nonˇ)\nふるさとへの愛を歌おう (Furusato e no ai o utaō)",
      "pure-hakka": "[Verse 1 - 四縣腔]\n朝晨頭日頭照茶園 (zeuˇ siinˇ teuˇ ngidˋ teuˇ zeu caˇ ienˇ)\n山風吹過油桐花 (sanˇ fungˇ coiˇ go iuˇ tungˇ faˇ)\n\n[Chorus - 雙腔合唱]\n共下唱山歌 (kiung ha cong sanˇ goˇ / kiung+ ha+ chongˋ sanˋ goˋ)\n承蒙你陪伴𠊎 (siinˇ mungˇ ngiˇ poiˇ pan ngaiˇ)"
    }
  },
  "hometown-food": {
    "title": "《阿姆个灶下香》 (Mother's Kitchen Aroma)",
    "style_en": "Heartwarming Hakka acoustic ballad, upright bass, light percussion, cozy family dinner vibe, storytelling vocals, 82 BPM",
    "lyrics": {
      "sixian-en": "[Verse 1]\n暗晡夜燈火照屋下 (am buˇ ia denˇ foˋ zeu vugˋ haˇ)\n阿姆在灶下煮粄條 (aˇ meˇ cai zo haˇ zuˋ banˋ tiauˇ)\n擂茶香氣飄過竹林 (luiˇ caˇ hiongˇ hi piauˇ go zugˋ limˇ)\n一句「食飽吂」最溫暖 (idˋ gi sidˋ bauˋ mangˇ zui vunˇ nonˇ)\n\n[Chorus]\nTaste of home, flavors of love\n恁仔細阿姆个辛苦 (anˋ ziiˋ se aˇ meˇ ge sinˇ kuˋ)\n這碗熱湯永遠守護𠊎 (liaˋ vonˋ ngiedˋ tongˇ iunˋ ienˋ suˋ fu ngaiˇ)",
      "hailu-zh": "[Verse 1]\n暗晡夜燈火照屋下 (amˋ buˋ ia+ denˋ foˇ zhauˋ vug haˋ)\n阿姆在灶下忙進忙出 (aˋ meˋ cai+ zoˋ haˋ)\n\n[Chorus]\n一聲「食飽吂」(shid bauˇ mangˋ) 融化了所有疲憊\n阿姆的笑容就是最幸福的味道",
      "sixian-ja": "[Verse 1]\n暗晡夜月光光 (am buˇ ia ngiedˋ gongˇ gongˇ)\n台所から香る擂茶の香り (Daidokoro kara kaoru leicha no kaori)\n\n[Chorus]\nおかえり、温かいご飯があるよ (Okaeri, atatakai gohan ga aru yo)\n承蒙你一路由頭到尾个陪伴 (siinˇ mungˇ ngiˇ idˋ lu iuˇ teuˇ do muiˇ ge poiˇ pan)",
      "pure-hakka": "[Verse 1]\n朝晨頭食菜包配仙草 (zeuˇ siinˇ teuˇ siidˋ coi bauˇ poi sienˇ coˋ)\n暗晡夜食粢粑配東方美人茶 (am buˇ ia siidˋ ciˇ baˇ poi dungˇ fongˇ miˇ nginˇ caˇ)\n\n[Chorus]\n好食！好食！真好食！(hoˋ siidˋ! ziinˇ hoˋ siidˋ!)"
    }
  },
  "youth-dream": {
    "title": "《硬頸青春路》 (Tenacious Youth)",
    "style_en": "Modern Hakka indie rock & pop-punk, energetic electric guitars, driving drums, anthemic youth chorus, 128 BPM",
    "lyrics": {
      "sixian-en": "[Verse 1]\n離開故鄉坐上火車 (liˇ koiˇ gu hiongˇ co song foˋ caˇ)\n背著背包向遠方飛翔 (boi den boiˇ bauˇ hiong ienˋ fongˇ fiˇ siongˇ)\n\n[Chorus]\nWe got that Hakka spirit, never backing down!\n煞猛打拚向世界出發 (sadˋ mangˇ daˋ biang hiong se gie cudˋ fadˋ)",
      "hailu-zh": "[Verse 1]\n城市的燈火閃爍不停\n𠊎帶著客家人的硬頸精神 (ngai daiˋ zhog hag gaˋ ngin ngang+ giangˇ zhinˋ shin)\n\n[Chorus]\n煞猛打拚！不要怕風雨 (sad mang daˇ biangˋ)",
      "sixian-ja": "[Verse 1]\n遠い街で夢を追いかける (Tōi machi de yume o oikakeru)\n細倈仔煞猛打拚每一日 (se lai eˋ sadˋ mangˇ daˋ biang muiˇ idˋ ngidˋ)\n\n[Chorus]\n負けないで、自分の道を信じて (Makenaide, jibun no michi o shinjite)",
      "pure-hakka": "[Verse 1]\n青年返鄉耕茶園 (cinˇ ngienˇ fanˋ hiongˇ gangˇ caˇ ienˇ)\n\n[Chorus]\n煞猛打拚共下行 (sadˋ mangˇ daˋ biang kiung ha hangˇ)"
    }
  },
  "tea-mountain": {
    "title": "《雲霧茶山謠》 (Misty Tea Mountain Ballad)",
    "style_en": "Chill lo-fi folk with traditional Chinese guzheng, soft rain ambience, relaxing acoustic Rhodes piano, 76 BPM",
    "lyrics": {
      "sixian-en": "[Verse 1]\n雲霧輕輕繞過茶園 (iunˇ vu kiangˇ kiangˇ ngiau go caˇ ienˇ)\n東方美人茶葉帶桂花香 (dungˇ fongˇ miˇ nginˇ caˇ iab dai gui faˇ hiongˇ)\n\n[Chorus]\nBreathe in the mist, let the worries fade\n奉茶一杯敬天星與月光 (fung caˇ idˋ buiˇ gin tienˇ senˇ iˋ ngiedˋ gongˇ)",
      "hailu-zh": "[Verse 1]\n清晨的雲霧漫過山頭\n茶園裡露水閃閃發亮 (cha ien)\n\n[Chorus]\n心靜下來聽溪水唱歌 (kaiˋ shuiˇ chongˋ goˋ)",
      "sixian-ja": "[Verse 1]\n朝霧に包まれる茶畑 (Asagiri ni tsutsumareru chabatake)\n\n[Chorus]\n山風吹過真涼爽 (sanˇ fungˇ coiˇ go ziinˇ liongˇ songˋ)",
      "pure-hakka": "[Verse 1]\n採茶細妹唱山歌 (caiˋ caˇ se moi cong sanˇ goˇ)\n\n[Chorus]\n奉茶結緣滿人間 (fung caˇ giedˋ ienˇ manˇ nginˇ gienˇ)"
    }
  },
  "modern-love": {
    "title": "《月光下个約定》 (Promise Under the Moonlight)",
    "style_en": "Smooth R&B and City Pop duet, warm electric piano, groovy bassline, romantic late-night vibe, 96 BPM",
    "lyrics": {
      "sixian-en": "[Verse 1]\n暗晡夜月光華華 (am buˇ ia ngiedˋ gongˇ faˇ faˇ)\n火焰蟲在溪水邊飛翔 (foˋ iam cungˇ cai haiˇ suiˋ bienˇ fiˇ siongˇ)\n\n[Chorus]\nUnder the moonlight, you and I\n𠊎愛你，這句話放在心肝肚 (ngaiˇ oi ngiˇ, liaˋ gi fa piong cai simˇ gonˇ duˋ)",
      "hailu-zh": "[Verse 1]\n火焰蟲點亮了夏夜的浪漫 (foˇ iam+ chung)\n\n[Chorus]\n𠊎愛你 (ngai oiˋ ngi)，只想與你共下看遍世界風景",
      "sixian-ja": "[Verse 1]\n月明かりの下で君と歩く (Tsukiakari no shita de kimi to aruku)\n\n[Chorus]\n愛してる、ずっとそばにいるよ (Aishiteru, zutto soba ni iru yo)\n𠊎愛你 (ngaiˇ oi ngiˇ)",
      "pure-hakka": "[Verse 1]\n天星眨目看𠊎兜 (tienˇ senˇ zabˋ mugˋ kon ngaiˇ deuˇ)\n\n[Chorus]\n一生一世共下行 (idˋ senˇ idˋ se kiung ha hangˇ)"
    }
  },
  "festival-joy": {
    "title": "《鬧熱客家慶典》 (Joyful Hakka Celebration)",
    "style_en": "Upbeat Hakka Bayin suona fusion with modern electronic dance pop, festive drums, joyful group chants, 124 BPM",
    "lyrics": {
      "sixian-en": "[Verse 1]\n天穿日到來真鬧熱 (tienˇ conˇ ngidˋ do loiˇ ziinˇ nau ngied)\n花布藍衫穿起來 (faˇ bu lamˇ samˇ conˇ hiˋ loiˇ)\n\n[Chorus]\nClap your hands, celebrate together!\n歡迎大家正來尞 (fonˇ ngiangˇ tai gaˇ zang loiˇ liau)",
      "hailu-zh": "[Verse 1]\n客家花布隨風飛揚 (hag gaˋ faˋ buˋ)\n\n[Chorus]\n歡喜過節慶團圓 (fonˋ hiˇ)",
      "sixian-ja": "[Verse 1]\nお祭りの太鼓が鳴り響く (Omatsuri no taiko ga narihibiku)\n\n[Chorus]\n天穿日快樂、正來尞！ (tienˇ conˇ ngidˋ kuai logˋ, zang loiˇ liau!)",
      "pure-hakka": "[Verse 1]\n八音吹響天穿日 (badˋ imˇ coiˇ hiongˋ tienˇ conˇ ngidˋ)\n\n[Chorus]\n歡喜鬧熱唱山歌 (fonˇ hiˋ nau ngied cong sanˇ goˇ)"
    }
  }
};
