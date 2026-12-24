(() => {
    "use strict";

    // =========================================================================
    // 1. REAL FSRS-4.5 LIGHTWEIGHT SCHEDULER (Spaced Repetition Engine)
    // =========================================================================
    const FSRS = {
      // Standard default parameters (compact subset of FSRS-4.5)
      w: [0.4, 0.6, 2.4, 5.8, 4.93, 0.94, 0.86, 0.01, 1.49, 0.14, 0.94, 2.18, 0.05, 0.34, 1.26, 0.29, 2.61],
      requestRetention: 0.9,

      createInitialState() {
        return {
          due: new Date().toISOString(),
          stability: 0.5,
          difficulty: 5.0,
          elapsedDays: 0,
          scheduledDays: 0,
          reps: 0,
          lapses: 0,
          state: "new"
        };
      },

      retrievability(card, now = new Date()) {
        if (!card || card.state === "new" || !card.lastReview) return 0;
        const elapsed = Math.max(0, (now.getTime() - new Date(card.lastReview).getTime()) / 86400000);
        const s = Math.max(0.1, card.stability || 0.5);
        return Math.pow(1 + elapsed / (9 * s), -1);
      },

      isDue(card, now = new Date()) {
        if (!card || !card.due) return true;
        return new Date(card.due).getTime() <= now.getTime();
      },

      // rating: 1 = Again, 2 = Hard, 3 = Good, 4 = Easy
      previewIntervals(card, now = new Date()) {
        return {
          1: this.review(card, 1, now).scheduledDays,
          2: this.review(card, 2, now).scheduledDays,
          3: this.review(card, 3, now).scheduledDays,
          4: this.review(card, 4, now).scheduledDays
        };
      },

      review(card, rating, now = new Date()) {
        const prev = card ? { ...card } : this.createInitialState();
        const elapsed = prev.lastReview
          ? Math.max(0, (now.getTime() - new Date(prev.lastReview).getTime()) / 86400000)
          : 0;

        let s = prev.stability || 0.5;
        let d = prev.difficulty || 5.0;
        let reps = (prev.reps || 0) + 1;
        let lapses = prev.lapses || 0;
        let state = prev.state || "new";

        if (state === "new") {
          s = this.w[rating - 1];
          d = Math.min(10, Math.max(1, this.w[4] - (rating - 3) * this.w[5]));
          state = rating === 1 ? "learning" : "review";
        } else {
          const r = this.retrievability(prev, now);
          d = Math.min(10, Math.max(1, d - this.w[6] * (rating - 3)));
          if (rating === 1) {
            lapses += 1;
            state = "relearning";
            s = Math.max(0.25, Math.min(s, this.w[11] * Math.pow(d, -this.w[12]) * (Math.pow(s + 1, this.w[13]) - 1)));
          } else {
            const hardPenalty = rating === 2 ? this.w[15] : 1;
            const easyBonus = rating === 4 ? this.w[16] : 1;
            const factor = Math.exp(this.w[8]) * (11 - d) * Math.pow(Math.max(0.1, s), -this.w[9]) * (Math.exp((1 - r) * this.w[10]) - 1) * hardPenalty * easyBonus;
            s = Math.max(0.5, s * (1 + Math.max(0.15, factor)));
            state = "review";
          }
        }

        let intervalDays = rating === 1 ? 0.04 : Math.max(1, Math.round(s * 9 * (1 / this.requestRetention - 1)));
        if (rating === 2 && intervalDays < 1) intervalDays = 1;
        if (rating === 3 && prev.state === "new") intervalDays = Math.max(2, Math.round(s));
        if (rating === 4 && prev.state === "new") intervalDays = Math.max(5, Math.round(s));

        const nextDue = new Date(now.getTime() + intervalDays * 86400000).toISOString();

        return {
          due: nextDue,
          stability: Number(s.toFixed(2)),
          difficulty: Number(d.toFixed(2)),
          elapsedDays: Number(elapsed.toFixed(2)),
          scheduledDays: intervalDays,
          reps,
          lapses,
          state,
          lastReview: now.toISOString()
        };
      },

      formatInterval(days) {
        if (days < 1) return "1小时内";
        if (days < 30) return `${Math.round(days)}天`;
        return `${(days / 30).toFixed(1)}个月`;
      }
    };

    // =========================================================================
    // 2. SPEECH ENGINE (Browser Built-in Web Speech API + Loop Control)
    // =========================================================================
    const SpeechEngine = {
      rate: 1.0,
      loopId: null,
      loopTimer: null,
      voices: [],

      init() {
        if (!("speechSynthesis" in window)) return;
        const load = () => {
          this.voices = window.speechSynthesis.getVoices() || [];
        };
        load();
        window.speechSynthesis.onvoiceschanged = load;
      },

      seqActive: false,
      seqPackId: null,

      stop() {
        if (this.loopTimer) {
          clearTimeout(this.loopTimer);
          this.loopTimer = null;
        }
        this.loopId = null;
        this.seqActive = false;
        this.seqPackId = null;
        if ("speechSynthesis" in window) {
          window.speechSynthesis.cancel();
        }
      },

      playSequence(packId, items, locale, onTick, onDone) {
        if (this.seqActive && this.seqPackId === packId) {
          this.stop();
          if (onDone) onDone();
          return;
        }
        this.stop();
        if (!items || items.length === 0) return;
        this.seqActive = true;
        this.seqPackId = packId;
        let idx = 0;

        const next = () => {
          if (!this.seqActive || this.seqPackId !== packId || idx >= items.length) {
            this.seqActive = false;
            this.seqPackId = null;
            if (onDone) onDone();
            return;
          }
          const cur = items[idx];
          if (onTick) onTick(cur.id, idx);
          this.speak(cur.text, locale, this.rate, () => {
            if (!this.seqActive || this.seqPackId !== packId) return;
            idx += 1;
            this.loopTimer = setTimeout(next, 900);
          });
        };
        next();
      },

      speak(text, locale = "ja-JP", rateOverride = null, onEnd = null) {
        if (!("speechSynthesis" in window)) {
          showToast("当前浏览器不支持语音合成，请检查系统语音设置", "warn");
          return;
        }
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = locale;
        utter.rate = rateOverride || this.rate;

        const langPrefix = locale.split("-")[0].toLowerCase();
        const matched = this.voices.find(v => v.lang && v.lang.toLowerCase() === locale.toLowerCase())
          || this.voices.find(v => v.lang && v.lang.toLowerCase().startsWith(langPrefix));
        if (matched) utter.voice = matched;

        if (onEnd) utter.onend = onEnd;
        window.speechSynthesis.speak(utter);
      },

      toggleLoop(corpusId, text, locale, onStateChange) {
        if (this.loopId === corpusId) {
          this.stop();
          if (onStateChange) onStateChange(null);
          return;
        }
        this.stop();
        this.loopId = corpusId;
        if (onStateChange) onStateChange(corpusId);

        const playOnce = () => {
          if (this.loopId !== corpusId) return;
          this.speak(text, locale, this.rate, () => {
            if (this.loopId !== corpusId) return;
            this.loopTimer = setTimeout(playOnce, 1200);
          });
        };
        playOnce();
      }
    };

    // =========================================================================
    // 3. UNIVERSAL LANGUAGE PACK DATA (Pack #1: Japanese Zero->N1 | Pack #2: Spanish Demo)
    // =========================================================================
    const LANGUAGE_PACKS = window.LINGOTREE_PACKS || {};
    const STUDIO_TEMPLATES = {};
    Object.keys(LANGUAGE_PACKS).forEach((lid) => {
      if (LANGUAGE_PACKS[lid].studioTemplates) {
        STUDIO_TEMPLATES[lid] = LANGUAGE_PACKS[lid].studioTemplates;
      }
    });

    // =========================================================================
    // 4. PERSISTENT APPLICATION STATE (localStorage + Reactive Store)
    // =========================================================================
    const STORAGE_KEY = "lingotree_state_v1";

    function createDefaultLangState(langId) {
      const pack = LANGUAGE_PACKS[langId];
      const progress = {};
      pack.nodes.forEach((n) => {
        const isStart = n.prerequisites.length === 0;
        progress[n.id] = {
          nodeId: n.id,
          status: isStart ? "available" : "locked",
          masteryScore: 0,
          exposureCount: 0,
          fsrs: FSRS.createInitialState()
        };
      });
      return {
        nodeProgress: progress,
        leaves: [],
        customCorpus: [],
        importedPacks: []
      };
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          // Ensure every language & node exists even after upgrades
          Object.keys(LANGUAGE_PACKS).forEach((langId) => {
            if (!parsed.langs) parsed.langs = {};
            if (!parsed.langs[langId]) parsed.langs[langId] = createDefaultLangState(langId);
            const defaultLs = createDefaultLangState(langId);
            if (!Array.isArray(parsed.langs[langId].importedPacks)) parsed.langs[langId].importedPacks = [];
            Object.keys(defaultLs.nodeProgress).forEach((nid) => {
              if (!parsed.langs[langId].nodeProgress[nid]) {
                parsed.langs[langId].nodeProgress[nid] = defaultLs.nodeProgress[nid];
              }
            });
          });
          return parsed;
        }
      } catch (e) {
        console.warn("Failed to parse saved state:", e);
      }
      return {
        activeLang: "ja",
        activeTab: "tree",
        selectedNodeId: "ja-trunk-01",
        treeFilter: "all",
        corpusMode: "ruby", // "blind" | "ruby" | "xray"
        corpusScope: "recommended", // "recommended" | "node" | "all"
        corpusNodeFilter: null,
        speechRate: 1.0,
        geminiApiKey: "",
        langs: {
          ja: createDefaultLangState("ja"),
          es: createDefaultLangState("es")
        }
      };
    }

    let STATE = loadState();
    // Make ja-root-01 selected initially for fresh users, or first available
    if (!LANGUAGE_PACKS[STATE.activeLang].nodes.find(n => n.id === STATE.selectedNodeId)) {
      STATE.selectedNodeId = LANGUAGE_PACKS[STATE.activeLang].nodes[0].id;
    }
    SpeechEngine.rate = STATE.speechRate || 1.0;

    // Transient UI state (not persisted)
    const UI = {
      activeDissect: null, // { corpusId, tokenIndex }
      revealedBlind: {},   // { corpusId: true }
      loopingCorpusId: null,
      mobileDrawerOpen: false,
      mobileTreeView: "path",
      deferredInstallPrompt: null,
      reviewQueue: [],
      reviewIndex: 0,
      reviewMode: "auto", // "auto" | "listen" | "cloze" | "assemble" | "recall"
      reviewAnswered: false,
      reviewClozePicked: null,
      reviewAssembled: [],
      reviewRevealed: false,
      reviewDrillType: "recall",
      studioTopic: "cafe",
      studioTargetNode: null,
      studioGenerated: [],
      studioLoading: false,
      roleplayId: null,
      roleplayHistory: [],
      roleplayStep: 0,
      rootDrillState: {},
      lessonModalNodeId: null,
      corpusTopicFilter: "all",
      corpusLimit: 20,
      corpusPackFilter: null,
      importRawText: "",
      importPreview: null,
      importError: "",
      importAlsoGraft: false,
      importPromptMode: "lyrics",
      seqPlayingItemId: null,
      seqPlayingPackId: null,
      checkpointAnswers: {},
      cloudUser: null,
      cloudStatus: "offline", // "offline" | "connecting" | "syncing" | "synced" | "error"
      cloudLastSyncAt: null,
      cloudError: "",
      cloudPopupBlockedUrl: "",
      cloudModalOpen: false,
      cloudBusy: false
    };

    function normalizeStateShape(candidate) {
      const target = candidate || {};
      if (!target.langs) target.langs = {};
      Object.keys(LANGUAGE_PACKS).forEach((langId) => {
        if (!target.langs[langId]) target.langs[langId] = createDefaultLangState(langId);
        const defaultLs = createDefaultLangState(langId);
        if (!target.langs[langId].nodeProgress) target.langs[langId].nodeProgress = {};
        if (!Array.isArray(target.langs[langId].leaves)) target.langs[langId].leaves = [];
        if (!Array.isArray(target.langs[langId].customCorpus)) target.langs[langId].customCorpus = [];
        if (!Array.isArray(target.langs[langId].importedPacks)) target.langs[langId].importedPacks = [];
        Object.keys(defaultLs.nodeProgress).forEach((nid) => {
          if (!target.langs[langId].nodeProgress[nid]) {
            target.langs[langId].nodeProgress[nid] = defaultLs.nodeProgress[nid];
          }
        });
      });
      if (!LANGUAGE_PACKS[target.activeLang]) target.activeLang = "ja";
      return target;
    }

    function saveState(skipCloudPush = false) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(STATE));
      } catch (e) {
        console.warn("Could not save state:", e);
      }
      if (!skipCloudPush && window.LingoTreeCloud && window.LingoTreeCloud.user) {
        window.LingoTreeCloud.pushState(STATE);
      }
    }

    function getPack() {
      return LANGUAGE_PACKS[STATE.activeLang];
    }

    function getLangState() {
      return STATE.langs[STATE.activeLang];
    }

    function getAllCorpus() {
      const pack = getPack();
      const ls = getLangState();
      return [...(ls.customCorpus || []), ...pack.corpus];
    }

    // Recompute unlock status across DAG whenever a node changes
    function recomputeUnlocks(langId = STATE.activeLang) {
      const pack = LANGUAGE_PACKS[langId];
      const ls = STATE.langs[langId];
      pack.nodes.forEach((node) => {
        const prog = ls.nodeProgress[node.id];
        if (!prog) return;
        if (prog.status === "mastered" || prog.status === "growing") return;
        const prereqsMet = node.prerequisites.every((pid) => {
          const pp = ls.nodeProgress[pid];
          return pp && (pp.status === "mastered" || pp.status === "growing");
        });
        prog.status = prereqsMet ? "available" : "locked";
      });
    }

    function applyPlacement(placementId) {
      const pack = getPack();
      const p = pack.placements.find(x => x.id === placementId);
      if (!p) return;
      const ls = getLangState();
      const now = new Date();
      const futureDue = new Date(now.getTime() + 7 * 86400000).toISOString();

      pack.nodes.forEach((n) => {
        if (p.masteredIds.includes(n.id)) {
          ls.nodeProgress[n.id] = {
            nodeId: n.id,
            status: "mastered",
            masteryScore: 92,
            exposureCount: 6,
            fsrs: {
              ...FSRS.createInitialState(),
              state: "review",
              stability: 14,
              reps: 3,
              due: futureDue,
              lastReview: now.toISOString()
            }
          };
        } else if (p.availableIds.includes(n.id)) {
          ls.nodeProgress[n.id] = {
            nodeId: n.id,
            status: "available",
            masteryScore: 0,
            exposureCount: 0,
            fsrs: FSRS.createInitialState()
          };
        } else {
          ls.nodeProgress[n.id] = {
            nodeId: n.id,
            status: "locked",
            masteryScore: 0,
            exposureCount: 0,
            fsrs: FSRS.createInitialState()
          };
        }
      });

      recomputeUnlocks();
      STATE.selectedNodeId = p.availableIds[0] || pack.nodes[0].id;
      saveState();
      closeModal();
      showToast(`已定位到「${p.label}」，对应前置节点已自动点亮`, "success");
      render();
    }

    function lightUpNode(nodeId, markMastered = false) {
      const ls = getLangState();
      const prog = ls.nodeProgress[nodeId];
      if (!prog) return;
      const now = new Date();
      prog.status = markMastered ? "mastered" : "growing";
      prog.masteryScore = markMastered ? 95 : Math.max(prog.masteryScore, 40);
      prog.exposureCount = Math.max(prog.exposureCount, 1);
      prog.fsrs = markMastered
        ? {
            ...prog.fsrs,
            state: "review",
            stability: Math.max(prog.fsrs.stability || 1, 12),
            reps: Math.max(prog.fsrs.reps || 0, 3),
            due: new Date(now.getTime() + 7 * 86400000).toISOString(),
            lastReview: now.toISOString()
          }
        : {
            ...prog.fsrs,
            state: "learning",
            stability: 1.0,
            reps: Math.max(prog.fsrs.reps || 0, 1),
            due: now.toISOString(), // Immediately available for first neural drill!
            lastReview: now.toISOString()
          };
      recomputeUnlocks();
      saveState();
      const node = getPack().nodes.find(n => n.id === nodeId);
      showToast(
        markMastered
          ? `已标熟「${node.title}」，下游节点已解锁`
          : `已点亮「${node.title}」！去「语料流」灌溉或「神经强化」巩固吧`,
        "success"
      );
      render();
    }

    function graftLeaf(chunkText, reading, meaning, attachedNodeId, sourceCorpusId) {
      const ls = getLangState();
      const exists = ls.leaves.find(l => l.chunkText === chunkText);
      if (exists) {
        showToast(`「${chunkText}」已经在你的树叶库里了`, "info");
        return;
      }
      ls.leaves.unshift({
        id: "leaf-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
        langId: STATE.activeLang,
        attachedNodeId: attachedNodeId || getPack().nodes[0].id,
        chunkText,
        reading: reading || "",
        meaning,
        sourceCorpusId,
        fsrs: FSRS.createInitialState()
      });
      saveState();
      showToast(`已将「${chunkText}」嫁接为树叶并加入 FSRS 复习队列`, "success");
      render();
    }

    function getDueItems(includeAllActive = false) {
      const pack = getPack();
      const ls = getLangState();
      const now = new Date();
      const items = [];

      pack.nodes.forEach((node) => {
        const prog = ls.nodeProgress[node.id];
        if (!prog || prog.status === "locked" || prog.status === "available") return;
        const due = FSRS.isDue(prog.fsrs, now);
        if (due || includeAllActive) {
          items.push({
            kind: "node",
            id: node.id,
            node,
            prog,
            fsrs: prog.fsrs,
            due
          });
        }
      });

      (ls.leaves || []).forEach((leaf) => {
        const due = FSRS.isDue(leaf.fsrs, now);
        if (due || includeAllActive) {
          items.push({
            kind: "leaf",
            id: leaf.id,
            leaf,
            fsrs: leaf.fsrs,
            due
          });
        }
      });

      // Due items first, then lower stability first
      items.sort((a, b) => {
        if (a.due !== b.due) return a.due ? -1 : 1;
        return (a.fsrs.stability || 0) - (b.fsrs.stability || 0);
      });
      return items;
    }

    // =========================================================================
    // 5. UI HELPERS (Toast, Modal, Ruby Rendering, Escaping)
    // =========================================================================
    function esc(str) {
      return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function hasKanji(text) {
      return /[\u4e00-\u9faf\u3400-\u4dbf]/.test(text || "");
    }

    function renderRubyText(surface, reading, showRuby) {
      if (!showRuby || !reading || reading === surface || !hasKanji(surface)) {
        return esc(surface);
      }
      return `<ruby>${esc(surface)}<rt>${esc(reading)}</rt></ruby>`;
    }

    function showToast(msg, type = "info") {
      const container = document.getElementById("toast-container");
      const el = document.createElement("div");
      const styles = {
        success: "bg-[var(--lt-forest)] text-white",
        warn: "bg-[var(--lt-amber)] text-white",
        info: "bg-[var(--lt-ink)] text-white"
      };
      el.className = `pointer-events-auto px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium shadow-lg lt-fade-in max-w-sm ${styles[type] || styles.info}`;
      el.textContent = msg;
      container.appendChild(el);
      setTimeout(() => {
        el.style.opacity = "0";
        el.style.transition = "opacity 0.25s ease";
        setTimeout(() => el.remove(), 260);
      }, 2600);
    }

    function openModal(html) {
      const root = document.getElementById("modal-root");
      root.innerHTML = html;
      root.classList.remove("hidden");
      root.classList.add("flex");
      root.onclick = (e) => {
        if (e.target === root) { UI.lessonModalNodeId = null; closeModal(); }
      };
    }

    function closeModal() {
      const root = document.getElementById("modal-root");
      root.classList.add("hidden");
      root.classList.remove("flex");
      root.innerHTML = "";
      UI.cloudModalOpen = false;
    }

    function levelBadgeClass(level) {
      if (level === "N1") return "bg-[var(--lt-amber-soft)] text-[var(--lt-amber)] border border-[var(--lt-amber)]/30";
      if (level === "N2" || level === "N3") return "bg-[var(--lt-indigo-soft)] text-[var(--lt-indigo)]";
      if (level === "入门") return "bg-[var(--lt-wood-soft)] text-[var(--lt-wood)]";
      return "bg-[var(--lt-leaf-soft)] text-[var(--lt-forest)]";
    }

    function renderCloudButton() {
      const btn = document.getElementById("btn-cloud-sync");
      if (!btn) return;
      const u = UI.cloudUser;
      if (!u) {
        btn.className = "text-xs font-semibold px-2 sm:px-2.5 py-1.5 rounded-lg border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] hover:bg-[var(--lt-bg-warm)] text-[var(--lt-ink)] transition cursor-pointer flex items-center gap-1.5";
        btn.title = "登录 Google 账号以开启多端云端实时同步";
        btn.innerHTML = `<span>☁️</span><span class="hidden sm:inline">云端登录</span>`;
        return;
      }
      const statusMap = {
        synced: { dot: "bg-emerald-500", label: "已同步" },
        syncing: { dot: "bg-amber-400 animate-pulse", label: "同步中" },
        connecting: { dot: "bg-amber-400 animate-pulse", label: "连接中" },
        error: { dot: "bg-rose-500", label: "同步异常" },
        offline: { dot: "bg-stone-400", label: "离线" }
      };
      const st = statusMap[UI.cloudStatus] || statusMap.synced;
      const initial = esc((u.displayName || u.email || "U").slice(0, 1).toUpperCase());
      const shortName = esc((u.displayName || u.email || "已登录").split(" ")[0].slice(0, 10));
      const avatar = u.photoURL
        ? `<img src="${esc(u.photoURL)}" alt="" referrerpolicy="no-referrer" class="w-4 h-4 rounded-full object-cover shrink-0" />`
        : `<span class="w-4 h-4 rounded-full bg-[var(--lt-forest)] text-white text-[10px] font-bold flex items-center justify-center shrink-0">${initial}</span>`;
      btn.className = "text-xs font-semibold px-2 sm:px-2.5 py-1.5 rounded-lg border border-[var(--lt-forest)]/30 bg-[var(--lt-leaf-soft)]/70 hover:bg-[var(--lt-leaf-soft)] text-[var(--lt-forest)] transition cursor-pointer flex items-center gap-1.5";
      btn.title = `云端账号：${u.email || u.displayName}（${st.label}）`;
      btn.innerHTML = `
        <span class="relative inline-flex items-center">
          ${avatar}
          <span class="w-2 h-2 rounded-full ${st.dot} ring-1 ring-white absolute -bottom-0.5 -right-0.5"></span>
        </span>
        <span class="hidden sm:inline max-w-[78px] truncate">${shortName}</span>
      `;
    }

    // =========================================================================
    // 6. VIEW RENDERER: HEADER & NAVIGATION
    // =========================================================================
    function renderHeader() {
      const pack = getPack();
      const ls = getLangState();
      const total = pack.nodes.length;
      const lit = pack.nodes.filter(n => ["growing", "mastered"].includes(ls.nodeProgress[n.id]?.status)).length;
      const mastered = pack.nodes.filter(n => ls.nodeProgress[n.id]?.status === "mastered").length;
      const dueCount = getDueItems(false).length;
      const leafCount = (ls.leaves || []).length;

      document.getElementById("lang-switcher").value = STATE.activeLang;
      renderCloudButton();
      const badge = document.getElementById("nav-due-badge");
      badge.textContent = dueCount;
      badge.className = dueCount > 0
        ? "px-1.5 py-0.2 rounded-full text-xs font-semibold bg-[var(--lt-amber-soft)] text-[var(--lt-amber)]"
        : "px-1.5 py-0.2 rounded-full text-xs font-semibold bg-[var(--lt-bg-warm)] text-[var(--lt-muted)]";

      document.querySelectorAll(".lt-tab-btn").forEach((btn) => {
        const active = btn.dataset.tab === STATE.activeTab;
        btn.className = active
          ? "lt-tab-btn px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap flex items-center gap-1.5 bg-[var(--lt-forest)] text-white shadow-sm"
          : "lt-tab-btn px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer whitespace-nowrap flex items-center gap-1.5 text-[var(--lt-muted)] hover:bg-[var(--lt-bg-warm)] hover:text-[var(--lt-ink)]";
      });

      const mBadge = document.getElementById("mobile-due-badge");
      if (mBadge) {
        mBadge.textContent = dueCount;
        mBadge.classList.toggle("hidden", dueCount === 0);
      }

      document.querySelectorAll(".lt-mobile-tab").forEach((btn) => {
        const active = btn.dataset.tab === STATE.activeTab;
        btn.className = active
          ? "lt-mobile-tab relative flex flex-col items-center justify-center gap-0.5 py-1 rounded-xl text-xs font-bold cursor-pointer transition text-[var(--lt-forest)] bg-[var(--lt-leaf-soft)]/70"
          : "lt-mobile-tab relative flex flex-col items-center justify-center gap-0.5 py-1 rounded-xl text-xs font-medium cursor-pointer transition text-[var(--lt-muted)]";
      });

      const statsMarkup = `
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--lt-surface)] border border-[var(--lt-border)]">
          <span class="w-2 h-2 rounded-full bg-[var(--lt-forest)]"></span>
          <span>主干 <strong class="text-[var(--lt-ink)]">${lit}/${total}</strong>${mastered > 0 ? `（熟 ${mastered}）` : ""}</span>
        </span>
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--lt-surface)] border border-[var(--lt-border)]">
          <span>🍃 树叶 <strong class="text-[var(--lt-ink)]">${leafCount}</strong></span>
        </span>
      `;
      document.getElementById("header-stats").innerHTML = statsMarkup;
      const mStats = document.getElementById("mobile-header-stats");
      if (mStats) mStats.innerHTML = statsMarkup;

      const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
      const installBtn = document.getElementById("btn-install-pwa");
      if (installBtn && isStandalone) installBtn.classList.add("hidden");
    }

    // =========================================================================
    // 7. TAB 1: INTERACTIVE LANGUAGE TREE (DAG + Inspector Drawer)
    // =========================================================================
    function renderTreeTab() {
      const pack = getPack();
      const ls = getLangState();
      const now = new Date();

      const filters = STATE.activeLang === "ja"
        ? [
            { id: "all", label: `完整树（${pack.nodes.length}节点）` },
            { id: "root", label: "根系 · 假名" },
            { id: "trunk_core", label: "主干 · N5-N4" },
            { id: "trunk_connect", label: "长句 · N3" },
            { id: "crown_n2", label: "进阶 · N2" },
            { id: "crown_n1", label: "树冠 · N1" }
          ]
        : [{ id: "all", label: "全部主干节点" }];

      const filterFn = (node) => {
        if (STATE.treeFilter === "all") return true;
        if (STATE.treeFilter === "root") return node.layer === "root";
        if (STATE.treeFilter === "trunk_core") return node.tier >= 1 && node.tier <= 5;
        if (STATE.treeFilter === "trunk_connect") return node.tier >= 6 && node.tier <= 7;
        if (STATE.treeFilter === "crown_n2") return node.tier >= 8 && node.tier <= 9;
        if (STATE.treeFilter === "crown_n1") return node.tier >= 10;
        return true;
      };

      const visibleNodes = pack.nodes.filter(filterFn);
      const visibleIds = new Set(visibleNodes.map(n => n.id));

      // Group visible nodes by tier
      const tiersMap = new Map();
      visibleNodes.forEach((n) => {
        if (!tiersMap.has(n.tier)) tiersMap.set(n.tier, []);
        tiersMap.get(n.tier).push(n);
      });
      const sortedTiers = Array.from(tiersMap.keys()).sort((a, b) => a - b);

      // Compute deterministic coordinates inside tree canvas
      const NODE_W = 172;
      const NODE_H = 104;
      const COL_GAP = 16;
      const ROW_GAP = 44;
      const PAD_X = 16;
      const PAD_Y = 24;

      const maxCols = Math.max(1, ...sortedTiers.map(t => tiersMap.get(t).length));
      const canvasW = Math.max(660, PAD_X * 2 + maxCols * NODE_W + (maxCols - 1) * COL_GAP);
      const canvasH = PAD_Y * 2 + sortedTiers.length * NODE_H + Math.max(0, sortedTiers.length - 1) * ROW_GAP + 24;

      const posMap = {};
      const tierLabels = {
        0: { title: "Layer 0 · 根系", sub: "46清音、促音长音与片假名" },
        1: { title: "Layer 1 · 主干起步", sub: "判断语序、指示与语气" },
        2: { title: "Layer 1 · 核心助词", sub: "存在、宾语、空间与焦点" },
        3: { title: "Layer 2 · 形态与比较", sub: "时间轴、形容词、比较与量词" },
        4: { title: "Layer 2 · て形枢纽", sub: "音变串联、进行、请求与能力" },
        5: { title: "Layer 2 · 口语与视角", sub: "简体、经历、授受与意向形" },
        6: { title: "Layer 3 · 复句与从句", sub: "因果转折、观点、定语与条件" },
        7: { title: "Layer 3 · 进阶骨架", sub: "时间轴、目的变化、自他动词与限定" },
        8: { title: "Layer 4 · N3–N2 引擎", sub: "被动使役、敬语、推量与复合动词" },
        9: { title: "Layer 4 · N2 语义簇", sub: "依据联动、反转、情理断定与契机" },
        10: { title: "Layer 5 · N1 书面簇", sub: "因果极限、让步反衬、立足与排他" },
        11: { title: "Layer 5 · N1 终极树冠", sub: "高阶条件、格调感叹与社论长难句" }
      };

      sortedTiers.forEach((tier, rowIdx) => {
        const rowNodes = tiersMap.get(tier).sort((a, b) => a.col - b.col);
        const rowWidth = rowNodes.length * NODE_W + (rowNodes.length - 1) * COL_GAP;
        const startX = Math.max(PAD_X, (canvasW - rowWidth) / 2);
        const y = PAD_Y + rowIdx * (NODE_H + ROW_GAP);
        rowNodes.forEach((n, idx) => {
          posMap[n.id] = {
            x: startX + idx * (NODE_W + COL_GAP),
            y,
            cx: startX + idx * (NODE_W + COL_GAP) + NODE_W / 2,
            topY: y,
            botY: y + NODE_H
          };
        });
      });

      // Build SVG curved organic branches
      let svgEdges = "";
      visibleNodes.forEach((node) => {
        const to = posMap[node.id];
        if (!to) return;
        const toStatus = ls.nodeProgress[node.id]?.status || "locked";
        node.prerequisites.forEach((pid) => {
          if (!visibleIds.has(pid)) return;
          const from = posMap[pid];
          const fromStatus = ls.nodeProgress[pid]?.status || "locked";
          let stroke = "#D8D2C5";
          let strokeWidth = 2;
          let dash = "4 4";
          if (fromStatus === "mastered" && (toStatus === "mastered" || toStatus === "growing")) {
            stroke = "#226846";
            strokeWidth = 2.6;
            dash = "";
          } else if (fromStatus === "mastered" || fromStatus === "growing") {
            stroke = "#8A5E35";
            strokeWidth = 2.2;
            dash = "";
          }
          const dy = Math.max(24, (to.topY - from.botY) * 0.55);
          const d = `M ${from.cx} ${from.botY} C ${from.cx} ${from.botY + dy}, ${to.cx} ${to.topY - dy}, ${to.cx} ${to.topY}`;
          svgEdges += `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" ${dash ? `stroke-dasharray="${dash}"` : ""} stroke-linecap="round" opacity="0.82"/>`;
        });
      });

      // Check if roots are not all mastered (for Japanese quick skip button)
      const rootsPending = STATE.activeLang === "ja" &&
        ["ja-root-01", "ja-root-02", "ja-root-03"].some(id => ls.nodeProgress[id]?.status !== "mastered");

      // Render Node Cards inside Canvas
      const nodesHtml = visibleNodes.map((node) => {
        const pos = posMap[node.id];
        const prog = ls.nodeProgress[node.id] || { status: "locked", masteryScore: 0, fsrs: FSRS.createInitialState() };
        const isSelected = STATE.selectedNodeId === node.id;
        const needsWater = (prog.status === "growing" || prog.status === "mastered") && FSRS.isDue(prog.fsrs, now);
        const leafCount = (ls.leaves || []).filter(l => l.attachedNodeId === node.id).length;
        const pct = prog.status === "mastered" ? 100 : prog.status === "growing" ? Math.max(35, prog.masteryScore) : 0;
        const ringCircum = 2 * Math.PI * 10;
        const ringOffset = ringCircum * (1 - pct / 100);

        let cardStyle = "bg-[#F6F3EC] border-[var(--lt-border)] text-[var(--lt-muted)]";
        let dotColor = "#A8B2AA";
        let statusTag = "待解锁";
        if (prog.status === "available") {
          cardStyle = "bg-[var(--lt-surface)] border-[var(--lt-sprout)] lt-pulse-ring";
          dotColor = "#3B9664";
          statusTag = "可点亮";
        } else if (prog.status === "growing") {
          cardStyle = needsWater
            ? "bg-[#FDF6E9] border-[var(--lt-amber)]"
            : "bg-[#EDF7F1] border-[var(--lt-sprout)]";
          dotColor = needsWater ? "#C47A26" : "#3B9664";
          statusTag = needsWater ? "需浇水" : "生长中";
        } else if (prog.status === "mastered") {
          cardStyle = needsWater
            ? "bg-[#FEF8EE] border-[var(--lt-amber)]"
            : "bg-[var(--lt-surface)] border-[var(--lt-forest)]";
          dotColor = needsWater ? "#C47A26" : "#226846";
          statusTag = needsWater ? "待巩固" : "已稳固";
        }

        return `
          <button
            data-select-node="${node.id}"
            style="left:${pos.x}px; top:${pos.y}px; width:${NODE_W}px; height:${NODE_H}px;"
            class="lt-node-card absolute z-10 text-left rounded-2xl border p-2.5 flex flex-col justify-between cursor-pointer ${cardStyle} ${isSelected ? "lt-node-selected" : ""}"
          >
            <div class="flex items-center justify-between gap-1.5">
              <span class="px-2 py-0.5 rounded-md text-xs font-semibold ${levelBadgeClass(node.level)}">${esc(node.level)}</span>
              <div class="flex items-center gap-1.5">
                ${leafCount > 0 ? `<span class="text-xs text-[var(--lt-forest)] font-medium">🍃${leafCount}</span>` : ""}
                <svg width="24" height="24" viewBox="0 0 24 24" class="shrink-0" aria-label="${statusTag}">
                  <circle cx="12" cy="12" r="10" fill="none" stroke="#E5DFD3" stroke-width="2.5"></circle>
                  ${pct > 0 ? `<circle cx="12" cy="12" r="10" fill="none" stroke="${dotColor}" stroke-width="2.5" stroke-dasharray="${ringCircum.toFixed(1)}" stroke-dashoffset="${ringOffset.toFixed(1)}" stroke-linecap="round" transform="rotate(-90 12 12)"></circle>` : ""}
                  <circle cx="12" cy="12" r="3.5" fill="${dotColor}"></circle>
                </svg>
              </div>
            </div>
            <div>
              <div class="text-sm font-bold text-[var(--lt-ink)] leading-snug truncate">${esc(node.title)}</div>
              <div class="text-xs text-[var(--lt-muted)] truncate mt-0.5">${esc(node.shortFormula)}</div>
            </div>
          </button>
        `;
      }).join("");

      // Subtle tier labels on left edge
      const tierBadgesHtml = sortedTiers.map((tier, rowIdx) => {
        const y = PAD_Y + rowIdx * (NODE_H + ROW_GAP) - 22;
        const meta = tierLabels[tier] || { title: `Layer ${tier}`, sub: "" };
        return `
          <div style="top:${Math.max(4, y)}px; left:14px;" class="absolute z-10 pointer-events-none flex items-center gap-2">
            <span class="text-xs font-semibold text-[var(--lt-wood)] bg-[var(--lt-bg)]/90 px-2 py-0.5 rounded-md border border-[var(--lt-border)]">${esc(meta.title)}</span>
            <span class="text-xs text-[var(--lt-subtle)] hidden sm:inline">${esc(meta.sub)}</span>
          </div>
        `;
      }).join("");

      // Mobile Vertical Botanical Path (thumb-friendly single column)
      const mobilePathHtml = sortedTiers.map((tier) => {
        const meta = tierLabels[tier] || { title: `Layer ${tier}`, sub: "" };
        const rowNodes = tiersMap.get(tier).sort((a, b) => a.col - b.col);
        return `
          <div class="space-y-2">
            <div class="flex items-center gap-2 pt-1">
              <span class="text-xs font-bold text-[var(--lt-wood)] bg-[var(--lt-wood-soft)] px-2.5 py-0.5 rounded-md">${esc(meta.title)}</span>
              <span class="text-xs text-[var(--lt-muted)]">${esc(meta.sub)}</span>
            </div>
            <div class="relative pl-5 space-y-2.5 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-0.5 before:bg-[var(--lt-border-strong)]">
              ${rowNodes.map((node) => {
                const prog = ls.nodeProgress[node.id] || { status: "locked", masteryScore: 0, fsrs: FSRS.createInitialState() };
                const needsWater = (prog.status === "growing" || prog.status === "mastered") && FSRS.isDue(prog.fsrs, now);
                const leafCount = (ls.leaves || []).filter(l => l.attachedNodeId === node.id).length;
                let dotCls = "bg-[#B5BEB8] border-white";
                let cardCls = "bg-[#F6F3EC] border-[var(--lt-border)]";
                let tagText = "未解锁";
                let tagCls = "text-[var(--lt-subtle)]";
                if (prog.status === "available") {
                  dotCls = "bg-[var(--lt-sprout)] border-white lt-pulse-ring";
                  cardCls = "bg-[var(--lt-surface)] border-[var(--lt-sprout)]";
                  tagText = "可点亮";
                  tagCls = "text-[var(--lt-forest)] font-semibold";
                } else if (prog.status === "growing") {
                  dotCls = needsWater ? "bg-[var(--lt-amber)] border-white" : "bg-[var(--lt-sprout)] border-white";
                  cardCls = needsWater ? "bg-[#FDF6E9] border-[var(--lt-amber)]" : "bg-[#EDF7F1] border-[var(--lt-sprout)]";
                  tagText = needsWater ? "需浇水" : "生长中";
                  tagCls = needsWater ? "text-[var(--lt-amber)] font-semibold" : "text-[var(--lt-forest)] font-semibold";
                } else if (prog.status === "mastered") {
                  dotCls = needsWater ? "bg-[var(--lt-amber)] border-white" : "bg-[var(--lt-forest)] border-white";
                  cardCls = needsWater ? "bg-[#FEF8EE] border-[var(--lt-amber)]" : "bg-[var(--lt-surface)] border-[var(--lt-forest)]";
                  tagText = needsWater ? "待巩固" : "已稳固";
                  tagCls = needsWater ? "text-[var(--lt-amber)] font-semibold" : "text-[var(--lt-forest)] font-semibold";
                }
                return `
                  <div class="relative">
                    <span class="absolute -left-[20px] top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 ${dotCls}"></span>
                    <button data-select-node="${node.id}" class="w-full text-left rounded-2xl border p-3.5 flex items-center justify-between gap-3 cursor-pointer active:scale-[0.99] transition ${cardCls}">
                      <div class="min-w-0 flex-1">
                        <div class="flex items-center gap-1.5 flex-wrap">
                          <span class="px-2 py-0.5 rounded-md text-xs font-semibold ${levelBadgeClass(node.level)}">${esc(node.level)}</span>
                          <span class="text-xs ${tagCls}">${tagText}</span>
                          ${leafCount > 0 ? `<span class="text-xs text-[var(--lt-forest)] font-medium">🍃${leafCount}</span>` : ""}
                        </div>
                        <div class="text-sm font-bold text-[var(--lt-ink)] mt-1">${esc(node.title)}</div>
                        <div class="text-xs text-[var(--lt-muted)] truncate mt-0.5">${esc(node.shortFormula)}</div>
                      </div>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-[var(--lt-subtle)] shrink-0"><path d="m9 18 6-6-6-6"/></svg>
                    </button>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }).join("");

      const selectedNode = pack.nodes.find(n => n.id === STATE.selectedNodeId) || pack.nodes[0];
      const inspectorHtml = renderNodeInspector(selectedNode);

      return `
        <div class="space-y-4 lt-fade-in">
          <!-- Toolbar -->
          <div class="flex flex-wrap items-center justify-between gap-2.5">
            <div class="flex items-center gap-1.5 overflow-x-auto lt-scroll pb-0.5">
              ${filters.map(f => `
                <button data-tree-filter="${f.id}" class="px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition ${STATE.treeFilter === f.id ? "bg-[var(--lt-wood)] text-white" : "bg-[var(--lt-surface)] border border-[var(--lt-border)] text-[var(--lt-muted)] hover:text-[var(--lt-ink)]"}">
                  ${esc(f.label)}
                </button>
              `).join("")}
            </div>

            <div class="flex items-center gap-2 flex-wrap">
              ${rootsPending ? `
                <button id="btn-quick-skip-roots" class="text-xs font-medium px-3 py-1.5 rounded-lg bg-[var(--lt-wood-soft)] text-[var(--lt-wood)] border border-[var(--lt-wood)]/25 hover:bg-[var(--lt-wood)] hover:text-white transition cursor-pointer">
                  已会五十音？一键跳过根系 →
                </button>
              ` : ""}
              <div class="hidden md:flex items-center gap-3 text-xs text-[var(--lt-muted)] px-2.5 py-1 rounded-lg bg-[var(--lt-surface)] border border-[var(--lt-border)]">
                <span class="flex items-center gap-1"><i class="w-2 h-2 rounded-full bg-[#A8B2AA] inline-block"></i>未解锁</span>
                <span class="flex items-center gap-1"><i class="w-2 h-2 rounded-full bg-[var(--lt-sprout)] inline-block"></i>可点亮/生长</span>
                <span class="flex items-center gap-1"><i class="w-2 h-2 rounded-full bg-[var(--lt-forest)] inline-block"></i>已稳固</span>
                <span class="flex items-center gap-1"><i class="w-2 h-2 rounded-full bg-[var(--lt-amber)] inline-block"></i>需浇水</span>
              </div>
            </div>
          </div>

          <!-- Split Master-Detail Workspace -->
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <!-- Left: Interactive Tree Canvas (Desktop DAG / Mobile Vertical Path) -->
            <div class="lg:col-span-7 xl:col-span-8 lt-card rounded-2xl overflow-hidden">
              <div class="px-3.5 sm:px-4 py-2.5 border-b border-[var(--lt-border)] bg-[var(--lt-surface-tint)] flex items-center justify-between gap-2">
                <div class="text-xs font-semibold text-[var(--lt-ink)] flex items-center gap-2 min-w-0">
                  <span class="truncate">${esc(pack.name)} 知识主干</span>
                  <span class="text-[var(--lt-subtle)] font-normal hidden sm:inline">${esc(pack.profile.scriptNote)}</span>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <button id="btn-toggle-mobile-tree-view" class="md:hidden text-xs font-semibold px-2.5 py-1 rounded-lg bg-[var(--lt-bg-warm)] text-[var(--lt-wood)] cursor-pointer">
                    ${UI.mobileTreeView === "path" ? "切全景图谱" : "切竖屏路径"}
                  </button>
                  <span class="hidden md:inline text-xs text-[var(--lt-muted)]">点击节点查看心智图解与语料</span>
                </div>
              </div>

              <!-- Mobile Vertical Path View -->
              <div class="${UI.mobileTreeView === "path" ? "block md:hidden" : "hidden"} p-3.5 space-y-4 bg-[var(--lt-bg)]/45">
                ${mobilePathHtml}
              </div>

              <!-- Desktop (or Mobile Pan) SVG DAG Canvas -->
              <div class="${UI.mobileTreeView === "path" ? "hidden md:block" : "block"} overflow-x-auto lt-scroll p-2 bg-[var(--lt-bg)]/45">
                <div class="relative mx-auto" style="width:${canvasW}px; height:${canvasH}px;">
                  <svg class="absolute inset-0 z-0 pointer-events-none" width="${canvasW}" height="${canvasH}">
                    ${svgEdges}
                  </svg>
                  ${tierBadgesHtml}
                  ${nodesHtml}
                </div>
              </div>
            </div>

            <!-- Right: Desktop Node Inspector Drawer -->
            <aside class="lg:col-span-5 xl:col-span-4 hidden lg:block sticky top-28">
              ${inspectorHtml}
            </aside>
          </div>
        </div>

        <!-- Mobile Slide-up Sheet for Node Inspector -->
        ${UI.mobileDrawerOpen ? `
          <div id="mobile-node-sheet" class="fixed inset-0 z-40 lg:hidden bg-black/35 flex items-end justify-center p-2">
            <div class="w-full max-w-lg max-h-[86vh] overflow-y-auto lt-scroll rounded-2xl">
              ${inspectorHtml}
            </div>
          </div>
        ` : ""}
      `;
    }

    function renderNodeInspector(node) {
      if (!node) return "";
      const pack = getPack();
      const ls = getLangState();
      const prog = ls.nodeProgress[node.id] || { status: "locked", masteryScore: 0, exposureCount: 0, fsrs: FSRS.createInitialState() };
      const allCorpus = getAllCorpus();
      const relatedCorpus = allCorpus.filter(c => c.targetNodeId === node.id || (c.tokens || []).some(t => (t.linkedNodeIds || []).includes(node.id)));
      const attachedLeaves = (ls.leaves || []).filter(l => l.attachedNodeId === node.id);

      const statusTextMap = {
        locked: "前置未解锁（仍可手动跳过）",
        available: "前置已就绪 · 可立即点亮",
        growing: `生长中 · 曝光 ${prog.exposureCount} 次`,
        mastered: `已稳固 · 稳定度 ${prog.fsrs.stability || 12} 天`
      };

      const prereqNames = node.prerequisites
        .map(pid => pack.nodes.find(n => n.id === pid))
        .filter(Boolean);

      return `
        <div class="lt-card rounded-2xl overflow-hidden lt-fade-in">
          <!-- Top Banner -->
          <div class="p-4 sm:p-5 border-b border-[var(--lt-border)] bg-[var(--lt-surface-tint)]">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="px-2 py-0.5 rounded-md text-xs font-semibold ${levelBadgeClass(node.level)}">${esc(node.level)}</span>
                <span class="text-xs font-medium text-[var(--lt-muted)]">${esc(statusTextMap[prog.status])}</span>
              </div>
              <button data-close-mobile-sheet class="lg:hidden text-xs px-2 py-1 rounded-lg bg-[var(--lt-bg-warm)] text-[var(--lt-muted)] cursor-pointer">关闭</button>
            </div>
            <h2 class="text-lg font-bold text-[var(--lt-ink)] mt-2">${esc(node.title)}</h2>
            <div class="mt-2 px-3 py-2 rounded-xl bg-[var(--lt-wood-soft)]/70 border border-[var(--lt-wood)]/15 text-xs sm:text-sm font-semibold text-[var(--lt-wood)]">
              ${esc(node.shortFormula)}
            </div>
            ${prereqNames.length > 0 ? `
              <div class="mt-2.5 flex items-center gap-1.5 flex-wrap text-xs text-[var(--lt-muted)]">
                <span>前置主干：</span>
                ${prereqNames.map(pn => `
                  <button data-select-node="${pn.id}" class="px-2 py-0.5 rounded-md bg-[var(--lt-bg-warm)] hover:bg-[var(--lt-leaf-soft)] hover:text-[var(--lt-forest)] transition cursor-pointer">
                    ${esc(pn.title)}
                  </button>
                `).join("")}
              </div>
            ` : ""}
          </div>

          <div class="p-4 sm:p-5 space-y-4">
            <!-- 30s Mental Model + Deep Lesson Entry -->
            <div class="space-y-2.5">
              <div class="text-xs font-semibold uppercase tracking-wider text-[var(--lt-forest)]">核心直觉心智模型</div>
              <p class="text-sm leading-relaxed text-[var(--lt-ink)]">${esc(node.mentalModel)}</p>
              ${node.lesson ? `
                <button data-open-lesson="${node.id}" class="w-full py-2.5 px-3.5 rounded-xl bg-[var(--lt-leaf-soft)] hover:bg-[var(--lt-forest)] text-[var(--lt-forest)] hover:text-white border border-[var(--lt-forest)]/25 transition cursor-pointer flex items-center justify-between gap-2 text-left">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="text-base shrink-0">📖</span>
                    <div class="min-w-0">
                      <div class="text-xs sm:text-sm font-bold truncate">展开本节点深度微课</div>
                      <div class="text-xs opacity-80 truncate">
                        ${node.lesson.kanaGrid ? "完整可点读假名表 · " : ""}${(node.lesson.tables || []).length > 0 ? "规律变形表 · " : ""}避坑对比 · ${(node.lesson.checkpoints || []).length} 题过关测验
                      </div>
                    </div>
                  </div>
                  <span class="text-xs font-bold shrink-0">进入 →</span>
                </button>
              ` : ""}
            </div>

            <!-- Built-in Listening Micro-Drill for Roots -->
            ${node.quickDrill && node.quickDrill.length > 0 ? `
              <div class="p-3.5 rounded-xl bg-[var(--lt-leaf-soft)]/50 border border-[var(--lt-forest)]/20 space-y-2.5">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-semibold text-[var(--lt-forest)]">🎧 根系听辨热身（先听音再选形）</span>
                </div>
                ${node.quickDrill.map((d, idx) => {
                  const key = `${node.id}-${idx}`;
                  const picked = UI.rootDrillState[key];
                  return `
                    <div class="p-2.5 rounded-lg bg-[var(--lt-surface)] border border-[var(--lt-border)] space-y-2">
                      <div class="flex items-center justify-between gap-2">
                        <button data-speak-text="${esc(d.audio)}" class="text-xs font-semibold px-2.5 py-1 rounded-lg bg-[var(--lt-forest)] text-white cursor-pointer flex items-center gap-1">
                          <span>▶ 听音辨词</span>
                        </button>
                        <span class="text-xs text-[var(--lt-muted)]">提示：${esc(d.hint)}</span>
                      </div>
                      <div class="flex flex-wrap gap-1.5">
                        ${d.options.map(opt => {
                          const isCorrect = opt === d.answer;
                          let cls = "bg-[var(--lt-bg-warm)] text-[var(--lt-ink)] hover:bg-[var(--lt-leaf-soft)]";
                          if (picked === opt) {
                            cls = isCorrect ? "bg-[var(--lt-forest)] text-white" : "bg-[var(--lt-rose)] text-white";
                          }
                          return `<button data-root-drill="${key}" data-drill-opt="${esc(opt)}" data-drill-ans="${esc(d.answer)}" class="text-xs px-2.5 py-1 rounded-lg font-medium cursor-pointer transition ${cls}">${esc(opt)}</button>`;
                        }).join("")}
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            ` : ""}

            <!-- Core Chunks -->
            <div>
              <div class="text-xs font-semibold text-[var(--lt-muted)] mb-2">高频预制语块（点按听读）</div>
              <div class="space-y-1.5">
                ${node.coreChunks.map(ch => `
                  <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[var(--lt-bg)] border border-[var(--lt-border)]">
                    <div class="min-w-0">
                      <div class="text-sm font-semibold text-[var(--lt-ink)] lt-jp" style="line-height:1.7;">
                        ${renderRubyText(ch.text, ch.reading, pack.profile.defaultRubyVisible)}
                      </div>
                      <div class="text-xs text-[var(--lt-muted)]">${esc(ch.meaning)}</div>
                    </div>
                    <div class="flex items-center gap-1 shrink-0">
                      <button data-speak-text="${esc(ch.text)}" title="听读" class="w-8 h-8 rounded-lg bg-[var(--lt-surface)] border border-[var(--lt-border)] hover:border-[var(--lt-forest)] text-[var(--lt-forest)] flex items-center justify-center cursor-pointer">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                      </button>
                      <button data-graft-chunk="${esc(ch.text)}" data-graft-reading="${esc(ch.reading || "")}" data-graft-meaning="${esc(ch.meaning)}" data-graft-node="${node.id}" title="收藏为树叶" class="w-8 h-8 rounded-lg bg-[var(--lt-surface)] border border-[var(--lt-border)] hover:border-[var(--lt-forest)] text-xs flex items-center justify-center cursor-pointer">
                        🍃
                      </button>
                    </div>
                  </div>
                `).join("")}
              </div>
            </div>

            <!-- Related Anchor Corpus Preview -->
            ${relatedCorpus.length > 0 ? `
              <div>
                <div class="flex items-center justify-between mb-1.5">
                  <span class="text-xs font-semibold text-[var(--lt-muted)]">关联 i+1 语料（${relatedCorpus.length} 条）</span>
                  <button data-jump-corpus="${node.id}" class="text-xs font-semibold text-[var(--lt-forest)] hover:underline cursor-pointer">去精读流拆解 →</button>
                </div>
                <div class="space-y-1.5">
                  ${relatedCorpus.slice(0, 2).map(c => `
                    <div class="p-2.5 rounded-xl bg-[var(--lt-surface-tint)] border border-[var(--lt-border)] text-xs">
                      <div class="font-medium text-[var(--lt-ink)] leading-relaxed">${esc(c.text)}</div>
                      <div class="text-[var(--lt-muted)] mt-0.5">${esc(c.translation)}</div>
                    </div>
                  `).join("")}
                </div>
              </div>
            ` : ""}

            <!-- Attached User Leaves -->
            ${attachedLeaves.length > 0 ? `
              <div>
                <div class="text-xs font-semibold text-[var(--lt-forest)] mb-1.5">已挂载到本主干的个人树叶（${attachedLeaves.length}）</div>
                <div class="flex flex-wrap gap-1.5">
                  ${attachedLeaves.map(l => `
                    <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-[var(--lt-leaf-soft)] text-[var(--lt-forest)] font-medium">
                      🍃 ${esc(l.chunkText)}
                    </span>
                  `).join("")}
                </div>
              </div>
            ` : ""}

            <!-- Primary Actions -->
            <div class="pt-2 border-t border-[var(--lt-border)] flex flex-col gap-2">
              ${prog.status === "locked" || prog.status === "available" ? `
                <div class="grid grid-cols-2 gap-2">
                  <button data-light-node="${node.id}" class="lt-btn-primary py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer">
                    点亮此主干
                  </button>
                  <button data-master-node="${node.id}" class="py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] hover:bg-[var(--lt-bg-warm)] text-[var(--lt-ink)] cursor-pointer">
                    已会，直接标熟
                  </button>
                </div>
              ` : `
                <div class="grid grid-cols-2 gap-2">
                  <button data-jump-corpus="${node.id}" class="lt-btn-primary py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer">
                    进入语料灌溉
                  </button>
                  <button data-jump-studio="${node.id}" class="py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold bg-[var(--lt-wood-soft)] text-[var(--lt-wood)] hover:bg-[var(--lt-wood)] hover:text-white transition cursor-pointer">
                    AI 语料演练
                  </button>
                </div>
                <div class="flex items-center justify-between pt-1">
                  ${prog.status !== "mastered" ? `
                    <button data-master-node="${node.id}" class="text-xs font-medium text-[var(--lt-forest)] hover:underline cursor-pointer">标记为已稳固掌握</button>
                  ` : `
                    <button data-light-node="${node.id}" class="text-xs font-medium text-[var(--lt-muted)] hover:underline cursor-pointer">重新设为“生长中”</button>
                  `}
                  <button data-jump-review="${node.id}" class="text-xs font-medium text-[var(--lt-amber)] hover:underline cursor-pointer">立即神经强化 →</button>
                </div>
              `}
            </div>
          </div>
        </div>
      `;
    }

    // =========================================================================
    // 8. TAB 2: i+1 COMPREHENSIBLE CORPUS STREAM (Tap-to-Dissect + 3 Modes)
    // =========================================================================
    function renderCorpusTab() {
      const pack = getPack();
      const ls = getLangState();
      const allCorpus = getAllCorpus();

      // Determine active unlocked/lit node set
      const activeNodeIds = new Set(
        pack.nodes
          .filter(n => ["available", "growing", "mastered"].includes(ls.nodeProgress[n.id]?.status))
          .map(n => n.id)
      );

      let filtered = allCorpus;
      if (STATE.corpusScope === "node" && STATE.corpusNodeFilter) {
        filtered = allCorpus.filter(c =>
          c.targetNodeId === STATE.corpusNodeFilter ||
          (c.tokens || []).some(t => (t.linkedNodeIds || []).includes(STATE.corpusNodeFilter))
        );
      } else if (STATE.corpusScope === "recommended") {
        filtered = allCorpus.filter(c =>
          (c.requiredNodeIds || []).some(id => activeNodeIds.has(id)) || activeNodeIds.has(c.targetNodeId)
        );
        if (filtered.length === 0) filtered = allCorpus.slice(0, 6);
      }

      if (UI.corpusPackFilter) {
        filtered = allCorpus.filter(c => c.packId === UI.corpusPackFilter);
      } else if (UI.corpusTopicFilter && UI.corpusTopicFilter !== "all") {
        filtered = filtered.filter(c => (c.topicTags || []).includes(UI.corpusTopicFilter));
      }
      const totalMatched = filtered.length;
      const visibleCorpus = filtered.slice(0, UI.corpusLimit);
      const remainingCount = Math.max(0, totalMatched - visibleCorpus.length);

      const topicPills = STATE.activeLang === "ja"
        ? [
            { id: "all", label: "全部场景" },
            { id: "daily", label: "日常" },
            { id: "cafe", label: "餐饮美食" },
            { id: "travel", label: "交通出行" },
            { id: "anime", label: "动漫口语" },
            { id: "work", label: "职场敬语" },
            { id: "n1", label: "N1 社论" },
            { id: "lyrics", label: "🎵 日语歌词" },
            { id: "imported", label: "📥 Agent 导入" }
          ]
        : [{ id: "all", label: "全部场景" }];

      const activeFilterNode = STATE.corpusNodeFilter
        ? pack.nodes.find(n => n.id === STATE.corpusNodeFilter)
        : null;

      return `
        <div class="space-y-4 lt-fade-in">
          <!-- Controls Header -->
          <div class="lt-card rounded-2xl p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
            <!-- Scope Filter -->
            <div class="flex items-center gap-1.5 flex-wrap">
              <button data-corpus-scope="recommended" class="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${STATE.corpusScope === "recommended" ? "bg-[var(--lt-forest)] text-white" : "bg-[var(--lt-bg-warm)] text-[var(--lt-muted)] hover:text-[var(--lt-ink)]"}">
                推荐 i+1 语料
              </button>
              <button data-corpus-scope="all" class="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition ${STATE.corpusScope === "all" ? "bg-[var(--lt-forest)] text-white" : "bg-[var(--lt-bg-warm)] text-[var(--lt-muted)] hover:text-[var(--lt-ink)]"}">
                全部语料（${allCorpus.length} 条）
              </button>
              ${activeFilterNode ? `
                <button data-corpus-scope="node" class="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition flex items-center gap-1.5 ${STATE.corpusScope === "node" ? "bg-[var(--lt-wood)] text-white" : "bg-[var(--lt-wood-soft)] text-[var(--lt-wood)]"}">
                  <span>主干：${esc(activeFilterNode.title)}</span>
                  <span data-clear-node-filter class="opacity-80 hover:opacity-100 ml-0.5">✕</span>
                </button>
              ` : ""}
              ${UI.corpusPackFilter ? (() => {
                const imp = (ls.importedPacks || []).find(p => p.id === UI.corpusPackFilter);
                return imp ? `
                  <button data-clear-pack-filter class="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition flex items-center gap-1.5 bg-[var(--lt-indigo)] text-white">
                    <span>📦 专题包：${esc(imp.title)}</span>
                    <span class="opacity-80 hover:opacity-100 ml-0.5">✕</span>
                  </button>
                ` : "";
              })() : ""}
            </div>

            <!-- Reading Mode + Speech Speed -->
            <div class="flex items-center gap-2 flex-wrap">
              <div class="inline-flex rounded-lg bg-[var(--lt-bg-warm)] p-0.5 border border-[var(--lt-border)]">
                ${[
                  { id: "blind", label: "🎧 盲听优先" },
                  { id: "ruby", label: "假名注音" },
                  { id: "xray", label: "🔍 结构透视" }
                ].map(m => `
                  <button data-corpus-mode="${m.id}" class="px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition ${STATE.corpusMode === m.id ? "bg-[var(--lt-surface)] text-[var(--lt-forest)] shadow-sm font-semibold" : "text-[var(--lt-muted)] hover:text-[var(--lt-ink)]"}">
                    ${m.label}
                  </button>
                `).join("")}
              </div>

              <button id="btn-toggle-rate" class="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] text-[var(--lt-ink)] cursor-pointer hover:bg-[var(--lt-bg-warm)]">
                语速 ${STATE.speechRate === 0.75 ? "0.75x 慢速" : "1.0x 自然"}
              </button>
            </div>
          </div>

          <!-- X-Ray Legend if active -->
          ${STATE.corpusMode === "xray" ? `
            <div class="px-4 py-2 rounded-xl bg-[var(--lt-surface-tint)] border border-[var(--lt-border)] text-xs text-[var(--lt-muted)] flex flex-wrap items-center gap-3">
              <span class="font-semibold text-[var(--lt-ink)]">结构透视图例：</span>
              <span class="px-2 py-0.5 rounded lt-token-xray-target text-[var(--lt-forest)] font-medium">当前核心主干</span>
              <span class="px-2 py-0.5 rounded lt-token-xray-particle text-[var(--lt-indigo)] font-medium">助词/连接词</span>
              <span class="px-2 py-0.5 rounded lt-token-xray-verb text-[var(--lt-wood)] font-medium">动词变形</span>
              <span>· 点击任意词块可查看变形推导并一键嫁接为树叶</span>
            </div>
          ` : `
            <p class="text-xs text-[var(--lt-muted)] px-1">
              提示：点击句子里的<strong>任意词块、助词或变形动词</strong>，即时展开形态拆解并关联回语言树节点。
            </p>
          `}

          ${UI.corpusPackFilter ? (() => {
            const activePackMeta = (ls.importedPacks || []).find(p => p.id === UI.corpusPackFilter);
            if (!activePackMeta || activePackMeta.packType !== "lyrics") return "";
            const isSeqPlaying = UI.seqPlayingPackId === activePackMeta.id;
            return `
              <div class="lt-card rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-[var(--lt-leaf-soft)]/65 via-[var(--lt-surface)] to-[var(--lt-wood-soft)]/55 border-[var(--lt-forest)]/25 space-y-3 lt-fade-in">
                <div class="flex flex-wrap items-center justify-between gap-3">
                  <div class="flex items-center gap-3 min-w-0">
                    <div class="w-11 h-11 rounded-2xl bg-[var(--lt-forest)] text-white flex items-center justify-center text-xl shrink-0 shadow-sm">🎵</div>
                    <div class="min-w-0">
                      <div class="flex items-center gap-2 flex-wrap">
                        <h2 class="text-base sm:text-lg font-bold text-[var(--lt-ink)] truncate">${esc(activePackMeta.songTitle || activePackMeta.title)}</h2>
                        <span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-[var(--lt-amber-soft)] text-[var(--lt-amber)]">歌词精学</span>
                      </div>
                      <div class="text-xs text-[var(--lt-muted)] mt-0.5">
                        ${activePackMeta.artist ? `歌手：${esc(activePackMeta.artist)} · ` : ""}共 ${totalMatched} 句乐句 · 配合 ${STATE.speechRate === 0.75 ? "0.75x 慢速" : "1.0x 原速"} 跟读
                      </div>
                    </div>
                  </div>
                  <div class="flex items-center gap-2 flex-wrap">
                    <button data-play-song-seq="${activePackMeta.id}" class="${isSeqPlaying ? "bg-[var(--lt-amber)] text-white" : "lt-btn-primary"} px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition">
                      ${isSeqPlaying ? "■ 停止整首连读" : "▶ 顺序连读整首歌词"}
                    </button>
                    ${activePackMeta.sourceUrl ? `
                      <a href="${esc(activePackMeta.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-xl border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] hover:border-[var(--lt-forest)] text-xs font-semibold text-[var(--lt-ink)] inline-flex items-center gap-1">
                        <span>🎧 打开原曲听歌 ↗</span>
                      </a>
                    ` : `
                      <button data-edit-song-url="${activePackMeta.id}" class="px-3 py-2 rounded-xl border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] hover:bg-[var(--lt-bg-warm)] text-xs font-medium text-[var(--lt-muted)] cursor-pointer">
                        🔗 绑定原曲链接
                      </button>
                    `}
                  </div>
                </div>
              </div>
            `;
          })() : ""}

          <!-- Topic Filter Bar + Count -->
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-1.5 overflow-x-auto lt-scroll pb-0.5">
              ${topicPills.map(tp => `
                <button data-corpus-topic="${tp.id}" class="px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition ${UI.corpusTopicFilter === tp.id ? "bg-[var(--lt-wood)] text-white" : "bg-[var(--lt-surface)] border border-[var(--lt-border)] text-[var(--lt-muted)] hover:text-[var(--lt-ink)]"}">
                  ${esc(tp.label)}
                </button>
              `).join("")}
            </div>
            <span class="text-xs text-[var(--lt-muted)]">当前匹配 <strong class="text-[var(--lt-ink)]">${totalMatched}</strong> 条标注语料</span>
          </div>

          <!-- Corpus Stream Cards -->
          <div class="space-y-3.5">
            ${visibleCorpus.length > 0
              ? visibleCorpus.map(item => renderCorpusCard(item)).join("")
              : `<div class="lt-card rounded-2xl p-8 text-center text-sm text-[var(--lt-muted)]">当前筛选条件下暂无语料，试试切换「全部语料」或「全部场景」。</div>`}
          </div>

          ${remainingCount > 0 ? `
            <div class="text-center pt-2">
              <button id="btn-corpus-load-more" class="px-5 py-2.5 rounded-xl border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] hover:border-[var(--lt-forest)] text-xs sm:text-sm font-semibold text-[var(--lt-ink)] cursor-pointer transition">
                加载更多语料（还剩 ${remainingCount} 条）
              </button>
            </div>
          ` : ""}
        </div>
      `;
    }

    function renderCorpusCard(item) {
      const pack = getPack();
      const targetNode = pack.nodes.find(n => n.id === item.targetNodeId);
      const isBlindMasked = STATE.corpusMode === "blind" && !UI.revealedBlind[item.id];
      const showRuby = STATE.corpusMode !== "blind" && pack.profile.defaultRubyVisible;
      const isXray = STATE.corpusMode === "xray";
      const isLooping = UI.loopingCorpusId === item.id;
      const isDissectOpen = UI.activeDissect && UI.activeDissect.corpusId === item.id;
      const dissectedToken = isDissectOpen ? item.tokens[UI.activeDissect.tokenIndex] : null;

      const tokensHtml = (item.tokens || []).map((tok, idx) => {
        if (tok.pos === "punct") {
          return `<span class="select-none">${esc(tok.surface)}</span>`;
        }
        const isActive = isDissectOpen && UI.activeDissect.tokenIndex === idx;
        let xrayClass = "";
        if (isXray) {
          if (tok.isTargetFocus) xrayClass = "lt-token-xray-target";
          else if (tok.pos === "particle") xrayClass = "lt-token-xray-particle";
          else if (tok.pos === "verb") xrayClass = "lt-token-xray-verb";
        }
        const spaceAfter = pack.profile.hasWordSpaces ? " " : "";
        return `<span data-dissect-corpus="${item.id}" data-dissect-idx="${idx}" class="lt-token ${xrayClass} ${isActive ? "lt-token-active" : ""}">${renderRubyText(tok.surface, tok.reading, showRuby)}</span>${spaceAfter}`;
      }).join("");

      return `
        <article class="lt-card rounded-2xl p-4 sm:p-5 space-y-3 ${UI.seqPlayingItemId === item.id ? "ring-2 ring-[var(--lt-forest)] bg-[var(--lt-leaf-soft)]/30" : ""}">
          <!-- Meta Row -->
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2 flex-wrap">
              ${item.section ? `<span class="px-2 py-0.5 rounded-md text-xs font-bold ${String(item.section).includes("サビ") || String(item.section).includes("副歌") ? "bg-[var(--lt-amber-soft)] text-[var(--lt-amber)]" : "bg-[var(--lt-wood-soft)] text-[var(--lt-wood)]"}">🎵 ${esc(item.section)}</span>` : ""}
              <span class="px-2 py-0.5 rounded-md text-xs font-semibold ${levelBadgeClass(item.level || "N5")}">${esc(item.level || "核心")}</span>
              ${targetNode ? `
                <button data-jump-tree-node="${targetNode.id}" class="text-xs font-medium px-2.5 py-0.5 rounded-md bg-[var(--lt-bg-warm)] text-[var(--lt-wood)] hover:bg-[var(--lt-leaf-soft)] hover:text-[var(--lt-forest)] transition cursor-pointer">
                  主干：${esc(targetNode.title)}
                </button>
              ` : ""}
              ${item.source === "agent_imported" ? `<span class="text-xs px-2 py-0.5 rounded-md bg-[var(--lt-indigo-soft)] text-[var(--lt-indigo)] font-semibold">📦 ${esc(item.packTitle || "Agent 导入")}</span>` : item.source === "ai_generated" ? `<span class="text-xs px-2 py-0.5 rounded-md bg-[var(--lt-indigo-soft)] text-[var(--lt-indigo)] font-medium">工坊生成</span>` : ""}
            </div>

            <!-- Audio Controls -->
            <div class="flex items-center gap-1.5">
              <button data-speak-text="${esc(item.text)}" class="px-3 py-1.5 rounded-lg bg-[var(--lt-forest)] text-white text-xs font-semibold hover:bg-[var(--lt-forest-hover)] transition cursor-pointer flex items-center gap-1.5">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                <span>朗读</span>
              </button>
              <button data-loop-corpus="${item.id}" data-loop-text="${esc(item.text)}" class="px-2.5 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer ${isLooping ? "bg-[var(--lt-amber)] text-white border-[var(--lt-amber)]" : "bg-[var(--lt-surface)] border-[var(--lt-border-strong)] text-[var(--lt-muted)] hover:text-[var(--lt-ink)]"}">
                ${isLooping ? "■ 停止循环" : "↻ 单句循环"}
              </button>
              <button data-mark-exposed="${item.targetNodeId}" class="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[var(--lt-leaf-soft)] text-[var(--lt-forest)] hover:bg-[var(--lt-forest)] hover:text-white transition cursor-pointer" title="记录一次有效语料吸收">
                ✓ 听懂了
              </button>
            </div>
          </div>

          <!-- Sentence Body -->
          ${isBlindMasked ? `
            <div class="p-5 rounded-xl bg-[var(--lt-bg-warm)]/70 border border-dashed border-[var(--lt-border-strong)] text-center space-y-2.5">
              <div class="text-xs text-[var(--lt-muted)]">🎧 盲听模式：先点上方「朗读」听 2 遍，让大脑靠声音切分语块</div>
              <button data-reveal-blind="${item.id}" class="px-4 py-1.5 rounded-lg bg-[var(--lt-surface)] border border-[var(--lt-border-strong)] text-xs font-semibold text-[var(--lt-ink)] hover:border-[var(--lt-forest)] cursor-pointer">
                揭晓原文与拆解
              </button>
            </div>
          ` : `
            <div class="lt-jp text-lg sm:text-xl font-medium text-[var(--lt-ink)] select-text pt-1">
              ${tokensHtml}
            </div>
            <div class="space-y-1">
              <div class="text-sm text-[var(--lt-muted)]">${esc(item.translation)}</div>
              ${item.singingNote ? `
                <div class="text-xs text-[var(--lt-forest)] bg-[var(--lt-leaf-soft)]/65 border border-[var(--lt-forest)]/15 px-3 py-1.5 rounded-lg">
                  🎤 <strong>歌词注记：</strong>${esc(item.singingNote)}
                </div>
              ` : ""}
              ${(isXray || item.packType === "lyrics") && item.literalGloss ? `
                <div class="text-xs text-[var(--lt-wood)] bg-[var(--lt-wood-soft)]/60 px-3 py-1.5 rounded-lg inline-block">
                  ${item.packType === "lyrics" ? "语序还原：" : "语序直译："}${esc(item.literalGloss)}
                </div>
              ` : ""}
            </div>
          `}

          <!-- Inline Tap-to-Dissect Inspector -->
          ${dissectedToken ? renderDissectDrawer(item, dissectedToken) : ""}
        </article>
      `;
    }

    function renderDissectDrawer(item, tok) {
      const pack = getPack();
      const linkedNodes = (tok.linkedNodeIds || [])
        .map(id => pack.nodes.find(n => n.id === id))
        .filter(Boolean);
      const primaryNodeId = (tok.linkedNodeIds && tok.linkedNodeIds[0]) || item.targetNodeId;

      return `
        <div class="mt-2 p-3.5 sm:p-4 rounded-xl bg-[var(--lt-surface-tint)] border border-[var(--lt-forest)]/30 space-y-2.5 lt-fade-in">
          <div class="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div class="flex items-center gap-2 flex-wrap">
                <span class="text-base font-bold text-[var(--lt-ink)]">${esc(tok.surface)}</span>
                ${tok.reading && tok.reading !== tok.surface ? `<span class="text-xs font-medium text-[var(--lt-muted)]">[${esc(tok.reading)}]</span>` : ""}
                ${tok.lemma && tok.lemma !== tok.surface ? `<span class="text-xs px-2 py-0.5 rounded bg-[var(--lt-bg-warm)] text-[var(--lt-wood)]">原型：${esc(tok.lemma)}</span>` : ""}
                <span class="text-xs px-2 py-0.5 rounded bg-[var(--lt-indigo-soft)] text-[var(--lt-indigo)]">${esc(tok.pos)}</span>
              </div>
              <div class="text-sm text-[var(--lt-ink)] mt-1">${esc(tok.meaning)}</div>
            </div>
            <div class="flex items-center gap-1.5">
              <button data-speak-text="${esc(tok.surface)}" class="px-2.5 py-1.5 rounded-lg bg-[var(--lt-surface)] border border-[var(--lt-border-strong)] text-xs font-medium text-[var(--lt-ink)] cursor-pointer hover:border-[var(--lt-forest)]">
                ▶ 读此词
              </button>
              <button
                data-graft-chunk="${esc(tok.surface)}"
                data-graft-reading="${esc(tok.reading || "")}"
                data-graft-meaning="${esc(tok.meaning)}"
                data-graft-node="${primaryNodeId}"
                data-graft-corpus="${item.id}"
                class="lt-btn-primary px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
              >
                🍃 嫁接为我的树叶
              </button>
            </div>
          </div>

          ${tok.morphologyChain && tok.morphologyChain.length > 0 ? `
            <div class="flex items-center gap-1.5 flex-wrap text-xs pt-1">
              <span class="text-[var(--lt-muted)] font-medium">形态推导：</span>
              ${tok.morphologyChain.map((step, i) => `
                ${i > 0 ? `<span class="text-[var(--lt-subtle)]">→</span>` : ""}
                <span class="px-2 py-0.5 rounded-md bg-[var(--lt-wood-soft)] text-[var(--lt-wood)] font-medium">${esc(step)}</span>
              `).join("")}
            </div>
          ` : ""}

          ${linkedNodes.length > 0 ? `
            <div class="flex items-center gap-1.5 flex-wrap text-xs pt-1 border-t border-[var(--lt-border)]">
              <span class="text-[var(--lt-muted)]">关联树主干：</span>
              ${linkedNodes.map(ln => `
                <button data-jump-tree-node="${ln.id}" class="px-2.5 py-0.5 rounded-full bg-[var(--lt-leaf-soft)] text-[var(--lt-forest)] font-semibold hover:bg-[var(--lt-forest)] hover:text-white transition cursor-pointer">
                  🌳 ${esc(ln.title)}
                </button>
              `).join("")}
            </div>
          ` : ""}
        </div>
      `;
    }

    // =========================================================================
    // 9. TAB 3: FSRS NEURAL REVIEW TRAINER (Dynamic Pattern + Leaf Drills)
    // =========================================================================
    function initReviewSession(forceAll = false, focusNodeId = null) {
      let queue = getDueItems(forceAll);
      if (focusNodeId) {
        const pack = getPack();
        const ls = getLangState();
        const node = pack.nodes.find(n => n.id === focusNodeId);
        if (node) {
          queue = [{ kind: "node", id: node.id, node, prog: ls.nodeProgress[node.id], fsrs: ls.nodeProgress[node.id].fsrs, due: true }];
        }
      }
      UI.reviewQueue = queue;
      UI.reviewIndex = 0;
      prepareReviewCard();
    }

    function prepareReviewCard() {
      UI.reviewAnswered = false;
      UI.reviewClozePicked = null;
      UI.reviewAssembled = [];
      UI.reviewRevealed = false;

      const cur = UI.reviewQueue[UI.reviewIndex];
      if (!cur) return;

      // Pick a fresh corpus sentence for Dynamic Pattern Review
      const allCorpus = getAllCorpus();
      let sentence = null;
      if (cur.kind === "node") {
        const candidates = allCorpus.filter(c =>
          c.targetNodeId === cur.node.id || (c.tokens || []).some(t => (t.linkedNodeIds || []).includes(cur.node.id))
        );
        if (candidates.length > 0) {
          // Rotate sentence based on reps count to prevent memorizing a single static flashcard!
          const idx = (cur.prog.fsrs.reps || 0) % candidates.length;
          sentence = candidates[idx];
        }
      } else {
        sentence = allCorpus.find(c => c.id === cur.leaf.sourceCorpusId) || null;
      }
      cur.sentence = sentence;

      // Choose drill type progressively
      const reps = cur.fsrs?.reps || 0;
      if (UI.reviewMode !== "auto") {
        UI.reviewDrillType = UI.reviewMode;
      } else if (cur.kind === "leaf") {
        UI.reviewDrillType = "recall";
      } else if (sentence && sentence.clozeIndex !== undefined && sentence.distractors && reps % 3 === 0) {
        UI.reviewDrillType = "cloze";
      } else if (sentence && sentence.tokens && sentence.tokens.filter(t => t.pos !== "punct").length >= 3 && reps % 3 === 1) {
        UI.reviewDrillType = "assemble";
      } else {
        UI.reviewDrillType = "listen";
      }

      // Prepare shuffled tiles if assemble mode
      if (UI.reviewDrillType === "assemble" && sentence) {
        const cleanTokens = sentence.tokens.filter(t => t.pos !== "punct").map((t, i) => ({
          idx: i,
          surface: t.surface,
          reading: t.reading
        }));
        // Deterministic-ish Fisher-Yates shuffle
        const shuffled = [...cleanTokens];
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        cur.assembleExpected = cleanTokens.map(t => t.surface);
        cur.assemblePool = shuffled;
      }
    }

    function gradeCurrentReview(rating) {
      const cur = UI.reviewQueue[UI.reviewIndex];
      if (!cur) return;
      const ls = getLangState();
      const updated = FSRS.review(cur.fsrs, rating);

      if (cur.kind === "node") {
        const prog = ls.nodeProgress[cur.id];
        prog.fsrs = updated;
        prog.exposureCount += 1;
        prog.lastReviewedAt = updated.lastReview;
        if (rating >= 3) {
          prog.masteryScore = Math.min(100, (prog.masteryScore || 40) + (rating === 4 ? 25 : 15));
          if (prog.masteryScore >= 80 || updated.stability >= 6) {
            prog.status = "mastered";
          }
        } else if (rating === 1) {
          prog.masteryScore = Math.max(25, (prog.masteryScore || 40) - 10);
          prog.status = "growing";
        }
        recomputeUnlocks();
      } else {
        const leaf = ls.leaves.find(l => l.id === cur.id);
        if (leaf) leaf.fsrs = updated;
      }

      saveState();
      UI.reviewIndex += 1;
      if (UI.reviewIndex < UI.reviewQueue.length) {
        prepareReviewCard();
      } else {
        showToast("本轮神经回路强化完成！记忆曲线已更新", "success");
      }
      render();
    }

    function renderReviewTab() {
      const pack = getPack();
      const ls = getLangState();
      const dueItems = getDueItems(false);
      const allActiveItems = getDueItems(true);
      const cur = UI.reviewQueue[UI.reviewIndex];

      return `
        <div class="max-w-3xl mx-auto space-y-4 lt-fade-in">
          <!-- Review Summary & Mode Switch -->
          <div class="lt-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-sm font-bold text-[var(--lt-ink)]">FSRS 神经回路复习队列</div>
              <div class="text-xs text-[var(--lt-muted)] mt-0.5">
                今日待浇水 <strong class="text-[var(--lt-amber)]">${dueItems.length}</strong> 项 ·
                已激活主干与树叶共 <strong class="text-[var(--lt-ink)]">${allActiveItems.length}</strong> 项
              </div>
            </div>

            <div class="flex items-center gap-2 flex-wrap">
              <select id="review-mode-select" aria-label="训练题型" class="text-xs font-medium rounded-lg border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] px-2.5 py-1.5 cursor-pointer">
                <option value="auto" ${UI.reviewMode === "auto" ? "selected" : ""}>智能轮换题型</option>
                <option value="cloze" ${UI.reviewMode === "cloze" ? "selected" : ""}>语境挖空</option>
                <option value="assemble" ${UI.reviewMode === "assemble" ? "selected" : ""}>语块拼装（SOV）</option>
                <option value="listen" ${UI.reviewMode === "listen" ? "selected" : ""}>听辨理解</option>
                <option value="recall" ${UI.reviewMode === "recall" ? "selected" : ""}>主动回想</option>
              </select>
              <button id="btn-start-due-review" class="lt-btn-primary px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer">
                ${dueItems.length > 0 ? `开始今日复习 (${dueItems.length})` : "随时加练一轮"}
              </button>
            </div>
          </div>

          <!-- Active Drill Card OR Empty / Leaf Library -->
          ${cur ? renderActiveReviewCard(cur) : `
            <div class="lt-card rounded-2xl p-8 text-center space-y-3">
              <div class="w-12 h-12 rounded-2xl bg-[var(--lt-leaf-soft)] text-[var(--lt-forest)] mx-auto flex items-center justify-center text-xl">🌱</div>
              <h3 class="text-base font-bold text-[var(--lt-ink)]">
                ${UI.reviewQueue.length > 0 && UI.reviewIndex >= UI.reviewQueue.length
                  ? "太棒了！本轮神经强化已完成"
                  : allActiveItems.length === 0
                    ? "还没有已点亮的主干或树叶"
                    : "今天所有到期节点都已浇过水"}
              </h3>
              <p class="text-xs sm:text-sm text-[var(--lt-muted)] max-w-md mx-auto">
                ${allActiveItems.length === 0
                  ? "先去「语言树」点亮第一个主干节点，或在「语料流」中收藏你遇到的高频语块。"
                  : "FSRS 算法会按每个主干和树叶的遗忘曲线自动安排下次复习；你也可以点击下方按钮提前加练。"}
              </p>
              <div class="pt-2 flex items-center justify-center gap-2 flex-wrap">
                ${allActiveItems.length > 0 ? `
                  <button id="btn-practice-all" class="lt-btn-primary px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer">
                    提前加练全部已点亮项（${allActiveItems.length}）
                  </button>
                ` : `
                  <button data-goto-tab="tree" class="lt-btn-primary px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer">
                    前往语言树点亮主干 →
                  </button>
                `}
              </div>
            </div>
          `}

          <!-- User Leaf Bank Section -->
          <div class="lt-card rounded-2xl p-4 sm:p-5 space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-bold text-[var(--lt-ink)]">🍃 我的个人树叶库（${(ls.leaves || []).length}）</h3>
              <span class="text-xs text-[var(--lt-muted)]">在语料流中点按词块即可嫁接</span>
            </div>
            ${(ls.leaves || []).length === 0 ? `
              <p class="text-xs text-[var(--lt-subtle)] py-2">暂无收藏的树叶。建议在精读真实语料时，把卡壳的动词搭配或惯用语块直接收藏到这里。</p>
            ` : `
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                ${ls.leaves.map(l => {
                  const host = pack.nodes.find(n => n.id === l.attachedNodeId);
                  return `
                    <div class="p-3 rounded-xl bg-[var(--lt-surface-tint)] border border-[var(--lt-border)] flex items-start justify-between gap-2">
                      <div class="min-w-0">
                        <div class="text-sm font-bold text-[var(--lt-ink)]">${esc(l.chunkText)}</div>
                        <div class="text-xs text-[var(--lt-muted)] mt-0.5">${esc(l.meaning)}</div>
                        <div class="text-xs text-[var(--lt-forest)] mt-1">挂靠主干：${esc(host ? host.title : "通用")}</div>
                      </div>
                      <div class="flex items-center gap-1 shrink-0">
                        <button data-speak-text="${esc(l.chunkText)}" class="w-7 h-7 rounded-lg bg-[var(--lt-surface)] border border-[var(--lt-border)] text-[var(--lt-forest)] flex items-center justify-center cursor-pointer text-xs">▶</button>
                        <button data-delete-leaf="${l.id}" class="w-7 h-7 rounded-lg bg-[var(--lt-surface)] border border-[var(--lt-border)] text-[var(--lt-muted)] hover:text-[var(--lt-rose)] flex items-center justify-center cursor-pointer text-xs" title="移除">✕</button>
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            `}
          </div>
        </div>
      `;
    }

    function renderActiveReviewCard(cur) {
      const pack = getPack();
      const intervals = FSRS.previewIntervals(cur.fsrs);
      const progressPct = Math.round(((UI.reviewIndex) / UI.reviewQueue.length) * 100);
      const s = cur.sentence;

      const drillBadgeMap = {
        cloze: "Stage 2 · 语境挖空",
        assemble: "Stage 3 · 语块拼装",
        listen: "Stage 1 · 盲听辨义",
        recall: "Stage 4 · 主动回想"
      };

      let bodyHtml = "";

      // --- DRILL A: CLOZE ---
      if (UI.reviewDrillType === "cloze" && s && s.clozeIndex !== undefined && s.distractors) {
        const targetTok = s.tokens[s.clozeIndex];
        const sentencePreview = s.tokens.map((t, i) => {
          if (i === s.clozeIndex) {
            if (UI.reviewAnswered) {
              return `<span class="px-2 py-0.5 mx-1 rounded-lg bg-[var(--lt-leaf-soft)] text-[var(--lt-forest)] font-bold border border-[var(--lt-forest)]">${esc(t.surface)}</span>`;
            }
            return `<span class="px-3 py-0.5 mx-1 rounded-lg bg-[var(--lt-wood-soft)] text-[var(--lt-wood)] font-bold border border-dashed border-[var(--lt-wood)]">＿＿＿</span>`;
          }
          return renderRubyText(t.surface, t.reading, pack.profile.defaultRubyVisible);
        }).join(pack.profile.hasWordSpaces ? " " : "");

        bodyHtml = `
          <div class="space-y-4">
            <div class="text-xs text-[var(--lt-muted)]">根据中文语境，填入最自然的目标语块/助词：</div>
            <div class="p-4 rounded-xl bg-[var(--lt-surface-tint)] border border-[var(--lt-border)] space-y-2">
              <div class="lt-jp text-lg sm:text-xl font-semibold text-[var(--lt-ink)]">${sentencePreview}</div>
              <div class="text-sm text-[var(--lt-muted)]">${esc(s.translation)}</div>
            </div>
            <div class="grid grid-cols-2 gap-2.5">
              ${s.distractors.map(opt => {
                const isAns = opt === targetTok.surface;
                let cls = "bg-[var(--lt-surface)] border-[var(--lt-border-strong)] hover:border-[var(--lt-forest)] text-[var(--lt-ink)]";
                if (UI.reviewAnswered) {
                  if (isAns) cls = "bg-[var(--lt-forest)] text-white border-[var(--lt-forest)]";
                  else if (UI.reviewClozePicked === opt) cls = "bg-[var(--lt-rose-soft)] text-[var(--lt-rose)] border-[var(--lt-rose)]";
                }
                return `
                  <button data-cloze-pick="${esc(opt)}" data-cloze-ans="${esc(targetTok.surface)}" ${UI.reviewAnswered ? "disabled" : ""} class="p-3 rounded-xl border text-sm font-semibold cursor-pointer transition ${cls}">
                    ${esc(opt)}
                  </button>
                `;
              }).join("")}
            </div>
            ${UI.reviewAnswered ? `
              <div class="p-3 rounded-xl bg-[var(--lt-leaf-soft)]/50 border border-[var(--lt-forest)]/20 text-xs text-[var(--lt-ink)] flex items-center justify-between gap-2">
                <div>
                  <strong>解析：</strong>${esc(targetTok.surface)} — ${esc(targetTok.meaning)}
                  ${targetTok.morphologyChain ? `（${esc(targetTok.morphologyChain.join(" → "))}）` : ""}
                </div>
                <button data-speak-text="${esc(s.text)}" class="px-2.5 py-1 rounded-lg bg-[var(--lt-forest)] text-white font-semibold shrink-0 cursor-pointer">▶ 听整句</button>
              </div>
            ` : ""}
          </div>
        `;
      }
      // --- DRILL B: SOV TILE ASSEMBLY ---
      else if (UI.reviewDrillType === "assemble" && s && cur.assemblePool) {
        const pickedIndices = new Set(UI.reviewAssembled.map(x => x.idx));
        const assembledStr = UI.reviewAssembled.map(x => x.surface).join(pack.profile.hasWordSpaces ? " " : "");
        const expectedStr = cur.assembleExpected.join(pack.profile.hasWordSpaces ? " " : "");
        const isCorrect = UI.reviewAnswered && assembledStr === expectedStr;

        bodyHtml = `
          <div class="space-y-4">
            <div class="text-xs text-[var(--lt-muted)]">按目标语言语序，依次点选下方语块拼装出完整句子：</div>
            <div class="p-4 rounded-xl bg-[var(--lt-wood-soft)]/55 border border-[var(--lt-wood)]/20">
              <div class="text-sm sm:text-base font-bold text-[var(--lt-ink)]">${esc(s.translation)}</div>
              ${s.literalGloss ? `<div class="text-xs text-[var(--lt-wood)] mt-1">语序提示：${esc(s.literalGloss)}</div>` : ""}
            </div>

            <!-- Answer Drop Zone -->
            <div class="min-h-[64px] p-3 rounded-xl bg-[var(--lt-surface-tint)] border-2 border-dashed ${UI.reviewAnswered ? (isCorrect ? "border-[var(--lt-forest)] bg-[var(--lt-leaf-soft)]/30" : "border-[var(--lt-rose)] bg-[var(--lt-rose-soft)]/30") : "border-[var(--lt-border-strong)]"} flex flex-wrap items-center gap-1.5">
              ${UI.reviewAssembled.length === 0
                ? `<span class="text-xs text-[var(--lt-subtle)]">点击下方语块放入此处…</span>`
                : UI.reviewAssembled.map((t, pos) => `
                    <button data-assemble-remove="${pos}" ${UI.reviewAnswered ? "disabled" : ""} class="px-3 py-1.5 rounded-lg bg-[var(--lt-surface)] border border-[var(--lt-forest)] text-sm font-semibold text-[var(--lt-ink)] cursor-pointer shadow-xs">
                      ${esc(t.surface)}
                    </button>
                  `).join("")}
            </div>

            <!-- Shuffled Pool -->
            <div class="flex flex-wrap gap-2">
              ${cur.assemblePool.map(t => {
                const used = pickedIndices.has(t.idx);
                return `
                  <button data-assemble-add="${t.idx}" ${used || UI.reviewAnswered ? "disabled" : ""} class="px-3 py-1.5 rounded-lg border text-sm font-medium transition cursor-pointer ${used ? "opacity-30 bg-[var(--lt-bg-warm)] border-[var(--lt-border)]" : "bg-[var(--lt-surface)] border-[var(--lt-border-strong)] hover:border-[var(--lt-forest)] text-[var(--lt-ink)]"}">
                    ${esc(t.surface)}
                  </button>
                `;
              }).join("")}
            </div>

            ${!UI.reviewAnswered ? `
              <div class="flex items-center justify-between pt-1">
                <button id="btn-assemble-clear" class="text-xs text-[var(--lt-muted)] hover:text-[var(--lt-ink)] cursor-pointer">清空重排</button>
                <button id="btn-assemble-check" class="lt-btn-primary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer">核对语序</button>
              </div>
            ` : `
              <div class="p-3 rounded-xl ${isCorrect ? "bg-[var(--lt-leaf-soft)] text-[var(--lt-forest)]" : "bg-[var(--lt-rose-soft)] text-[var(--lt-rose)]"} text-xs space-y-1">
                <div class="font-bold">${isCorrect ? "✓ 语序完全正确！" : "语序还有一点偏差，对比参考句："}</div>
                <div class="text-sm font-semibold text-[var(--lt-ink)]">${esc(s.text)}</div>
                <button data-speak-text="${esc(s.text)}" class="mt-1 px-2.5 py-1 rounded-lg bg-[var(--lt-forest)] text-white font-semibold cursor-pointer">▶ 跟读整句</button>
              </div>
            `}
          </div>
        `;
      }
      // --- DRILL C: LISTEN OR RECALL (Supports both Nodes & Leaves) ---
      else {
        const promptAudio = cur.kind === "leaf" ? cur.leaf.chunkText : (s ? s.text : cur.node.coreChunks[0].text);
        const promptTitle = cur.kind === "leaf" ? cur.leaf.chunkText : (s ? s.text : cur.node.coreChunks[0].text);
        const promptMeaning = cur.kind === "leaf" ? cur.leaf.meaning : (s ? s.translation : cur.node.coreChunks[0].meaning);
        const isListen = UI.reviewDrillType === "listen";

        bodyHtml = `
          <div class="space-y-4">
            <div class="p-5 rounded-xl bg-[var(--lt-surface-tint)] border border-[var(--lt-border)] text-center space-y-3">
              ${isListen ? `
                <div class="text-xs text-[var(--lt-muted)]">先听声音，在脑海中直接映射出画面与句意（无需先看字）</div>
                <button data-speak-text="${esc(promptAudio)}" class="lt-btn-primary px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer inline-flex items-center gap-2">
                  <span>▶ 播放语音</span>
                </button>
              ` : `
                <div class="text-xs text-[var(--lt-muted)]">${cur.kind === "leaf" ? "回想这个语块的目标语表达并开口读出" : "结合核心公式，试着在心里说出或大声读出目标表达"}</div>
                <div class="text-base sm:text-lg font-bold text-[var(--lt-ink)]">${esc(promptMeaning)}</div>
                ${cur.kind === "node" ? `<div class="text-xs text-[var(--lt-wood)] bg-[var(--lt-wood-soft)] px-3 py-1 rounded-full inline-block">${esc(cur.node.shortFormula)}</div>` : ""}
              `}

              ${UI.reviewRevealed ? `
                <div class="pt-3 border-t border-[var(--lt-border)] space-y-1.5 lt-fade-in">
                  <div class="lt-jp text-lg sm:text-xl font-bold text-[var(--lt-ink)]">${esc(promptTitle)}</div>
                  <div class="text-sm text-[var(--lt-muted)]">${esc(promptMeaning)}</div>
                  ${cur.kind === "leaf" && s ? `<div class="text-xs text-[var(--lt-subtle)] mt-1">原句语境：${esc(s.text)}</div>` : ""}
                  <div class="pt-1">
                    <button data-speak-text="${esc(promptAudio)}" class="text-xs px-3 py-1 rounded-lg bg-[var(--lt-leaf-soft)] text-[var(--lt-forest)] font-semibold cursor-pointer">▶ 再听一遍</button>
                  </div>
                </div>
              ` : `
                <div class="pt-2">
                  <button id="btn-reveal-recall" class="px-4 py-2 rounded-xl border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] hover:border-[var(--lt-forest)] text-xs sm:text-sm font-semibold text-[var(--lt-ink)] cursor-pointer">
                    揭晓答案并自评
                  </button>
                </div>
              `}
            </div>
          </div>
        `;
      }

      const showRating = UI.reviewAnswered || UI.reviewRevealed;

      return `
        <div class="lt-card rounded-2xl p-4 sm:p-6 space-y-4">
          <!-- Progress Bar -->
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="px-2 py-0.5 rounded-md bg-[var(--lt-leaf-soft)] text-[var(--lt-forest)] font-semibold">
                  ${cur.kind === "node" ? `🌳 主干：${esc(cur.node.title)}` : `🍃 树叶语块`}
                </span>
                <span class="px-2 py-0.5 rounded-md bg-[var(--lt-bg-warm)] text-[var(--lt-muted)] font-medium">${drillBadgeMap[UI.reviewDrillType]}</span>
                ${cur.kind === "node" ? `<span class="text-[var(--lt-wood)] font-medium">动态换句验证</span>` : ""}
              </div>
              <span class="font-mono text-[var(--lt-muted)]">${UI.reviewIndex + 1} / ${UI.reviewQueue.length}</span>
            </div>
            <div class="w-full h-1.5 rounded-full bg-[var(--lt-bg-warm)] overflow-hidden">
              <div class="h-full bg-[var(--lt-forest)] transition-all" style="width:${progressPct}%"></div>
            </div>
          </div>

          ${bodyHtml}

          <!-- FSRS 4-Button Rating Bar -->
          ${showRating ? `
            <div class="pt-3 border-t border-[var(--lt-border)] space-y-2 lt-fade-in">
              <div class="text-xs text-center text-[var(--lt-muted)]">根据大脑提取的顺畅程度评分，FSRS 将为你动态计算下次复习间隔：</div>
              <div class="grid grid-cols-4 gap-2">
                <button data-fsrs-rate="1" class="p-2.5 rounded-xl border border-[var(--lt-rose)]/30 bg-[var(--lt-rose-soft)] text-[var(--lt-rose)] hover:bg-[var(--lt-rose)] hover:text-white transition cursor-pointer">
                  <div class="text-xs sm:text-sm font-bold">生疏</div>
                  <div class="text-xs opacity-80 mt-0.5">${FSRS.formatInterval(intervals[1])}</div>
                </button>
                <button data-fsrs-rate="2" class="p-2.5 rounded-xl border border-[var(--lt-amber)]/30 bg-[var(--lt-amber-soft)] text-[var(--lt-amber)] hover:bg-[var(--lt-amber)] hover:text-white transition cursor-pointer">
                  <div class="text-xs sm:text-sm font-bold">吃力</div>
                  <div class="text-xs opacity-80 mt-0.5">${FSRS.formatInterval(intervals[2])}</div>
                </button>
                <button data-fsrs-rate="3" class="p-2.5 rounded-xl border border-[var(--lt-forest)]/30 bg-[var(--lt-leaf-soft)] text-[var(--lt-forest)] hover:bg-[var(--lt-forest)] hover:text-white transition cursor-pointer">
                  <div class="text-xs sm:text-sm font-bold">顺畅</div>
                  <div class="text-xs opacity-80 mt-0.5">${FSRS.formatInterval(intervals[3])}</div>
                </button>
                <button data-fsrs-rate="4" class="p-2.5 rounded-xl border border-[var(--lt-indigo)]/30 bg-[var(--lt-indigo-soft)] text-[var(--lt-indigo)] hover:bg-[var(--lt-indigo)] hover:text-white transition cursor-pointer">
                  <div class="text-xs sm:text-sm font-bold">秒答</div>
                  <div class="text-xs opacity-80 mt-0.5">${FSRS.formatInterval(intervals[4])}</div>
                </button>
              </div>
            </div>
          ` : ""}
        </div>
      `;
    }

    // =========================================================================
    // 10. TAB 4: EXTERNAL AGENT CORPUS IMPORT CENTER + MICRO-ROLEPLAY
    // =========================================================================
    function commitAgentImport() {
      const preview = UI.importPreview;
      if (!preview || !preview.items.length) return;
      const ls = getLangState();
      const titleInput = document.getElementById("import-pack-title");
      const artistInput = document.getElementById("import-song-artist");
      const urlInput = document.getElementById("import-song-url");
      const finalTitle = (titleInput && titleInput.value.trim()) || preview.packTitle;
      const finalArtist = artistInput ? artistInput.value.trim() : (preview.artist || "");
      const finalUrl = urlInput ? window.LingoTreeImport.sanitizeHttpUrl(urlInput.value) : (preview.sourceUrl || "");

      const finalItems = preview.items.map(it => ({ ...it, packTitle: finalTitle }));
      ls.customCorpus = [...finalItems, ...(ls.customCorpus || [])];
      ls.importedPacks = [
        {
          id: preview.packId,
          packType: preview.packType || "general",
          title: finalTitle,
          songTitle: preview.songTitle || finalTitle,
          artist: finalArtist,
          sourceUrl: finalUrl,
          count: finalItems.length,
          matchedNodeIds: preview.matchedNodeIds,
          createdAt: new Date().toISOString()
        },
        ...(ls.importedPacks || [])
      ];

      let graftedCount = 0;
      if (UI.importAlsoGraft && preview.focusLeaves.length > 0) {
        const existingLeaves = new Set((ls.leaves || []).map(l => l.chunkText));
        preview.focusLeaves.forEach((fl) => {
          if (!existingLeaves.has(fl.chunkText)) {
            existingLeaves.add(fl.chunkText);
            ls.leaves.unshift({
              id: "leaf-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
              langId: STATE.activeLang,
              attachedNodeId: fl.attachedNodeId,
              chunkText: fl.chunkText,
              reading: fl.reading,
              meaning: fl.meaning,
              sourceCorpusId: fl.sourceCorpusId,
              fsrs: FSRS.createInitialState()
            });
            graftedCount += 1;
          }
        });
      }

      const importedPackId = preview.packId;
      UI.importPreview = null;
      UI.importRawText = "";
      UI.importError = "";
      UI.corpusPackFilter = importedPackId;
      STATE.activeTab = "corpus";
      saveState();
      showToast(`成功导入「${finalTitle}」（${finalItems.length} 条语料${graftedCount > 0 ? ` + ${graftedCount} 片树叶` : ""}）！`, "success");
      render();
    }

    function exportImportedPack(packId) {
      const ls = getLangState();
      const meta = (ls.importedPacks || []).find(p => p.id === packId);
      const items = (ls.customCorpus || []).filter(c => c.packId === packId);
      if (!meta || items.length === 0) return;
      const payload = {
        format: "lingotree-corpus-v1",
        packType: meta.packType || "general",
        langId: STATE.activeLang,
        packTitle: meta.title,
        ...(meta.packType === "lyrics" ? { songTitle: meta.songTitle || meta.title, artist: meta.artist || "", sourceUrl: meta.sourceUrl || "" } : {}),
        topicTag: meta.packType === "lyrics" ? "lyrics" : "imported",
        items: items.map(it => ({
          targetNodeId: it.targetNodeId,
          level: it.level,
          translation: it.translation,
          literalGloss: it.literalGloss,
          ...(it.clozeIndex !== undefined && it.tokens[it.clozeIndex] ? { clozeSurface: it.tokens[it.clozeIndex].surface, distractors: it.distractors } : {}),
          tokens: it.tokens
        }))
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `lingotree-pack-${packId}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("已导出专题语料包 JSON，可分享给朋友直接导入", "success");
    }

    function deleteImportedPack(packId) {
      const ls = getLangState();
      ls.importedPacks = (ls.importedPacks || []).filter(p => p.id !== packId);
      ls.customCorpus = (ls.customCorpus || []).filter(c => c.packId !== packId);
      if (UI.corpusPackFilter === packId) UI.corpusPackFilter = null;
      saveState();
      showToast("已删除该导入语料包", "info");
      render();
    }

    function renderStudioTab() {
      const pack = getPack();
      const ls = getLangState();
      const focusNodeId = UI.studioTargetNode || "auto";
      const promptMode = STATE.activeLang === "ja" ? (UI.importPromptMode || "lyrics") : "general";
      const agentPrompt = window.LingoTreeImport.buildExternalAgentPrompt(pack, ls, focusNodeId, promptMode);
      const importedPacks = ls.importedPacks || [];

      const activeRp = (pack.roleplays || []).find(r => r.id === UI.roleplayId) || (pack.roleplays || [])[0];
      if (activeRp && UI.roleplayId !== activeRp.id) {
        UI.roleplayId = activeRp.id;
        UI.roleplayStep = 0;
        UI.roleplayHistory = [{ role: "ai", text: activeRp.turns[0].aiText, reading: activeRp.turns[0].aiReading, zh: activeRp.turns[0].aiZh }];
      }
      const currentTurn = activeRp ? activeRp.turns[Math.min(UI.roleplayStep, activeRp.turns.length - 1)] : null;

      return `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 lt-fade-in">
          <!-- Left: External Agent Corpus Import Center -->
          <section class="lg:col-span-7 space-y-4">
            <div class="lt-card rounded-2xl p-4 sm:p-5 space-y-4">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <h2 class="text-base font-bold text-[var(--lt-ink)]">📥 外部 Agent 语料包导入中心</h2>
                  <p class="text-xs text-[var(--lt-muted)] mt-0.5 leading-relaxed">
                    零 API Key 依赖：把你想学的动漫台词、新闻、播客或兴趣主题交给任意外部 Agent（ChatGPT / Claude / Gemini / Antigravity）按协议拆解，再把结果粘贴或上传到此处，直接接入听读与 FSRS 神经强化。
                  </p>
                </div>
                <span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-[var(--lt-leaf-soft)] text-[var(--lt-forest)] shrink-0">协议 v1</span>
              </div>

              <!-- Step 1: Copy Agent Prompt -->
              <div class="p-3.5 rounded-xl bg-[var(--lt-surface-tint)] border border-[var(--lt-border)] space-y-2.5">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <span class="text-xs font-bold text-[var(--lt-forest)]">第一步 · 选择场景并复制外部 Agent 拆解 Prompt</span>
                  <span class="text-xs text-[var(--lt-subtle)]">已嵌入 ${pack.nodes.length} 个${esc(pack.name)}节点 ID</span>
                </div>
                ${STATE.activeLang === "ja" ? `
                  <div class="inline-flex rounded-xl bg-[var(--lt-bg-warm)] p-1 border border-[var(--lt-border)] gap-1">
                    <button data-import-mode="lyrics" class="px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition ${promptMode === "lyrics" ? "bg-[var(--lt-forest)] text-white shadow-xs" : "text-[var(--lt-muted)] hover:text-[var(--lt-ink)]"}">
                      🎵 日语歌词精学模式
                    </button>
                    <button data-import-mode="general" class="px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition ${promptMode === "general" ? "bg-[var(--lt-forest)] text-white shadow-xs" : "text-[var(--lt-muted)] hover:text-[var(--lt-ink)]"}">
                      📄 通用文章 / 台词 / 新闻
                    </button>
                  </div>
                ` : ""}
                <div class="flex flex-col sm:flex-row gap-2">
                  <select id="studio-node-select" class="flex-1 text-xs rounded-xl border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] px-2.5 py-2">
                    <option value="auto" ${focusNodeId === "auto" ? "selected" : ""}>自动匹配最相关的语言树主干（推荐）</option>
                    ${pack.nodes.map(n => `
                      <option value="${n.id}" ${n.id === focusNodeId ? "selected" : ""}>指定聚焦：[${n.level}] ${esc(n.title)}</option>
                    `).join("")}
                  </select>
                  <button id="btn-copy-prompt" class="lt-btn-primary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer shrink-0">
                    📋 复制 Agent Prompt
                  </button>
                </div>
                <details class="text-xs">
                  <summary class="text-[var(--lt-muted)] cursor-pointer select-none hover:text-[var(--lt-ink)]">展开查看完整 Prompt 与 JSON Schema 规范</summary>
                  <pre class="mt-2 p-2.5 rounded-lg bg-[var(--lt-bg-warm)] text-[var(--lt-ink)] whitespace-pre-wrap font-mono text-xs max-h-56 overflow-y-auto lt-scroll">${esc(agentPrompt)}</pre>
                </details>
              </div>

              <!-- Step 2: Paste or Upload Agent Output -->
              <div class="space-y-2.5">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <label for="agent-import-input" class="text-xs font-bold text-[var(--lt-ink)]">第二步 · 粘贴外部 Agent 回复（自动提取 JSON）或上传 .json</label>
                  <button id="btn-fill-sample-import" class="text-xs font-semibold text-[var(--lt-wood)] hover:underline cursor-pointer">
                    ${promptMode === "lyrics" ? "🎵 填入歌词示例包试跑" : "✨ 填入文章示例包试跑"}
                  </button>
                </div>
                <textarea
                  id="agent-import-input"
                  rows="6"
                  placeholder="可直接整段粘贴外部 Agent 返回的 Markdown 或 JSON（系统会自动识别并剥离代码块标记），校验后导入…"
                  class="w-full text-xs font-mono rounded-xl border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] p-3 focus:outline-none focus:ring-2 focus:ring-[var(--lt-forest)]/30 lt-scroll"
                >${esc(UI.importRawText)}</textarea>

                <div class="flex flex-wrap items-center gap-2">
                  <button id="btn-parse-import" class="lt-btn-primary px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer">
                    🔍 校验并预览导入
                  </button>
                  <label class="px-3.5 py-2 rounded-xl border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] hover:bg-[var(--lt-bg-warm)] text-xs font-semibold text-[var(--lt-ink)] cursor-pointer">
                    📂 上传 .json 文件
                    <input id="input-import-pack-file" type="file" accept=".json,.txt,application/json" class="hidden" />
                  </label>
                  ${UI.importRawText ? `
                    <button id="btn-clear-import" class="px-3 py-2 rounded-xl text-xs text-[var(--lt-muted)] hover:text-[var(--lt-ink)] cursor-pointer ml-auto">清空</button>
                  ` : ""}
                </div>

                ${UI.importError ? `
                  <div class="p-3 rounded-xl bg-[var(--lt-rose-soft)] border border-[var(--lt-rose)]/30 text-xs text-[var(--lt-rose)] font-medium">
                    ⚠️ ${esc(UI.importError)}
                  </div>
                ` : ""}
              </div>

              <!-- Step 3: Live Validation Preview Card -->
              ${UI.importPreview ? `
                <div class="p-4 rounded-2xl bg-[var(--lt-leaf-soft)]/50 border border-[var(--lt-forest)]/30 space-y-3 lt-fade-in">
                  <div class="flex items-center justify-between gap-2 flex-wrap">
                    <span class="text-xs font-bold text-[var(--lt-forest)]">✓ 校验通过！准备导入 ${UI.importPreview.items.length} 条语料</span>
                    <span class="text-xs text-[var(--lt-muted)]">含 ${UI.importPreview.clozeReadyCount} 道挖空题${UI.importPreview.duplicateSkipped > 0 ? ` · 已跳过 ${UI.importPreview.duplicateSkipped} 条重复` : ""}</span>
                  </div>
                  ${UI.importPreview.langWarning ? `<div class="text-xs text-[var(--lt-amber)] font-medium">${esc(UI.importPreview.langWarning)}</div>` : ""}

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div class="${UI.importPreview.packType === "lyrics" ? "" : "sm:col-span-2"}">
                      <label class="block text-xs font-semibold text-[var(--lt-muted)] mb-1">${UI.importPreview.packType === "lyrics" ? "🎵 歌名 / 专题包名称" : "专题包名称（可修改）"}</label>
                      <input id="import-pack-title" type="text" value="${esc(UI.importPreview.packTitle)}" class="w-full text-xs sm:text-sm font-semibold rounded-xl border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] px-3 py-1.5" />
                    </div>
                    ${UI.importPreview.packType === "lyrics" ? `
                      <div>
                        <label class="block text-xs font-semibold text-[var(--lt-muted)] mb-1">歌手（可选）</label>
                        <input id="import-song-artist" type="text" value="${esc(UI.importPreview.artist || "")}" placeholder="如：YOASOBI / 米津玄師" class="w-full text-xs sm:text-sm rounded-xl border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] px-3 py-1.5" />
                      </div>
                      <div class="sm:col-span-2">
                        <label class="block text-xs font-semibold text-[var(--lt-muted)] mb-1">原曲播放链接（可选：Spotify / Apple Music / B站 / YouTube）</label>
                        <input id="import-song-url" type="url" value="${esc(UI.importPreview.sourceUrl || "")}" placeholder="https://..." class="w-full text-xs rounded-xl border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] px-3 py-1.5" />
                      </div>
                    ` : ""}
                  </div>

                  <div class="flex items-center gap-1.5 flex-wrap text-xs">
                    <span class="text-[var(--lt-muted)] font-medium">命中主干：</span>
                    ${UI.importPreview.matchedNodeIds.map(nid => {
                      const n = pack.nodes.find(x => x.id === nid);
                      return n ? `<span class="px-2 py-0.5 rounded-full bg-[var(--lt-surface)] border border-[var(--lt-forest)]/25 text-[var(--lt-forest)] font-medium">🌳 ${esc(n.title)}</span>` : "";
                    }).join("")}
                  </div>

                  <div class="space-y-1.5">
                    ${UI.importPreview.items.slice(0, 2).map(it => `
                      <div class="p-2.5 rounded-xl bg-[var(--lt-surface)] border border-[var(--lt-border)] text-xs space-y-0.5">
                        <div class="lt-jp font-bold text-[var(--lt-ink)]" style="line-height:1.8;">
                          ${it.tokens.map(t => renderRubyText(t.surface, t.reading, pack.profile.defaultRubyVisible)).join(pack.profile.hasWordSpaces ? " " : "")}
                        </div>
                        <div class="text-[var(--lt-muted)]">${esc(it.translation)}</div>
                      </div>
                    `).join("")}
                    ${UI.importPreview.items.length > 2 ? `<div class="text-xs text-[var(--lt-muted)] text-center">…以及其余 ${UI.importPreview.items.length - 2} 条语料</div>` : ""}
                  </div>

                  ${UI.importPreview.focusLeaves.length > 0 ? `
                    <label class="flex items-center gap-2 text-xs text-[var(--lt-ink)] cursor-pointer select-none">
                      <input id="chk-import-graft" type="checkbox" ${UI.importAlsoGraft ? "checked" : ""} class="rounded accent-[var(--lt-forest)]" />
                      <span>同时将标注的 <strong>${UI.importPreview.focusLeaves.length}</strong> 个重点语块一键嫁接为个人树叶（进 FSRS 复习）</span>
                    </label>
                  ` : ""}

                  <div class="flex items-center gap-2 pt-1">
                    <button id="btn-commit-import" class="lt-btn-primary flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold cursor-pointer">
                      ✅ 确认导入到我的语料流
                    </button>
                    <button id="btn-cancel-import-preview" class="px-3.5 py-2.5 rounded-xl border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] text-xs font-medium text-[var(--lt-muted)] cursor-pointer">
                      取消
                    </button>
                  </div>
                </div>
              ` : ""}
            </div>

            <!-- Imported Topic Packs Manager -->
            <div class="lt-card rounded-2xl p-4 sm:p-5 space-y-3">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <h3 class="text-sm font-bold text-[var(--lt-ink)]">📦 我的已导入专题语料包（${importedPacks.length}）</h3>
                <span class="text-xs text-[var(--lt-muted)]">全部自动参与对应主干的 FSRS 动态换句复习</span>
              </div>
              ${importedPacks.length === 0 ? `
                <p class="text-xs text-[var(--lt-subtle)] py-1">还没有导入过外部专题包。点上方「✨ 填入示例包试跑」即可 3 秒体验完整导入闭环。</p>
              ` : `
                <div class="space-y-2">
                  ${importedPacks.map(ip => `
                    <div class="p-3 rounded-xl bg-[var(--lt-surface-tint)] border border-[var(--lt-border)] flex flex-wrap items-center justify-between gap-2">
                      <div class="min-w-0">
                        <div class="text-sm font-bold text-[var(--lt-ink)] truncate">${ip.packType === "lyrics" ? "🎵 " : "📦 "}${esc(ip.title)}${ip.artist ? ` <span class="text-xs font-normal text-[var(--lt-muted)]">— ${esc(ip.artist)}</span>` : ""}</div>
                        <div class="text-xs text-[var(--lt-muted)] mt-0.5">${ip.count} 条语料 · 关联 ${(ip.matchedNodeIds || []).length} 个树主干</div>
                      </div>
                      <div class="flex items-center gap-1.5 shrink-0">
                        <button data-open-imported-pack="${ip.id}" class="px-2.5 py-1 rounded-lg bg-[var(--lt-leaf-soft)] text-[var(--lt-forest)] hover:bg-[var(--lt-forest)] hover:text-white text-xs font-semibold transition cursor-pointer">去精读 →</button>
                        <button data-export-imported-pack="${ip.id}" class="px-2.5 py-1 rounded-lg bg-[var(--lt-surface)] border border-[var(--lt-border-strong)] text-xs text-[var(--lt-muted)] hover:text-[var(--lt-ink)] cursor-pointer">导出</button>
                        <button data-delete-imported-pack="${ip.id}" class="px-2 py-1 rounded-lg bg-[var(--lt-surface)] border border-[var(--lt-border-strong)] text-xs text-[var(--lt-rose)] cursor-pointer" title="删除">✕</button>
                      </div>
                    </div>
                  `).join("")}
                </div>
              `}
            </div>
          </section>

          <!-- Right: Targeted Micro-Roleplay -->
          <section class="lg:col-span-5">
            <div class="lt-card rounded-2xl p-4 sm:p-5 space-y-4">
              <div>
                <h2 class="text-base font-bold text-[var(--lt-ink)]">💬 节点靶向微对话（带地道重塑）</h2>
                <p class="text-xs text-[var(--lt-muted)] mt-0.5">在情景对话里主动提取刚学的主干句型，获得母语级语块重塑建议。</p>
              </div>

              <div class="flex flex-wrap gap-1.5">
                ${(pack.roleplays || []).map(rp => `
                  <button data-select-rp="${rp.id}" class="px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition ${activeRp && activeRp.id === rp.id ? "bg-[var(--lt-wood)] text-white" : "bg-[var(--lt-bg-warm)] text-[var(--lt-muted)] hover:text-[var(--lt-ink)]"}">
                    [${rp.level}] ${esc(rp.title)}
                  </button>
                `).join("")}
              </div>

              ${activeRp ? `
                <div class="p-3 rounded-xl bg-[var(--lt-wood-soft)]/55 border border-[var(--lt-wood)]/15 text-xs text-[var(--lt-wood)]">
                  <strong>场景：</strong>${esc(activeRp.scene)}
                </div>

                <div class="space-y-3 max-h-[380px] overflow-y-auto lt-scroll pr-1">
                  ${UI.roleplayHistory.map(msg => {
                    if (msg.role === "ai") {
                      return `
                        <div class="flex items-start gap-2.5">
                          <div class="w-8 h-8 rounded-full bg-[var(--lt-forest)] text-white text-xs font-bold flex items-center justify-center shrink-0">师</div>
                          <div class="flex-1 p-3 rounded-2xl rounded-tl-sm bg-[var(--lt-surface-tint)] border border-[var(--lt-border)] space-y-1">
                            <div class="flex items-center justify-between gap-2">
                              <div class="text-sm font-semibold text-[var(--lt-ink)] lt-jp" style="line-height:1.7;">${esc(msg.text)}</div>
                              <button data-speak-text="${esc(msg.text)}" class="w-7 h-7 rounded-lg bg-[var(--lt-surface)] border border-[var(--lt-border)] text-[var(--lt-forest)] flex items-center justify-center shrink-0 cursor-pointer text-xs">▶</button>
                            </div>
                            <div class="text-xs text-[var(--lt-muted)]">${esc(msg.zh)}</div>
                          </div>
                        </div>
                      `;
                    }
                    if (msg.role === "user") {
                      return `
                        <div class="flex justify-end">
                          <div class="max-w-[85%] p-3 rounded-2xl rounded-tr-sm bg-[var(--lt-forest)] text-white space-y-0.5">
                            <div class="text-sm font-medium">${esc(msg.text)}</div>
                            ${msg.zh ? `<div class="text-xs opacity-80">${esc(msg.zh)}</div>` : ""}
                          </div>
                        </div>
                      `;
                    }
                    return `
                      <div class="p-3 rounded-xl bg-[var(--lt-leaf-soft)]/70 border border-[var(--lt-forest)]/25 space-y-2 lt-fade-in">
                        <div class="text-xs font-bold text-[var(--lt-forest)]">✨ 地道语块重塑（Recast）</div>
                        <p class="text-xs text-[var(--lt-ink)] leading-relaxed">${esc(msg.recast)}</p>
                        ${msg.leaf ? `
                          <div class="flex items-center justify-between gap-2 pt-1">
                            <span class="text-xs font-semibold text-[var(--lt-forest)]">推荐语块：${esc(msg.leaf.chunkText)}（${esc(msg.leaf.meaning)}）</span>
                            <button
                              data-graft-chunk="${esc(msg.leaf.chunkText)}"
                              data-graft-reading="${esc(msg.leaf.reading || "")}"
                              data-graft-meaning="${esc(msg.leaf.meaning)}"
                              data-graft-node="${activeRp.targetNodeId}"
                              class="px-2.5 py-1 rounded-lg bg-[var(--lt-forest)] text-white text-xs font-semibold cursor-pointer shrink-0"
                            >
                              🍃 收为树叶
                            </button>
                          </div>
                        ` : ""}
                      </div>
                    `;
                  }).join("")}
                </div>

                <div class="pt-3 border-t border-[var(--lt-border)] space-y-2.5">
                  ${currentTurn && UI.roleplayStep < activeRp.turns.length ? `
                    <div class="text-xs font-semibold text-[var(--lt-muted)]">快捷主干回应（点选直接演练）：</div>
                    <div class="space-y-1.5">
                      ${currentTurn.suggestions.map((sg, idx) => `
                        <button data-rp-reply-idx="${idx}" class="w-full text-left p-2.5 rounded-xl border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] hover:border-[var(--lt-forest)] hover:bg-[var(--lt-leaf-soft)]/40 transition cursor-pointer">
                          <div class="text-xs sm:text-sm font-semibold text-[var(--lt-ink)]">${esc(sg.jp)}</div>
                          <div class="text-xs text-[var(--lt-muted)] mt-0.5">${esc(sg.zh)}</div>
                        </button>
                      `).join("")}
                    </div>
                  ` : `
                    <div class="flex items-center justify-between p-2.5 rounded-xl bg-[var(--lt-bg-warm)] text-xs">
                      <span class="font-medium text-[var(--lt-ink)]">本段情景演练已完成！</span>
                      <button id="btn-rp-reset" class="font-semibold text-[var(--lt-forest)] hover:underline cursor-pointer">再练一遍 ↻</button>
                    </div>
                  `}

                  <form id="rp-free-form" class="flex gap-2">
                    <input id="rp-free-input" type="text" placeholder="输入你自己的句子试着回复…" class="flex-1 text-xs sm:text-sm rounded-xl border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--lt-forest)]/30" />
                    <button type="submit" class="lt-btn-primary px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer">发送</button>
                  </form>
                </div>
              ` : ""}
            </div>
          </section>
        </div>
      `;
    }

    // =========================================================================
    // 11. MODALS: PLACEMENT / SKIP & LANGUAGE PACK SCHEMA + BACKUP
    // =========================================================================
    
    function renderDeepLessonHtml(node) {
      if (!node || !node.lesson) return "";
      const pack = getPack();
      const ls = getLangState();
      const prog = ls.nodeProgress[node.id] || { status: "available" };
      const lesson = node.lesson;
      const checkpoints = lesson.checkpoints || [];
      const correctCount = checkpoints.filter((cp, idx) => UI.checkpointAnswers[`${node.id}-cp-${idx}`] === cp.answer).length;

      const kanaGridHtml = lesson.kanaGrid ? `
        <section class="space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <h4 class="text-sm font-bold text-[var(--lt-ink)] flex items-center gap-1.5"><span>🔊</span><span>${esc(lesson.kanaGrid.title)}</span></h4>
            <span class="text-xs text-[var(--lt-muted)]">点击直接发声</span>
          </div>
          <div class="grid grid-cols-5 gap-1.5 sm:gap-2">
            ${lesson.kanaGrid.rows.flat().map(cell => {
              if (!cell) return `<div class="rounded-xl bg-transparent"></div>`;
              const [char, romaji] = cell;
              return `
                <button data-speak-text="${esc(char)}" class="p-2 sm:p-2.5 rounded-xl bg-[var(--lt-surface)] border border-[var(--lt-border)] hover:border-[var(--lt-forest)] hover:bg-[var(--lt-leaf-soft)] active:scale-95 transition cursor-pointer text-center">
                  <div class="text-base sm:text-lg font-bold text-[var(--lt-ink)] leading-tight">${esc(char)}</div>
                  <div class="text-xs text-[var(--lt-muted)] mt-0.5 truncate">${esc(romaji)}</div>
                </button>
              `;
            }).join("")}
          </div>
        </section>
      ` : "";

      const tablesHtml = (lesson.tables || []).map(tbl => `
        <section class="space-y-2">
          <h4 class="text-sm font-bold text-[var(--lt-ink)] flex items-center gap-1.5"><span>📊</span><span>${esc(tbl.title)}</span></h4>
          <div class="overflow-x-auto lt-scroll rounded-xl border border-[var(--lt-border)] bg-[var(--lt-surface)]">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr class="bg-[var(--lt-bg-warm)]/75 border-b border-[var(--lt-border)]">
                  ${tbl.headers.map(h => `<th class="px-3 py-2 font-bold text-[var(--lt-wood)] whitespace-nowrap">${esc(h)}</th>`).join("")}
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--lt-border)]">
                ${tbl.rows.map(row => `
                  <tr class="hover:bg-[var(--lt-surface-tint)]">
                    ${row.map((cell, ci) => {
                      if (ci === tbl.speakCol) {
                        const speakTarget = String(cell).split(/[（(]/)[0].trim();
                        return `
                          <td class="px-3 py-2.5 font-semibold text-[var(--lt-ink)]">
                            <button data-speak-text="${esc(speakTarget)}" class="inline-flex items-center gap-1.5 text-left hover:text-[var(--lt-forest)] cursor-pointer group">
                              <span class="w-5 h-5 rounded-md bg-[var(--lt-leaf-soft)] text-[var(--lt-forest)] group-hover:bg-[var(--lt-forest)] group-hover:text-white inline-flex items-center justify-center text-[10px] shrink-0 transition">▶</span>
                              <span>${esc(cell)}</span>
                            </button>
                          </td>
                        `;
                      }
                      return `<td class="px-3 py-2.5 ${ci === 0 ? "font-semibold text-[var(--lt-ink)] whitespace-nowrap" : "text-[var(--lt-muted)]"}">${esc(cell)}</td>`;
                    }).join("")}
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
          ${tbl.note ? `<p class="text-xs text-[var(--lt-subtle)]">${esc(tbl.note)}</p>` : ""}
        </section>
      `).join("");

      const pitfallsHtml = (lesson.pitfalls || []).length > 0 ? `
        <section class="space-y-2.5">
          <h4 class="text-sm font-bold text-[var(--lt-ink)] flex items-center gap-1.5"><span>⚠️</span><span>高频踩坑对比（避雷指南）</span></h4>
          <div class="space-y-2.5">
            ${lesson.pitfalls.map(pf => `
              <div class="p-3.5 rounded-xl bg-[var(--lt-surface)] border border-[var(--lt-border)] space-y-2">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                  <div class="p-2.5 rounded-lg bg-[var(--lt-rose-soft)]/70 border border-[var(--lt-rose)]/20 text-[var(--lt-rose)]">
                    <span class="font-bold">❌ 常见误用：</span>${esc(pf.wrong)}
                  </div>
                  <div class="p-2.5 rounded-lg bg-[var(--lt-leaf-soft)]/75 border border-[var(--lt-forest)]/20 text-[var(--lt-forest)]">
                    <span class="font-bold">✅ 地道表达：</span>${esc(pf.right)}
                  </div>
                </div>
                <p class="text-xs text-[var(--lt-muted)] leading-relaxed"><strong>为什么：</strong>${esc(pf.why)}</p>
              </div>
            `).join("")}
          </div>
        </section>
      ` : "";

      const stepExamplesHtml = (lesson.stepExamples || []).length > 0 ? `
        <section class="space-y-2.5">
          <h4 class="text-sm font-bold text-[var(--lt-ink)] flex items-center gap-1.5"><span>🌱</span><span>阶梯实战例句（点按听读 / 收藏树叶）</span></h4>
          <div class="space-y-2">
            ${lesson.stepExamples.map(ex => `
              <div class="p-3.5 rounded-xl bg-[var(--lt-surface)] border border-[var(--lt-border)] flex items-start justify-between gap-2.5">
                <div class="min-w-0 flex-1 space-y-1">
                  <div class="lt-jp text-base font-bold text-[var(--lt-ink)]" style="line-height:1.8;">
                    ${renderRubyText(ex.jp, ex.reading, pack.profile.defaultRubyVisible)}
                  </div>
                  <div class="text-xs sm:text-sm text-[var(--lt-muted)]">${esc(ex.zh)}</div>
                  <div class="text-xs text-[var(--lt-wood)] bg-[var(--lt-wood-soft)]/60 px-2.5 py-1 rounded-lg inline-block">拆解：${esc(ex.breakdown)}</div>
                </div>
                <div class="flex flex-col gap-1.5 shrink-0">
                  <button data-speak-text="${esc(ex.jp)}" class="w-8 h-8 rounded-lg bg-[var(--lt-forest)] text-white flex items-center justify-center cursor-pointer text-xs" title="朗读例句">▶</button>
                  <button data-graft-chunk="${esc(ex.jp)}" data-graft-reading="${esc(ex.reading || "")}" data-graft-meaning="${esc(ex.zh)}" data-graft-node="${node.id}" class="w-8 h-8 rounded-lg bg-[var(--lt-leaf-soft)] text-[var(--lt-forest)] flex items-center justify-center cursor-pointer text-xs" title="收藏为个人树叶">🍃</button>
                </div>
              </div>
            `).join("")}
          </div>
        </section>
      ` : "";

      const checkpointsHtml = checkpoints.length > 0 ? `
        <section class="space-y-2.5">
          <div class="flex items-center justify-between gap-2">
            <h4 class="text-sm font-bold text-[var(--lt-ink)] flex items-center gap-1.5"><span>✅</span><span>本节点过关微测验</span></h4>
            <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full ${correctCount === checkpoints.length ? "bg-[var(--lt-forest)] text-white" : "bg-[var(--lt-bg-warm)] text-[var(--lt-muted)]"}">
              已掌握 ${correctCount} / ${checkpoints.length}
            </span>
          </div>
          <div class="space-y-3">
            ${checkpoints.map((cp, idx) => {
              const key = `${node.id}-cp-${idx}`;
              const picked = UI.checkpointAnswers[key];
              const isRight = picked === cp.answer;
              return `
                <div class="p-3.5 rounded-xl bg-[var(--lt-surface)] border border-[var(--lt-border)] space-y-2.5">
                  <div class="text-xs sm:text-sm font-bold text-[var(--lt-ink)]">${idx + 1}. ${esc(cp.q)}</div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    ${cp.options.map(opt => {
                      let cls = "bg-[var(--lt-surface-tint)] border-[var(--lt-border-strong)] text-[var(--lt-ink)] hover:border-[var(--lt-forest)]";
                      if (picked) {
                        if (opt === cp.answer) cls = "bg-[var(--lt-forest)] text-white border-[var(--lt-forest)]";
                        else if (picked === opt) cls = "bg-[var(--lt-rose-soft)] text-[var(--lt-rose)] border-[var(--lt-rose)]";
                      }
                      return `
                        <button data-cp-key="${key}" data-cp-opt="${esc(opt)}" data-cp-ans="${esc(cp.answer)}" class="text-left px-3 py-2 rounded-xl border text-xs sm:text-sm font-medium cursor-pointer transition ${cls}">
                          ${esc(opt)}
                        </button>
                      `;
                    }).join("")}
                  </div>
                  ${picked ? `
                    <div class="p-2.5 rounded-lg text-xs leading-relaxed ${isRight ? "bg-[var(--lt-leaf-soft)]/70 text-[var(--lt-forest)]" : "bg-[var(--lt-amber-soft)] text-[var(--lt-ink)]"}">
                      <strong>${isRight ? "✓ 回答正确：" : "💡 解析："}</strong>${esc(cp.explain)}
                    </div>
                  ` : ""}
                </div>
              `;
            }).join("")}
          </div>
        </section>
      ` : "";

      return `
        <div class="lt-card rounded-2xl w-full max-w-3xl max-h-[90dvh] flex flex-col overflow-hidden lt-fade-in">
          <!-- Sticky Lesson Header -->
          <div class="px-4 sm:px-6 py-3.5 border-b border-[var(--lt-border)] bg-[var(--lt-surface-tint)] flex items-center justify-between gap-3 shrink-0">
            <div class="min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="px-2 py-0.5 rounded-md text-xs font-semibold ${levelBadgeClass(node.level)}">${esc(node.level)}</span>
                <span class="text-xs font-medium text-[var(--lt-forest)]">节点深度微课</span>
              </div>
              <h3 class="text-base sm:text-lg font-bold text-[var(--lt-ink)] truncate mt-0.5">${esc(node.title)}</h3>
            </div>
            <button data-close-lesson class="px-3 py-1.5 rounded-lg bg-[var(--lt-bg-warm)] hover:bg-[var(--lt-border)] text-xs font-semibold text-[var(--lt-ink)] cursor-pointer shrink-0">关闭</button>
          </div>

          <!-- Scrollable Lesson Body -->
          <div class="flex-1 overflow-y-auto lt-scroll p-4 sm:p-6 space-y-6 bg-[var(--lt-bg)]/60">
            <!-- Summary & Formula -->
            <div class="p-4 rounded-2xl bg-[var(--lt-surface)] border border-[var(--lt-border)] space-y-2.5">
              <div class="text-xs font-bold text-[var(--lt-forest)]">本课核心目标</div>
              <p class="text-sm text-[var(--lt-ink)] leading-relaxed">${esc(lesson.summary)}</p>
              <div class="px-3 py-2 rounded-xl bg-[var(--lt-wood-soft)]/75 border border-[var(--lt-wood)]/15 text-xs sm:text-sm font-bold text-[var(--lt-wood)]">
                核心公式：${esc(node.shortFormula)}
              </div>
            </div>

            <!-- Key Points Breakdown -->
            <section class="space-y-2.5">
              <h4 class="text-sm font-bold text-[var(--lt-ink)] flex items-center gap-1.5"><span>🧭</span><span>底层原理拆解</span></h4>
              <div class="space-y-2.5">
                ${(lesson.keyPoints || []).map((kp, i) => `
                  <div class="p-3.5 sm:p-4 rounded-xl bg-[var(--lt-surface)] border border-[var(--lt-border)] flex items-start gap-3">
                    <span class="w-6 h-6 rounded-full bg-[var(--lt-forest)] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">${i + 1}</span>
                    <div class="space-y-1 min-w-0">
                      <div class="text-sm font-bold text-[var(--lt-ink)]">${esc(kp.title)}</div>
                      <p class="text-xs sm:text-sm text-[var(--lt-muted)] leading-relaxed">${esc(kp.explanation)}</p>
                    </div>
                  </div>
                `).join("")}
              </div>
            </section>

            ${kanaGridHtml}
            ${tablesHtml}
            ${pitfallsHtml}
            ${stepExamplesHtml}
            ${checkpointsHtml}
          </div>

          <!-- Sticky Bottom Action Bar -->
          <div class="px-4 sm:px-6 py-3 border-t border-[var(--lt-border)] bg-[var(--lt-surface)] lt-safe-bottom flex flex-wrap items-center justify-between gap-2 shrink-0">
            <button data-lesson-jump-corpus="${node.id}" class="px-3.5 py-2 rounded-xl border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] hover:bg-[var(--lt-bg-warm)] text-xs sm:text-sm font-semibold text-[var(--lt-ink)] cursor-pointer">
              去语料流巩固 →
            </button>
            <div class="flex items-center gap-2">
              ${prog.status !== "mastered" ? `
                <button data-lesson-complete-grow="${node.id}" class="px-3.5 py-2 rounded-xl bg-[var(--lt-leaf-soft)] text-[var(--lt-forest)] hover:bg-[var(--lt-forest)] hover:text-white text-xs sm:text-sm font-semibold transition cursor-pointer">
                  点亮并加入复习
                </button>
                <button data-lesson-complete-master="${node.id}" class="lt-btn-primary px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer">
                  已吃透，直接标熟
                </button>
              ` : `
                <span class="text-xs font-semibold text-[var(--lt-forest)] px-2">✓ 本主干已稳固</span>
                <button data-close-lesson class="lt-btn-primary px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold cursor-pointer">返回语言树</button>
              `}
            </div>
          </div>
        </div>
      `;
    }

    function openDeepLesson(nodeId) {
      const node = getPack().nodes.find(n => n.id === nodeId);
      if (!node || !node.lesson) return;
      UI.lessonModalNodeId = nodeId;
      openModal(renderDeepLessonHtml(node));
    }

    function openPlacementModal() {
      const pack = getPack();
      openModal(`
        <div class="lt-card rounded-2xl w-full max-w-lg overflow-hidden lt-fade-in">
          <div class="p-4 sm:p-5 border-b border-[var(--lt-border)] bg-[var(--lt-surface-tint)] flex items-center justify-between">
            <div>
              <h3 class="text-base font-bold text-[var(--lt-ink)]">学习起点定位与跳过设置</h3>
              <p class="text-xs text-[var(--lt-muted)] mt-0.5">跳过已掌握的根系或主干，直接从最适合你的层级开始生长</p>
            </div>
            <button data-close-modal class="text-xs px-2.5 py-1 rounded-lg bg-[var(--lt-bg-warm)] text-[var(--lt-muted)] cursor-pointer">关闭</button>
          </div>
          <div class="p-4 sm:p-5 space-y-2.5 max-h-[70vh] overflow-y-auto lt-scroll">
            ${pack.placements.map(p => `
              <button data-apply-placement="${p.id}" class="w-full text-left p-3.5 rounded-xl border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] hover:border-[var(--lt-forest)] hover:bg-[var(--lt-leaf-soft)]/40 transition cursor-pointer">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-sm font-bold text-[var(--lt-ink)]">${esc(p.label)}</span>
                  <span class="text-xs font-medium text-[var(--lt-forest)]">立即应用 →</span>
                </div>
                <p class="text-xs text-[var(--lt-muted)] mt-1">${esc(p.desc)}</p>
              </button>
            `).join("")}
          </div>
        </div>
      `);
    }

    
    function openInstallModal() {
      const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
      openModal(`
        <div class="lt-card rounded-2xl w-full max-w-md overflow-hidden lt-fade-in">
          <div class="p-4 sm:p-5 border-b border-[var(--lt-border)] bg-[var(--lt-surface-tint)] flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <img src="./icon-192.png" alt="LingoTree" class="w-10 h-10 rounded-xl shadow-sm" />
              <div>
                <h3 class="text-base font-bold text-[var(--lt-ink)]">安装 LingoTree 到手机桌面</h3>
                <p class="text-xs text-[var(--lt-muted)]">全屏无地址栏 · 支持离线听读与复习</p>
              </div>
            </div>
            <button data-close-modal class="text-xs px-2.5 py-1 rounded-lg bg-[var(--lt-bg-warm)] text-[var(--lt-muted)] cursor-pointer">关闭</button>
          </div>
          <div class="p-4 sm:p-5 space-y-3.5 text-xs sm:text-sm text-[var(--lt-ink)]">
            ${UI.deferredInstallPrompt ? `
              <button id="btn-trigger-native-install" class="lt-btn-primary w-full py-3 rounded-xl font-bold text-sm cursor-pointer">
                一键安装到桌面
              </button>
            ` : ""}
            <div class="p-3.5 rounded-xl bg-[var(--lt-surface-tint)] border border-[var(--lt-border)] space-y-1.5">
              <div class="font-bold text-[var(--lt-forest)]">🍎 iPhone / iPad（Safari 浏览器）</div>
              <ol class="list-decimal list-inside space-y-1 text-xs text-[var(--lt-muted)]">
                <li>用 <strong>Safari</strong> 打开当前网址</li>
                <li>点击底部工具栏中间的 <strong>「分享」图标（方框向上箭头）</strong></li>
                <li>向下滑动选择 <strong>「添加到主屏幕」</strong> → 点右上角「添加」</li>
              </ol>
            </div>
            <div class="p-3.5 rounded-xl bg-[var(--lt-surface-tint)] border border-[var(--lt-border)] space-y-1.5">
              <div class="font-bold text-[var(--lt-wood)]">🤖 Android（Chrome / Edge 浏览器）</div>
              <ol class="list-decimal list-inside space-y-1 text-xs text-[var(--lt-muted)]">
                <li>点击浏览器右上角菜单 <strong>「⋮」</strong></li>
                <li>选择 <strong>「安装应用」</strong> 或 <strong>「添加到主屏幕」</strong></li>
                <li>桌面就会出现独立「语树」图标，支持离线打开</li>
              </ol>
            </div>
            ${isIOS ? `<p class="text-xs text-[var(--lt-subtle)] text-center">提示：如果在微信/内置浏览器打开，请先点右上角选择「在 Safari 中打开」。</p>` : ""}
          </div>
        </div>
      `);
    }

    function formatSyncTime(iso) {
      if (!iso) return "尚未同步";
      try {
        const d = new Date(iso);
        return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      } catch {
        return "刚刚";
      }
    }

    function openCloudSyncModal() {
      const u = UI.cloudUser;
      const cloudReady = Boolean(window.LingoTreeCloud);
      const isEmbedded = Boolean(window.LingoTreeCloud && window.LingoTreeCloud.isEmbedded);
      const fallbackUrl = UI.cloudPopupBlockedUrl || (isEmbedded ? window.location.href : "");
      const payloadKB = (new Blob([JSON.stringify(STATE)]).size / 1024).toFixed(1);

      const statusLabels = {
        synced: { cls: "bg-[var(--lt-leaf-soft)] text-[var(--lt-forest)]", text: "✓ 已实时同步到云端" },
        syncing: { cls: "bg-[var(--lt-amber-soft)] text-[var(--lt-amber)]", text: "⟳ 正在同步到云端..." },
        connecting: { cls: "bg-[var(--lt-amber-soft)] text-[var(--lt-amber)]", text: "⟳ 正在连接云端并合并数据..." },
        error: { cls: "bg-[var(--lt-rose-soft)] text-[var(--lt-rose)]", text: "⚠ 同步遇到问题" },
        offline: { cls: "bg-[var(--lt-bg-warm)] text-[var(--lt-muted)]", text: "未登录（仅本地存储）" }
      };
      const st = statusLabels[UI.cloudStatus] || statusLabels.offline;

      const bodyHtml = !u ? `
        <div class="p-4 sm:p-5 space-y-4">
          <div class="p-3.5 rounded-xl bg-[var(--lt-leaf-soft)]/50 border border-[var(--lt-forest)]/20 space-y-2">
            <div class="text-sm font-bold text-[var(--lt-forest)]">多端云端账号同步（离线优先）</div>
            <p class="text-xs text-[var(--lt-muted)] leading-relaxed">
              登录 Google 账号后，你的学习进度会加密绑定到个人专属云端文档，在手机 PWA、平板和电脑之间自动实时同步：
            </p>
            <ul class="text-xs text-[var(--lt-ink)] space-y-1 pl-4 list-disc">
              <li>所有语言的主干节点解锁与掌握进度（Zero → N1）</li>
              <li>FSRS 神经回路复习间隔与遗忘曲线参数</li>
              <li>已嫁接的句型树叶、外部导入的歌词与语料包</li>
              <li><strong>零丢失合并</strong>：首次登录会自动将当前设备离线进度与云端进度无损合并</li>
            </ul>
          </div>

          ${fallbackUrl ? `
            <div class="p-3.5 rounded-xl bg-[var(--lt-amber-soft)] border border-[var(--lt-amber)]/30 space-y-2">
              <div class="text-xs font-bold text-[var(--lt-amber)]">
                ${isEmbedded ? "当前在嵌入式预览窗口中运行，弹窗登录可能受限" : "浏览器拦截了登录弹窗或域名尚未生效"}
              </div>
              <p class="text-xs text-[var(--lt-ink)] leading-relaxed">
                请点击下方按钮在独立浏览器标签页中打开 LingoTree 并完成 Google 登录：
              </p>
              <a href="${esc(fallbackUrl)}" target="_blank" rel="noopener noreferrer"
                 class="inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 rounded-xl bg-[var(--lt-amber)] text-white text-xs font-bold hover:opacity-95 transition">
                <span>↗ 在新标签页打开并登录（Open in Browser to Sign In）</span>
              </a>
            </div>
          ` : ""}

          ${UI.cloudError && !fallbackUrl ? `
            <div class="p-3 rounded-xl bg-[var(--lt-rose-soft)] border border-[var(--lt-rose)]/30 text-xs text-[var(--lt-rose)] break-all">
              登录未完成：${esc(UI.cloudError)}
            </div>
          ` : ""}

          <button id="btn-cloud-signin" ${!cloudReady || UI.cloudBusy ? "disabled" : ""}
            class="lt-btn-primary w-full py-3 px-4 rounded-xl text-sm font-bold cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M21.35 11.1H12v2.92h5.35c-.23 1.48-1.69 4.35-5.35 4.35-3.22 0-5.85-2.67-5.85-5.95s2.63-5.95 5.85-5.95c1.83 0 3.06.78 3.76 1.45l2.56-2.48C16.68 3.91 14.55 3 12 3 6.97 3 2.9 7.03 2.9 12s4.07 9 9.1 9c5.25 0 8.73-3.69 8.73-8.88 0-.6-.06-1.05-.13-1.52z"/></svg>
            <span>${UI.cloudBusy ? "正在打开 Google 登录窗口..." : "使用 Google 账号登录并同步"}</span>
          </button>

          <p class="text-[11px] text-[var(--lt-subtle)] text-center">
            不登录也可 100% 离线使用全部功能；当前本地数据大小约 ${payloadKB} KB。
          </p>
        </div>
      ` : `
        <div class="p-4 sm:p-5 space-y-4">
          <div class="flex items-center gap-3 p-3.5 rounded-xl bg-[var(--lt-bg-warm)] border border-[var(--lt-border)]">
            ${u.photoURL
              ? `<img src="${esc(u.photoURL)}" alt="" referrerpolicy="no-referrer" class="w-11 h-11 rounded-full object-cover border border-[var(--lt-border-strong)] shrink-0" />`
              : `<div class="w-11 h-11 rounded-full bg-[var(--lt-forest)] text-white text-base font-bold flex items-center justify-center shrink-0">${esc((u.displayName || u.email || "U").slice(0, 1).toUpperCase())}</div>`
            }
            <div class="min-w-0 flex-1">
              <div class="text-sm font-bold text-[var(--lt-ink)] truncate">${esc(u.displayName || "Google 用户")}</div>
              <div class="text-xs text-[var(--lt-muted)] truncate">${esc(u.email || u.uid)}</div>
              <div class="mt-1.5 flex flex-wrap items-center gap-2">
                <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${st.cls}">${st.text}</span>
                <span class="text-[11px] text-[var(--lt-subtle)]">最近同步：${formatSyncTime(UI.cloudLastSyncAt)}</span>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-2.5 text-xs">
            <div class="p-3 rounded-xl bg-[var(--lt-surface)] border border-[var(--lt-border)]">
              <div class="text-[var(--lt-muted)]">当前数据体积</div>
              <div class="text-sm font-bold text-[var(--lt-ink)] mt-0.5">${payloadKB} KB <span class="text-[11px] font-normal text-[var(--lt-subtle)]">/ 740 KB</span></div>
            </div>
            <div class="p-3 rounded-xl bg-[var(--lt-surface)] border border-[var(--lt-border)]">
              <div class="text-[var(--lt-muted)]">同步模式</div>
              <div class="text-sm font-bold text-[var(--lt-forest)] mt-0.5">本地优先 + 云端实时</div>
            </div>
          </div>

          ${UI.cloudError ? `
            <div class="p-3 rounded-xl bg-[var(--lt-rose-soft)] border border-[var(--lt-rose)]/30 text-xs text-[var(--lt-rose)] break-all">
              同步错误信息：${esc(UI.cloudError)}
            </div>
          ` : ""}

          <div class="flex flex-wrap gap-2">
            <button id="btn-cloud-sync-now" class="lt-btn-primary flex-1 px-3.5 py-2.5 rounded-xl text-xs font-semibold cursor-pointer">立即同步到云端</button>
            <button id="btn-export-backup" class="px-3.5 py-2.5 rounded-xl border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] hover:bg-[var(--lt-bg-warm)] text-xs font-semibold text-[var(--lt-ink)] cursor-pointer">导出 JSON</button>
            <button id="btn-cloud-signout" class="px-3.5 py-2.5 rounded-xl border border-[var(--lt-rose)]/30 bg-[var(--lt-rose-soft)] text-[var(--lt-rose)] text-xs font-semibold cursor-pointer">退出登录</button>
          </div>

          <p class="text-[11px] text-[var(--lt-subtle)]">
            退出登录后不会清除你当前设备上的离线进度，下次登录会自动恢复多端同步。
          </p>
        </div>
      `;

      UI.cloudModalOpen = true;
      openModal(`
        <div class="lt-card rounded-2xl w-full max-w-md overflow-hidden lt-fade-in">
          <div class="p-4 sm:p-5 border-b border-[var(--lt-border)] bg-[var(--lt-surface-tint)] flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="text-lg">☁️</span>
              <div>
                <h3 class="text-base font-bold text-[var(--lt-ink)]">云端账号同步</h3>
                <p class="text-xs text-[var(--lt-muted)]">Google 账号 + Firestore 专属加密进度同步</p>
              </div>
            </div>
            <button data-close-modal class="text-xs px-2.5 py-1 rounded-lg bg-[var(--lt-bg-warm)] text-[var(--lt-muted)] cursor-pointer">关闭</button>
          </div>
          ${bodyHtml}
        </div>
      `);
      UI.cloudModalOpen = true;
    }

    function openSchemaModal() {
      const pack = getPack();
      const sampleJson = JSON.stringify({
        id: pack.id,
        name: pack.name,
        version: pack.version,
        profile: pack.profile,
        nodesCount: pack.nodes.length,
        corpusCount: pack.corpus.length,
        sampleNode: pack.nodes[3] || pack.nodes[0]
      }, null, 2);

      openModal(`
        <div class="lt-card rounded-2xl w-full max-w-2xl overflow-hidden lt-fade-in">
          <div class="p-4 sm:p-5 border-b border-[var(--lt-border)] bg-[var(--lt-surface-tint)] flex items-center justify-between">
            <div>
              <h3 class="text-base font-bold text-[var(--lt-ink)]">通用语言包 Schema 与进度备份</h3>
              <p class="text-xs text-[var(--lt-muted)] mt-0.5">支持云端账号自动多端同步，也保留本地 JSON 导入/导出</p>
            </div>
            <button data-close-modal class="text-xs px-2.5 py-1 rounded-lg bg-[var(--lt-bg-warm)] text-[var(--lt-muted)] cursor-pointer">关闭</button>
          </div>
          <div class="p-4 sm:p-5 space-y-4 max-h-[75vh] overflow-y-auto lt-scroll">
            <div class="p-3.5 rounded-xl bg-[var(--lt-leaf-soft)]/50 border border-[var(--lt-forest)]/20 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="text-xs font-bold text-[var(--lt-forest)]">
                  ${UI.cloudUser ? `☁️ 已连接云端账号：${esc(UI.cloudUser.email || UI.cloudUser.displayName)}` : "☁️ 推荐使用云端账号自动同步"}
                </div>
                <div class="text-[11px] text-[var(--lt-muted)] mt-0.5">
                  ${UI.cloudUser ? "学习进度、FSRS 与导入的歌词包会在多设备之间实时同步。" : "登录 Google 账号后，换手机或清缓存都不丢进度。"}
                </div>
              </div>
              <button id="btn-open-cloud-from-schema" class="lt-btn-primary px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer">
                ${UI.cloudUser ? "管理云端同步" : "去登录云端"}
              </button>
            </div>

            <div class="flex flex-wrap gap-2">
              <button id="btn-export-backup" class="px-3.5 py-2 rounded-xl border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] hover:bg-[var(--lt-bg-warm)] text-xs font-semibold text-[var(--lt-ink)] cursor-pointer">导出本地进度 JSON</button>
              <label class="px-3.5 py-2 rounded-xl border border-[var(--lt-border-strong)] bg-[var(--lt-surface)] hover:bg-[var(--lt-bg-warm)] text-xs font-semibold text-[var(--lt-ink)] cursor-pointer">
                导入本地备份
                <input id="input-import-backup" type="file" accept=".json" class="hidden" />
              </label>
              <button id="btn-reset-lang" class="px-3.5 py-2 rounded-xl border border-[var(--lt-rose)]/30 bg-[var(--lt-rose-soft)] text-[var(--lt-rose)] text-xs font-semibold cursor-pointer ml-auto">重置当前语言进度</button>
            </div>

            <div>
              <div class="text-xs font-semibold text-[var(--lt-muted)] mb-1.5">当前激活的 LanguagePack 结构预览（${esc(pack.name)}）</div>
              <pre class="p-3 rounded-xl bg-[var(--lt-bg-warm)] border border-[var(--lt-border)] text-xs font-mono text-[var(--lt-ink)] overflow-x-auto max-h-72 lt-scroll">${esc(sampleJson)}</pre>
            </div>
          </div>
        </div>
      `);
    }

    // =========================================================================
    // 12. MASTER RENDER & EVENT DELEGATION
    // =========================================================================
    function render() {
      renderHeader();
      const main = document.getElementById("main-content");
      if (STATE.activeTab === "tree") {
        main.innerHTML = renderTreeTab();
      } else if (STATE.activeTab === "corpus") {
        main.innerHTML = renderCorpusTab();
      } else if (STATE.activeTab === "review") {
        main.innerHTML = renderReviewTab();
      } else if (STATE.activeTab === "studio") {
        main.innerHTML = renderStudioTab();
      }
    }

    // Global delegated click & change handlers
    document.addEventListener("click", (e) => {
      const target = e.target.closest("button, [data-dissect-corpus], [data-clear-node-filter], [data-close-modal], [data-close-lesson], [data-close-mobile-sheet], [data-clear-pack-filter]");
      if (!target) {
        if (e.target.id === "mobile-node-sheet") {
          UI.mobileDrawerOpen = false;
          render();
        }
        return;
      }

      // Close modal
      if (target.hasAttribute("data-close-modal") || target.hasAttribute("data-close-lesson")) {
        UI.lessonModalNodeId = null;
        closeModal();
        return;
      }
      if (target.dataset.openLesson) {
        UI.mobileDrawerOpen = false;
        openDeepLesson(target.dataset.openLesson);
        return;
      }
      if (target.dataset.cpKey) {
        UI.checkpointAnswers[target.dataset.cpKey] = target.dataset.cpOpt;
        const ok = target.dataset.cpOpt === target.dataset.cpAns;
        showToast(ok ? "✓ 回答正确！" : "看看下方解析，马上就通了", ok ? "success" : "warn");
        if (UI.lessonModalNodeId) {
          const node = getPack().nodes.find(n => n.id === UI.lessonModalNodeId);
          const root = document.getElementById("modal-root");
          const scrollBox = root.querySelector(".overflow-y-auto");
          const prevScroll = scrollBox ? scrollBox.scrollTop : 0;
          root.innerHTML = renderDeepLessonHtml(node);
          const newScrollBox = root.querySelector(".overflow-y-auto");
          if (newScrollBox) newScrollBox.scrollTop = prevScroll;
        }
        return;
      }
      if (target.dataset.lessonCompleteGrow) {
        const nid = target.dataset.lessonCompleteGrow;
        UI.lessonModalNodeId = null;
        closeModal();
        lightUpNode(nid, false);
        return;
      }
      if (target.dataset.lessonCompleteMaster) {
        const nid = target.dataset.lessonCompleteMaster;
        UI.lessonModalNodeId = null;
        closeModal();
        lightUpNode(nid, true);
        return;
      }
      if (target.dataset.lessonJumpCorpus) {
        const nid = target.dataset.lessonJumpCorpus;
        UI.lessonModalNodeId = null;
        closeModal();
        STATE.activeTab = "corpus";
        STATE.corpusScope = "node";
        STATE.corpusNodeFilter = nid;
        saveState();
        render();
        return;
      }
      if (target.hasAttribute("data-close-mobile-sheet")) {
        UI.mobileDrawerOpen = false;
        render();
        return;
      }

      // Tabs
      if (target.dataset.tab) {
        SpeechEngine.stop();
        UI.loopingCorpusId = null;
        UI.seqPlayingItemId = null;
        UI.seqPlayingPackId = null;
        STATE.activeTab = target.dataset.tab;
        if (STATE.activeTab === "review" && UI.reviewQueue.length === 0) {
          initReviewSession(false);
        }
        saveState();
        render();
        return;
      }
      if (target.dataset.gotoTab) {
        STATE.activeTab = target.dataset.gotoTab;
        saveState();
        render();
        return;
      }

      // Header buttons
      if (target.id === "btn-cloud-sync" || target.id === "btn-open-cloud-from-schema") {
        openCloudSyncModal();
        return;
      }
      if (target.id === "btn-cloud-signin") {
        if (!window.LingoTreeCloud || UI.cloudBusy) return;
        UI.cloudBusy = true;
        UI.cloudError = "";
        UI.cloudPopupBlockedUrl = "";
        if (UI.cloudModalOpen) openCloudSyncModal();
        window.LingoTreeCloud.signInWithGoogle().then((res) => {
          UI.cloudBusy = false;
          if (res && res.redirected) return;
          if (res && res.user) {
            showToast(`☁️ 已登录：${res.user.displayName || res.user.email}`, "success");
          } else if (res && res.blockedFallbackUrl) {
            UI.cloudPopupBlockedUrl = res.blockedFallbackUrl;
            UI.cloudError = res.errorCode || "";
            showToast("登录弹窗被拦截或受限，请点击在新标签页打开", "warn");
          } else if (res && res.errorMessage) {
            UI.cloudError = res.errorCode ? `${res.errorCode}: ${res.errorMessage}` : res.errorMessage;
            showToast("Google 登录未完成", "warn");
          }
          renderHeader();
          if (UI.cloudModalOpen) openCloudSyncModal();
        });
        return;
      }
      if (target.id === "btn-cloud-sync-now") {
        if (!window.LingoTreeCloud || !UI.cloudUser) return;
        window.LingoTreeCloud.pushStateNow(STATE).then((ok) => {
          if (ok) showToast("☁️ 已成功同步到云端", "success");
          renderHeader();
          if (UI.cloudModalOpen) openCloudSyncModal();
        });
        return;
      }
      if (target.id === "btn-cloud-signout") {
        if (!window.LingoTreeCloud) return;
        window.LingoTreeCloud.signOutUser().then(() => {
          showToast("已退出云端账号（本地离线进度已保留）", "info");
          closeModal();
          renderHeader();
        });
        return;
      }
      if (target.id === "btn-placement") {
        openPlacementModal();
        return;
      }
      if (target.id === "btn-schema" || target.id === "btn-schema-mobile") {
        openSchemaModal();
        return;
      }
      if (target.id === "btn-install-pwa") {
        if (UI.deferredInstallPrompt) {
          UI.deferredInstallPrompt.prompt();
          UI.deferredInstallPrompt.userChoice.then(() => { UI.deferredInstallPrompt = null; render(); });
        } else {
          openInstallModal();
        }
        return;
      }
      if (target.id === "btn-trigger-native-install" && UI.deferredInstallPrompt) {
        UI.deferredInstallPrompt.prompt();
        UI.deferredInstallPrompt.userChoice.then(() => { UI.deferredInstallPrompt = null; closeModal(); render(); });
        return;
      }
      if (target.id === "btn-toggle-mobile-tree-view") {
        UI.mobileTreeView = UI.mobileTreeView === "path" ? "canvas" : "path";
        render();
        return;
      }
      if (target.id === "btn-quick-skip-roots") {
        applyPlacement("skip_roots");
        return;
      }
      if (target.dataset.applyPlacement) {
        applyPlacement(target.dataset.applyPlacement);
        return;
      }

      // Tree interactions
      if (target.dataset.treeFilter) {
        STATE.treeFilter = target.dataset.treeFilter;
        saveState();
        render();
        return;
      }
      if (target.dataset.selectNode) {
        STATE.selectedNodeId = target.dataset.selectNode;
        if (window.innerWidth < 1024) UI.mobileDrawerOpen = true;
        saveState();
        render();
        return;
      }
      if (target.dataset.lightNode) {
        lightUpNode(target.dataset.lightNode, false);
        return;
      }
      if (target.dataset.masterNode) {
        lightUpNode(target.dataset.masterNode, true);
        return;
      }
      if (target.dataset.rootDrill) {
        const key = target.dataset.rootDrill;
        const opt = target.dataset.drillOpt;
        const ans = target.dataset.drillAns;
        UI.rootDrillState[key] = opt;
        showToast(opt === ans ? "✓ 听辨精准！大脑已捕捉到正确音素边界" : "差一点，再点「听音辨词」对比一下拍子", opt === ans ? "success" : "warn");
        render();
        return;
      }

      // Cross-tab jumps
      if (target.dataset.jumpCorpus) {
        STATE.activeTab = "corpus";
        STATE.corpusScope = "node";
        STATE.corpusNodeFilter = target.dataset.jumpCorpus;
        UI.mobileDrawerOpen = false;
        saveState();
        render();
        return;
      }
      if (target.dataset.jumpTreeNode) {
        STATE.activeTab = "tree";
        STATE.treeFilter = "all";
        STATE.selectedNodeId = target.dataset.jumpTreeNode;
        if (window.innerWidth < 1024) UI.mobileDrawerOpen = true;
        saveState();
        render();
        return;
      }
      if (target.dataset.jumpStudio) {
        STATE.activeTab = "studio";
        UI.studioTargetNode = target.dataset.jumpStudio;
        UI.mobileDrawerOpen = false;
        saveState();
        render();
        return;
      }
      if (target.dataset.jumpReview) {
        STATE.activeTab = "review";
        UI.mobileDrawerOpen = false;
        initReviewSession(false, target.dataset.jumpReview);
        saveState();
        render();
        return;
      }

      // Speech & Loop
      if (target.dataset.speakText) {
        SpeechEngine.stop();
        UI.loopingCorpusId = null;
        SpeechEngine.speak(target.dataset.speakText, getPack().profile.ttsLocale);
        return;
      }
      if (target.dataset.loopCorpus) {
        const cid = target.dataset.loopCorpus;
        const txt = target.dataset.loopText;
        SpeechEngine.toggleLoop(cid, txt, getPack().profile.ttsLocale, (activeId) => {
          UI.loopingCorpusId = activeId;
          render();
        });
        return;
      }

      // Corpus interactions
      if (target.hasAttribute("data-clear-node-filter")) {
        e.stopPropagation();
        STATE.corpusNodeFilter = null;
        STATE.corpusScope = "recommended";
        saveState();
        render();
        return;
      }
      if (target.dataset.corpusScope) {
        STATE.corpusScope = target.dataset.corpusScope;
        UI.corpusLimit = 20;
        saveState();
        render();
        return;
      }
      if (target.dataset.corpusTopic) {
        UI.corpusTopicFilter = target.dataset.corpusTopic;
        UI.corpusLimit = 20;
        render();
        return;
      }
      if (target.id === "btn-corpus-load-more") {
        UI.corpusLimit += 25;
        render();
        return;
      }
      if (target.dataset.corpusMode) {
        STATE.corpusMode = target.dataset.corpusMode;
        if (STATE.corpusMode === "blind") UI.revealedBlind = {};
        saveState();
        render();
        return;
      }
      if (target.id === "btn-toggle-rate") {
        STATE.speechRate = STATE.speechRate === 1.0 ? 0.75 : 1.0;
        SpeechEngine.rate = STATE.speechRate;
        saveState();
        showToast(`朗读语速已切换为 ${STATE.speechRate === 0.75 ? "0.75x 清晰慢速" : "1.0x 自然语速"}`, "info");
        render();
        return;
      }
      if (target.dataset.revealBlind) {
        UI.revealedBlind[target.dataset.revealBlind] = true;
        render();
        return;
      }
      if (target.dataset.dissectCorpus) {
        const cid = target.dataset.dissectCorpus;
        const idx = Number(target.dataset.dissectIdx);
        if (UI.activeDissect && UI.activeDissect.corpusId === cid && UI.activeDissect.tokenIndex === idx) {
          UI.activeDissect = null;
        } else {
          UI.activeDissect = { corpusId: cid, tokenIndex: idx };
        }
        render();
        return;
      }
      if (target.dataset.markExposed) {
        const nid = target.dataset.markExposed;
        const ls = getLangState();
        const prog = ls.nodeProgress[nid];
        if (prog) {
          if (prog.status === "available" || prog.status === "locked") {
            prog.status = "growing";
            prog.fsrs = FSRS.createInitialState();
          }
          prog.exposureCount = (prog.exposureCount || 0) + 1;
          prog.masteryScore = Math.min(100, (prog.masteryScore || 25) + 10);
          recomputeUnlocks();
          saveState();
          showToast("已记录一次有效语料吸收，对应主干神经回路得到强化！", "success");
          render();
        }
        return;
      }
      if (target.dataset.graftChunk) {
        graftLeaf(
          target.dataset.graftChunk,
          target.dataset.graftReading,
          target.dataset.graftMeaning,
          target.dataset.graftNode,
          target.dataset.graftCorpus || ""
        );
        return;
      }
      if (target.dataset.deleteLeaf) {
        const ls = getLangState();
        ls.leaves = ls.leaves.filter(l => l.id !== target.dataset.deleteLeaf);
        saveState();
        showToast("已移除该树叶", "info");
        render();
        return;
      }

      // Review Trainer interactions
      if (target.id === "btn-start-due-review") {
        const due = getDueItems(false);
        initReviewSession(due.length === 0);
        render();
        return;
      }
      if (target.id === "btn-practice-all") {
        initReviewSession(true);
        render();
        return;
      }
      if (target.dataset.clozePick) {
        UI.reviewClozePicked = target.dataset.clozePick;
        UI.reviewAnswered = true;
        const ok = target.dataset.clozePick === target.dataset.clozeAns;
        showToast(ok ? "✓ 填词精准！" : `正确答案是「${target.dataset.clozeAns}」`, ok ? "success" : "warn");
        render();
        return;
      }
      if (target.dataset.assembleAdd !== undefined) {
        const cur = UI.reviewQueue[UI.reviewIndex];
        const idx = Number(target.dataset.assembleAdd);
        const tile = cur?.assemblePool?.find(t => t.idx === idx);
        if (tile) {
          UI.reviewAssembled.push(tile);
          render();
        }
        return;
      }
      if (target.dataset.assembleRemove !== undefined) {
        UI.reviewAssembled.splice(Number(target.dataset.assembleRemove), 1);
        render();
        return;
      }
      if (target.id === "btn-assemble-clear") {
        UI.reviewAssembled = [];
        render();
        return;
      }
      if (target.id === "btn-assemble-check") {
        if (UI.reviewAssembled.length === 0) {
          showToast("请先点选下方语块完成拼装", "warn");
          return;
        }
        UI.reviewAnswered = true;
        render();
        return;
      }
      if (target.id === "btn-reveal-recall") {
        UI.reviewRevealed = true;
        render();
        return;
      }
      if (target.dataset.fsrsRate) {
        gradeCurrentReview(Number(target.dataset.fsrsRate));
        return;
      }

      // External Agent Import Center & Pack Manager interactions
      if (target.hasAttribute("data-clear-pack-filter")) {
        UI.corpusPackFilter = null;
        UI.corpusLimit = 20;
        render();
        return;
      }
      if (target.id === "btn-copy-prompt") {
        const mode = STATE.activeLang === "ja" ? (UI.importPromptMode || "lyrics") : "general";
        const prompt = window.LingoTreeImport.buildExternalAgentPrompt(getPack(), getLangState(), UI.studioTargetNode || "auto", mode);
        navigator.clipboard?.writeText(prompt).then(
          () => showToast("已复制外部 Agent 拆解 Prompt！发给任意 AI 后把返回的 JSON 粘回来即可", "success"),
          () => showToast("复制失败，请展开下方 Prompt 手动复制", "warn")
        );
        return;
      }
      if (target.id === "btn-fill-sample-import") {
        const mode = STATE.activeLang === "ja" ? (UI.importPromptMode || "lyrics") : "general";
        UI.importRawText = window.LingoTreeImport.getSamplePayload(STATE.activeLang, mode);
        UI.importError = "";
        try {
          UI.importPreview = window.LingoTreeImport.parseAndValidate(UI.importRawText, getPack(), getAllCorpus(), STATE.selectedNodeId);
          showToast("已填入示例语料包并校验通过，点「确认导入」即可体验！", "success");
        } catch (err) {
          UI.importPreview = null;
          UI.importError = err.message;
        }
        render();
        return;
      }
      if (target.id === "btn-parse-import") {
        const ta = document.getElementById("agent-import-input");
        UI.importRawText = ta ? ta.value : UI.importRawText;
        UI.importError = "";
        try {
          UI.importPreview = window.LingoTreeImport.parseAndValidate(UI.importRawText, getPack(), getAllCorpus(), STATE.selectedNodeId);
          showToast(`校验通过！共识别 ${UI.importPreview.items.length} 条语料`, "success");
        } catch (err) {
          UI.importPreview = null;
          UI.importError = err.message;
        }
        render();
        return;
      }
      if (target.id === "btn-clear-import") {
        UI.importRawText = "";
        UI.importPreview = null;
        UI.importError = "";
        render();
        return;
      }
      if (target.id === "btn-cancel-import-preview") {
        UI.importPreview = null;
        render();
        return;
      }
      if (target.id === "btn-commit-import") {
        commitAgentImport();
        return;
      }
      if (target.dataset.openImportedPack) {
        UI.corpusPackFilter = target.dataset.openImportedPack;
        UI.corpusLimit = 25;
        STATE.activeTab = "corpus";
        saveState();
        render();
        return;
      }
      if (target.dataset.exportImportedPack) {
        exportImportedPack(target.dataset.exportImportedPack);
        return;
      }
      if (target.dataset.deleteImportedPack) {
        deleteImportedPack(target.dataset.deleteImportedPack);
        return;
      }
      if (target.dataset.importMode) {
        UI.importPromptMode = target.dataset.importMode;
        render();
        return;
      }
      if (target.dataset.playSongSeq) {
        const pid = target.dataset.playSongSeq;
        const items = getAllCorpus().filter(c => c.packId === pid);
        SpeechEngine.playSequence(
          pid,
          items,
          getPack().profile.ttsLocale,
          (itemId) => {
            UI.seqPlayingPackId = pid;
            UI.seqPlayingItemId = itemId;
            render();
          },
          () => {
            UI.seqPlayingPackId = null;
            UI.seqPlayingItemId = null;
            render();
          }
        );
        return;
      }
      if (target.dataset.editSongUrl) {
        const pid = target.dataset.editSongUrl;
        const ls = getLangState();
        const meta = (ls.importedPacks || []).find(p => p.id === pid);
        if (!meta) return;
        const entered = window.prompt("粘贴这首歌的播放链接（Spotify / Apple Music / B站 / YouTube，须以 https:// 开头）：", meta.sourceUrl || "");
        if (entered !== null) {
          const clean = window.LingoTreeImport.sanitizeHttpUrl(entered);
          if (entered.trim() && !clean) {
            showToast("请输入以 http:// 或 https:// 开头的有效网址", "warn");
          } else {
            meta.sourceUrl = clean;
            saveState();
            showToast(clean ? "已绑定原曲链接！" : "已清空原曲链接", "success");
            render();
          }
        }
        return;
      }
      if (target.dataset.selectRp) {
        const rp = (getPack().roleplays || []).find(r => r.id === target.dataset.selectRp);
        if (rp) {
          UI.roleplayId = rp.id;
          UI.roleplayStep = 0;
          UI.roleplayHistory = [{ role: "ai", text: rp.turns[0].aiText, reading: rp.turns[0].aiReading, zh: rp.turns[0].aiZh }];
          render();
        }
        return;
      }
      if (target.dataset.rpReplyIdx !== undefined) {
        const rp = (getPack().roleplays || []).find(r => r.id === UI.roleplayId);
        if (!rp) return;
        const turn = rp.turns[UI.roleplayStep];
        const sg = turn?.suggestions[Number(target.dataset.rpReplyIdx)];
        if (!sg) return;

        UI.roleplayHistory.push({ role: "user", text: sg.jp, zh: sg.zh });
        UI.roleplayHistory.push({ role: "coach", recast: sg.recast, leaf: sg.leaf });
        UI.roleplayStep += 1;
        if (UI.roleplayStep < rp.turns.length) {
          const next = rp.turns[UI.roleplayStep];
          UI.roleplayHistory.push({ role: "ai", text: next.aiText, reading: next.aiReading, zh: next.aiZh });
          SpeechEngine.speak(next.aiText, getPack().profile.ttsLocale);
        }
        render();
        return;
      }
      if (target.id === "btn-rp-reset") {
        const rp = (getPack().roleplays || []).find(r => r.id === UI.roleplayId);
        if (rp) {
          UI.roleplayStep = 0;
          UI.roleplayHistory = [{ role: "ai", text: rp.turns[0].aiText, reading: rp.turns[0].aiReading, zh: rp.turns[0].aiZh }];
          render();
        }
        return;
      }

      // Backup Modal Actions
      if (target.id === "btn-export-backup") {
        const blob = new Blob([JSON.stringify(STATE, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `lingotree-backup-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast("已导出学习进度备份文件", "success");
        return;
      }
      if (target.id === "btn-reset-lang") {
        STATE.langs[STATE.activeLang] = createDefaultLangState(STATE.activeLang);
        STATE.selectedNodeId = getPack().nodes[0].id;
        UI.reviewQueue = [];
        saveState();
        closeModal();
        showToast(`已重置 ${getPack().name} 学习进度`, "info");
        render();
        return;
      }
    });

    // Change & Submit Events
    document.addEventListener("change", (e) => {
      if (e.target.id === "lang-switcher") {
        SpeechEngine.stop();
        STATE.activeLang = e.target.value;
        STATE.treeFilter = "all";
        STATE.corpusNodeFilter = null;
        STATE.corpusScope = "recommended";
        STATE.selectedNodeId = getPack().nodes[0].id;
        UI.reviewQueue = [];
        UI.studioGenerated = [];
        UI.roleplayId = null;
        UI.studioTargetNode = null;
        UI.corpusPackFilter = null;
        UI.importPreview = null;
        UI.importRawText = "";
        UI.importError = "";
        saveState();
        showToast(`已切换语言包：${getPack().name}（同一套通用引擎驱动）`, "info");
        render();
        return;
      }
      if (e.target.id === "review-mode-select") {
        UI.reviewMode = e.target.value;
        if (UI.reviewQueue.length > 0 && UI.reviewIndex < UI.reviewQueue.length) {
          prepareReviewCard();
          render();
        }
        return;
      }
      if (e.target.id === "studio-node-select") {
        UI.studioTargetNode = e.target.value;
        render();
        return;
      }
      if (e.target.id === "chk-import-graft") {
        UI.importAlsoGraft = e.target.checked;
        return;
      }
      if (e.target.id === "input-import-pack-file" && e.target.files?.[0]) {
        const reader = new FileReader();
        reader.onload = () => {
          UI.importRawText = String(reader.result || "");
          UI.importError = "";
          try {
            UI.importPreview = window.LingoTreeImport.parseAndValidate(UI.importRawText, getPack(), getAllCorpus(), STATE.selectedNodeId);
            showToast(`文件解析成功！共识别 ${UI.importPreview.items.length} 条语料`, "success");
          } catch (err) {
            UI.importPreview = null;
            UI.importError = err.message;
          }
          render();
        };
        reader.readAsText(e.target.files[0]);
        return;
      }
      if (e.target.id === "input-import-backup" && e.target.files?.[0]) {
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            if (parsed && parsed.langs) {
              STATE = parsed;
              saveState();
              closeModal();
              showToast("学习进度备份导入成功！", "success");
              render();
            } else {
              showToast("备份文件格式无效", "warn");
            }
          } catch {
            showToast("解析 JSON 失败", "warn");
          }
        };
        reader.readAsText(e.target.files[0]);
      }
    });

    document.addEventListener("input", (e) => {
      if (e.target.id === "agent-import-input") {
        UI.importRawText = e.target.value;
      }
    });

    document.addEventListener("submit", (e) => {
      if (e.target.id === "rp-free-form") {
        e.preventDefault();
        const inp = document.getElementById("rp-free-input");
        const txt = (inp?.value || "").trim();
        if (!txt) return;
        const rp = (getPack().roleplays || []).find(r => r.id === UI.roleplayId);
        const targetNode = getPack().nodes.find(n => n.id === rp?.targetNodeId);
        UI.roleplayHistory.push({ role: "user", text: txt });
        UI.roleplayHistory.push({
          role: "coach",
          recast: `很棒的主动输出！试着再检查一下是否自然带入了本场景主干「${targetNode ? targetNode.shortFormula : ""}」。大声把你写的这句读两遍能显著强化口腔肌肉回路。`,
          leaf: targetNode?.coreChunks?.[0]
            ? { chunkText: targetNode.coreChunks[0].text, reading: targetNode.coreChunks[0].reading, meaning: targetNode.coreChunks[0].meaning }
            : null
        });
        if (rp && UI.roleplayStep + 1 < rp.turns.length) {
          UI.roleplayStep += 1;
          const next = rp.turns[UI.roleplayStep];
          UI.roleplayHistory.push({ role: "ai", text: next.aiText, reading: next.aiReading, zh: next.aiZh });
        }
        render();
      }
    });

    // PWA Install Prompt & Offline Service Worker
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      UI.deferredInstallPrompt = e;
      renderHeader();
    });
    if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }

    // Boot
    SpeechEngine.init();
    recomputeUnlocks();
    render();

    if (window.LingoTreeCloud) {
      window.LingoTreeCloud.init({
        getLocalState: () => STATE,
        onAuthChange: (user) => {
          UI.cloudUser = user;
          UI.cloudError = "";
          if (!user) {
            UI.cloudStatus = "offline";
          }
          renderHeader();
          if (UI.cloudModalOpen) openCloudSyncModal();
        },
        onSyncStatus: (info) => {
          UI.cloudStatus = info.status || "offline";
          UI.cloudLastSyncAt = info.lastSyncAt || UI.cloudLastSyncAt;
          UI.cloudError = info.error || "";
          if (info.popupBlockedUrl) UI.cloudPopupBlockedUrl = info.popupBlockedUrl;
          renderHeader();
          if (UI.cloudModalOpen) openCloudSyncModal();
        },
        onCloudState: (remoteState, meta) => {
          const prevTab = STATE.activeTab;
          const prevSelected = STATE.selectedNodeId;
          const prevLang = STATE.activeLang;
          STATE = normalizeStateShape({
            ...STATE,
            speechRate: remoteState.speechRate || STATE.speechRate,
            corpusMode: remoteState.corpusMode || STATE.corpusMode,
            langs: remoteState.langs || STATE.langs
          });
          STATE.activeTab = prevTab;
          STATE.activeLang = LANGUAGE_PACKS[prevLang] ? prevLang : (remoteState.activeLang || "ja");
          if (LANGUAGE_PACKS[STATE.activeLang].nodes.find(n => n.id === prevSelected)) {
            STATE.selectedNodeId = prevSelected;
          } else {
            STATE.selectedNodeId = LANGUAGE_PACKS[STATE.activeLang].nodes[0].id;
          }
          SpeechEngine.rate = STATE.speechRate || 1.0;
          recomputeUnlocks();
          saveState(true);
          render();
          if (UI.cloudModalOpen) openCloudSyncModal();
          showToast(
            meta && meta.isInitialMerge ? "☁️ 已完成云端与本地数据合并同步" : "☁️ 已从其他设备同步最新学习进度",
            "success"
          );
        },
        onError: (err) => {
          UI.cloudError = err && err.message ? err.message : String(err);
          showToast("云端同步遇到异常，本地进度不受影响", "warn");
          renderHeader();
          if (UI.cloudModalOpen) openCloudSyncModal();
        }
      });
    }
  })();
  