# LingoTree 语树

> **最小可用主干（Minimum Viable Trunk）+ 可理解语料灌溉（`i+1`）+ FSRS 神经回路强化** — 面向任意语言的树状习得 PWA，首发完整日语（零基础 → JLPT N1，45 核心主干 + 163 条全标注语料）与西班牙语通用引擎验证包。

在线体验与手机桌面安装：https://ljyloi.github.io/lingotree/

## 核心特性

- **可视化“语言树”（45 节点零基础 → N1）**：每个主干节点均配齐沉浸式「深度微课」（完整 46 音可点读平/片假名表、变形规律矩阵、中文母语者避坑对比、过关微测验）；桌面端为曲线分支图谱，手机端自动切换为单手竖屏路径 + 底部原生感 4 Tab 导航栏。
- **`i+1` 语料精读 / 精听流**：内置 163 条分场景标注语料，支持「盲听优先」「假名注音」「结构透视」三档切换、浏览器内置 `0.75x / 1.0x` 朗读与单句循环、点按任意助词/变形即时拆解并一键 **🍃 嫁接为个人树叶**。
- **FSRS 神经回路强化**：内置 FSRS-4.5 间隔重复调度，支持动态换句验证、语境挖空、SOV 语块拼装与主动回想四阶训练。
- **外部 Agent 语料包导入协议（`lingotree-corpus-v1`）**：零 API Key 依赖！应用内一键复制携带完整语言树节点 ID 的标准拆解 Prompt，交给任意外部 Agent（ChatGPT / Claude / Gemini / Antigravity）拆解你喜欢的动漫台词、新闻或播客，再直接粘贴整段 Markdown 回复或上传 `.json` 文件，自动校验映射回语言树并接入 FSRS。
- **零依赖离线 PWA**：CSS 与图标全部本地构建，Service Worker 离线缓存，iPhone Safari / Android Chrome 可直接添加到主屏幕全屏使用。

## 外部 Agent 导入协议（`lingotree-corpus-v1`）

将任意感兴趣的内容交给外部 Agent，按以下 JSON 结构输出即可直接导入 LingoTree（支持直接粘贴包含 ```` ```json ```` 代码块的完整 Agent 回复，系统会自动提取与容错校验）：

```json
{
  "format": "lingotree-corpus-v1",
  "langId": "ja",
  "packTitle": "专题包名称（如：日剧台词 / NHK 科技新闻）",
  "topicTag": "imported",
  "items": [
    {
      "targetNodeId": "ja-trunk-25",
      "level": "N4",
      "translation": "我想更加了解人类。",
      "literalGloss": "关于人类，更加 打算去了解 这么想了",
      "clozeSurface": "知ろうと思った",
      "distractors": ["知ろうと思った", "知ると思った", "知らないと思った", "知ったと思った"],
      "tokens": [
        { "surface": "人間のことを", "reading": "にんげんのことを", "pos": "chunk", "meaning": "关于人类的事", "linkedNodeIds": ["ja-trunk-02", "ja-trunk-05"] },
        { "surface": "もっと", "reading": "もっと", "pos": "adverb", "meaning": "更加", "linkedNodeIds": ["ja-trunk-23"] },
        { "surface": "知ろうと思った", "reading": "しろうとおもった", "lemma": "知る", "pos": "verb", "meaning": "决定去了解", "morphologyChain": ["知る", "意向形: 知ろう", "+ と思った"], "linkedNodeIds": ["ja-trunk-25", "ja-trunk-18"], "isTargetFocus": true },
        { "surface": "。", "pos": "punct" }
      ]
    }
  ]
}
```
