// LingoTree Universal Language Pack: 日本語 (Zero -> N1 Core Pack)
window.LINGOTREE_PACKS = window.LINGOTREE_PACKS || {};
window.LINGOTREE_PACKS.ja = {
  "id": "ja",
  "name": "日本語",
  "englishName": "Japanese",
  "version": "2.0.0-DeepLesson",
  "profile": {
    "hasWordSpaces": false,
    "annotationLayers": [
      "furigana",
      "morphology"
    ],
    "defaultRubyVisible": true,
    "ttsLocale": "ja-JP",
    "levelSystem": "JLPT",
    "scriptNote": "SOV 语序 · 助词标明关系 · 动词居尾变形"
  },
  "placements": [
    {
      "id": "zero",
      "label": "零基础起步",
      "desc": "从平假名拍节与听辨根系开始扎实扎根",
      "masteredIds": [],
      "availableIds": [
        "ja-root-01"
      ]
    },
    {
      "id": "skip_roots",
      "label": "跳过根系（已会五十音）",
      "desc": "标熟五十音与片假名，直接进入核心语序与助词主干",
      "masteredIds": [
        "ja-root-01",
        "ja-root-02",
        "ja-root-03"
      ],
      "availableIds": [
        "ja-trunk-01"
      ]
    },
    {
      "id": "n5_done",
      "label": "N5 已会（直奔动词变形枢纽）",
      "desc": "跳过基础句型，主攻「て形」「简体」「意愿与经历」",
      "masteredIds": [
        "ja-root-01",
        "ja-root-02",
        "ja-root-03",
        "ja-trunk-01",
        "ja-trunk-02",
        "ja-trunk-03",
        "ja-trunk-04",
        "ja-trunk-05",
        "ja-trunk-06",
        "ja-trunk-07",
        "ja-trunk-08",
        "ja-trunk-09"
      ],
      "availableIds": [
        "ja-trunk-10",
        "ja-trunk-13",
        "ja-trunk-14"
      ]
    },
    {
      "id": "n4_n3",
      "label": "N4/N3 进阶（长句与高阶树冠）",
      "desc": "主干已稳固，专攻名词修饰长句、被动使役、敬语与推量",
      "masteredIds": [
        "ja-root-01",
        "ja-root-02",
        "ja-root-03",
        "ja-trunk-01",
        "ja-trunk-02",
        "ja-trunk-03",
        "ja-trunk-04",
        "ja-trunk-05",
        "ja-trunk-06",
        "ja-trunk-07",
        "ja-trunk-08",
        "ja-trunk-09",
        "ja-trunk-10",
        "ja-trunk-11",
        "ja-trunk-12",
        "ja-trunk-13",
        "ja-trunk-14",
        "ja-trunk-15"
      ],
      "availableIds": [
        "ja-trunk-17",
        "ja-trunk-18",
        "ja-trunk-19",
        "ja-trunk-20",
        "ja-adv-01",
        "ja-adv-02",
        "ja-adv-03"
      ]
    },
    {
      "id": "n1_sprint",
      "label": "冲刺 JLPT N1（书面逻辑与社论长难句）",
      "desc": "点亮 N5~N2 全部骨架，直接进入 N1 书面句型簇与长句透视",
      "masteredIds": [
        "ja-root-01",
        "ja-root-02",
        "ja-root-03",
        "ja-trunk-01",
        "ja-trunk-02",
        "ja-trunk-03",
        "ja-trunk-04",
        "ja-trunk-05",
        "ja-trunk-06",
        "ja-trunk-07",
        "ja-trunk-08",
        "ja-trunk-09",
        "ja-trunk-10",
        "ja-trunk-11",
        "ja-trunk-12",
        "ja-trunk-13",
        "ja-trunk-14",
        "ja-trunk-15",
        "ja-trunk-17",
        "ja-trunk-18",
        "ja-trunk-19",
        "ja-trunk-20",
        "ja-adv-01",
        "ja-adv-02",
        "ja-adv-03"
      ],
      "availableIds": [
        "ja-n1-01",
        "ja-n1-02",
        "ja-n1-03"
      ]
    }
  ],
  "nodes": [
    {
      "id": "ja-root-01",
      "layer": "root",
      "tier": 0,
      "col": 0,
      "level": "入门",
      "title": "平假名与拍节听辨",
      "shortFormula": "あ・い・う・え・お（等时一拍）",
      "prerequisites": [],
      "mentalModel": "日语的节奏单位是「拍（Mora）」，每个假名几乎占等长的一拍。初期不必埋头抄写百遍，先让耳朵把清脆的元音与音节边界听出来。",
      "coreChunks": [
        {
          "text": "おはよう",
          "reading": "おはよう",
          "meaning": "早上好（4拍）"
        },
        {
          "text": "ありがとう",
          "reading": "ありがとう",
          "meaning": "谢谢（5拍）"
        },
        {
          "text": "すみません",
          "reading": "すみません",
          "meaning": "不好意思/请问（5拍）"
        }
      ],
      "quickDrill": [
        {
          "audio": "ありがとう",
          "options": [
            "ありがとう",
            "おはよう",
            "さようなら",
            "こんにちは"
          ],
          "answer": "ありがとう",
          "hint": "谢谢（5拍）"
        },
        {
          "audio": "おはよう",
          "options": [
            "おやすみ",
            "おはよう",
            "ありがとう",
            "ただいま"
          ],
          "answer": "おはよう",
          "hint": "早上好"
        }
      ]
    },
    {
      "id": "ja-root-02",
      "layer": "root",
      "tier": 0,
      "col": 1,
      "level": "入门",
      "title": "促音、长音与浊音边界",
      "shortFormula": "きて vs きって / おばさん vs おばあさん",
      "prerequisites": [
        "ja-root-01"
      ],
      "mentalModel": "中国人听日语最容易糊成一片的地方就是「促音（停顿一拍）」和「长音（拉长一拍）」。分清拍子，意思才不会从「来」变成「邮票」。",
      "coreChunks": [
        {
          "text": "きって",
          "reading": "きって",
          "meaning": "邮票（3拍：き・っ・て）"
        },
        {
          "text": "おばあさん",
          "reading": "おばあさん",
          "meaning": "老奶奶（长音あ占1拍）"
        },
        {
          "text": "がっこう",
          "reading": "がっこう",
          "meaning": "学校（促音+长音）"
        }
      ],
      "quickDrill": [
        {
          "audio": "きって",
          "options": [
            "きて（来）",
            "きって（邮票）",
            "きいて（听）"
          ],
          "answer": "きって（邮票）",
          "hint": "中间有明显停顿一拍"
        },
        {
          "audio": "がっこう",
          "options": [
            "かこう",
            "がこう",
            "がっこう（学校）"
          ],
          "answer": "がっこう（学校）",
          "hint": "浊音 + 促音 + 长音"
        }
      ]
    },
    {
      "id": "ja-root-03",
      "layer": "root",
      "tier": 0,
      "col": 2,
      "level": "入门",
      "title": "片假名与高频外来语",
      "shortFormula": "コーヒー / アプリ / ホテル",
      "prerequisites": [
        "ja-root-02"
      ],
      "mentalModel": "片假名专门用来拼写外来词。把它当成「日式英语解码游戏」来读，一周就能白捡几百个日本街头和手机里天天见的高频词。",
      "coreChunks": [
        {
          "text": "コーヒー",
          "reading": "コーヒー",
          "meaning": "咖啡（Coffee）"
        },
        {
          "text": "スマホ",
          "reading": "スマホ",
          "meaning": "智能手机（Smart-phone）"
        },
        {
          "text": "コンビニ",
          "reading": "コンビニ",
          "meaning": "便利店（Convenience store）"
        }
      ]
    },
    {
      "id": "ja-trunk-01",
      "layer": "trunk",
      "tier": 1,
      "col": 0,
      "level": "N5",
      "title": "主题与判断骨架",
      "shortFormula": "A は B です / じゃないです",
      "prerequisites": [
        "ja-root-02"
      ],
      "mentalModel": "确立日语第一条铁律：先用「は」抛出谈论的主题，最后用「です」收尾定性。不要把「は」死记成“是”，把它理解成“说到 A 呢，它是 B”。",
      "coreChunks": [
        {
          "text": "私は学生です",
          "reading": "わたしはがくせいです",
          "meaning": "我是学生"
        },
        {
          "text": "これは本じゃないです",
          "reading": "これはほんじゃないです",
          "meaning": "这不是书"
        }
      ]
    },
    {
      "id": "ja-trunk-02",
      "layer": "trunk",
      "tier": 1,
      "col": 1,
      "level": "N5",
      "title": "指示与万能粘合剂 の",
      "shortFormula": "これ/それ/あれ + A の B",
      "prerequisites": [
        "ja-trunk-01"
      ],
      "mentalModel": "「これ/それ/あれ」对应离我近、离你近、离咱俩都远。「の」像胶水一样把前面的名词粘到后面，构成「A的B」或限定修饰。",
      "coreChunks": [
        {
          "text": "日本語の本",
          "reading": "にほんごのほん",
          "meaning": "日语书"
        },
        {
          "text": "私のスマホ",
          "reading": "わたしのスマホ",
          "meaning": "我的手机"
        }
      ]
    },
    {
      "id": "ja-trunk-03",
      "layer": "trunk",
      "tier": 1,
      "col": 2,
      "level": "N5",
      "title": "句尾语气粒子",
      "shortFormula": "〜か（问）/ 〜ね（共鸣）/ 〜よ（告知）",
      "prerequisites": [
        "ja-trunk-01"
      ],
      "mentalModel": "日语不需要像英语那样把语序倒装来提问！句子保持原样，只在尾巴贴上「か」就是疑问，「ね」寻求认同，「よ」提醒对方新信息。",
      "coreChunks": [
        {
          "text": "おいしいですね",
          "reading": "おいしいですね",
          "meaning": "真好吃呀（求共鸣）"
        },
        {
          "text": "大丈夫ですよ",
          "reading": "だいじょうぶですよ",
          "meaning": "没关系的哦（安抚告知）"
        }
      ]
    },
    {
      "id": "ja-trunk-04",
      "layer": "trunk",
      "tier": 2,
      "col": 0,
      "level": "N5",
      "title": "存在句骨架",
      "shortFormula": "场所 に 事物 が あります / います",
      "prerequisites": [
        "ja-trunk-02"
      ],
      "mentalModel": "表示“某处有某物”时，用「に」钉住地点，用「が」亮出存在的主角。能自己动的人和动物用「います」，无生命物体和植物用「あります」。",
      "coreChunks": [
        {
          "text": "机の上に本があります",
          "reading": "つくえのうえにほんがあります",
          "meaning": "桌子上有书"
        },
        {
          "text": "駅前に猫がいます",
          "reading": "えきまえにねこがいます",
          "meaning": "车站前有猫"
        }
      ]
    },
    {
      "id": "ja-trunk-05",
      "layer": "trunk",
      "tier": 2,
      "col": 1,
      "level": "N5",
      "title": "动作与宾语（SOV 核心）",
      "shortFormula": "对象 を 动词ます",
      "prerequisites": [
        "ja-trunk-01"
      ],
      "mentalModel": "中文说“喝咖啡”，日语一定把动词放到最后说“咖啡 を 喝”。「を」像箭头一样指向承受动作的对象，先记住最礼貌百搭的「ます形」。",
      "coreChunks": [
        {
          "text": "コーヒーを飲みます",
          "reading": "コーヒーをのみます",
          "meaning": "喝咖啡"
        },
        {
          "text": "日本語を勉強します",
          "reading": "にほんごをべんきょうします",
          "meaning": "学日语"
        }
      ]
    },
    {
      "id": "ja-trunk-06",
      "layer": "trunk",
      "tier": 2,
      "col": 2,
      "level": "N5",
      "title": "空间锚点：へ/に vs で",
      "shortFormula": "に/へ（终点与时间点） vs で（动作舞台/工具）",
      "prerequisites": [
        "ja-trunk-04",
        "ja-trunk-05"
      ],
      "mentalModel": "用画面感区分：「に/へ」是箭头落下的终点或时间点（去东京、7点起）；「で」是上演动作的舞台或趁手的工具（在咖啡馆看书、用日语说）。",
      "coreChunks": [
        {
          "text": "カフェで本を読みます",
          "reading": "カフェでほんをよみます",
          "meaning": "在咖啡馆看书"
        },
        {
          "text": "東京へ行きます",
          "reading": "とうきょうへいきます",
          "meaning": "去东京"
        }
      ]
    },
    {
      "id": "ja-trunk-07",
      "layer": "trunk",
      "tier": 2,
      "col": 3,
      "level": "N5",
      "title": "は 与 が 的直觉分工",
      "shortFormula": "は（已知主题/对比） vs が（新信息/聚光灯）",
      "prerequisites": [
        "ja-trunk-04",
        "ja-trunk-05"
      ],
      "mentalModel": "别死背十几条语法书规则！只记核心聚光灯法则：你想强调「后面」发生的事，前面用「は」；你想把聚光灯打在「前面这个主角」身上（谁来了？雨下了），用「が」。",
      "coreChunks": [
        {
          "text": "雨が降っています",
          "reading": "あめがふっています",
          "meaning": "下雨了（新现象焦点）"
        },
        {
          "text": "私はコーヒーが好きです",
          "reading": "わたしはコーヒーがすきです",
          "meaning": "说到我，喜欢的对象是咖啡"
        }
      ]
    },
    {
      "id": "ja-trunk-08",
      "layer": "trunk",
      "tier": 3,
      "col": 0,
      "level": "N5",
      "title": "过去与否定时间轴",
      "shortFormula": "ました / ません / ませんでした",
      "prerequisites": [
        "ja-trunk-05"
      ],
      "mentalModel": "日语不用额外加“了”或“没”，而是直接换动词尾巴的零件：现在肯定「ます」、否定「ません」、过去「ました」、过去否定「ませんでした」。",
      "coreChunks": [
        {
          "text": "昨日映画を見ました",
          "reading": "きのうえいがをみました",
          "meaning": "昨天看了电影"
        },
        {
          "text": "朝ごはんを食べませんでした",
          "reading": "あさごはんをたべませんでした",
          "meaning": "没吃早饭"
        }
      ]
    },
    {
      "id": "ja-trunk-09",
      "layer": "trunk",
      "tier": 3,
      "col": 1,
      "level": "N5",
      "title": "形容词双轨体系",
      "shortFormula": "い形容词（直接变尾） / な形容词（靠です变）",
      "prerequisites": [
        "ja-trunk-01"
      ],
      "mentalModel": "日语形容词分两派：「い」结尾大多自带动词基因，否定变「くない」、过去变「かった」；「な形容词」更像名词，修饰名词时要架一座「な」桥（静かな部屋）。",
      "coreChunks": [
        {
          "text": "とてもおいしかったです",
          "reading": "とてもおいしかったです",
          "meaning": "当时非常好吃"
        },
        {
          "text": "静かなカフェ",
          "reading": "しずかなカフェ",
          "meaning": "安静的咖啡馆"
        }
      ]
    },
    {
      "id": "ja-trunk-10",
      "layer": "trunk",
      "tier": 4,
      "col": 0,
      "level": "N5",
      "title": "核心枢纽：て形变形",
      "shortFormula": "五段音变 / 一段去る+て（动作串联）",
      "prerequisites": [
        "ja-trunk-08"
      ],
      "mentalModel": "「て形」是日语语法树最粗的一根枢纽！单独用它可以把几个连续动作像糖葫芦一样串起来（起床→吃早饭→出门），后面接不同零件还能长出进行、请求、许可等十几种表达。",
      "coreChunks": [
        {
          "text": "食べて、飲みます",
          "reading": "たべて、のみます",
          "meaning": "吃了然后喝"
        },
        {
          "text": "起きて、会社へ行きます",
          "reading": "おきて、かいしゃへいきます",
          "meaning": "起床然后去公司"
        }
      ]
    },
    {
      "id": "ja-trunk-11",
      "layer": "trunk",
      "tier": 4,
      "col": 1,
      "level": "N5",
      "title": "进行与持续状态",
      "shortFormula": "V-て + います",
      "prerequisites": [
        "ja-trunk-10"
      ],
      "mentalModel": "「て形 + います」覆盖两大高频场景：一是动作正在进行（正在听音乐）；二是动作完成后状态一直持续着（住在东京、已经结婚、认识某人）。",
      "coreChunks": [
        {
          "text": "東京に住んでいます",
          "reading": "とうきょうにすんでいます",
          "meaning": "住在东京（持续状态）"
        },
        {
          "text": "今、音楽を聴いています",
          "reading": "いま、おんがくをきいています",
          "meaning": "现在正在听音乐"
        }
      ]
    },
    {
      "id": "ja-trunk-12",
      "layer": "trunk",
      "tier": 4,
      "col": 2,
      "level": "N5",
      "title": "请求与许可表达",
      "shortFormula": "〜てください / 〜てもいいですか",
      "prerequisites": [
        "ja-trunk-10"
      ],
      "mentalModel": "拿到「て形」后立刻解锁日本出行最实用的两句万能钥匙：加「ください」是礼貌请求，加「もいいですか」是礼貌询问许可。",
      "coreChunks": [
        {
          "text": "ゆっくり話してください",
          "reading": "ゆっくりはなしてください",
          "meaning": "请说慢一点"
        },
        {
          "text": "写真を撮ってもいいですか",
          "reading": "しゃしんをとってもいいですか",
          "meaning": "可以拍照吗？"
        }
      ]
    },
    {
      "id": "ja-trunk-13",
      "layer": "trunk",
      "tier": 4,
      "col": 3,
      "level": "N4",
      "title": "意愿与能力",
      "shortFormula": "V-ます干 + たい / V-る + ことができる",
      "prerequisites": [
        "ja-trunk-08"
      ],
      "mentalModel": "表达主观“想做”把「ます」换成「たい」（会变成い形容词性格）；表达客观“能做到”用「动词原型 + ことができます」或更简洁的可能形。",
      "coreChunks": [
        {
          "text": "日本へ行きたいです",
          "reading": "にほんへいきたいです",
          "meaning": "想去日本"
        },
        {
          "text": "日本語が話せます",
          "reading": "にほんごがはなせます",
          "meaning": "会说日语（可能形）"
        }
      ]
    },
    {
      "id": "ja-trunk-14",
      "layer": "trunk",
      "tier": 5,
      "col": 0,
      "level": "N4",
      "title": "口语钥匙：简体与ない形",
      "shortFormula": "辞书形（食べる）/ ない形（食べない）",
      "prerequisites": [
        "ja-trunk-08"
      ],
      "mentalModel": "动漫、日剧和朋友聊天里 90% 用的是简体！更关键的是，几乎所有中高级从句内部都要求塞进「简体」。打通简体与「ない形」，你才真正推开真实日语的大门。",
      "coreChunks": [
        {
          "text": "明日、映画を見る？",
          "reading": "あした、えいがをみる？",
          "meaning": "明天看电影吗？（口语）"
        },
        {
          "text": "全然わからない",
          "reading": "ぜんぜんわからない",
          "meaning": "完全听不懂/不明白"
        }
      ]
    },
    {
      "id": "ja-trunk-15",
      "layer": "trunk",
      "tier": 5,
      "col": 1,
      "level": "N4",
      "title": "た形与人生经历",
      "shortFormula": "V-た + ことがある（曾经做过）",
      "prerequisites": [
        "ja-trunk-10",
        "ja-trunk-14"
      ],
      "mentalModel": "「た形」的变形规则和「て形」完全一模一样（て变た、で变だ）！白嫖这套规则就能立刻表达简体过去和“曾经有过……经历”。",
      "coreChunks": [
        {
          "text": "寿司を作ったことがある",
          "reading": "すしをつくったことがある",
          "meaning": "曾经做过寿司"
        },
        {
          "text": "京都へ行ったことがありますか",
          "reading": "きょうとへいったことがありますか",
          "meaning": "去过京都吗？"
        }
      ]
    },
    {
      "id": "ja-trunk-17",
      "layer": "trunk",
      "tier": 6,
      "col": 0,
      "level": "N4",
      "title": "因果与转折连接",
      "shortFormula": "〜から / 〜ので（因为） · 〜けど（但是/铺垫）",
      "prerequisites": [
        "ja-trunk-14"
      ],
      "mentalModel": "日语说原因总是「原因在前 + から/ので + 结果在后」。「けど」在口语里极其高频，除了表转折“但是”，还常用来委婉铺垫话题。",
      "coreChunks": [
        {
          "text": "忙しいから、行けない",
          "reading": "いそがしいから、いけない",
          "meaning": "因为忙，去不了"
        },
        {
          "text": "難しいけど、面白い",
          "reading": "むずかしいけど、おもしろい",
          "meaning": "虽然难，但很有趣"
        }
      ]
    },
    {
      "id": "ja-trunk-18",
      "layer": "trunk",
      "tier": 6,
      "col": 1,
      "level": "N4",
      "title": "观点与引用引擎",
      "shortFormula": "简体 + と思います / と言いました",
      "prerequisites": [
        "ja-trunk-14"
      ],
      "mentalModel": "用「と」像引号一样把心里想的话或别人说的话打包，后面接「思います（觉得）」或「言いました（说了）」。这是表达个人看法最高频的句型。",
      "coreChunks": [
        {
          "text": "明日は晴れると思います",
          "reading": "あしたははれるとおもいます",
          "meaning": "我觉得明天会晴天"
        },
        {
          "text": "面白いと言っていました",
          "reading": "おもしろいといっていました",
          "meaning": "（他）说过很有趣"
        }
      ]
    },
    {
      "id": "ja-trunk-19",
      "layer": "trunk",
      "tier": 6,
      "col": 2,
      "level": "N3",
      "title": "长句解码器：名词修饰从句",
      "shortFormula": "[简体从句] + 名词（零连词直接贴合）",
      "prerequisites": [
        "ja-trunk-14",
        "ja-trunk-15"
      ],
      "mentalModel": "英语用 which/that 往后拉长定语，日语则把一整段简体句子直接堆在名词前面，中间连「の」都不用加！读日语长句的秘诀就是先找名词，再往前打包修饰块。",
      "coreChunks": [
        {
          "text": "昨日買った本",
          "reading": "きのうかったほん",
          "meaning": "昨天买的书"
        },
        {
          "text": "私が住んでいる街",
          "reading": "わたしがすんでいるまち",
          "meaning": "我住的这座城市"
        }
      ]
    },
    {
      "id": "ja-trunk-20",
      "layer": "trunk",
      "tier": 6,
      "col": 3,
      "level": "N4",
      "title": "万能条件句 〜たら",
      "shortFormula": "V-た + ら（如果 / 一旦…就…）",
      "prerequisites": [
        "ja-trunk-15"
      ],
      "mentalModel": "日语有四套条件句，初期先靠最百搭的「たら」一招鲜吃遍天：只要在「た形」后面加一个「ら」，既能表假设“如果”，也能表“做完 A 就做 B”。",
      "coreChunks": [
        {
          "text": "時間ができたら、連絡するね",
          "reading": "じかんができたら、れんらくするね",
          "meaning": "有空了就联系你哦"
        },
        {
          "text": "安かったら、買います",
          "reading": "やすかったら、かいます",
          "meaning": "便宜的话就买"
        }
      ]
    },
    {
      "id": "ja-adv-01",
      "layer": "branch",
      "tier": 7,
      "col": 0,
      "level": "N3",
      "title": "被动与使役视角",
      "shortFormula": "〜られる（被/受损） / 〜させる（让某人做）",
      "prerequisites": [
        "ja-trunk-14",
        "ja-trunk-17"
      ],
      "mentalModel": "日语被动常带有一丝「受害/无奈感」（被雨淋了、被踩了脚）；使役则表达“让/允许某人做”。站稳「说话人视角」就能一眼看穿谁对谁做了什么。",
      "coreChunks": [
        {
          "text": "雨に降られた",
          "reading": "あめにふられた",
          "meaning": "被雨淋了（受害被动）"
        },
        {
          "text": "ちょっと考えさせてください",
          "reading": "ちょっとかんがえさせてください",
          "meaning": "请让我考虑一下"
        }
      ]
    },
    {
      "id": "ja-adv-02",
      "layer": "branch",
      "tier": 7,
      "col": 1,
      "level": "N2",
      "title": "敬语与自谦骨架",
      "shortFormula": "お〜になる（抬高对方）/ 〜ていただく（放低自己）",
      "prerequisites": [
        "ja-trunk-12",
        "ja-trunk-18"
      ],
      "mentalModel": "敬语不是死背词汇表，而是「空间海拔调节」：描述对方的动作往高处抬（尊敬语），描述自己的动作往低处放（自谦语），商务与日剧听辨瞬间清晰。",
      "coreChunks": [
        {
          "text": "ご確認いただけますか",
          "reading": "ごかくにんいただけますか",
          "meaning": "能劳烦您确认一下吗？"
        },
        {
          "text": "資料をお送りいたしました",
          "reading": "しりょうをおおくりいたしました",
          "meaning": "已将资料发送给您"
        }
      ]
    },
    {
      "id": "ja-adv-03",
      "layer": "branch",
      "tier": 7,
      "col": 2,
      "level": "N2",
      "title": "推量、样态与传闻簇",
      "shortFormula": "〜ようだ（主观感觉）/ 〜らしい（听说/典型）/ 〜そうだ",
      "prerequisites": [
        "ja-trunk-18",
        "ja-trunk-19"
      ],
      "mentalModel": "日本人极少把话说死，靠这组尾缀表达信息来源：亲眼看出来的趋势用「そうだ」、综合感官觉得像用「ようだ」、道听途说或有依据推断用「らしい」。",
      "coreChunks": [
        {
          "text": "雨が降りそうだ",
          "reading": "あめがふりそうだ",
          "meaning": "看样子快下雨了"
        },
        {
          "text": "明日は休みらしい",
          "reading": "あしたはやすみらしい",
          "meaning": "听说/好像明天放假"
        }
      ]
    },
    {
      "id": "ja-n1-01",
      "layer": "branch",
      "tier": 8,
      "col": 0,
      "level": "N1",
      "title": "N1 书面因果与极限簇",
      "shortFormula": "〜ゆえに / 〜に至る / 〜を余儀なくされる",
      "prerequisites": [
        "ja-adv-01",
        "ja-adv-03"
      ],
      "mentalModel": "N1 语法并非全新逻辑，而是日常主干的「高密度书面升级版」：「から」升格为「ゆえに（正因为）」，「不得不」升格为「を余儀なくされる（被迫不得不）」。",
      "coreChunks": [
        {
          "text": "若さゆえの過ち",
          "reading": "わかさゆえのあやまち",
          "meaning": "正因年轻所犯的错"
        },
        {
          "text": "中止を余儀なくされた",
          "reading": "ちゅうしをよぎなくされた",
          "meaning": "被迫不得不中止"
        }
      ]
    },
    {
      "id": "ja-n1-02",
      "layer": "branch",
      "tier": 8,
      "col": 1,
      "level": "N1",
      "title": "N1 让步与反衬簇",
      "shortFormula": "〜といえども / 〜とはいえ / 〜ものを",
      "prerequisites": [
        "ja-adv-02",
        "ja-adv-03"
      ],
      "mentalModel": "日常转折「けど」在新闻社论和商务辩论中升级为「とはいえ（虽说如此）」「といえども（即便贵为…也…）」，一眼识别出作者真正想强调的后半句立场。",
      "coreChunks": [
        {
          "text": "春とはいえ、まだ寒い",
          "reading": "はるとはいえ、まださむい",
          "meaning": "虽说已是春天，却仍然寒冷"
        },
        {
          "text": "プロといえども失敗する",
          "reading": "プロといえどもしっぱいする",
          "meaning": "即便是专业人士也会失误"
        }
      ]
    },
    {
      "id": "ja-n1-03",
      "layer": "branch",
      "tier": 8,
      "col": 2,
      "level": "N1",
      "title": "N1 社论长难句透视",
      "shortFormula": "[多层修饰从句] + 书面功能词 + 核心谓语",
      "prerequisites": [
        "ja-n1-01",
        "ja-n1-02"
      ],
      "mentalModel": "攻克 N1 阅读的终极能力：面对 60～80 字的社论长句，先剥离所有前置名词修饰从句，抓出「主语は/が —— 最终谓语」的粗主干，再把修饰块逐层挂回。",
      "coreChunks": [
        {
          "text": "〜をめぐる議論",
          "reading": "〜をめぐるぎろん",
          "meaning": "围绕……展开的讨论"
        },
        {
          "text": "〜にほかならない",
          "reading": "〜にほかならない",
          "meaning": "无非就是……"
        }
      ]
    }
  ],
  "corpus": [
    {
      "id": "ja-c-01",
      "targetNodeId": "ja-root-01",
      "requiredNodeIds": [
        "ja-root-01"
      ],
      "level": "入门",
      "topicTags": [
        "daily"
      ],
      "text": "おはようございます。ありがとうございます。",
      "translation": "早上好。非常感谢。",
      "literalGloss": "早上好（敬语） / 非常感谢（敬语）",
      "clozeIndex": 0,
      "distractors": [
        "おはようございます",
        "おやすみなさい",
        "さようなら",
        "いただきます"
      ],
      "tokens": [
        {
          "surface": "おはようございます",
          "reading": "おはようございます",
          "pos": "chunk",
          "meaning": "早上好（礼貌问候）",
          "linkedNodeIds": [
            "ja-root-01"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        },
        {
          "surface": "ありがとうございます",
          "reading": "ありがとうございます",
          "pos": "chunk",
          "meaning": "非常感谢",
          "linkedNodeIds": [
            "ja-root-01"
          ]
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-02",
      "targetNodeId": "ja-root-02",
      "requiredNodeIds": [
        "ja-root-01",
        "ja-root-02"
      ],
      "level": "入门",
      "topicTags": [
        "daily"
      ],
      "text": "ちょっと待って、きってを買います。",
      "translation": "稍微等一下，我去买邮票。",
      "literalGloss": "稍微 + 等一下（促音） + 邮票（促音） + 买",
      "clozeIndex": 3,
      "distractors": [
        "きって",
        "きて",
        "きいて",
        "かって"
      ],
      "tokens": [
        {
          "surface": "ちょっと",
          "reading": "ちょっと",
          "pos": "adverb",
          "meaning": "稍微、一下（含促音っ）",
          "linkedNodeIds": [
            "ja-root-02"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "待って",
          "reading": "まって",
          "lemma": "待つ",
          "pos": "verb",
          "meaning": "等一下",
          "morphologyChain": [
            "待つ",
            "て形(促音变): 待って"
          ],
          "linkedNodeIds": [
            "ja-root-02",
            "ja-trunk-10"
          ]
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "きって",
          "reading": "きって",
          "pos": "noun",
          "meaning": "邮票（注意中间停顿一拍）",
          "linkedNodeIds": [
            "ja-root-02"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "を",
          "reading": "を",
          "pos": "particle",
          "meaning": "宾语标记",
          "linkedNodeIds": [
            "ja-trunk-05"
          ]
        },
        {
          "surface": "買います",
          "reading": "かいます",
          "lemma": "買う",
          "pos": "verb",
          "meaning": "买",
          "linkedNodeIds": [
            "ja-trunk-05"
          ]
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-03",
      "targetNodeId": "ja-root-03",
      "requiredNodeIds": [
        "ja-root-01",
        "ja-root-02",
        "ja-root-03"
      ],
      "level": "入门",
      "topicTags": [
        "cafe",
        "daily"
      ],
      "text": "コンビニでアイスコーヒーを買いました。",
      "translation": "在便利店买了冰咖啡。",
      "literalGloss": "便利店 + 在 + 冰咖啡 + (宾语) + 买了",
      "clozeIndex": 2,
      "distractors": [
        "アイスコーヒー",
        "ホテル",
        "エレベーター",
        "パソコン"
      ],
      "tokens": [
        {
          "surface": "コンビニ",
          "reading": "コンビニ",
          "pos": "noun",
          "meaning": "便利店（Convenience store）",
          "linkedNodeIds": [
            "ja-root-03"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "で",
          "reading": "で",
          "pos": "particle",
          "meaning": "在（动作发生的场所）",
          "linkedNodeIds": [
            "ja-trunk-06"
          ]
        },
        {
          "surface": "アイスコーヒー",
          "reading": "アイスコーヒー",
          "pos": "noun",
          "meaning": "冰咖啡（Iced coffee）",
          "linkedNodeIds": [
            "ja-root-03"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "を",
          "reading": "を",
          "pos": "particle",
          "meaning": "宾语标记",
          "linkedNodeIds": [
            "ja-trunk-05"
          ]
        },
        {
          "surface": "買いました",
          "reading": "かいました",
          "lemma": "買う",
          "pos": "verb",
          "meaning": "买了",
          "morphologyChain": [
            "買う",
            "ます形: 買います",
            "过去: 買いました"
          ],
          "linkedNodeIds": [
            "ja-trunk-08"
          ]
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-04",
      "targetNodeId": "ja-trunk-01",
      "requiredNodeIds": [
        "ja-trunk-01"
      ],
      "level": "N5",
      "topicTags": [
        "daily"
      ],
      "text": "私はエンジニアです。デザイナーじゃないです。",
      "translation": "我是工程师，不是设计师。",
      "literalGloss": "我 [主题] 工程师 是 / 设计师 不是",
      "clozeIndex": 1,
      "distractors": [
        "は",
        "を",
        "で",
        "へ"
      ],
      "tokens": [
        {
          "surface": "私",
          "reading": "わたし",
          "pos": "noun",
          "meaning": "我",
          "linkedNodeIds": [
            "ja-trunk-01"
          ]
        },
        {
          "surface": "は",
          "reading": "わ",
          "pos": "particle",
          "meaning": "主题助词（读作 wa）",
          "linkedNodeIds": [
            "ja-trunk-01"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "エンジニア",
          "reading": "エンジニア",
          "pos": "noun",
          "meaning": "工程师（Engineer）",
          "linkedNodeIds": [
            "ja-root-03"
          ]
        },
        {
          "surface": "です",
          "reading": "です",
          "pos": "aux",
          "meaning": "是（礼貌判断句尾）",
          "linkedNodeIds": [
            "ja-trunk-01"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        },
        {
          "surface": "デザイナー",
          "reading": "デザイナー",
          "pos": "noun",
          "meaning": "设计师（Designer）",
          "linkedNodeIds": [
            "ja-root-03"
          ]
        },
        {
          "surface": "じゃないです",
          "reading": "じゃないです",
          "pos": "aux",
          "meaning": "不是（口语礼貌否定）",
          "linkedNodeIds": [
            "ja-trunk-01"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-05",
      "targetNodeId": "ja-trunk-02",
      "requiredNodeIds": [
        "ja-trunk-01",
        "ja-trunk-02"
      ],
      "level": "N5",
      "topicTags": [
        "daily"
      ],
      "text": "これは日本のアニメの本です。",
      "translation": "这是关于日本动漫的书。",
      "literalGloss": "这个 [主题] 日本 的 动漫 的 书 是",
      "clozeIndex": 3,
      "distractors": [
        "の",
        "を",
        "に",
        "で"
      ],
      "tokens": [
        {
          "surface": "これ",
          "reading": "これ",
          "pos": "pronoun",
          "meaning": "这个（说话人近处）",
          "linkedNodeIds": [
            "ja-trunk-02"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "は",
          "reading": "わ",
          "pos": "particle",
          "meaning": "主题标记",
          "linkedNodeIds": [
            "ja-trunk-01"
          ]
        },
        {
          "surface": "日本",
          "reading": "にほん",
          "pos": "noun",
          "meaning": "日本",
          "linkedNodeIds": [
            "ja-trunk-02"
          ]
        },
        {
          "surface": "の",
          "reading": "の",
          "pos": "particle",
          "meaning": "的（名词连接粘合剂）",
          "linkedNodeIds": [
            "ja-trunk-02"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "アニメ",
          "reading": "アニメ",
          "pos": "noun",
          "meaning": "动漫",
          "linkedNodeIds": [
            "ja-root-03"
          ]
        },
        {
          "surface": "の",
          "reading": "の",
          "pos": "particle",
          "meaning": "的（限定属性）",
          "linkedNodeIds": [
            "ja-trunk-02"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "本",
          "reading": "ほん",
          "pos": "noun",
          "meaning": "书",
          "linkedNodeIds": [
            "ja-trunk-02"
          ]
        },
        {
          "surface": "です",
          "reading": "です",
          "pos": "aux",
          "meaning": "是",
          "linkedNodeIds": [
            "ja-trunk-01"
          ]
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-06",
      "targetNodeId": "ja-trunk-03",
      "requiredNodeIds": [
        "ja-trunk-01",
        "ja-trunk-03"
      ],
      "level": "N5",
      "topicTags": [
        "cafe",
        "daily"
      ],
      "text": "このラーメン、おいしいですね！本当ですよ。",
      "translation": "这碗拉面真好吃呀！真的哦。",
      "literalGloss": "这碗拉面 好吃 是 呢 / 真的 是 哦",
      "clozeIndex": 4,
      "distractors": [
        "ね",
        "か",
        "を",
        "の"
      ],
      "tokens": [
        {
          "surface": "この",
          "reading": "この",
          "pos": "pronoun",
          "meaning": "这个（后接名词）",
          "linkedNodeIds": [
            "ja-trunk-02"
          ]
        },
        {
          "surface": "ラーメン",
          "reading": "ラーメン",
          "pos": "noun",
          "meaning": "拉面",
          "linkedNodeIds": [
            "ja-root-03"
          ]
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "おいしいです",
          "reading": "おいしいです",
          "pos": "adj",
          "meaning": "好吃",
          "linkedNodeIds": [
            "ja-trunk-09"
          ]
        },
        {
          "surface": "ね",
          "reading": "ね",
          "pos": "particle",
          "meaning": "呀、呢（寻求对方共鸣）",
          "linkedNodeIds": [
            "ja-trunk-03"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "！",
          "pos": "punct",
          "meaning": "感叹号",
          "linkedNodeIds": []
        },
        {
          "surface": "本当です",
          "reading": "ほんとうです",
          "pos": "noun",
          "meaning": "是真的",
          "linkedNodeIds": [
            "ja-trunk-01"
          ]
        },
        {
          "surface": "よ",
          "reading": "よ",
          "pos": "particle",
          "meaning": "哦（向对方强调告知）",
          "linkedNodeIds": [
            "ja-trunk-03"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-07",
      "targetNodeId": "ja-trunk-04",
      "requiredNodeIds": [
        "ja-trunk-02",
        "ja-trunk-04"
      ],
      "level": "N5",
      "topicTags": [
        "travel",
        "daily"
      ],
      "text": "駅の近くに小さなカフェがあります。",
      "translation": "车站附近有一家小咖啡馆。",
      "literalGloss": "车站 的 附近 [在] 小的 咖啡馆 [主语] 存在(无生命)",
      "clozeIndex": 3,
      "distractors": [
        "に",
        "で",
        "を",
        "へ"
      ],
      "tokens": [
        {
          "surface": "駅",
          "reading": "えき",
          "pos": "noun",
          "meaning": "车站",
          "linkedNodeIds": [
            "ja-trunk-04"
          ]
        },
        {
          "surface": "の",
          "reading": "の",
          "pos": "particle",
          "meaning": "的",
          "linkedNodeIds": [
            "ja-trunk-02"
          ]
        },
        {
          "surface": "近く",
          "reading": "ちかく",
          "pos": "noun",
          "meaning": "附近",
          "linkedNodeIds": [
            "ja-trunk-04"
          ]
        },
        {
          "surface": "に",
          "reading": "に",
          "pos": "particle",
          "meaning": "在（静态存在场所）",
          "linkedNodeIds": [
            "ja-trunk-04"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "小さな",
          "reading": "ちいさな",
          "pos": "adj",
          "meaning": "小小的",
          "linkedNodeIds": [
            "ja-trunk-09"
          ]
        },
        {
          "surface": "カフェ",
          "reading": "カフェ",
          "pos": "noun",
          "meaning": "咖啡馆",
          "linkedNodeIds": [
            "ja-root-03"
          ]
        },
        {
          "surface": "が",
          "reading": "が",
          "pos": "particle",
          "meaning": "存在句主角标记",
          "linkedNodeIds": [
            "ja-trunk-04",
            "ja-trunk-07"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "あります",
          "reading": "あります",
          "lemma": "ある",
          "pos": "verb",
          "meaning": "有（用于无生命物体/场所）",
          "linkedNodeIds": [
            "ja-trunk-04"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-08",
      "targetNodeId": "ja-trunk-05",
      "requiredNodeIds": [
        "ja-trunk-01",
        "ja-trunk-05"
      ],
      "level": "N5",
      "topicTags": [
        "daily"
      ],
      "text": "毎朝、ニュースを聞きながらコーヒーを飲みます。",
      "translation": "每天早上边听新闻边喝咖啡。",
      "literalGloss": "每天早上 新闻 [宾语] 听着 咖啡 [宾语] 喝",
      "clozeIndex": 6,
      "distractors": [
        "を",
        "は",
        "に",
        "の"
      ],
      "tokens": [
        {
          "surface": "毎朝",
          "reading": "まいあさ",
          "pos": "noun",
          "meaning": "每天早上",
          "linkedNodeIds": [
            "ja-trunk-05"
          ]
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "ニュース",
          "reading": "ニュース",
          "pos": "noun",
          "meaning": "新闻",
          "linkedNodeIds": [
            "ja-root-03"
          ]
        },
        {
          "surface": "を",
          "reading": "を",
          "pos": "particle",
          "meaning": "宾语标记",
          "linkedNodeIds": [
            "ja-trunk-05"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "聞きながら",
          "reading": "ききながら",
          "lemma": "聞く",
          "pos": "verb",
          "meaning": "一边听着",
          "morphologyChain": [
            "聞く",
            "ます干: 聞き",
            "+ ながら(一边…一边…)"
          ],
          "linkedNodeIds": [
            "ja-trunk-05"
          ]
        },
        {
          "surface": "コーヒー",
          "reading": "コーヒー",
          "pos": "noun",
          "meaning": "咖啡",
          "linkedNodeIds": [
            "ja-root-03"
          ]
        },
        {
          "surface": "を",
          "reading": "を",
          "pos": "particle",
          "meaning": "宾语标记",
          "linkedNodeIds": [
            "ja-trunk-05"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "飲みます",
          "reading": "のみます",
          "lemma": "飲む",
          "pos": "verb",
          "meaning": "喝（礼貌体）",
          "morphologyChain": [
            "飲む",
            "ます形: 飲みます"
          ],
          "linkedNodeIds": [
            "ja-trunk-05"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-09",
      "targetNodeId": "ja-trunk-06",
      "requiredNodeIds": [
        "ja-trunk-05",
        "ja-trunk-06"
      ],
      "level": "N5",
      "topicTags": [
        "travel",
        "cafe"
      ],
      "text": "電車で渋谷へ行って、カフェで勉強します。",
      "translation": "坐电车去涩谷，然后在咖啡馆学习。",
      "literalGloss": "电车 [工具] 涩谷 [方向] 去，咖啡馆 [场所舞台] 学习",
      "clozeIndex": 1,
      "distractors": [
        "で",
        "に",
        "を",
        "が"
      ],
      "tokens": [
        {
          "surface": "電車",
          "reading": "でんしゃ",
          "pos": "noun",
          "meaning": "电车",
          "linkedNodeIds": [
            "ja-trunk-06"
          ]
        },
        {
          "surface": "で",
          "reading": "で",
          "pos": "particle",
          "meaning": "乘坐/用（交通工具）",
          "linkedNodeIds": [
            "ja-trunk-06"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "渋谷",
          "reading": "しぶや",
          "pos": "noun",
          "meaning": "涩谷",
          "linkedNodeIds": [
            "ja-trunk-06"
          ]
        },
        {
          "surface": "へ",
          "reading": "え",
          "pos": "particle",
          "meaning": "往/去（方向，读作 e）",
          "linkedNodeIds": [
            "ja-trunk-06"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "行って",
          "reading": "いって",
          "lemma": "行く",
          "pos": "verb",
          "meaning": "去（动作串联）",
          "morphologyChain": [
            "行く",
            "特例て形: 行って"
          ],
          "linkedNodeIds": [
            "ja-trunk-10"
          ]
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "カフェ",
          "reading": "カフェ",
          "pos": "noun",
          "meaning": "咖啡馆",
          "linkedNodeIds": [
            "ja-root-03"
          ]
        },
        {
          "surface": "で",
          "reading": "で",
          "pos": "particle",
          "meaning": "在（动作发生的舞台）",
          "linkedNodeIds": [
            "ja-trunk-06"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "勉強します",
          "reading": "べんきょうします",
          "lemma": "勉強する",
          "pos": "verb",
          "meaning": "学习",
          "linkedNodeIds": [
            "ja-trunk-05"
          ]
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-10",
      "targetNodeId": "ja-trunk-07",
      "requiredNodeIds": [
        "ja-trunk-01",
        "ja-trunk-07"
      ],
      "level": "N5",
      "topicTags": [
        "daily"
      ],
      "text": "私は抹茶が好きですが、コーヒーはあまり飲みません。",
      "translation": "我喜欢抹茶，不过咖啡不太喝。",
      "literalGloss": "我 [主题] 抹茶 [聚光灯对象] 喜欢 但，咖啡 [对比主题] 不太 喝(否定)",
      "clozeIndex": 3,
      "distractors": [
        "が",
        "を",
        "で",
        "に"
      ],
      "tokens": [
        {
          "surface": "私",
          "reading": "わたし",
          "pos": "noun",
          "meaning": "我",
          "linkedNodeIds": [
            "ja-trunk-01"
          ]
        },
        {
          "surface": "は",
          "reading": "わ",
          "pos": "particle",
          "meaning": "主题标记",
          "linkedNodeIds": [
            "ja-trunk-07"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "抹茶",
          "reading": "まっちゃ",
          "pos": "noun",
          "meaning": "抹茶",
          "linkedNodeIds": [
            "ja-trunk-07"
          ]
        },
        {
          "surface": "が",
          "reading": "が",
          "pos": "particle",
          "meaning": "情感/好恶的对象焦点",
          "linkedNodeIds": [
            "ja-trunk-07"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "好きです",
          "reading": "すきです",
          "pos": "adj",
          "meaning": "喜欢（な形容词）",
          "linkedNodeIds": [
            "ja-trunk-09"
          ]
        },
        {
          "surface": "が",
          "reading": "が",
          "pos": "particle",
          "meaning": "但是（转折连接）",
          "linkedNodeIds": [
            "ja-trunk-17"
          ]
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "コーヒー",
          "reading": "コーヒー",
          "pos": "noun",
          "meaning": "咖啡",
          "linkedNodeIds": [
            "ja-root-03"
          ]
        },
        {
          "surface": "は",
          "reading": "わ",
          "pos": "particle",
          "meaning": "对比主题（和前面的抹茶形成对比）",
          "linkedNodeIds": [
            "ja-trunk-07"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "あまり",
          "reading": "あまり",
          "pos": "adverb",
          "meaning": "不太（后接否定）",
          "linkedNodeIds": [
            "ja-trunk-08"
          ]
        },
        {
          "surface": "飲みません",
          "reading": "のみません",
          "lemma": "飲む",
          "pos": "verb",
          "meaning": "不喝",
          "morphologyChain": [
            "飲む",
            "ます否定: 飲みません"
          ],
          "linkedNodeIds": [
            "ja-trunk-08"
          ]
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-11",
      "targetNodeId": "ja-trunk-08",
      "requiredNodeIds": [
        "ja-trunk-05",
        "ja-trunk-08"
      ],
      "level": "N5",
      "topicTags": [
        "daily"
      ],
      "text": "昨日は疲れましたから、テレビを見ませんでした。",
      "translation": "昨天太累了，所以没看电视。",
      "literalGloss": "昨天 [主题] 累了 因为，电视 [宾语] 没看",
      "clozeIndex": 7,
      "distractors": [
        "見ませんでした",
        "見ました",
        "見ます",
        "見ません"
      ],
      "tokens": [
        {
          "surface": "昨日",
          "reading": "きのう",
          "pos": "noun",
          "meaning": "昨天",
          "linkedNodeIds": [
            "ja-trunk-08"
          ]
        },
        {
          "surface": "は",
          "reading": "わ",
          "pos": "particle",
          "meaning": "主题标记",
          "linkedNodeIds": [
            "ja-trunk-01"
          ]
        },
        {
          "surface": "疲れました",
          "reading": "つかれました",
          "lemma": "疲れる",
          "pos": "verb",
          "meaning": "累了（过去礼貌）",
          "morphologyChain": [
            "疲れる",
            "过去ます: 疲れました"
          ],
          "linkedNodeIds": [
            "ja-trunk-08"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "から",
          "reading": "から",
          "pos": "particle",
          "meaning": "因为",
          "linkedNodeIds": [
            "ja-trunk-17"
          ]
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "テレビ",
          "reading": "テレビ",
          "pos": "noun",
          "meaning": "电视",
          "linkedNodeIds": [
            "ja-root-03"
          ]
        },
        {
          "surface": "を",
          "reading": "を",
          "pos": "particle",
          "meaning": "宾语标记",
          "linkedNodeIds": [
            "ja-trunk-05"
          ]
        },
        {
          "surface": "見ませんでした",
          "reading": "みませんでした",
          "lemma": "見る",
          "pos": "verb",
          "meaning": "没有看（过去否定）",
          "morphologyChain": [
            "見る",
            "否定: 見ません",
            "过去否定: 見ませんでした"
          ],
          "linkedNodeIds": [
            "ja-trunk-08"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-12",
      "targetNodeId": "ja-trunk-09",
      "requiredNodeIds": [
        "ja-trunk-01",
        "ja-trunk-09"
      ],
      "level": "N5",
      "topicTags": [
        "travel",
        "cafe"
      ],
      "text": "この公園は静かで、景色がとてもきれいでした。",
      "translation": "这座公园很安静，而且风景非常美。",
      "literalGloss": "这座公园 [主题] 安静且，风景 [焦点] 非常 漂亮(过去)",
      "clozeIndex": 3,
      "distractors": [
        "静かで",
        "静かくて",
        "静かない",
        "静かった"
      ],
      "tokens": [
        {
          "surface": "この",
          "reading": "この",
          "pos": "pronoun",
          "meaning": "这个",
          "linkedNodeIds": [
            "ja-trunk-02"
          ]
        },
        {
          "surface": "公園",
          "reading": "こうえん",
          "pos": "noun",
          "meaning": "公园",
          "linkedNodeIds": [
            "ja-trunk-09"
          ]
        },
        {
          "surface": "は",
          "reading": "わ",
          "pos": "particle",
          "meaning": "主题标记",
          "linkedNodeIds": [
            "ja-trunk-01"
          ]
        },
        {
          "surface": "静かで",
          "reading": "しずかで",
          "lemma": "静かだ",
          "pos": "adj",
          "meaning": "安静并且（な形容词中顿）",
          "morphologyChain": [
            "静か(な形)",
            "中顿连接: 静かで"
          ],
          "linkedNodeIds": [
            "ja-trunk-09"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "景色",
          "reading": "けしき",
          "pos": "noun",
          "meaning": "风景",
          "linkedNodeIds": [
            "ja-trunk-09"
          ]
        },
        {
          "surface": "が",
          "reading": "が",
          "pos": "particle",
          "meaning": "主语焦点",
          "linkedNodeIds": [
            "ja-trunk-07"
          ]
        },
        {
          "surface": "とても",
          "reading": "とても",
          "pos": "adverb",
          "meaning": "非常",
          "linkedNodeIds": [
            "ja-trunk-09"
          ]
        },
        {
          "surface": "きれいでした",
          "reading": "きれいでした",
          "lemma": "きれいだ",
          "pos": "adj",
          "meaning": "很美（注意きれい是な形容词！）",
          "morphologyChain": [
            "きれい(な形)",
            "过去敬体: きれいでした"
          ],
          "linkedNodeIds": [
            "ja-trunk-09"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-13",
      "targetNodeId": "ja-trunk-10",
      "requiredNodeIds": [
        "ja-trunk-08",
        "ja-trunk-10"
      ],
      "level": "N5",
      "topicTags": [
        "daily"
      ],
      "text": "朝七時に起きて、シャワーを浴びて、パンを食べます。",
      "translation": "早上七点起床，冲个澡，然后吃面包。",
      "literalGloss": "早七点 [时间点] 起床(て)，澡 [宾语] 洗(て)，面包 [宾语] 吃",
      "clozeIndex": 2,
      "distractors": [
        "起きて",
        "起きた",
        "起きる",
        "起きない"
      ],
      "tokens": [
        {
          "surface": "朝七時",
          "reading": "あさしちじ",
          "pos": "noun",
          "meaning": "早上七点",
          "linkedNodeIds": [
            "ja-trunk-06"
          ]
        },
        {
          "surface": "に",
          "reading": "に",
          "pos": "particle",
          "meaning": "具体时间点标记",
          "linkedNodeIds": [
            "ja-trunk-06"
          ]
        },
        {
          "surface": "起きて",
          "reading": "おきて",
          "lemma": "起きる",
          "pos": "verb",
          "meaning": "起床然后…",
          "morphologyChain": [
            "起きる(一段)",
            "去る+て: 起きて"
          ],
          "linkedNodeIds": [
            "ja-trunk-10"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "シャワー",
          "reading": "シャワー",
          "pos": "noun",
          "meaning": "淋浴",
          "linkedNodeIds": [
            "ja-root-03"
          ]
        },
        {
          "surface": "を",
          "reading": "を",
          "pos": "particle",
          "meaning": "宾语标记",
          "linkedNodeIds": [
            "ja-trunk-05"
          ]
        },
        {
          "surface": "浴びて",
          "reading": "あびて",
          "lemma": "浴びる",
          "pos": "verb",
          "meaning": "冲澡然后…",
          "morphologyChain": [
            "浴びる(一段)",
            "去る+て: 浴びて"
          ],
          "linkedNodeIds": [
            "ja-trunk-10"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "パン",
          "reading": "パン",
          "pos": "noun",
          "meaning": "面包",
          "linkedNodeIds": [
            "ja-root-03"
          ]
        },
        {
          "surface": "を",
          "reading": "を",
          "pos": "particle",
          "meaning": "宾语标记",
          "linkedNodeIds": [
            "ja-trunk-05"
          ]
        },
        {
          "surface": "食べます",
          "reading": "たべます",
          "lemma": "食べる",
          "pos": "verb",
          "meaning": "吃",
          "linkedNodeIds": [
            "ja-trunk-05"
          ]
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-14",
      "targetNodeId": "ja-trunk-11",
      "requiredNodeIds": [
        "ja-trunk-10",
        "ja-trunk-11"
      ],
      "level": "N5",
      "topicTags": [
        "daily"
      ],
      "text": "今は大阪に住んでいて、IT企業で働いています。",
      "translation": "现在住在大阪，在一家 IT 公司工作。",
      "literalGloss": "现在 [主题] 大阪 [在] 住着(持续)，IT企业 [舞台] 工作着(持续)",
      "clozeIndex": 4,
      "distractors": [
        "住んでいて",
        "住んで",
        "住みます",
        "住みました"
      ],
      "tokens": [
        {
          "surface": "今",
          "reading": "いま",
          "pos": "noun",
          "meaning": "现在",
          "linkedNodeIds": [
            "ja-trunk-11"
          ]
        },
        {
          "surface": "は",
          "reading": "わ",
          "pos": "particle",
          "meaning": "主题标记",
          "linkedNodeIds": [
            "ja-trunk-01"
          ]
        },
        {
          "surface": "大阪",
          "reading": "おおさか",
          "pos": "noun",
          "meaning": "大阪",
          "linkedNodeIds": [
            "ja-trunk-06"
          ]
        },
        {
          "surface": "に",
          "reading": "に",
          "pos": "particle",
          "meaning": "居住附着点",
          "linkedNodeIds": [
            "ja-trunk-06"
          ]
        },
        {
          "surface": "住んでいて",
          "reading": "すんでいて",
          "lemma": "住む",
          "pos": "verb",
          "meaning": "正住着并且…",
          "morphologyChain": [
            "住む(五段)",
            "拨音变て形: 住んで",
            "+ いる(持续) + て: 住んでいて"
          ],
          "linkedNodeIds": [
            "ja-trunk-10",
            "ja-trunk-11"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "IT企業",
          "reading": "アイティーきぎょう",
          "pos": "noun",
          "meaning": "IT 企业",
          "linkedNodeIds": [
            "ja-root-03"
          ]
        },
        {
          "surface": "で",
          "reading": "で",
          "pos": "particle",
          "meaning": "工作场所",
          "linkedNodeIds": [
            "ja-trunk-06"
          ]
        },
        {
          "surface": "働いています",
          "reading": "はたらいています",
          "lemma": "働く",
          "pos": "verb",
          "meaning": "工作着（职业持续状态）",
          "morphologyChain": [
            "働く(五段)",
            "い音变て形: 働いて",
            "+ います(持续): 働いています"
          ],
          "linkedNodeIds": [
            "ja-trunk-10",
            "ja-trunk-11"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-15",
      "targetNodeId": "ja-trunk-12",
      "requiredNodeIds": [
        "ja-trunk-10",
        "ja-trunk-12"
      ],
      "level": "N5",
      "topicTags": [
        "cafe",
        "travel"
      ],
      "text": "すみません、ここで写真を撮ってもいいですか。",
      "translation": "不好意思，可以在这里拍照吗？",
      "literalGloss": "不好意思，这里 [场所] 照片 [宾语] 拍 + 也可以吗",
      "clozeIndex": 6,
      "distractors": [
        "撮ってもいいですか",
        "撮ってください",
        "撮りましたか",
        "撮っていますか"
      ],
      "tokens": [
        {
          "surface": "すみません",
          "reading": "すみません",
          "pos": "chunk",
          "meaning": "不好意思/请问",
          "linkedNodeIds": [
            "ja-root-01"
          ]
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "ここ",
          "reading": "ここ",
          "pos": "pronoun",
          "meaning": "这里",
          "linkedNodeIds": [
            "ja-trunk-02"
          ]
        },
        {
          "surface": "で",
          "reading": "で",
          "pos": "particle",
          "meaning": "在（动作地点）",
          "linkedNodeIds": [
            "ja-trunk-06"
          ]
        },
        {
          "surface": "写真",
          "reading": "しゃしん",
          "pos": "noun",
          "meaning": "照片",
          "linkedNodeIds": [
            "ja-trunk-12"
          ]
        },
        {
          "surface": "を",
          "reading": "を",
          "pos": "particle",
          "meaning": "宾语标记",
          "linkedNodeIds": [
            "ja-trunk-05"
          ]
        },
        {
          "surface": "撮ってもいいですか",
          "reading": "とってもいいですか",
          "lemma": "撮る",
          "pos": "verb",
          "meaning": "可以拍吗？",
          "morphologyChain": [
            "撮る(五段)",
            "促音变て形: 撮って",
            "+ もいいですか(许可)"
          ],
          "linkedNodeIds": [
            "ja-trunk-10",
            "ja-trunk-12"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-16",
      "targetNodeId": "ja-trunk-13",
      "requiredNodeIds": [
        "ja-trunk-08",
        "ja-trunk-13"
      ],
      "level": "N4",
      "topicTags": [
        "travel",
        "daily"
      ],
      "text": "来年こそ、字幕なしで日本のアニメを見たいです。",
      "translation": "明年一定要不看字幕直接看懂日本动漫！",
      "literalGloss": "明年正是，字幕没有地 日本的 动漫 [宾语] 想看",
      "clozeIndex": 7,
      "distractors": [
        "見たいです",
        "見ました",
        "見ています",
        "見ないで"
      ],
      "tokens": [
        {
          "surface": "来年こそ",
          "reading": "らいねんこそ",
          "pos": "chunk",
          "meaning": "明年一定（こそ表强调）",
          "linkedNodeIds": [
            "ja-trunk-13"
          ]
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "字幕なしで",
          "reading": "じまくなしで",
          "pos": "chunk",
          "meaning": "不带字幕地",
          "linkedNodeIds": [
            "ja-trunk-06"
          ]
        },
        {
          "surface": "日本",
          "reading": "にほん",
          "pos": "noun",
          "meaning": "日本",
          "linkedNodeIds": [
            "ja-trunk-02"
          ]
        },
        {
          "surface": "の",
          "reading": "の",
          "pos": "particle",
          "meaning": "的",
          "linkedNodeIds": [
            "ja-trunk-02"
          ]
        },
        {
          "surface": "アニメ",
          "reading": "アニメ",
          "pos": "noun",
          "meaning": "动漫",
          "linkedNodeIds": [
            "ja-root-03"
          ]
        },
        {
          "surface": "を",
          "reading": "を",
          "pos": "particle",
          "meaning": "宾语标记",
          "linkedNodeIds": [
            "ja-trunk-05"
          ]
        },
        {
          "surface": "見たいです",
          "reading": "みたいです",
          "lemma": "見る",
          "pos": "verb",
          "meaning": "想看",
          "morphologyChain": [
            "見る",
            "ます干: 見",
            "+ たい(愿望) + です"
          ],
          "linkedNodeIds": [
            "ja-trunk-13"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-17",
      "targetNodeId": "ja-trunk-14",
      "requiredNodeIds": [
        "ja-trunk-08",
        "ja-trunk-14"
      ],
      "level": "N4",
      "topicTags": [
        "anime",
        "daily"
      ],
      "text": "今日は疲れたから、どこにも行かないよ。",
      "translation": "今天累了，哪儿也不去了哦。",
      "literalGloss": "今天 [主题] 累了 因为，哪里也 不去 哦",
      "clozeIndex": 6,
      "distractors": [
        "行かない",
        "行く",
        "行った",
        "行きます"
      ],
      "tokens": [
        {
          "surface": "今日",
          "reading": "きょう",
          "pos": "noun",
          "meaning": "今天",
          "linkedNodeIds": [
            "ja-trunk-14"
          ]
        },
        {
          "surface": "は",
          "reading": "わ",
          "pos": "particle",
          "meaning": "主题标记",
          "linkedNodeIds": [
            "ja-trunk-01"
          ]
        },
        {
          "surface": "疲れた",
          "reading": "つかれた",
          "lemma": "疲れる",
          "pos": "verb",
          "meaning": "累了（简体过去）",
          "morphologyChain": [
            "疲れる",
            "简体た形: 疲れた"
          ],
          "linkedNodeIds": [
            "ja-trunk-14",
            "ja-trunk-15"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "から",
          "reading": "から",
          "pos": "particle",
          "meaning": "因为",
          "linkedNodeIds": [
            "ja-trunk-17"
          ]
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "どこにも",
          "reading": "どこにも",
          "pos": "chunk",
          "meaning": "哪儿也（后接否定）",
          "linkedNodeIds": [
            "ja-trunk-14"
          ]
        },
        {
          "surface": "行かない",
          "reading": "いかない",
          "lemma": "行く",
          "pos": "verb",
          "meaning": "不去（简体ない形）",
          "morphologyChain": [
            "行く(五段)",
            "あ段+ない: 行かない"
          ],
          "linkedNodeIds": [
            "ja-trunk-14"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "よ",
          "reading": "よ",
          "pos": "particle",
          "meaning": "哦（轻松告知）",
          "linkedNodeIds": [
            "ja-trunk-03"
          ]
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-18",
      "targetNodeId": "ja-trunk-15",
      "requiredNodeIds": [
        "ja-trunk-10",
        "ja-trunk-14",
        "ja-trunk-15"
      ],
      "level": "N4",
      "topicTags": [
        "travel",
        "daily"
      ],
      "text": "北海道でスキーをしたことがありますか。",
      "translation": "你在北海道滑过雪吗？",
      "literalGloss": "北海道 [场所] 滑雪 [宾语] 做过 + 这件事 + 有吗",
      "clozeIndex": 4,
      "distractors": [
        "したことがありますか",
        "していますか",
        "したいですか",
        "してください"
      ],
      "tokens": [
        {
          "surface": "北海道",
          "reading": "ほっかいどう",
          "pos": "noun",
          "meaning": "北海道",
          "linkedNodeIds": [
            "ja-trunk-06"
          ]
        },
        {
          "surface": "で",
          "reading": "で",
          "pos": "particle",
          "meaning": "在（活动地点）",
          "linkedNodeIds": [
            "ja-trunk-06"
          ]
        },
        {
          "surface": "スキー",
          "reading": "スキー",
          "pos": "noun",
          "meaning": "滑雪",
          "linkedNodeIds": [
            "ja-root-03"
          ]
        },
        {
          "surface": "を",
          "reading": "を",
          "pos": "particle",
          "meaning": "宾语标记",
          "linkedNodeIds": [
            "ja-trunk-05"
          ]
        },
        {
          "surface": "したことがありますか",
          "reading": "したことがありますか",
          "lemma": "する",
          "pos": "chunk",
          "meaning": "曾经做过吗？",
          "morphologyChain": [
            "する",
            "た形: した",
            "+ ことがある(经历)"
          ],
          "linkedNodeIds": [
            "ja-trunk-15"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-19",
      "targetNodeId": "ja-trunk-17",
      "requiredNodeIds": [
        "ja-trunk-14",
        "ja-trunk-17"
      ],
      "level": "N4",
      "topicTags": [
        "daily",
        "anime"
      ],
      "text": "このアプリはシンプルだけど、毎日続けやすいから気に入っている。",
      "translation": "这个应用虽然简单，但因为每天容易坚持下去，我很喜欢。",
      "literalGloss": "这个应用 [主题] 简单但是，每天 容易坚持 因为 喜欢着",
      "clozeIndex": 3,
      "distractors": [
        "シンプルだけど",
        "シンプルだから",
        "シンプルだったら",
        "シンプルな"
      ],
      "tokens": [
        {
          "surface": "この",
          "reading": "この",
          "pos": "pronoun",
          "meaning": "这个",
          "linkedNodeIds": [
            "ja-trunk-02"
          ]
        },
        {
          "surface": "アプリ",
          "reading": "アプリ",
          "pos": "noun",
          "meaning": "应用（App）",
          "linkedNodeIds": [
            "ja-root-03"
          ]
        },
        {
          "surface": "は",
          "reading": "わ",
          "pos": "particle",
          "meaning": "主题",
          "linkedNodeIds": [
            "ja-trunk-01"
          ]
        },
        {
          "surface": "シンプルだけど",
          "reading": "シンプルだけど",
          "pos": "adj",
          "meaning": "虽然简约但是…",
          "morphologyChain": [
            "シンプル(な形)",
            "+ だけど(口语转折)"
          ],
          "linkedNodeIds": [
            "ja-trunk-09",
            "ja-trunk-17"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "毎日",
          "reading": "まいにち",
          "pos": "noun",
          "meaning": "每天",
          "linkedNodeIds": [
            "ja-trunk-17"
          ]
        },
        {
          "surface": "続けやすい",
          "reading": "つづけやすい",
          "lemma": "続ける",
          "pos": "adj",
          "meaning": "容易坚持下去",
          "morphologyChain": [
            "続ける",
            "ます干: 続け",
            "+ やすい(容易做)"
          ],
          "linkedNodeIds": [
            "ja-trunk-14"
          ]
        },
        {
          "surface": "から",
          "reading": "から",
          "pos": "particle",
          "meaning": "因为",
          "linkedNodeIds": [
            "ja-trunk-17"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "気に入っている",
          "reading": "きにいっている",
          "lemma": "気に入る",
          "pos": "chunk",
          "meaning": "很中意、喜欢（持续状态）",
          "morphologyChain": [
            "気に入る",
            "て形: 気に入って",
            "+ いる"
          ],
          "linkedNodeIds": [
            "ja-trunk-11"
          ]
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-20",
      "targetNodeId": "ja-trunk-18",
      "requiredNodeIds": [
        "ja-trunk-14",
        "ja-trunk-18"
      ],
      "level": "N4",
      "topicTags": [
        "daily",
        "work"
      ],
      "text": "語学は、まず幹を固めるのが一番早いと思います。",
      "translation": "我觉得学语言先把主干打牢是最快的。",
      "literalGloss": "语言学 [主题]，首先 主干 [宾语] 夯实 这件事 [焦点] 最 快 [引用] 我觉得",
      "clozeIndex": 9,
      "distractors": [
        "と思います",
        "と言いました",
        "そうです",
        "みたいです"
      ],
      "tokens": [
        {
          "surface": "語学",
          "reading": "ごがく",
          "pos": "noun",
          "meaning": "语言学习",
          "linkedNodeIds": [
            "ja-trunk-18"
          ]
        },
        {
          "surface": "は",
          "reading": "わ",
          "pos": "particle",
          "meaning": "主题标记",
          "linkedNodeIds": [
            "ja-trunk-01"
          ]
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "まず",
          "reading": "まず",
          "pos": "adverb",
          "meaning": "首先",
          "linkedNodeIds": [
            "ja-trunk-18"
          ]
        },
        {
          "surface": "幹",
          "reading": "みき",
          "pos": "noun",
          "meaning": "树干、主干",
          "linkedNodeIds": [
            "ja-trunk-18"
          ]
        },
        {
          "surface": "を",
          "reading": "を",
          "pos": "particle",
          "meaning": "宾语标记",
          "linkedNodeIds": [
            "ja-trunk-05"
          ]
        },
        {
          "surface": "固めるの",
          "reading": "かためるの",
          "lemma": "固める",
          "pos": "verb",
          "meaning": "夯实这件事（の名词化）",
          "morphologyChain": [
            "固める(简体)",
            "+ の(动词名词化)"
          ],
          "linkedNodeIds": [
            "ja-trunk-14",
            "ja-trunk-19"
          ]
        },
        {
          "surface": "が",
          "reading": "が",
          "pos": "particle",
          "meaning": "主语焦点",
          "linkedNodeIds": [
            "ja-trunk-07"
          ]
        },
        {
          "surface": "一番早い",
          "reading": "いちばんはやい",
          "pos": "adj",
          "meaning": "最快的",
          "linkedNodeIds": [
            "ja-trunk-09"
          ]
        },
        {
          "surface": "と思います",
          "reading": "とおもいます",
          "lemma": "思う",
          "pos": "chunk",
          "meaning": "我觉得…",
          "morphologyChain": [
            "と(观点打包)",
            "+ 思います"
          ],
          "linkedNodeIds": [
            "ja-trunk-18"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-21",
      "targetNodeId": "ja-trunk-19",
      "requiredNodeIds": [
        "ja-trunk-14",
        "ja-trunk-15",
        "ja-trunk-19"
      ],
      "level": "N3",
      "topicTags": [
        "daily",
        "cafe"
      ],
      "text": "昨日友達に教えてもらった店へ行ってみたら、想像以上においしかった。",
      "translation": "试着去了昨天朋友推荐给我的那家店，结果比想象中还好吃。",
      "literalGloss": "[昨天朋友告诉我了的] 店 [方向] 试着去了之后，想象以上地 好吃(过去)",
      "clozeIndex": 2,
      "distractors": [
        "教えてもらった",
        "教えてもらうの",
        "教えます",
        "教えて"
      ],
      "tokens": [
        {
          "surface": "昨日",
          "reading": "きのう",
          "pos": "noun",
          "meaning": "昨天",
          "linkedNodeIds": [
            "ja-trunk-19"
          ]
        },
        {
          "surface": "友達に",
          "reading": "ともだちに",
          "pos": "chunk",
          "meaning": "从朋友那里",
          "linkedNodeIds": [
            "ja-trunk-06"
          ]
        },
        {
          "surface": "教えてもらった",
          "reading": "おしえてもらった",
          "lemma": "教える",
          "pos": "verb",
          "meaning": "（别人）告诉我的（定语从句核心）",
          "morphologyChain": [
            "教える",
            "て形: 教えて",
            "+ もらう(得到) + た形"
          ],
          "linkedNodeIds": [
            "ja-trunk-15",
            "ja-trunk-19"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "店",
          "reading": "みせ",
          "pos": "noun",
          "meaning": "店（被前面整段简体句修饰！）",
          "linkedNodeIds": [
            "ja-trunk-19"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "へ",
          "reading": "え",
          "pos": "particle",
          "meaning": "去往",
          "linkedNodeIds": [
            "ja-trunk-06"
          ]
        },
        {
          "surface": "行ってみたら",
          "reading": "いってみたら",
          "lemma": "行く",
          "pos": "verb",
          "meaning": "试着去了之后发现…",
          "morphologyChain": [
            "行く",
            "てみる(尝试): 行ってみる",
            "+ たら(结果发现)"
          ],
          "linkedNodeIds": [
            "ja-trunk-10",
            "ja-trunk-20"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "想像以上に",
          "reading": "そうぞういじょうに",
          "pos": "chunk",
          "meaning": "比想象中更…",
          "linkedNodeIds": [
            "ja-trunk-19"
          ]
        },
        {
          "surface": "おいしかった",
          "reading": "おいしかった",
          "lemma": "おいしい",
          "pos": "adj",
          "meaning": "好吃（简体过去）",
          "morphologyChain": [
            "おいしい",
            "去い+かった: おいしかった"
          ],
          "linkedNodeIds": [
            "ja-trunk-09",
            "ja-trunk-14"
          ]
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-22",
      "targetNodeId": "ja-trunk-20",
      "requiredNodeIds": [
        "ja-trunk-15",
        "ja-trunk-20"
      ],
      "level": "N4",
      "topicTags": [
        "travel",
        "daily"
      ],
      "text": "駅に着いたら、メッセージを送ってくださいね。",
      "translation": "到了车站之后，记得给我发条消息哦。",
      "literalGloss": "车站 [到达点] 到了的话，消息 [宾语] 请发 哦",
      "clozeIndex": 2,
      "distractors": [
        "着いたら",
        "着いて",
        "着く",
        "着かない"
      ],
      "tokens": [
        {
          "surface": "駅",
          "reading": "えき",
          "pos": "noun",
          "meaning": "车站",
          "linkedNodeIds": [
            "ja-trunk-06"
          ]
        },
        {
          "surface": "に",
          "reading": "に",
          "pos": "particle",
          "meaning": "到达点",
          "linkedNodeIds": [
            "ja-trunk-06"
          ]
        },
        {
          "surface": "着いたら",
          "reading": "ついたら",
          "lemma": "着く",
          "pos": "verb",
          "meaning": "一旦到了的话",
          "morphologyChain": [
            "着く(五段)",
            "た形: 着いた",
            "+ ら(条件/完成后)"
          ],
          "linkedNodeIds": [
            "ja-trunk-15",
            "ja-trunk-20"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "メッセージ",
          "reading": "メッセージ",
          "pos": "noun",
          "meaning": "消息",
          "linkedNodeIds": [
            "ja-root-03"
          ]
        },
        {
          "surface": "を",
          "reading": "を",
          "pos": "particle",
          "meaning": "宾语标记",
          "linkedNodeIds": [
            "ja-trunk-05"
          ]
        },
        {
          "surface": "送ってください",
          "reading": "おくってください",
          "lemma": "送る",
          "pos": "verb",
          "meaning": "请发送",
          "morphologyChain": [
            "送る",
            "て形: 送って",
            "+ ください"
          ],
          "linkedNodeIds": [
            "ja-trunk-12"
          ]
        },
        {
          "surface": "ね",
          "reading": "ね",
          "pos": "particle",
          "meaning": "哦（温柔叮嘱）",
          "linkedNodeIds": [
            "ja-trunk-03"
          ]
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-23",
      "targetNodeId": "ja-adv-01",
      "requiredNodeIds": [
        "ja-trunk-14",
        "ja-trunk-17",
        "ja-adv-01"
      ],
      "level": "N3",
      "topicTags": [
        "daily",
        "travel"
      ],
      "text": "帰り道で急に雨に降られて、靴がびしょ濡れになった。",
      "translation": "回家的路上突然被雨淋了个透，鞋子全湿了。",
      "literalGloss": "回家路上 突然 被雨下了(受害被动)，鞋子 [焦点] 湿透 变成了",
      "clozeIndex": 3,
      "distractors": [
        "降られて",
        "降らせて",
        "降って",
        "降らないで"
      ],
      "tokens": [
        {
          "surface": "帰り道で",
          "reading": "かえりみちで",
          "pos": "chunk",
          "meaning": "在回家路上",
          "linkedNodeIds": [
            "ja-trunk-06"
          ]
        },
        {
          "surface": "急に",
          "reading": "きゅうに",
          "pos": "adverb",
          "meaning": "突然",
          "linkedNodeIds": [
            "ja-adv-01"
          ]
        },
        {
          "surface": "雨に",
          "reading": "あめに",
          "pos": "chunk",
          "meaning": "被雨（被动动作发出者用に）",
          "linkedNodeIds": [
            "ja-adv-01"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "降られて",
          "reading": "ふられて",
          "lemma": "降る",
          "pos": "verb",
          "meaning": "淋了雨（受害被动）",
          "morphologyChain": [
            "降る(五段)",
            "被动形: 降られる",
            "て形: 降られて"
          ],
          "linkedNodeIds": [
            "ja-adv-01",
            "ja-trunk-10"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "靴が",
          "reading": "くつが",
          "pos": "noun",
          "meaning": "鞋子",
          "linkedNodeIds": [
            "ja-trunk-07"
          ]
        },
        {
          "surface": "びしょ濡れに",
          "reading": "びしょぬれに",
          "pos": "chunk",
          "meaning": "湿透（拟态复合词）",
          "linkedNodeIds": [
            "ja-adv-01"
          ]
        },
        {
          "surface": "なった",
          "reading": "なった",
          "lemma": "なる",
          "pos": "verb",
          "meaning": "变成了",
          "linkedNodeIds": [
            "ja-trunk-15"
          ]
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-24",
      "targetNodeId": "ja-adv-02",
      "requiredNodeIds": [
        "ja-trunk-12",
        "ja-trunk-18",
        "ja-adv-02"
      ],
      "level": "N2",
      "topicTags": [
        "work"
      ],
      "text": "お忙しいところ恐れ入りますが、こちらの資料をご確認いただけますでしょうか。",
      "translation": "百忙之中实在抱歉打扰，不知能否劳烦您确认一下这份资料？",
      "literalGloss": "您正忙的时候 非常惶恐但是，这份 资料 [宾语] 能否劳烦您确认",
      "clozeIndex": 4,
      "distractors": [
        "ご確認いただけますでしょうか",
        "確認してください",
        "確認しましたか",
        "確認すると思います"
      ],
      "tokens": [
        {
          "surface": "お忙しいところ",
          "reading": "おいそがしいところ",
          "pos": "chunk",
          "meaning": "在您百忙之中（高频职场垫话）",
          "linkedNodeIds": [
            "ja-adv-02"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "恐れ入りますが",
          "reading": "おそれいりますが",
          "pos": "chunk",
          "meaning": "非常惶恐/冒昧打扰，但…",
          "linkedNodeIds": [
            "ja-adv-02"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "こちらの資料を",
          "reading": "こちらのしりょうを",
          "pos": "chunk",
          "meaning": "将这份资料",
          "linkedNodeIds": [
            "ja-trunk-02",
            "ja-trunk-05"
          ]
        },
        {
          "surface": "ご確認いただけますでしょうか",
          "reading": "ごかくにんいただけますでしょうか",
          "lemma": "確認する",
          "pos": "verb",
          "meaning": "能否劳烦您确认一下（最高礼貌请求）",
          "morphologyChain": [
            "確認",
            "ご+確認(尊敬)",
            "+ いただける(谦让可能) + でしょうか"
          ],
          "linkedNodeIds": [
            "ja-adv-02"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-25",
      "targetNodeId": "ja-adv-03",
      "requiredNodeIds": [
        "ja-trunk-18",
        "ja-trunk-19",
        "ja-adv-03"
      ],
      "level": "N2",
      "topicTags": [
        "daily",
        "work"
      ],
      "text": "天気予報によると、午後からかなり冷え込むらしいよ。",
      "translation": "据天气预报说，下午开始好像会大幅降温哦。",
      "literalGloss": "根据天气预报，下午起 相当 变冷 听说/好像 哦",
      "clozeIndex": 5,
      "distractors": [
        "らしい",
        "ようだ",
        "そうだ",
        "はずだ"
      ],
      "tokens": [
        {
          "surface": "天気予報によると",
          "reading": "てんきよほうによると",
          "pos": "chunk",
          "meaning": "根据天气预报（信息来源句块）",
          "linkedNodeIds": [
            "ja-adv-03"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "午後から",
          "reading": "ごごから",
          "pos": "chunk",
          "meaning": "从下午开始",
          "linkedNodeIds": [
            "ja-trunk-06"
          ]
        },
        {
          "surface": "かなり",
          "reading": "かなり",
          "pos": "adverb",
          "meaning": "相当地",
          "linkedNodeIds": [
            "ja-adv-03"
          ]
        },
        {
          "surface": "冷え込む",
          "reading": "ひえこむ",
          "lemma": "冷え込む",
          "pos": "verb",
          "meaning": "骤冷、彻底变冷（复合动词）",
          "morphologyChain": [
            "冷える(变冷)",
            "+ 込む(深入彻底)"
          ],
          "linkedNodeIds": [
            "ja-adv-03"
          ]
        },
        {
          "surface": "らしい",
          "reading": "らしい",
          "pos": "aux",
          "meaning": "听说/据推断好像…",
          "linkedNodeIds": [
            "ja-adv-03"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "よ",
          "reading": "よ",
          "pos": "particle",
          "meaning": "哦（提醒）",
          "linkedNodeIds": [
            "ja-trunk-03"
          ]
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-26",
      "targetNodeId": "ja-n1-01",
      "requiredNodeIds": [
        "ja-adv-01",
        "ja-adv-03",
        "ja-n1-01"
      ],
      "level": "N1",
      "topicTags": [
        "n1",
        "work"
      ],
      "text": "深刻な人手不足ゆえに、老舗旅館は営業時間の短縮を余儀なくされた。",
      "translation": "正因严重的人手短缺，这家老字号旅馆被迫不得不缩短营业时间。",
      "literalGloss": "严重的人手不足 [正因为(书面)]，老字号旅馆 [主题] 营业时间的缩短 [被迫不得不(被动)]",
      "clozeIndex": 5,
      "distractors": [
        "を余儀なくされた",
        "に違いない",
        "にほかならない",
        "とはいえ"
      ],
      "tokens": [
        {
          "surface": "深刻な人手不足",
          "reading": "しんこくなひとでぶそく",
          "pos": "noun",
          "meaning": "严重的人手短缺",
          "linkedNodeIds": [
            "ja-trunk-09",
            "ja-n1-01"
          ]
        },
        {
          "surface": "ゆえに",
          "reading": "ゆえに",
          "pos": "particle",
          "meaning": "正因为（から的 N1 书面升级）",
          "linkedNodeIds": [
            "ja-trunk-17",
            "ja-n1-01"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "老舗旅館は",
          "reading": "しにせりょかんは",
          "pos": "noun",
          "meaning": "老字号旅馆（核心主语）",
          "linkedNodeIds": [
            "ja-trunk-01",
            "ja-n1-01"
          ]
        },
        {
          "surface": "営業時間の短縮",
          "reading": "えいぎょうじかんのたんしゅく",
          "pos": "noun",
          "meaning": "营业时间的缩短",
          "linkedNodeIds": [
            "ja-trunk-02"
          ]
        },
        {
          "surface": "を余儀なくされた",
          "reading": "をよぎなくされた",
          "pos": "chunk",
          "meaning": "被迫不得不…（N1 超高频书面表达）",
          "morphologyChain": [
            "余儀なくする(迫使)",
            "被动过去: を余儀なくされた"
          ],
          "linkedNodeIds": [
            "ja-adv-01",
            "ja-n1-01"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-27",
      "targetNodeId": "ja-n1-02",
      "requiredNodeIds": [
        "ja-adv-02",
        "ja-adv-03",
        "ja-n1-02"
      ],
      "level": "N1",
      "topicTags": [
        "n1",
        "work"
      ],
      "text": "生成AIの精度が飛躍的に向上したとはいえ、最終判断を人間に委ねるべき領域は依然として大きい。",
      "translation": "虽说生成式 AI 的精度实现了飞跃式提升，但仍应交由人类做最终判断的领域依然很大。",
      "literalGloss": "[生成AI精度飞跃提升了] 虽说如此，[最终判断交给人类应该的] 领域 [主题] 依然 很大",
      "clozeIndex": 2,
      "distractors": [
        "とはいえ",
        "ゆえに",
        "に至るまで",
        "をめぐって"
      ],
      "tokens": [
        {
          "surface": "生成AIの精度が",
          "reading": "せいせいエーアイのせいどが",
          "pos": "chunk",
          "meaning": "生成式 AI 的精度",
          "linkedNodeIds": [
            "ja-trunk-07"
          ]
        },
        {
          "surface": "飛躍的に向上した",
          "reading": "ひやくてきにこうじょうした",
          "pos": "verb",
          "meaning": "飞跃式提升了",
          "linkedNodeIds": [
            "ja-trunk-15"
          ]
        },
        {
          "surface": "とはいえ",
          "reading": "とはいえ",
          "pos": "chunk",
          "meaning": "虽说如此、尽管如此（N1 书面让步）",
          "linkedNodeIds": [
            "ja-trunk-17",
            "ja-n1-02"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "最終判断を人間に委ねるべき",
          "reading": "さいしゅうはんだんをにんげんにゆだねるべき",
          "pos": "verb",
          "meaning": "应当交由人类做最终判断的（修饰从句）",
          "morphologyChain": [
            "委ねる(委托/交由)",
            "+ べき(应当)"
          ],
          "linkedNodeIds": [
            "ja-trunk-19",
            "ja-n1-02"
          ]
        },
        {
          "surface": "領域は",
          "reading": "りょういきは",
          "pos": "noun",
          "meaning": "领域（被前面整段定语修饰的核心主语）",
          "linkedNodeIds": [
            "ja-trunk-19"
          ]
        },
        {
          "surface": "依然として大きい",
          "reading": "いぜんとしておおきい",
          "pos": "chunk",
          "meaning": "依然很大（N1 书面高频搭配）",
          "linkedNodeIds": [
            "ja-n1-02"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    },
    {
      "id": "ja-c-28",
      "targetNodeId": "ja-n1-03",
      "requiredNodeIds": [
        "ja-n1-01",
        "ja-n1-02",
        "ja-n1-03"
      ],
      "level": "N1",
      "topicTags": [
        "n1"
      ],
      "text": "膨大な情報を瞬時に検索できる現代において、真に問われているのは知識の量ではなく、本質を見抜く力にほかならない。",
      "translation": "在能够瞬间检索海量信息的现代社会，真正受到考验的并非知识量的多少，无非就是看穿本质的能力。",
      "literalGloss": "[能瞬间检索海量信息的] 现代 [在]，[真正被拷问着的] 东西 [主题] 不是知识的量，正是 [看穿本质的] 能力",
      "clozeIndex": 7,
      "distractors": [
        "にほかならない",
        "を余儀なくされる",
        "といえども",
        "にもかかわらず"
      ],
      "tokens": [
        {
          "surface": "膨大な情報を瞬時に検索できる",
          "reading": "ぼうだいなじょうほうをしゅんじにけんさくできる",
          "pos": "verb",
          "meaning": "能够瞬间检索海量信息的（第1层修饰从句）",
          "linkedNodeIds": [
            "ja-trunk-13",
            "ja-trunk-19",
            "ja-n1-03"
          ]
        },
        {
          "surface": "現代において",
          "reading": "げんだいにおいて",
          "pos": "chunk",
          "meaning": "在现代社会中（书面场所/时代标记，で的升级）",
          "linkedNodeIds": [
            "ja-trunk-06",
            "ja-n1-03"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "真に問われているのは",
          "reading": "しんにとわれているのは",
          "pos": "chunk",
          "meaning": "真正受到考验的是…（被动持续 + の名词化）",
          "morphologyChain": [
            "問う(拷问/考验)",
            "被动持续: 問われている",
            "+ のは(主干主题)"
          ],
          "linkedNodeIds": [
            "ja-adv-01",
            "ja-trunk-19",
            "ja-n1-03"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "知識の量ではなく",
          "reading": "ちしきのりょうではなく",
          "pos": "chunk",
          "meaning": "并非知识的量，而是…",
          "linkedNodeIds": [
            "ja-trunk-01"
          ]
        },
        {
          "surface": "、",
          "pos": "punct",
          "meaning": "逗号",
          "linkedNodeIds": []
        },
        {
          "surface": "本質を見抜く力",
          "reading": "ほんしつをみぬくちから",
          "pos": "noun",
          "meaning": "看穿本质的能力（第2层修饰从句 + 核心名词）",
          "linkedNodeIds": [
            "ja-trunk-19",
            "ja-n1-03"
          ]
        },
        {
          "surface": "にほかならない",
          "reading": "にほかならない",
          "pos": "chunk",
          "meaning": "无非就是、正是（N1 社论结句王牌）",
          "linkedNodeIds": [
            "ja-n1-03"
          ],
          "isTargetFocus": true
        },
        {
          "surface": "。",
          "pos": "punct",
          "meaning": "句号",
          "linkedNodeIds": []
        }
      ]
    }
  ],
  "roleplays": [
    {
      "id": "rp-cafe",
      "title": "涩谷小巷咖啡馆点单",
      "targetNodeId": "ja-trunk-12",
      "level": "N5",
      "scene": "你走进一家安静的东京手冲咖啡馆，向店员点单并礼貌询问能否拍照。",
      "turns": [
        {
          "aiText": "いらっしゃいませ！ご注文はお決まりですか。",
          "aiReading": "いらっしゃいませ！ごちゅうもんはおきまりですか。",
          "aiZh": "欢迎光临！请问您决定好点什么了吗？",
          "suggestions": [
            {
              "jp": "アイスコーヒーを一つください。",
              "zh": "请给我一杯冰咖啡。",
              "recast": "非常自然！在点餐时还可以加上「お願いします（麻烦您）」，如「アイスコーヒーを一つお願いします」。",
              "leaf": {
                "chunkText": "〜を一つお願いします",
                "reading": "〜をひとつおねがいします",
                "meaning": "麻烦来一份……（地道点单）"
              }
            },
            {
              "jp": "おすすめのコーヒーを飲みたいです。",
              "zh": "我想喝你们推荐的咖啡。",
              "recast": "很棒地用到了「〜たい」！也可以顺口问一句「おすすめはどれですか？（推荐哪一款呢？）」。",
              "leaf": {
                "chunkText": "おすすめはどれですか",
                "reading": "おすすめはどれですか",
                "meaning": "推荐哪一款呢？"
              }
            }
          ]
        },
        {
          "aiText": "かしこまりました！お席でお待ちくださいね。ほかに何かありますか。",
          "aiReading": "かしこまりました！おせきでおまちくださいね。ほかになにかありますか。",
          "aiZh": "好的明白了！请在座位上稍等哦。还有其他需要吗？",
          "suggestions": [
            {
              "jp": "すみません、ここで写真を撮ってもいいですか。",
              "zh": "不好意思，可以在这里拍照吗？",
              "recast": "满分运用了「〜てもいいですか」！日本咖啡馆里这样提前询问非常加分。",
              "leaf": {
                "chunkText": "写真を撮ってもいいですか",
                "reading": "しゃしんをとってもいいですか",
                "meaning": "可以拍照吗？"
              }
            },
            {
              "jp": "Wi-Fiを使ってもいいですか。",
              "zh": "请问可以用 Wi-Fi 吗？",
              "recast": "简洁实用！店员通常会递给你一张带密码的小卡片，回一句「ありがとうございます」就很地道。",
              "leaf": {
                "chunkText": "Wi-Fiを使ってもいいですか",
                "reading": "ワイファイをつかってもいいですか",
                "meaning": "可以用 Wi-Fi 吗？"
              }
            }
          ]
        }
      ]
    },
    {
      "id": "rp-weekend",
      "title": "和日本朋友聊周末计划",
      "targetNodeId": "ja-trunk-20",
      "level": "N4-N3",
      "scene": "用轻松的简体口语和日本朋友聊周末想去的地方，练熟「〜たら」「〜と思う」。",
      "turns": [
        {
          "aiText": "今度の週末、何か予定ある？天気よかったら出かけない？",
          "aiReading": "こんどのしゅうまつ、なにかよていある？てんきよかったらでかけない？",
          "aiZh": "这个周末有什么安排吗？天气好的话要不要出去玩？",
          "suggestions": [
            {
              "jp": "晴れたら、昨日見つけたカフェに行ってみたいと思う！",
              "zh": "要是晴天的话，我想去试试昨天发现的那家咖啡馆！",
              "recast": "完美串联了「〜たら」+「名词修饰从句」+「〜てみたい」！非常流畅的母语节奏。",
              "leaf": {
                "chunkText": "〜に行ってみたい",
                "reading": "〜にいってみたい",
                "meaning": "想去试试看（てみる+たい）"
              }
            },
            {
              "jp": "まだ決めてないけど、時間ができたら映画を見に行こうかな。",
              "zh": "还没定呢，有空的话去看场电影吧。",
              "recast": "「〜かな（或许…吧）」和「けど」用得特别像真朋友聊天！",
              "leaf": {
                "chunkText": "まだ決めてないけど",
                "reading": "まだきめてないけど",
                "meaning": "虽然还没决定好，不过…"
              }
            }
          ]
        }
      ]
    },
    {
      "id": "rp-n1",
      "title": "N1 观点讨论：AI 与语言学习",
      "targetNodeId": "ja-n1-02",
      "level": "N1",
      "scene": "在一场日语科技圆桌讨论中，用「とはいえ」「にほかならない」清晰表达辩证观点。",
      "turns": [
        {
          "aiText": "翻訳AIがこれほど進化した今、外国語を学ぶ意味はあるのでしょうか。",
          "aiReading": "ほんやくエーアイがこれほどしんかした いま、がいこくごをまなぶいみはあるのでしょうか。",
          "aiZh": "在翻译 AI 进化到如此地步的今天，学习外语还有意义吗？",
          "suggestions": [
            {
              "jp": "翻訳技術が向上したとはいえ、相手の文化やニュアンスを直接感じ取る力にほかならないと思います。",
              "zh": "虽说翻译技术提升了，但我认为外语学习的意义无非在于直接感知对方的文化与微妙语感。",
              "recast": "极高水准的 N1 书面辩证结构！「とはいえ」先让步，再用「にほかならない」收束核心立场。",
              "leaf": {
                "chunkText": "〜とはいえ、〜にほかならない",
                "reading": "〜とはいえ、〜にほかならない",
                "meaning": "虽说……，但无非就是……"
              }
            },
            {
              "jp": "道具として便利だとはいえ、自分の言葉で思考する体験は代替できないのではないでしょうか。",
              "zh": "虽说作为工具很便利，但用自己的语言去思考的体验是无法替代的吧。",
              "recast": "「代替できないのではないでしょうか」既克制又有说服力，是日媒评论员高频句尾。",
              "leaf": {
                "chunkText": "〜ではないでしょうか",
                "reading": "〜ではないでしょうか",
                "meaning": "难道不正是……吗？（委婉强主张）"
              }
            }
          ]
        }
      ]
    }
  ],
  "studioTemplates": {
    "cafe": {
      "title": "东京小巷咖啡馆 · 受控 i+1 对话",
      "items": [
        {
          "text": "この店は静かで、コーヒーの香りがとてもいいです。",
          "translation": "这家店很安静，咖啡香气非常好闻。",
          "literalGloss": "这家店 [主题] 安静且，咖啡的 香气 [焦点] 非常 好",
          "tokens": [
            {
              "surface": "この店は",
              "reading": "このみせは",
              "pos": "noun",
              "meaning": "这家店",
              "linkedNodeIds": [
                "ja-trunk-01",
                "ja-trunk-02"
              ]
            },
            {
              "surface": "静かで",
              "reading": "しずかで",
              "pos": "adj",
              "meaning": "安静并且",
              "linkedNodeIds": [
                "ja-trunk-09"
              ],
              "isTargetFocus": true
            },
            {
              "surface": "、",
              "pos": "punct",
              "meaning": "逗号",
              "linkedNodeIds": []
            },
            {
              "surface": "コーヒーの香りが",
              "reading": "コーヒーのかおりが",
              "pos": "noun",
              "meaning": "咖啡的香气",
              "linkedNodeIds": [
                "ja-trunk-02",
                "ja-trunk-07"
              ]
            },
            {
              "surface": "とてもいいです",
              "reading": "とてもいいです",
              "pos": "adj",
              "meaning": "非常好",
              "linkedNodeIds": [
                "ja-trunk-09"
              ]
            },
            {
              "surface": "。",
              "pos": "punct",
              "meaning": "句号",
              "linkedNodeIds": []
            }
          ]
        },
        {
          "text": "窓の近くに座って、ゆっくり日本語の本を読みたいです。",
          "translation": "想坐在窗边，悠闲地读一会儿日语书。",
          "literalGloss": "窗的 附近 [在] 坐下(て)，悠闲地 日语的 书 [宾语] 想读",
          "tokens": [
            {
              "surface": "窓の近くに",
              "reading": "まどのちかくに",
              "pos": "chunk",
              "meaning": "在窗户附近",
              "linkedNodeIds": [
                "ja-trunk-02",
                "ja-trunk-06"
              ]
            },
            {
              "surface": "座って",
              "reading": "すわって",
              "lemma": "座る",
              "pos": "verb",
              "meaning": "坐下然后…",
              "morphologyChain": [
                "座る(五段)",
                "促音变て形: 座って"
              ],
              "linkedNodeIds": [
                "ja-trunk-10"
              ],
              "isTargetFocus": true
            },
            {
              "surface": "、",
              "pos": "punct",
              "meaning": "逗号",
              "linkedNodeIds": []
            },
            {
              "surface": "ゆっくり",
              "reading": "ゆっくり",
              "pos": "adverb",
              "meaning": "慢慢地、悠闲地",
              "linkedNodeIds": [
                "ja-root-02"
              ]
            },
            {
              "surface": "日本語の本を",
              "reading": "にほんごのほんを",
              "pos": "noun",
              "meaning": "日语书（宾语）",
              "linkedNodeIds": [
                "ja-trunk-02",
                "ja-trunk-05"
              ]
            },
            {
              "surface": "読みたいです",
              "reading": "よみたいです",
              "lemma": "読む",
              "pos": "verb",
              "meaning": "想读",
              "morphologyChain": [
                "読む",
                "ます干: 読み",
                "+ たい(意愿) + です"
              ],
              "linkedNodeIds": [
                "ja-trunk-13"
              ],
              "isTargetFocus": true
            },
            {
              "surface": "。",
              "pos": "punct",
              "meaning": "句号",
              "linkedNodeIds": []
            }
          ]
        }
      ]
    },
    "travel": {
      "title": "山手线电车出行 · 受控 i+1 对话",
      "items": [
        {
          "text": "次の駅で降りたら、すぐ左に大きな本屋がありますよ。",
          "translation": "在下一站下车后，左手边立刻就有一家大书店哦。",
          "literalGloss": "下一站 [场所] 下车了的话，立刻 左边 [在] 大的 书店 [主语] 有 哦",
          "tokens": [
            {
              "surface": "次の駅で",
              "reading": "つぎのえきで",
              "pos": "chunk",
              "meaning": "在下一站",
              "linkedNodeIds": [
                "ja-trunk-02",
                "ja-trunk-06"
              ]
            },
            {
              "surface": "降りたら",
              "reading": "おりたら",
              "lemma": "降りる",
              "pos": "verb",
              "meaning": "下车之后的话",
              "morphologyChain": [
                "降りる(一段)",
                "た形: 降りた",
                "+ ら(一旦…就…)"
              ],
              "linkedNodeIds": [
                "ja-trunk-20"
              ],
              "isTargetFocus": true
            },
            {
              "surface": "、",
              "pos": "punct",
              "meaning": "逗号",
              "linkedNodeIds": []
            },
            {
              "surface": "すぐ左に",
              "reading": "すぐひだりに",
              "pos": "chunk",
              "meaning": "紧邻左边",
              "linkedNodeIds": [
                "ja-trunk-04"
              ]
            },
            {
              "surface": "大きな本屋が",
              "reading": "おおきなほんやが",
              "pos": "noun",
              "meaning": "大书店",
              "linkedNodeIds": [
                "ja-trunk-04",
                "ja-trunk-09"
              ]
            },
            {
              "surface": "ありますよ",
              "reading": "ありますよ",
              "pos": "verb",
              "meaning": "有哦（提醒告知）",
              "linkedNodeIds": [
                "ja-trunk-03",
                "ja-trunk-04"
              ]
            },
            {
              "surface": "。",
              "pos": "punct",
              "meaning": "句号",
              "linkedNodeIds": []
            }
          ]
        }
      ]
    },
    "n1_editorial": {
      "title": "N1 社论风长句 · 结构透视语料",
      "items": [
        {
          "text": "効率性ばかりを追求した結果、本来の学びの喜びが見失われつつあると言っても過言ではない。",
          "translation": "毫不夸张地说，一味追求效率的结果，正是原本学习的乐趣正在逐渐丧失。",
          "literalGloss": "[一味追求效率的] 结果，[原本学习的] 乐趣 [正在逐渐被遗失] 即使这样说 也并非过言",
          "tokens": [
            {
              "surface": "効率性ばかりを追求した結果",
              "reading": "こうりつせいばかりをついきゅうしたけっか",
              "pos": "chunk",
              "meaning": "一味追求效率的结果（修饰从句）",
              "linkedNodeIds": [
                "ja-trunk-19",
                "ja-n1-03"
              ]
            },
            {
              "surface": "、",
              "pos": "punct",
              "meaning": "逗号",
              "linkedNodeIds": []
            },
            {
              "surface": "本来の学びの喜びが",
              "reading": "ほんらいのまなびのよろこびが",
              "pos": "noun",
              "meaning": "原本学习的乐趣（核心主语）",
              "linkedNodeIds": [
                "ja-trunk-07",
                "ja-n1-03"
              ]
            },
            {
              "surface": "見失われつつある",
              "reading": "みうしなわれつつある",
              "lemma": "見失う",
              "pos": "verb",
              "meaning": "正在逐渐被遗失（被动 + つつある持续变化）",
              "morphologyChain": [
                "見失う",
                "被动: 見失われる",
                "+ つつある(N1书面进行中)"
              ],
              "linkedNodeIds": [
                "ja-adv-01",
                "ja-n1-01"
              ],
              "isTargetFocus": true
            },
            {
              "surface": "と言っても過言ではない",
              "reading": "といってもかごんではない",
              "pos": "chunk",
              "meaning": "说……也毫不夸张（N1 高频社论句型）",
              "linkedNodeIds": [
                "ja-trunk-18",
                "ja-n1-02"
              ],
              "isTargetFocus": true
            },
            {
              "surface": "。",
              "pos": "punct",
              "meaning": "句号",
              "linkedNodeIds": []
            }
          ]
        }
      ]
    }
  }
};
