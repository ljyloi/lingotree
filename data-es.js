// LingoTree Universal Language Pack: Español (Engine Validation Pack with Deep Lessons)
window.LINGOTREE_PACKS = window.LINGOTREE_PACKS || {};

window.LINGOTREE_PACKS.es = {
  id: "es",
  name: "Español",
  englishName: "Spanish",
  version: "2.0.0-DeepLesson",
  profile: {
    hasWordSpaces: true,
    annotationLayers: ["morphology"],
    defaultRubyVisible: false,
    ttsLocale: "es-ES",
    levelSystem: "CEFR",
    scriptNote: "SVO 语序 · 名词阴阳性 · 动词按人称变位"
  },
  placements: [
    {
      id: "es_zero",
      label: "从零体验西语主干",
      desc: "验证同一套语言树与深度微课引擎无需改代码即可驱动拉丁语系",
      masteredIds: [],
      availableIds: ["es-root-01"]
    },
    {
      id: "es_all",
      label: "解锁全部 4 个演示主干",
      desc: "立即体验全部西语深度微课、变位表、语料拆解与西班牙语语音",
      masteredIds: ["es-root-01", "es-trunk-01"],
      availableIds: ["es-trunk-02", "es-trunk-03"]
    }
  ],
  nodes: [
    {
      id: "es-root-01", layer: "root", tier: 0, col: 0, level: "A1",
      title: "西语拼读与重音规则",
      shortFormula: "a / e / i / o / u（见字即读 · 零音标负担）",
      prerequisites: [],
      mentalModel: "西班牙语是世界上最“诚实”的拼音文字之一：五个元音发音永远固定不变，掌握 3 条重音规则后，哪怕不认识的词也能 100% 准确读出来。",
      coreChunks: [
        { text: "Hola, ¿qué tal?", meaning: "你好，近来怎么样？（h 不发音）" },
        { text: "Muchas gracias", meaning: "非常感谢" }
      ],
      lesson: {
        summary: "先搞定 5 个固定元音 + 几个与英语不同的辅音（h/j/ll/ñ/rr）+ 2 条重音铁律，15 分钟即可打通西语拼读。",
        keyPoints: [
          { title: "五个铁打不动的元音", explanation: "a(啊)、e(诶)、i(衣)、o(哦)、u(乌) 无论出现在词头词尾都发同一个音，绝不会像英语那样弱化变形。" },
          { title: "核心辅音差异点", explanation: "h 永远静音（Hola 读 ola）；j 发类似汉语的 h 音（Jamón）；ñ 读作 ni（España）；双写 ll 类似 y（Me llamo）。" },
          { title: "两条重音铁律", explanation: "以元音或 n/s 结尾的词，重音默认在倒数第二音节（ca-sa）；以其他辅音结尾则在最后一音节（ho-tel）；带重音符号 á/é/í/ó/ú 的位置强制重读。" }
        ],
        tables: [
          {
            title: "西语高频特殊辅音速查（点按发声）",
            headers: ["字母", "发音提示", "高频例词", "词义"],
            speakCol: 2,
            rows: [
              ["h", "完全不发音", "Hola", "你好"],
              ["j", "类似汉语 h（略带摩擦）", "Japón", "日本"],
              ["ñ", "类似 ny / 捏", "Español", "西班牙语"],
              ["ll", "类似 y", "Calle", "街道"],
              ["c (+e/i)", "西班牙咬舌 s / 拉美平舌 s", "Gracias", "谢谢"]
            ]
          }
        ],
        pitfalls: [
          { wrong: "把 Hola 读成英语的「厚拉」", right: "读作「哦拉」（h 绝对静音）", why: "西语中的 h 是历史遗留静音字母。" },
          { wrong: "忽略重音符号（como vs cómo）", right: "重音符号有时直接区分词义或时态（hablo 我说 vs habló 他说了）", why: "书面重音不仅标发音，还承担语法区分功能。" }
        ],
        checkpoints: [
          { q: "单词「Hola」中字母 H 应该怎么读？", options: ["完全不发音", "读作 h", "读作 k", "读作 s"], answer: "完全不发音", explain: "西班牙语字母 h 永远不发音，Hola 读作 /ola/。" },
          { q: "没有重音符号的「amigo（朋友）」重音落在哪个音节？", options: ["倒数第二音节 a-MI-go", "第一音节 A-mi-go", "最后音节 a-mi-GO"], answer: "倒数第二音节 a-MI-go", explain: "以元音 o 结尾，默认重音落在倒数第二个音节。" }
        ]
      }
    },
    {
      id: "es-trunk-01", layer: "trunk", tier: 1, col: 0, level: "A1",
      title: "本质 vs 状态：ser 与 estar",
      shortFormula: "Soy（稳定本质） vs Estoy（此刻状态/位置）",
      prerequisites: ["es-root-01"],
      mentalModel: "英语只有一个 be，西班牙语把“是/在”分成两根主干：定义“本质属性/身份/来源”用 ser；描述“临时状态/情绪/物理位置”用 estar。",
      coreChunks: [
        { text: "Soy estudiante", meaning: "我是学生（通常省略主语 yo）" },
        { text: "Estoy en Madrid", meaning: "我在马德里（物理位置一律用 estar）" }
      ],
      lesson: {
        summary: "ser 与 estar 是西语第一道核心分水岭，而且西语动词词尾自带人称信息，日常对话中主语代词（yo/tú）经常直接省略。",
        keyPoints: [
          { title: "Ser = 本质标签（DOCTOR 口诀）", explanation: "用于职业身份（Soy ingeniero）、国籍来源（Soy de China）、固有特征（Es alto）、时间日期（Son las tres）。" },
          { title: "Estar = 位置与当下状态（PLACE 口诀）", explanation: "用于任何地理位置（即便建筑不会动：Madrid está en España）、当前心情（Estoy contento）、身体状况（Estoy cansado）。" }
        ],
        tables: [
          {
            title: "Ser 与 Estar 现在时核心人称变位表（点按朗读）",
            headers: ["人称", "Ser（本质）", "Estar（状态/位置）", "例句"],
            speakCol: 3,
            rows: [
              ["yo（我）", "soy", "estoy", "Soy Ana y estoy aquí"],
              ["tú（你）", "eres", "estás", "¿Cómo estás?"],
              ["él/ella/usted（他/她/您）", "es", "está", "El café está caliente"],
              ["nosotros（我们）", "somos", "estamos", "Estamos en casa"],
              ["ellos/ustedes（他们）", "son", "están", "Son amigos míos"]
            ]
          }
        ],
        pitfalls: [
          { wrong: "Soy en Tokio（表达我在东京）", right: "Estoy en Tokio", why: "表达人或物“在某地”，无论停留多久，一律用 estar。" },
          { wrong: "Soy cansado（表达我今天累了）", right: "Estoy cansado", why: "疲劳是临时状态，用 ser 会变成“我是一个令人厌烦的人”！" }
        ],
        checkpoints: [
          { q: "想表达「我现在很累」，应该用哪个动词？", options: ["Estoy cansado", "Soy cansado", "Eres cansado"], answer: "Estoy cansado", explain: "累是当下的临时状态，必须使用 estar（第一人称 estoy）。" }
        ]
      }
    },
    {
      id: "es-trunk-02", layer: "trunk", tier: 2, col: 0, level: "A1",
      title: "高频核心：quiero + 动词原型",
      shortFormula: "Quiero + Infinitivo（我想要做…）",
      prerequisites: ["es-trunk-01"],
      mentalModel: "西语动词变位繁多，但快速开口的秘诀是“情态动词 + 动词原型”：只需记住 Quiero（我想）/ Puedo（我能）/ Necesito（我需要），后面直接接未变形的原型动词即可说出上百句日常表达。",
      coreChunks: [
        { text: "Quiero aprender español", meaning: "我想学西班牙语" },
        { text: "Quiero un café, por favor", meaning: "请给我一杯咖啡" }
      ],
      lesson: {
        summary: "用「1 个已变位核心动词 + 任意原形动词」的组合结构，绕开初期变位焦虑，快速开口造句。",
        keyPoints: [
          { title: "两连动词铁律：前变后不变", explanation: "西语句子里两个动词连用时，只有第一个动词按人称变位（quiero），第二个动词保持 -ar/-er/-ir 原型（tomar/comer/ir）。" },
          { title: "三大万能情态起手式", explanation: "Quiero（我想）、Puedo（我能/可以）、Tengo que（我必须）——掌握这三个前缀，日常表达量瞬间翻倍。" }
        ],
        tables: [
          {
            title: "三大万能情态起手式（点按朗读）",
            headers: ["骨架公式", "含义", "实战例句"],
            speakCol: 2,
            rows: [
              ["Quiero + 原型", "我想做…", "Quiero hablar español"],
              ["¿Puedo + 原型?", "我可以…吗？", "¿Puedo pagar con tarjeta?"],
              ["Necesito + 原型", "我需要…", "Necesito descansar un poco"]
            ]
          }
        ],
        pitfalls: [
          { wrong: "Quiero tomo un café（两个动词都变位）", right: "Quiero tomar un café", why: "第二个动词必须保持原型 tomar，不可重复变位。" }
        ],
        checkpoints: [
          { q: "想表达「我想喝水（tomar agua）」，哪句正确？", options: ["Quiero tomar agua", "Quiero tomo agua", "Soy tomar agua"], answer: "Quiero tomar agua", explain: "前变后不变：quiero 负责第一人称变位，tomar 保持原型。" }
        ]
      }
    },
    {
      id: "es-trunk-03", layer: "trunk", tier: 2, col: 1, level: "A2",
      title: "近未来表达：ir a + 原型",
      shortFormula: "Voy a + Infinitivo（我打算去…）",
      prerequisites: ["es-trunk-01"],
      mentalModel: "母语者在日常口语中表达未来计划时，80% 的情况不用复杂的简单将来时，而是直接用「ir（去）的现在时 + a + 动词原型」，就像英语的 be going to。",
      coreChunks: [
        { text: "Voy a viajar a Japón", meaning: "我打算去日本旅行" },
        { text: "Vamos a comer ahora", meaning: "我们现在去吃饭吧" }
      ],
      lesson: {
        summary: "只需记住不规则动词 ir 的 5 个现在时变位，就能立刻覆盖所有未来计划与“咱们去做某事吧”的邀约。",
        keyPoints: [
          { title: "别漏掉中间的桥梁介词 a", explanation: "结构固定为 ir + a + 动词原型（Voy a estudiar），介词 a 不可省略。" },
          { title: "Vamos a... = Let's...", explanation: "第一人称复数 Vamos a 非常高频，直接表示“咱们去……吧！”。" }
        ],
        tables: [
          {
            title: "Ir a + 原型变位速查（点按朗读）",
            headers: ["人称", "ir 变位", "完整表达示例"],
            speakCol: 2,
            rows: [
              ["yo（我）", "voy a", "Voy a estudiar hoy"],
              ["tú（你）", "vas a", "¿Qué vas a hacer mañana?"],
              ["él/ella（他/她）", "va a", "Va a llover pronto"],
              ["nosotros（我们）", "vamos a", "Vamos a tomar un café"]
            ]
          }
        ],
        pitfalls: [
          { wrong: "Voy visitar Madrid（漏掉介词 a）", right: "Voy a visitar Madrid", why: "ir 接动词原型表未来计划时，中间必须保留介词 a。" }
        ],
        checkpoints: [
          { q: "想说「明天我打算学习（estudiar）」，正确的是？", options: ["Mañana voy a estudiar", "Mañana voy estudiar", "Mañana soy estudiar"], answer: "Mañana voy a estudiar", explain: "近未来固定骨架为 voy a + 动词原型。" }
        ]
      }
    }
  ],
  corpus: [
    {
      id: "es-c-01", targetNodeId: "es-trunk-01", requiredNodeIds: ["es-root-01", "es-trunk-01"], level: "A1", topicTags: ["daily"],
      text: "Hola, soy Ana y hoy estoy muy contenta.",
      translation: "你好，我是安娜，今天我非常开心。",
      literalGloss: "你好，(我)是[本质] 安娜 且 今天 (我)处于[状态] 很 开心",
      clozeIndex: 5,
      distractors: ["estoy", "soy", "eres", "voy"],
      tokens: [
        { surface: "Hola,", pos: "chunk", meaning: "你好（h不发音）", linkedNodeIds: ["es-root-01"] },
        { surface: "soy", lemma: "ser", pos: "verb", meaning: "我是（本质身份）", morphologyChain: ["ser", "yo(第一人称单数): soy"], linkedNodeIds: ["es-trunk-01"], isTargetFocus: true },
        { surface: "Ana", pos: "noun", meaning: "安娜", linkedNodeIds: [] },
        { surface: "y", pos: "particle", meaning: "和、并且", linkedNodeIds: [] },
        { surface: "hoy", pos: "noun", meaning: "今天", linkedNodeIds: [] },
        { surface: "estoy", lemma: "estar", pos: "verb", meaning: "我处于（此刻心情状态）", morphologyChain: ["estar", "yo(第一人称单数): estoy"], linkedNodeIds: ["es-trunk-01"], isTargetFocus: true },
        { surface: "muy", pos: "adverb", meaning: "非常", linkedNodeIds: [] },
        { surface: "contenta.", lemma: "contento", pos: "adj", meaning: "开心的（阴性词尾 -a）", morphologyChain: ["contento(阳性)", "配合女性主语: contenta"], linkedNodeIds: ["es-trunk-01"] }
      ]
    },
    {
      id: "es-c-02", targetNodeId: "es-trunk-02", requiredNodeIds: ["es-trunk-01", "es-trunk-02"], level: "A1", topicTags: ["cafe", "daily"],
      text: "Quiero tomar un café con leche, por favor.",
      translation: "请给我来一杯拿铁（加奶咖啡）。",
      literalGloss: "(我)想要 喝 一杯 咖啡 配 牛奶，请",
      clozeIndex: 0,
      distractors: ["Quiero", "Soy", "Estoy", "Tengo"],
      tokens: [
        { surface: "Quiero", lemma: "querer", pos: "verb", meaning: "我想要", morphologyChain: ["querer", "词干变ie: quiero"], linkedNodeIds: ["es-trunk-02"], isTargetFocus: true },
        { surface: "tomar", lemma: "tomar", pos: "verb", meaning: "喝/吃（原型直接接在 quiero 后）", linkedNodeIds: ["es-trunk-02"], isTargetFocus: true },
        { surface: "un café", pos: "noun", meaning: "一杯咖啡（阳性不定冠词 un）", linkedNodeIds: ["es-trunk-02"] },
        { surface: "con leche,", pos: "chunk", meaning: "加牛奶的", linkedNodeIds: ["es-trunk-02"] },
        { surface: "por favor.", pos: "chunk", meaning: "请（礼貌句块）", linkedNodeIds: ["es-root-01"] }
      ]
    },
    {
      id: "es-c-03", targetNodeId: "es-trunk-03", requiredNodeIds: ["es-trunk-01", "es-trunk-03"], level: "A2", topicTags: ["travel"],
      text: "Mañana voy a visitar un museo nuevo en Barcelona.",
      translation: "明天我打算去参观巴塞罗那的一座新博物馆。",
      literalGloss: "明天 (我)将要去 参观 一座 博物馆 新的 在 巴塞罗那",
      clozeIndex: 1,
      distractors: ["voy a", "soy a", "quiero a", "estoy a"],
      tokens: [
        { surface: "Mañana", pos: "noun", meaning: "明天", linkedNodeIds: ["es-trunk-03"] },
        { surface: "voy a", lemma: "ir", pos: "chunk", meaning: "我打算/将要（近未来核心骨架）", morphologyChain: ["ir(去)", "yo: voy", "+ a + 动词原型"], linkedNodeIds: ["es-trunk-03"], isTargetFocus: true },
        { surface: "visitar", lemma: "visitar", pos: "verb", meaning: "参观（动词原型）", linkedNodeIds: ["es-trunk-03"], isTargetFocus: true },
        { surface: "un museo nuevo", pos: "noun", meaning: "一座新博物馆（形容词常放名词后）", linkedNodeIds: ["es-trunk-03"] },
        { surface: "en Barcelona.", pos: "chunk", meaning: "在巴塞罗那", linkedNodeIds: ["es-trunk-01"] }
      ]
    }
  ],
  roleplays: [
    {
      id: "rp-es-cafe",
      title: "马德里街头咖啡馆点单",
      targetNodeId: "es-trunk-02",
      level: "A1",
      scene: "用刚刚点亮的 Quiero + 动词原型，在马德里咖啡馆轻松点一杯咖啡。",
      turns: [
        {
          aiText: "¡Hola! Buenos días. ¿Qué desea tomar?",
          aiZh: "你好！早上好。请问您想喝点什么？",
          suggestions: [
            { jp: "Hola, quiero tomar un café con leche, por favor.", zh: "你好，请给我来一杯加奶咖啡。", recast: "非常地道！在西班牙本地还可以更简洁地说「Un café con leche, por favor」。", leaf: { chunkText: "Un café con leche, por favor", meaning: "请来一杯加奶咖啡" } }
          ]
        }
      ]
    }
  ],
  studioTemplates: {
    cafe: {
      title: "马德里咖啡馆 · 西语 i+1 语料",
      items: [
        {
          text: "Hoy hace sol y quiero caminar por el parque después del café.",
          translation: "今天天气晴朗，喝完咖啡后我想在公园里散散步。",
          literalGloss: "今天 出太阳 且 (我)想要 散步 沿着 公园 在咖啡之后",
          tokens: [
            { surface: "Hoy hace sol", pos: "chunk", meaning: "今天出太阳/晴天", linkedNodeIds: ["es-root-01"] },
            { surface: "y", pos: "particle", meaning: "并且", linkedNodeIds: [] },
            { surface: "quiero caminar", lemma: "querer + caminar", pos: "verb", meaning: "我想散步", linkedNodeIds: ["es-trunk-02"], isTargetFocus: true },
            { surface: "por el parque", pos: "chunk", meaning: "沿着公园", linkedNodeIds: ["es-trunk-01"] },
            { surface: "después del café.", pos: "chunk", meaning: "在咖啡之后", linkedNodeIds: ["es-trunk-02"] }
          ]
        }
      ]
    }
  }
};
