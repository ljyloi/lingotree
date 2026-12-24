// LingoTree External Agent Import Protocol v1
// Handles prompt generation, forgiving Markdown/JSON extraction, validation, and sample payloads.
window.LingoTreeImport = {
  buildExternalAgentPrompt(pack, langState, focusNodeId) {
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

    const sampleExample = pack.id === "ja"
      ? {
          format: "lingotree-corpus-v1",
          langId: "ja",
          packTitle: "自选专题名称（如：葬送的芙莉莲 第1话 / NHK 科技新闻）",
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

  getSamplePayload(langId) {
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

  extractJsonPayload(raw) {
    const text = String(raw || "").trim();
    if (!text) throw new Error("请先粘贴 Agent 生成的 JSON，或点击「✨ 填入示例包试跑」");
    const fenceMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
    const candidate = fenceMatch ? fenceMatch[1].trim() : text;
    try {
      return JSON.parse(candidate);
    } catch {
      const firstBrace = candidate.indexOf("{");
      const firstBracket = candidate.indexOf("[");
      let start = -1;
      let end = -1;
      if (firstBrace >= 0 && (firstBracket < 0 || firstBrace < firstBracket)) {
        start = firstBrace;
        end = candidate.lastIndexOf("}");
      } else if (firstBracket >= 0) {
        start = firstBracket;
        end = candidate.lastIndexOf("]");
      }
      if (start >= 0 && end > start) {
        return JSON.parse(candidate.slice(start, end + 1));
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
    let topicTag = "imported";
    let langWarning = "";
    let rawItems = [];

    if (Array.isArray(parsed)) {
      rawItems = parsed;
    } else if (parsed && Array.isArray(parsed.items)) {
      rawItems = parsed.items;
      if (parsed.packTitle) packTitle = String(parsed.packTitle).trim();
      if (parsed.topicTag) topicTag = String(parsed.topicTag).trim();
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

      normalizedItems.push({
        id: itemId,
        source: "agent_imported",
        packId,
        packTitle,
        targetNodeId,
        requiredNodeIds: Array.from(reqSet),
        level: String(raw.level || (targetNode ? targetNode.level : "i+1")),
        topicTags: Array.from(new Set(["imported", topicTag, ...(Array.isArray(raw.topicTags) ? raw.topicTags : [])])),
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
      packTitle,
      items: normalizedItems,
      matchedNodeIds: Array.from(matchedNodes),
      duplicateSkipped,
      clozeReadyCount,
      focusLeaves,
      langWarning
    };
  }
};
