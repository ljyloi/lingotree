// LingoTree External Agent Import Protocol v1.1 (General + Lyrics Mode)
// Handles prompt generation, forgiving Markdown/JSON extraction, validation, and sample payloads.
window.LingoTreeImport = {
  buildExternalAgentPrompt(pack, langState, focusNodeId, mode = "general") {
    const mastered = [];
    const growing = [];
    const allCatalog = pack.nodes.map((n) => {
      const st = langState.nodeProgress[n.id]?.status || "locked";
      if (st === "mastered") mastered.push(n.id);
      else if (st === "growing") growing.push(n.id);
      return `- ${n.id} [${n.level}] ${n.title} (${n.shortFormula})`;
    });

    const focusNode = focusNodeId && focusNodeId !== "auto"
      ? pack.nodes.find((n) => n.id === focusNodeId)
      : null;

    if (mode === "lyrics") {
      const lyricsExample = {
        format: "lingotree-corpus-v1",
        packType: "lyrics",
        langId: pack.id,
        packTitle: "歌曲名 — 歌手名（歌词精学）",
        songTitle: "歌曲名",
        artist: "歌手名",
        sourceUrl: "https://（可选：填入 Spotify / Apple Music / B站 / YouTube 原曲链接）",
        topicTag: "lyrics",
        items: [
          {
            section: "サビ（副歌）",
            targetNodeId: focusNode ? focusNode.id : "ja-trunk-11",
            level: "N4",
            translation: "即便迷茫着，我们依然面向明天继续前行。",
            literalGloss: "还原正常语序：迷いながらも、僕らは明日へ向かって歩き続けている",
            singingNote: "口语缩约：歩き続けている → 歩き続けてる；当て字：未来 唱作 あした",
            clozeSurface: "歩き続けてる",
            distractors: ["歩き続けてる", "歩き続ける", "歩き続けた", "歩き続けたい"],
            tokens: [
              { surface: "迷いながらも", reading: "まよいながらも", lemma: "迷う", pos: "verb", meaning: "虽然一边迷茫着（ながら+も转折）", morphologyChain: ["迷う", "ます干: 迷い", "+ ながらも(虽一边…仍…)"], linkedNodeIds: ["ja-trunk-05", "ja-trunk-17"] },
              { surface: "未来へ", reading: "あしたへ", pos: "noun", meaning: "面向明天（歌词常见当て字：写作未来、唱作あした）", linkedNodeIds: ["ja-trunk-06"], isTargetFocus: true },
              { surface: "歩き続けてる", reading: "あるきつづけてる", lemma: "歩き続ける", pos: "verb", meaning: "一直在继续前行（复合动词 + ている缩约）", morphologyChain: ["歩く+続ける", "て形: 歩き続けて", "口语持续: 歩き続けてる"], linkedNodeIds: ["ja-adv-04", "ja-trunk-11"], isTargetFocus: true }
            ]
          }
        ]
      };

      return [
        `你现在是 LingoTree（语树）的【🎵 日语歌词精学拆解 Agent】。请将我接下来发给你的【${pack.name} 歌词（主歌/副歌片段或整首）】，按自然乐句拆解为学习语料包，并严格输出为下方 JSON 格式，以便我一键导入 LingoTree 边听原曲边精读与刷 FSRS。`,
        "",
        "【我当前的语言树进度】",
        `- 已稳固掌握的主干 ID：${mastered.length > 0 ? mastered.join(", ") : "（刚起步，请对中高级表达在 meaning 中给通俗解释）"}`,
        `- 正在生长的主干 ID：${growing.length > 0 ? growing.join(", ") : "无"}`,
        "",
        "【歌词拆解专属要求（非常重要！）】",
        "1. 保留歌曲原汁原味的乐句顺序，每句标注 section（如 Aメロ / Bメロ / サビ[副歌] / Cメロ）；",
        "2. reading 字段必须写【歌手实际唱出来的假名读音】——遇到日文歌常见的「当て字」（如「運命」唱作「さだめ」、「未来」唱作「あした」、「地球」唱作「ほし」），请按实际唱音标 reading，并在 singingNote 里点破！",
        "3. 歌词里经常省略助词或倒装语序，请在 literalGloss 中还原出完整的正常语法语序，帮我秒懂结构；",
        "4. 遇到口语缩约（ている→てる、てしまう→ちゃう、ておく→とく、〜なきゃ），请在 morphologyChain 写出还原链；",
        "5. 请尽量为每句提供 clozeSurface（精准等于某个 token 的 surface）与 4 个 distractors，并把最值得收藏的诗意语块标上 isTargetFocus: true。",
        "",
        "【可用的语言树节点 ID 清单（linkedNodeIds 与 targetNodeId 请从这里选）】",
        ...allCatalog,
        "",
        "【歌词 JSON 结构示例】",
        "```json",
        JSON.stringify(lyricsExample, null, 2),
        "```",
        "",
        "请把你想学的歌曲名、歌手名和歌词粘贴在这句话下面："
      ].join("\n");
    }

    const sampleExample = pack.id === "ja"
      ? {
          format: "lingotree-corpus-v1",
          langId: "ja",
          packTitle: "自选专题名称（如：动漫第1话台词 / NHK 科技新闻）",
          topicTag: "imported",
          items: [
            {
              targetNodeId: focusNode ? focusNode.id : "ja-trunk-25",
              level: focusNode ? focusNode.level : "N4",
              translation: "我想更加了解人类。",
              literalGloss: "关于人类，更加 打算去了解 这么想了",
              clozeSurface: "知ろうと思った",
              distractors: ["知ろうと思った", "知ると思った", "知らないと思った", "知ったと思った"],
              tokens: [
                { surface: "人間のことを", reading: "にんげんのことを", pos: "chunk", meaning: "关于人类的事情", linkedNodeIds: ["ja-trunk-02", "ja-trunk-05"] },
                { surface: "もっと", reading: "もっと", pos: "adverb", meaning: "更加", linkedNodeIds: ["ja-trunk-23"] },
                { surface: "知ろうと思った", reading: "しろうとおもった", lemma: "知る", pos: "verb", meaning: "决定去了解（意向形+と思う）", morphologyChain: ["知る", "意向形: 知ろう", "+ と思った"], linkedNodeIds: ["ja-trunk-25", "ja-trunk-18"], isTargetFocus: true },
                { surface: "。", pos: "punct" }
              ]
            }
          ]
        }
      : {
          format: "lingotree-corpus-v1",
          langId: pack.id,
          packTitle: "My Custom Topic Pack",
          topicTag: "imported",
          items: [
            {
              targetNodeId: focusNode ? focusNode.id : pack.nodes[0].id,
              level: "A1",
              translation: "今天我想读一本关于建筑的书。",
              literalGloss: "今天 (我)想要 读 一本书 关于 建筑",
              clozeSurface: "Quiero leer",
              distractors: ["Quiero leer", "Soy leer", "Estoy leer", "Voy leer"],
              tokens: [
                { surface: "Hoy", pos: "noun", meaning: "今天", linkedNodeIds: ["es-root-01"] },
                { surface: "Quiero leer", lemma: "querer + leer", pos: "verb", meaning: "我想读", linkedNodeIds: ["es-trunk-02"], isTargetFocus: true },
                { surface: "un libro de arquitectura.", pos: "noun", meaning: "一本建筑书", linkedNodeIds: ["es-trunk-02"] }
              ]
            }
          ]
        };

    return [
      `你现在是 LingoTree（语树）的外部语料拆解 Agent。请将我接下来发给你的【感兴趣的内容 / 文章 / 台词 / 播客 / 话题】，精选并拆解为 5～10 条高质量、自然地道的 ${pack.name}（langId: "${pack.id}"）学习语料，并严格输出为下方 JSON 格式，以便我直接一键导入 LingoTree 进行听读拆词与 FSRS 复习。`,
      "",
      "【我当前的语言树进度】",
      `- 已稳固掌握的主干 ID：${mastered.length > 0 ? mastered.join(", ") : "（刚起步，可优先照顾基础主干）"}`,
      `- 正在生长的主干 ID：${growing.length > 0 ? growing.join(", ") : "无"}`,
      focusNode
        ? `- 本次重点强化的目标主干：${focusNode.id}（${focusNode.title}：${focusNode.shortFormula}）`
        : "- 本次目标主干：请根据材料本身，自动映射到下方最贴合的语言树节点 ID。",
      "",
      "【可用的语言树节点 ID 清单（linkedNodeIds 与 targetNodeId 请从这里选）】",
      ...allCatalog,
      "",
      "【输出规范（lingotree-corpus-v1）】",
      "1. 输出一个合法 JSON 代码块（不要写注释）；",
      '2. 每条语料切分为清晰的语块 tokens（日语无需加空格，标点符号设 pos: "punct"；含汉字的 token 务必给出平假名 reading；变形动词尽量给出 lemma 与 morphologyChain）；',
      "3. 每条尽量提供 clozeSurface（精确等于某个 token 的 surface）和 4 个 distractors（必须包含 clozeSurface），导入后自动生成挖空题与语块拼装题。",
      "",
      "【JSON 结构示例】",
      "```json",
      JSON.stringify(sampleExample, null, 2),
      "```",
      "",
      "请把你想拆解的文章、台词、播客段落或兴趣话题粘贴在这句话下面："
    ].join("\n");
  },

  getSamplePayload(langId, mode = "general") {
    if (langId === "ja" && mode === "lyrics") {
      // Original copyright-free J-Pop style demo lyrics showcasing Aメロ/サビ, 当て字, contractions, and tree links
      return JSON.stringify({
        format: "lingotree-corpus-v1",
        packType: "lyrics",
        langId: "ja",
        packTitle: "夜明けの電車（原创 J-Pop 歌词精学演示）",
        songTitle: "夜明けの電車",
        artist: "LingoTree Demo",
        sourceUrl: "",
        topicTag: "lyrics",
        items: [
          {
            section: "Aメロ（主歌）",
            targetNodeId: "ja-trunk-11",
            level: "N5",
            translation: "在黎明前安静的月台上，微风轻轻拂过耳畔。",
            literalGloss: "黎明前的 静谧月台 [在]，微风 轻轻 吹拂着",
            singingNote: "口语缩约：吹いている → 吹いてる（日文歌主歌极常见省 い 唱法）",
            clozeSurface: "吹いてる",
            distractors: ["吹いてる", "吹いた", "吹く", "吹かない"],
            tokens: [
              { surface: "夜明け前の", reading: "よあけまえの", pos: "chunk", meaning: "黎明之前的", linkedNodeIds: ["ja-trunk-02", "ja-trunk-21"] },
              { surface: "静かなホームで", reading: "しずかなホームで", pos: "chunk", meaning: "在安静的站台上（な形+场所で）", linkedNodeIds: ["ja-trunk-09", "ja-trunk-06"] },
              { surface: "風がそっと", reading: "かぜがそっと", pos: "chunk", meaning: "微风轻轻地", linkedNodeIds: ["ja-trunk-07"] },
              { surface: "吹いてる", reading: "ふいてる", lemma: "吹く", pos: "verb", meaning: "正吹拂着（吹いている缩约）", morphologyChain: ["吹く(五段)", "て形: 吹いて", "口语持续: 吹いてる"], linkedNodeIds: ["ja-trunk-10", "ja-trunk-11"], isTargetFocus: true }
            ]
          },
          {
            section: "Bメロ（过渡段）",
            targetNodeId: "ja-trunk-19",
            level: "N3",
            translation: "昨天没能说出口的那句话，至今依然在胸口微微发烫。",
            literalGloss: "[昨天没能说出口的] 话语 [焦点]，现在也 在胸口 闪烁/发烫着",
            singingNote: "省略助词「を」+ 动词简体否定「言えなかった」直接修饰名词「言葉」",
            clozeSurface: "言えなかった言葉",
            distractors: ["言えなかった言葉", "言えなかったの言葉", "言えません言葉", "言って言葉"],
            tokens: [
              { surface: "昨日", reading: "きのう", pos: "noun", meaning: "昨天", linkedNodeIds: ["ja-trunk-08"] },
              { surface: "言えなかった言葉", reading: "いえなかったことば", lemma: "言う", pos: "noun", meaning: "没能说出口的话（可能形否定+名词修饰）", morphologyChain: ["言う", "可能形: 言える", "否定过去: 言えなかった", "+ 言葉"], linkedNodeIds: ["ja-trunk-13", "ja-trunk-19"], isTargetFocus: true },
              { surface: "が", reading: "が", pos: "particle", meaning: "主语焦点", linkedNodeIds: ["ja-trunk-07"] },
              { surface: "今も胸で光ってる", reading: "いまもむねでひかってる", lemma: "光る", pos: "verb", meaning: "至今仍在心底闪耀着", morphologyChain: ["光る", "て形: 光って", "口语持续: 光ってる"], linkedNodeIds: ["ja-trunk-11"] }
            ]
          },
          {
            section: "サビ（副歌）",
            targetNodeId: "ja-trunk-17",
            level: "N4",
            translation: "即便迷茫着，我依然要乘上列车，向着闪耀的明天奔去！",
            literalGloss: "一边迷茫着也，向着 [闪耀的] 明天(未来) 迈出脚步吧",
            singingNote: "经典歌词当て字：写作「未来」、唱作「あした（明天）」；「走り出そう」为复合动词+意向形",
            clozeSurface: "走り出そう",
            distractors: ["走り出そう", "走り出す", "走り出した", "走り出さない"],
            tokens: [
              { surface: "迷いながらも", reading: "まよいながらも", lemma: "迷う", pos: "verb", meaning: "即便一边迷茫着", morphologyChain: ["迷う", "ます干: 迷い", "+ ながらも"], linkedNodeIds: ["ja-trunk-17"], isTargetFocus: true },
              { surface: "輝く未来へ", reading: "かがやくあしたへ", pos: "chunk", meaning: "向着闪耀的明天（未来 唱作 あした）", linkedNodeIds: ["ja-trunk-06", "ja-trunk-19"], isTargetFocus: true },
              { surface: "今", reading: "いま", pos: "noun", meaning: "此刻", linkedNodeIds: ["ja-trunk-11"] },
              { surface: "走り出そう", reading: "はしりだそう", lemma: "走り出す", pos: "verb", meaning: "迈步奔跑起来吧（复合动词+意向形）", morphologyChain: ["走る+出す(突发启动)", "意向形: 走り出そう"], linkedNodeIds: ["ja-adv-04", "ja-trunk-25"], isTargetFocus: true }
            ]
          },
          {
            section: "サビ（副歌尾句）",
            targetNodeId: "ja-trunk-20",
            level: "N4",
            translation: "如果穿过漫长黑夜的话，一定就能遇见全新的自己。",
            literalGloss: "穿过黑夜了的话(たら)，一定 能遇见全新的自己",
            singingNote: "条件句「〜たら」+ 可能形「会える」+ 推量确认「はずさ（男声/摇滚口语感）」",
            clozeSurface: "越えたら",
            distractors: ["越えたら", "越えて", "越える", "越えない"],
            tokens: [
              { surface: "長い夜を", reading: "ながいよるを", pos: "chunk", meaning: "漫长的黑夜", linkedNodeIds: ["ja-trunk-09", "ja-trunk-05"] },
              { surface: "越えたら", reading: "こえたら", lemma: "越える", pos: "verb", meaning: "一旦跨越之后（条件たら）", morphologyChain: ["越える(一段)", "た形: 越えた", "+ ら(条件)"], linkedNodeIds: ["ja-trunk-20"], isTargetFocus: true },
              { surface: "きっと", reading: "きっと", pos: "adverb", meaning: "一定", linkedNodeIds: ["ja-n2-03"] },
              { surface: "新しい自分に会えるはずさ", reading: "あたらしいじぶんにあえるはずさ", lemma: "会う", pos: "chunk", meaning: "一定能遇见全新的自己（可能形+はず）", linkedNodeIds: ["ja-trunk-13", "ja-n2-03"] }
            ]
          }
        ]
      }, null, 2);
    }

    if (langId === "ja") {
      return JSON.stringify({
        format: "lingotree-corpus-v1",
        langId: "ja",
        packTitle: "示例包 · 动漫台词与东京随笔（Agent 拆解演示）",
        topicTag: "imported",
        items: [
          {
            targetNodeId: "ja-trunk-25",
            level: "N4",
            translation: "我想更加了解人类。",
            literalGloss: "关于人类，更加 打算去了解(意向形) 这么想了",
            clozeSurface: "知ろうと思った",
            distractors: ["知ろうと思った", "知ると思った", "知らないと思った", "知ったと思った"],
            tokens: [
              { surface: "人間のことを", reading: "にんげんのことを", pos: "chunk", meaning: "关于人类的事", linkedNodeIds: ["ja-trunk-02", "ja-trunk-05"] },
              { surface: "もっと", reading: "もっと", pos: "adverb", meaning: "更加", linkedNodeIds: ["ja-trunk-23"] },
              { surface: "知ろうと思った", reading: "しろうとおもった", lemma: "知る", pos: "verb", meaning: "决定去了解（意向形 + と思う）", morphologyChain: ["知る(五段)", "意向形: 知ろう", "+ と思った"], linkedNodeIds: ["ja-trunk-25", "ja-trunk-18"], isTargetFocus: true },
              { surface: "。", pos: "punct" }
            ]
          },
          {
            targetNodeId: "ja-trunk-19",
            level: "N3",
            translation: "在小巷里偶然找到的那家旧书店，至今仍是我的秘密基地。",
            literalGloss: "[在小巷里偶然找到的] 旧书店 [主题]，至今也是 秘密基地 是",
            clozeSurface: "見つけた古本屋",
            distractors: ["見つけた古本屋", "見つけたの古本屋", "見つけます古本屋", "見つけて古本屋"],
            tokens: [
              { surface: "路地裏で偶然", reading: "ろじうらでぐうぜん", pos: "chunk", meaning: "在小巷里偶然地", linkedNodeIds: ["ja-trunk-06"] },
              { surface: "見つけた古本屋", reading: "みつけたふるほんや", lemma: "見つける", pos: "noun", meaning: "找到的旧书店（简体从句修饰名词）", morphologyChain: ["見つける", "た形: 見つけた", "+ 古本屋"], linkedNodeIds: ["ja-trunk-19", "ja-trunk-15"], isTargetFocus: true },
              { surface: "は", reading: "わ", pos: "particle", meaning: "大主语主题", linkedNodeIds: ["ja-trunk-01"] },
              { surface: "今でも秘密基地だ", reading: "いまでもひみつきちだ", pos: "chunk", meaning: "至今仍是秘密基地", linkedNodeIds: ["ja-trunk-14"] },
              { surface: "。", pos: "punct" }
            ]
          },
          {
            targetNodeId: "ja-n1-02",
            level: "N1",
            translation: "虽说 AI 瞬间就能帮我们翻译，但亲自听懂原声台词的那份感动无可替代。",
            literalGloss: "[AI瞬间翻译了] 虽说如此，[亲自听懂原声的] 感动 [主题] 无法替代",
            clozeSurface: "とはいえ",
            distractors: ["とはいえ", "ゆえに", "べからず", "がてら"],
            tokens: [
              { surface: "AIが瞬時に翻訳してくれる", reading: "エーアイがしゅんじにほんやくしてくれる", pos: "verb", meaning: "AI 瞬间就能帮我们翻译", linkedNodeIds: ["ja-trunk-16", "ja-trunk-19"] },
              { surface: "とはいえ", reading: "とはいえ", pos: "chunk", meaning: "虽说如此（N1 书面让步）", linkedNodeIds: ["ja-n1-02"], isTargetFocus: true },
              { surface: "、", pos: "punct" },
              { surface: "原音をそのまま聞き取る感動は", reading: "げんおんをそのままききとるかんどうは", pos: "noun", meaning: "原汁原味听懂原声的感动", linkedNodeIds: ["ja-trunk-19"] },
              { surface: "何にも代えがたい", reading: "なににもかえがたい", pos: "chunk", meaning: "无可替代（N1 书面搭配）", linkedNodeIds: ["ja-n1-02"], isTargetFocus: true },
              { surface: "。", pos: "punct" }
            ]
          }
        ]
      }, null, 2);
    }

    return JSON.stringify({
      format: "lingotree-corpus-v1",
      langId: "es",
      packTitle: "Ejemplo · Diario de viaje en Madrid",
      topicTag: "imported",
      items: [
        {
          targetNodeId: "es-trunk-03",
          level: "A2",
          translation: "今晚我打算和朋友去尝尝马德里地道的 tapas。",
          literalGloss: "今晚 (我)打算去 尝 地道的 tapas 和 朋友们",
          clozeSurface: "voy a probar",
          distractors: ["voy a probar", "soy a probar", "estoy probar", "quiero a probar"],
          tokens: [
            { surface: "Esta noche", pos: "chunk", meaning: "今晚", linkedNodeIds: ["es-root-01"] },
            { surface: "voy a probar", lemma: "ir + a + probar", pos: "verb", meaning: "我打算去尝一尝", linkedNodeIds: ["es-trunk-03"], isTargetFocus: true },
            { surface: "tapas locales con amigos.", pos: "chunk", meaning: "和朋友吃本地小吃", linkedNodeIds: ["es-trunk-01"] }
          ]
        }
      ]
    }, null, 2);
  },

  sanitizeHttpUrl(url) {
    const s = String(url || "").trim();
    if (!s) return "";
    if (/^https?:\/\/\S+$/i.test(s) && !s.includes("（可选")) return s;
    return "";
  },

  findBalancedJsonEnd(str, startIdx) {
    const openCh = str[startIdx];
    const closeCh = openCh === "{" ? "}" : "]";
    let depth = 0;
    let inString = false;
    let escaped = false;
    for (let i = startIdx; i < str.length; i++) {
      const ch = str[i];
      if (inString) {
        if (escaped) {
          escaped = false;
        } else if (ch === "\\") {
          escaped = true;
        } else if (ch === '"') {
          inString = false;
        }
        continue;
      }
      if (ch === '"') {
        inString = true;
      } else if (ch === openCh) {
        depth += 1;
      } else if (ch === closeCh) {
        depth -= 1;
        if (depth === 0) return i;
      }
    }
    return -1;
  },

  extractJsonPayload(raw) {
    const text = String(raw || "").replace(/^[\uFEFF\u200B]+|[\uFEFF\u200B]+$/g, "").trim();
    if (!text) throw new Error("请先粘贴 Agent 生成的 JSON，或点击「✨ 填入示例包试跑」");

    // 1. Try fenced code blocks first (supports multiple code blocks in a pasted markdown doc)
    const fenceRegex = /```(?:json)?\s*([\s\S]*?)```/gi;
    let match;
    while ((match = fenceRegex.exec(text)) !== null) {
      const block = match[1].trim();
      if (!block) continue;
      try {
        return JSON.parse(block);
      } catch {
        const fb = block.indexOf("{");
        const fk = block.indexOf("[");
        const st = fb >= 0 && (fk < 0 || fb < fk) ? fb : fk;
        if (st >= 0) {
          const en = this.findBalancedJsonEnd(block, st);
          if (en > st) {
            try { return JSON.parse(block.slice(st, en + 1)); } catch {}
          }
        }
      }
    }

    // 2. Try parsing the raw text directly
    try {
      return JSON.parse(text);
    } catch {
      // 3. Balanced-brace scan from the first { or [ (ignores trailing } / ``` / extra text)
      const firstBrace = text.indexOf("{");
      const firstBracket = text.indexOf("[");
      const start = firstBrace >= 0 && (firstBracket < 0 || firstBrace < firstBracket)
        ? firstBrace
        : firstBracket;
      if (start >= 0) {
        const balancedEnd = this.findBalancedJsonEnd(text, start);
        if (balancedEnd > start) {
          return JSON.parse(text.slice(start, balancedEnd + 1));
        }
        const fallbackEnd = text[start] === "{" ? text.lastIndexOf("}") : text.lastIndexOf("]");
        if (fallbackEnd > start) {
          return JSON.parse(text.slice(start, fallbackEnd + 1));
        }
      }
      throw new Error("未能识别合法 JSON，请确认粘贴了完整的 JSON 代码块");
    }
  },

  parseAndValidate(rawText, pack, existingCorpus, selectedNodeId) {
    const validNodeIds = new Set(pack.nodes.map((n) => n.id));
    const fallbackNodeId = selectedNodeId && validNodeIds.has(selectedNodeId)
      ? selectedNodeId
      : pack.nodes[0].id;

    const parsed = this.extractJsonPayload(rawText);

    let packTitle = "Agent 导入专题包";
    let packType = "general";
    let songTitle = "";
    let artist = "";
    let sourceUrl = "";
    let topicTag = "imported";
    let langWarning = "";
    let rawItems = [];

    if (Array.isArray(parsed)) {
      rawItems = parsed;
    } else if (parsed && Array.isArray(parsed.items)) {
      rawItems = parsed.items;
      if (parsed.packTitle) packTitle = String(parsed.packTitle).trim();
      if (parsed.packType === "lyrics" || parsed.songTitle || parsed.topicTag === "lyrics") {
        packType = "lyrics";
        topicTag = "lyrics";
      } else if (parsed.topicTag) {
        topicTag = String(parsed.topicTag).trim();
      }
      if (parsed.songTitle) songTitle = String(parsed.songTitle).trim();
      if (parsed.artist) artist = String(parsed.artist).trim();
      if (parsed.sourceUrl) sourceUrl = this.sanitizeHttpUrl(parsed.sourceUrl);
      if (packType === "lyrics" && !parsed.packTitle && songTitle) {
        packTitle = artist ? `${songTitle} — ${artist}` : songTitle;
      }
      if (parsed.langId && parsed.langId !== pack.id) {
        langWarning = `提示：该包标注语言为 "${parsed.langId}"，当前激活语言为 "${pack.id}"，已按当前树自动兼容映射。`;
      }
    } else if (parsed && (parsed.tokens || parsed.text)) {
      rawItems = [parsed];
      if (parsed.packTitle) packTitle = String(parsed.packTitle).trim();
    } else {
      throw new Error("JSON 缺少 items 数组或语料对象（tokens / text）");
    }

    if (rawItems.length === 0) throw new Error("语料包中的 items 为空");

    const existingTexts = new Set(existingCorpus.map((c) => c.text));
    const packId = "imp-" + Date.now();
    const normalizedItems = [];
    const matchedNodes = new Set();
    let duplicateSkipped = 0;
    let clozeReadyCount = 0;
    const focusLeaves = [];

    rawItems.forEach((raw, idx) => {
      if (!raw || typeof raw !== "object") return;
      let tokens = Array.isArray(raw.tokens) ? raw.tokens : [];
      if (tokens.length === 0 && raw.text) {
        tokens = [{ surface: String(raw.text), pos: "chunk", meaning: raw.translation || "", linkedNodeIds: [fallbackNodeId] }];
      }
      if (tokens.length === 0) return;

      const cleanTokens = tokens.map((t) => {
        if (typeof t === "string") return { surface: t, pos: "punct", meaning: "标点", linkedNodeIds: [] };
        const links = Array.isArray(t.linkedNodeIds)
          ? t.linkedNodeIds.filter((id) => validNodeIds.has(id))
          : [];
        links.forEach((id) => matchedNodes.add(id));
        return {
          surface: String(t.surface ?? ""),
          ...(t.reading ? { reading: String(t.reading) } : {}),
          ...(t.lemma ? { lemma: String(t.lemma) } : {}),
          pos: String(t.pos || "chunk"),
          meaning: String(t.meaning || ""),
          ...(Array.isArray(t.morphologyChain) && t.morphologyChain.length ? { morphologyChain: t.morphologyChain.map(String) } : {}),
          linkedNodeIds: links,
          ...(t.isTargetFocus ? { isTargetFocus: true } : {})
        };
      }).filter((t) => t.surface.length > 0);

      const joinedText = raw.text
        ? String(raw.text).trim()
        : cleanTokens.map((t) => t.surface).join(pack.profile.hasWordSpaces ? " " : "");

      if (!joinedText) return;
      if (existingTexts.has(joinedText)) {
        duplicateSkipped += 1;
        return;
      }
      existingTexts.add(joinedText);

      let targetNodeId = validNodeIds.has(raw.targetNodeId) ? raw.targetNodeId : null;
      if (!targetNodeId) {
        const firstLinked = cleanTokens.find((t) => t.linkedNodeIds.length > 0);
        targetNodeId = firstLinked ? firstLinked.linkedNodeIds[0] : fallbackNodeId;
      }
      matchedNodes.add(targetNodeId);

      const targetNode = pack.nodes.find((n) => n.id === targetNodeId);
      const reqSet = new Set([targetNodeId]);
      if (Array.isArray(raw.requiredNodeIds)) {
        raw.requiredNodeIds.forEach((id) => { if (validNodeIds.has(id)) reqSet.add(id); });
      }

      let clozeIndex = undefined;
      let distractors = undefined;
      if (Array.isArray(raw.distractors) && raw.distractors.length >= 2) {
        let cIdx = -1;
        if (raw.clozeSurface) {
          cIdx = cleanTokens.findIndex((t) => t.surface === raw.clozeSurface);
        } else if (typeof raw.clozeIndex === "number" && cleanTokens[raw.clozeIndex]) {
          cIdx = raw.clozeIndex;
        }
        if (cIdx >= 0) {
          const ans = cleanTokens[cIdx].surface;
          const dList = raw.distractors.map(String);
          if (!dList.includes(ans)) dList[0] = ans;
          clozeIndex = cIdx;
          distractors = dList;
          clozeReadyCount += 1;
        }
      }

      const itemId = `${packId}-i${idx}`;
      cleanTokens.forEach((t) => {
        if (t.isTargetFocus && t.pos !== "punct" && t.meaning) {
          focusLeaves.push({
            chunkText: t.surface,
            reading: t.reading || "",
            meaning: t.meaning,
            attachedNodeId: t.linkedNodeIds[0] || targetNodeId,
            sourceCorpusId: itemId
          });
        }
      });

      const tags = ["imported", topicTag, ...(Array.isArray(raw.topicTags) ? raw.topicTags : [])];
      if (packType === "lyrics") tags.push("lyrics");

      normalizedItems.push({
        id: itemId,
        source: "agent_imported",
        packId,
        packType,
        packTitle,
        ...(raw.section ? { section: String(raw.section).trim() } : {}),
        ...(raw.singingNote ? { singingNote: String(raw.singingNote).trim() } : {}),
        targetNodeId,
        requiredNodeIds: Array.from(reqSet),
        level: String(raw.level || (targetNode ? targetNode.level : "i+1")),
        topicTags: Array.from(new Set(tags)),
        text: joinedText,
        translation: String(raw.translation || "（未提供译文）"),
        ...(raw.literalGloss ? { literalGloss: String(raw.literalGloss) } : {}),
        ...(clozeIndex !== undefined ? { clozeIndex, distractors } : {}),
        tokens: cleanTokens
      });
    });

    if (normalizedItems.length === 0) {
      throw new Error(duplicateSkipped > 0 ? `这 ${duplicateSkipped} 条语料已经存在于你的语料库中，无需重复导入` : "未能解析出有效语料条目");
    }

    return {
      packId,
      packType,
      packTitle,
      songTitle: songTitle || (packType === "lyrics" ? packTitle : ""),
      artist,
      sourceUrl,
      items: normalizedItems,
      matchedNodeIds: Array.from(matchedNodes),
      duplicateSkipped,
      clozeReadyCount,
      focusLeaves,
      langWarning
    };
  }
};
