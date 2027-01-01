// ============================================================
// app.js — 算法分析与设计零基础期末冲刺总站 · 核心交互与状态引擎
// ============================================================

const STORE_KEY = "algo_exam_2027_v1";

function loadStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme || "",
        planMode: parsed.planMode || "plan5",
        planDone: parsed.planDone || {},
        chaptersDone: parsed.chaptersDone || {},
        bigDone: parsed.bigDone || {},
        flashMaster: parsed.flashMaster || {},
        wrongIds: parsed.wrongIds || {},
        mcqDoneOk: parsed.mcqDoneOk || {},
        tfDoneOk: parsed.tfDoneOk || {},
        zhanMode: parsed.zhanMode !== false
      };
    }
  } catch (e) {}
  return {
    theme: "",
    planMode: "plan5",
    planDone: {},
    chaptersDone: {},
    bigDone: {},
    flashMaster: {},
    wrongIds: {}, // key: "mcq_12" or "tf_45" -> true
    mcqDoneOk: {},
    tfDoneOk: {},
    zhanMode: true
  };
}

let STATE = loadStore();
function saveStore() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(STATE)); } catch (e) {}
  updateOverallProgress();
}

function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// ========== NAVIGATION & PROGRESS ==========
function goView(viewId, param) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  const target = document.getElementById("view-" + viewId);
  if (target) target.classList.add("active");
  document.querySelectorAll(".nav-item").forEach(n => {
    n.classList.toggle("active", n.dataset.view === viewId);
  });
  document.getElementById("sidebar")?.classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (viewId === "chapters" && typeof param === "number") {
    selectChapter(param);
  } else if (viewId === "lab" && typeof param === "string") {
    switchLabTab(param);
  } else if (viewId === "big" && typeof param === "string") {
    const sel = document.getElementById("big-cat");
    if (sel) { sel.value = param; renderBigList(); }
  } else if (viewId === "practice" && typeof param === "string") {
    switchPractice(param);
  }
}

function updateOverallProgress() {
  const chCount = Object.values(STATE.chaptersDone || {}).filter(Boolean).length;
  const bCount = Object.values(STATE.bigDone || {}).filter(Boolean).length;
  const fCount = Object.values(STATE.flashMaster || {}).filter(Boolean).length;
  const wrongCnt = Object.keys(STATE.wrongIds || {}).filter(k => STATE.wrongIds[k]).length;

  const totalUnits = CHAPTERS.length + BIG_PROBLEMS.length + FLASHCARDS.length;
  const doneUnits = chCount + bCount + fCount;
  const pct = totalUnits ? Math.round((doneUnits / totalUnits) * 100) : 0;

  const pctEl = document.getElementById("overall-pct");
  const barEl = document.getElementById("overall-bar");
  const detEl = document.getElementById("overall-detail");
  const wbEl = document.getElementById("wrong-badge");
  if (pctEl) pctEl.textContent = pct + "%";
  if (barEl) barEl.style.width = pct + "%";
  if (detEl) detEl.textContent = `专题 ${chCount}/${CHAPTERS.length} · 大题 ${bCount}/${BIG_PROBLEMS.length} · 记忆卡 ${fCount}/${FLASHCARDS.length}`;
  if (wbEl) wbEl.textContent = wrongCnt;
}

// ========== VIEW 1: HOME ==========
function renderHome() {
  const tg = document.getElementById("trap-grid");
  if (tg) {
    tg.innerHTML = EXAM_TRAPS.map(t =>
      `<div class="trap-item"><b>${t.title}</b><div>${t.desc}</div></div>`
    ).join("");
  }
  const statObj = document.getElementById("stat-obj-cnt");
  const statBig = document.getElementById("stat-big-cnt");
  const tabMcq = document.getElementById("tab-mcq-cnt");
  const tabTf = document.getElementById("tab-tf-cnt");
  if (statObj) statObj.textContent = MCQ_BANK.length + TF_BANK.length;
  if (statBig) statBig.textContent = BIG_PROBLEMS.length;
  if (tabMcq) tabMcq.textContent = MCQ_BANK.length;
  if (tabTf) tabTf.textContent = TF_BANK.length;
  renderPlan();
}

function switchPlan(mode) {
  STATE.planMode = mode;
  saveStore();
  renderPlan();
}

function renderPlan() {
  const days = STUDY_PLANS[STATE.planMode] || STUDY_PLANS.plan5;
  document.querySelectorAll("[data-plan]").forEach(b => b.classList.toggle("active", b.dataset.plan === STATE.planMode));
  const cont = document.getElementById("plan-container");
  if (!cont) return;
  cont.innerHTML = days.map(d => {
    const doneCnt = d.tasks.filter(t => STATE.planDone[t.id]).length;
    return `<div class="plan-day">
      <div class="plan-day-head">
        <strong>${d.day}</strong>
        <span class="tag ${doneCnt === d.tasks.length ? "good" : "blue"}">${doneCnt}/${d.tasks.length} · ${d.goal}</span>
      </div>
      ${d.tasks.map(t => {
        const paramLit = typeof t.param === "string" ? `'${t.param}'` : (t.param !== undefined ? t.param : "undefined");
        return `<div class="plan-task ${STATE.planDone[t.id] ? "done" : ""}">
          <input type="checkbox" ${STATE.planDone[t.id] ? "checked" : ""} onchange="togglePlanTask('${t.id}', this.checked)" />
          <span style="flex:1;" onclick="togglePlanTask('${t.id}', !STATE.planDone['${t.id}'])">${t.text}</span>
          <button class="btn small soft" onclick="goView('${t.view}', ${paramLit})">前往 →</button>
        </div>`;
      }).join("")}
    </div>`;
  }).join("");
}

function togglePlanTask(id, checked) {
  STATE.planDone[id] = checked;
  saveStore();
  renderPlan();
}

// ========== VIEW 2: CHAPTERS ==========
let activeChapterIdx = 0;
function renderChapterTabs() {
  const el = document.getElementById("chapter-tabs");
  if (!el) return;
  el.innerHTML = CHAPTERS.map((c, i) =>
    `<button class="chap-pill ${i === activeChapterIdx ? "active" : ""} ${STATE.chaptersDone[c.id] ? "learned" : ""}" onclick="selectChapter(${i})">
      ${STATE.chaptersDone[c.id] ? "✅ " : ""}${c.short}
    </button>`
  ).join("");
}

function selectChapter(idx) {
  activeChapterIdx = idx;
  renderChapterTabs();
  const c = CHAPTERS[idx];
  const learned = !!STATE.chaptersDone[c.id];
  const el = document.getElementById("chapter-content");
  if (!el) return;
  el.innerHTML = `
    <div class="card">
      <div class="card-header-row">
        <div class="card-title" style="margin:0;">${c.title}</div>
        <button class="btn ${learned ? "good" : "primary"}" onclick="toggleChapterDone('${c.id}')">
          ${learned ? "✅ 本专题已学完（点击取消）" : "☑ 标记本专题已学完"}
        </button>
      </div>
    </div>
    ${c.body}
    <div style="display:flex;justify-content:space-between;margin-top:16px;">
      <button class="btn" ${idx === 0 ? "disabled" : ""} onclick="selectChapter(${Math.max(0, idx - 1)})">← 上一专题</button>
      <button class="btn primary" ${idx === CHAPTERS.length - 1 ? "disabled" : ""} onclick="selectChapter(${Math.min(CHAPTERS.length - 1, idx + 1)})">下一专题 →</button>
    </div>
  `;
}

function toggleChapterDone(chId) {
  STATE.chaptersDone[chId] = !STATE.chaptersDone[chId];
  saveStore();
  selectChapter(activeChapterIdx);
}

// ========== VIEW 4: BIG PROBLEMS STUDIO ==========
function renderBigList() {
  const cat = document.getElementById("big-cat")?.value || "all";
  const st = document.getElementById("big-status")?.value || "all";
  const okCnt = BIG_PROBLEMS.filter(b => STATE.bigDone[b.id]).length;
  const okEl = document.getElementById("big-ok-cnt");
  const totEl = document.getElementById("big-total-cnt");
  if (okEl) okEl.textContent = okCnt;
  if (totEl) totEl.textContent = BIG_PROBLEMS.length;

  const list = BIG_PROBLEMS.filter(b => {
    if (cat !== "all" && b.cat !== cat) return false;
    if (st === "done" && !STATE.bigDone[b.id]) return false;
    if (st === "todo" && STATE.bigDone[b.id]) return false;
    return true;
  });
  const showEl = document.getElementById("big-showing");
  if (showEl) showEl.textContent = `当前显示 ${list.length} / ${BIG_PROBLEMS.length} 道大题`;

  const container = document.getElementById("big-list");
  if (!container) return;
  container.innerHTML = list.map(b => {
    const done = !!STATE.bigDone[b.id];
    const labBtn = b.labTab ? `<button class="btn small soft" onclick="goView('lab', '${b.labTab}')">🧮 打开对应演算器</button>` : "";
    return `<div class="q-card" id="big-card-${b.id}">
      <div class="q-meta">
        <span class="tag blue">#${b.id} · ${b.cat}</span>
        <span class="tag purple">${b.src}</span>
        <span class="tag">${b.complexity}</span>
        ${done ? '<span class="tag good">✅ 已掌握</span>' : '<span class="tag warn">待练习</span>'}
        <div style="margin-left:auto;display:flex;gap:6px;flex-wrap:wrap;">
          ${labBtn}
          <button class="btn small ${done ? "good" : ""}" onclick="toggleBigDone(${b.id})">${done ? "✅ 已掌握" : "标记已掌握"}</button>
        </div>
      </div>
      <div class="card-title" style="font-size:16px;margin-bottom:6px;">${b.title}</div>
      <div class="muted" style="margin-bottom:10px;"><b>题目要求：</b>${b.prompt}</div>
      <div class="analogy-box" style="margin:8px 0;"><strong>💡 零基础核心思路：</strong>${b.idea}</div>
      ${b.trace ? `<details class="fold" open><summary>📝 手算样例逐步追踪（先自己算再对照）</summary><div style="white-space:pre-wrap;font-size:13.8px;line-height:1.72;">${escapeHtml(b.trace)}</div></details>` : ""}
      <details class="fold">
        <summary>💻 展开标准伪代码 / C++ 参考代码与考场防坑点</summary>
        <pre class="code-block"><code>${escapeHtml(b.code)}</code></pre>
        ${b.note ? `<div class="pitfall-box" style="margin-top:8px;"><strong>⚠️ 易错提醒：</strong>${b.note}</div>` : ""}
      </details>
    </div>`;
  }).join("");
}

function toggleBigDone(id) {
  STATE.bigDone[id] = !STATE.bigDone[id];
  saveStore();
  renderBigList();
}

// ========== VIEW 5: FLASHCARDS ==========
let flashFilter = "all";
let flashIdx = 0;

function getFlashList() {
  return flashFilter === "todo" ? FLASHCARDS.filter(c => !STATE.flashMaster[c.id]) : FLASHCARDS;
}
function setFlashFilter(m) { flashFilter = m; flashIdx = 0; renderFlash(); }
function renderFlash() {
  const masterCnt = FLASHCARDS.filter(c => STATE.flashMaster[c.id]).length;
  const okEl = document.getElementById("f-ok-cnt");
  const todoEl = document.getElementById("f-todo-cnt");
  if (okEl) okEl.textContent = masterCnt;
  if (todoEl) todoEl.textContent = FLASHCARDS.length - masterCnt;

  const list = getFlashList();
  const stage = document.getElementById("flash-stage");
  if (!stage) return;
  if (!list.length) {
    stage.innerHTML = `<div class="flash-card"><div class="flash-q">🎉 全部 ${FLASHCARDS.length} 张核心概念与复杂度翻牌卡已全部标记为【已牢记】！</div><p class="muted">可点击上方「全部 (${FLASHCARDS.length})」随时抽查巩固。</p></div>`;
    return;
  }
  if (flashIdx >= list.length) flashIdx = 0;
  const c = list[flashIdx];
  const isOk = !!STATE.flashMaster[c.id];
  stage.innerHTML = `
    <div class="flash-card" id="active-flash" onclick="this.classList.toggle('flipped')">
      <div class="q-meta">
        <span class="tag blue">卡片 ${flashIdx + 1} / ${list.length}</span>
        <span class="tag purple">${c.cat}</span>
        ${isOk ? '<span class="tag good">✅ 已牢记</span>' : '<span class="tag warn">待背诵</span>'}
      </div>
      <div class="flash-q">${c.q}</div>
      <div class="muted">👆 点击卡片（或按 <code>Space</code> 空格键）翻转查看【采分关键词骨架 + 零基础速记】</div>
      <div class="flash-ans">
        <div class="kw-strip">🔑 核心关键词：${c.kw}</div>
        <div>${escapeHtml(c.a)}</div>
      </div>
    </div>
  `;
}
function moveFlash(delta) {
  const list = getFlashList();
  if (!list.length) return;
  flashIdx = (flashIdx + delta + list.length) % list.length;
  renderFlash();
}
function markFlash(ok) {
  const list = getFlashList();
  if (!list.length) return;
  const c = list[flashIdx];
  STATE.flashMaster[c.id] = ok;
  saveStore();
  if (flashFilter === "todo" && ok) renderFlash();
  else moveFlash(1);
}

// ========== BAICIZHAN-STYLE ZHAN (SPACED-REQUEUE) DRILL ENGINE ==========
function createZhanDeck(items) {
  return {
    base: [...items],
    queue: [...items],
    idx: 0,
    session: {},
    slain: new Set(),
    wrongCnt: {},
    requeueTotal: 0,
    finished: false
  };
}

function zhanPendingCount(deck) {
  let n = 0;
  for (const k in deck.wrongCnt) {
    if (deck.wrongCnt[k] > 0 && !deck.slain.has(k)) n++;
  }
  return n;
}

function zhanRevengeSlainCount(deck) {
  let n = 0;
  for (const k in deck.wrongCnt) {
    if (deck.wrongCnt[k] > 0 && deck.slain.has(k)) n++;
  }
  return n;
}

function zhanSyncUnslain(deck) {
  const queued = new Set();
  for (let i = 0; i < deck.queue.length; i++) {
    if (!deck.session[i]?.done) queued.add(String(deck.queue[i].id));
  }
  let added = 0;
  for (const q of deck.base) {
    const k = String(q.id);
    if (!deck.slain.has(k) && !queued.has(k)) {
      deck.queue.push(q);
      queued.add(k);
      added++;
    }
  }
  return added;
}

function zhanRecordAnswer(deck, zhanEnabled, q, ok, sel) {
  const curIdx = deck.idx;
  if (deck.session[curIdx]?.done) return null;
  const k = String(q.id);
  const prevMiss = deck.wrongCnt[k] || 0;
  let requeueSteps = 0;
  let missNum = prevMiss;
  if (ok) {
    deck.slain.add(k);
  } else {
    missNum = prevMiss + 1;
    deck.wrongCnt[k] = missNum;
    if (zhanEnabled) {
      const gap = missNum === 1 ? 3 : 2;
      const remaining = deck.queue.length - (curIdx + 1);
      const insertPos = curIdx + 1 + Math.min(remaining, gap);
      deck.queue.splice(insertPos, 0, q);
      requeueSteps = insertPos - curIdx;
      deck.requeueTotal++;
    }
  }
  deck.session[curIdx] = { done: true, ok, sel, prevMiss, missNum, requeueSteps };
  return deck.session[curIdx];
}

function zhanMove(deck, delta, zhanEnabled) {
  if (!deck.queue.length) return;
  if (deck.finished) {
    if (delta < 0) {
      deck.finished = false;
      deck.idx = Math.max(0, deck.queue.length - 1);
    }
    return;
  }
  if (delta > 0) {
    if (deck.idx < deck.queue.length - 1) {
      deck.idx++;
    } else if (zhanEnabled) {
      let firstTodo = deck.queue.findIndex((_, i) => !deck.session[i]?.done);
      if (firstTodo < 0 && deck.slain.size < deck.base.length) {
        const added = zhanSyncUnslain(deck);
        if (added > 0) firstTodo = deck.queue.findIndex((_, i) => !deck.session[i]?.done);
      }
      if (firstTodo >= 0) deck.idx = firstTodo;
      else deck.finished = true;
    } else {
      deck.idx = 0;
    }
  } else {
    if (zhanEnabled) deck.idx = Math.max(0, deck.idx + delta);
    else deck.idx = (deck.idx + delta + deck.queue.length) % deck.queue.length;
  }
}

function zhanFeedbackBanner(st, zhanEnabled) {
  if (!st || !st.done) return "";
  if (st.ok) {
    if (st.prevMiss > 0) {
      return `<div style="margin-bottom:6px;font-weight:800;color:var(--good);">🔥 复仇斩杀成功！（本题曾错 ${st.prevMiss} 次，现已彻底攻克斩杀！）</div>`;
    }
    return `<div style="margin-bottom:6px;font-weight:800;color:var(--good);">${zhanEnabled ? "⚔️ 一刀斩杀成功！已计入本轮已斩进度" : "✅ 回答正确！"}</div>`;
  }
  if (zhanEnabled) {
    const waitMsg = st.requeueSteps <= 1 ? "点「下一题」立刻重刷" : `约 ${st.requeueSteps - 1} 题后再次出现`;
    return `<div style="margin-bottom:6px;font-weight:800;color:var(--bad);">🔁 未斩，回炉重练（第 ${st.missNum} 次做错）！已自动插回队列（${waitMsg}），直到做对斩杀为止！</div>`;
  }
  return `<div style="margin-bottom:6px;font-weight:800;color:var(--bad);">❌ 回答错误（开启「⚔️ 斩题模式」可自动回炉重刷直到做对）</div>`;
}

function zhanNextLabel(deck, st, zhanEnabled) {
  if (!zhanEnabled) return "下一题 →";
  if (st?.done && !st.ok && st.requeueSteps === 1) return "🔁 立刻重刷此题 →";
  if (st?.done && deck.idx === deck.queue.length - 1) {
    const hasTodo = deck.queue.some((_, i) => !deck.session[i]?.done);
    if (!hasTodo && deck.slain.size >= deck.base.length) return "🏆 查看斩杀通关战报 →";
    if (hasTodo) return "⏩ 跳转未完成题 →";
  }
  return "下一题 →";
}

function zhanVictoryCard(deck, restartFn, shuffleFn, backFn) {
  const rev = zhanRevengeSlainCount(deck);
  const firstTry = deck.base.length - rev;
  return `<div class="card" style="text-align:center;padding:28px 20px;border:2px solid var(--good);">
    <div style="font-size:40px;margin-bottom:8px;">🏆⚔️</div>
    <div class="card-title" style="font-size:20px;margin-bottom:8px;">恭喜！本轮 ${deck.base.length} 道题已全部斩杀通关！</div>
    <p class="muted" style="margin:0 0 16px;">做错过的题全部复仇重做并斩杀，真正做到每道题都不放过！</p>
    <div style="display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin-bottom:18px;">
      <span class="tag good" style="font-size:13.5px;padding:6px 12px;">⚔️ 一次斩杀：${firstTry} 题</span>
      <span class="tag warn" style="font-size:13.5px;padding:6px 12px;">🔥 复仇斩杀：${rev} 题</span>
      <span class="tag purple" style="font-size:13.5px;padding:6px 12px;">🔁 累计回炉：${deck.requeueTotal} 次</span>
    </div>
    <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
      <button class="btn primary" onclick="${shuffleFn}">🔀 随机打乱再来一轮</button>
      <button class="btn soft" onclick="${restartFn}">↺ 按原序重刷本轮</button>
      <button class="btn" onclick="${backFn}">← 回看上一题</button>
    </div>
  </div>`;
}

// ========== VIEW 6: PRACTICE CENTER (ZHAN MODE) ==========
let pMode = "mcq";
let mcqCat = "all";
let mcqSrc = "all";
let mcqDeck = createZhanDeck([]);

let tfCat = "all";
let tfSrc = "all";
let tfDeck = createZhanDeck([]);

let wrongSession = {};

function isZhanOn() {
  return STATE.zhanMode !== false;
}

function toggleZhanMode() {
  STATE.zhanMode = !isZhanOn();
  if (STATE.zhanMode) {
    zhanSyncUnslain(mcqDeck);
    zhanSyncUnslain(tfDeck);
  }
  saveStore();
  renderPractice();
}

function switchPractice(mode) {
  pMode = mode;
  document.querySelectorAll("[data-pmode]").forEach(b => b.classList.toggle("active", b.dataset.pmode === mode));
  renderPractice();
}

function rebuildMcqList() {
  const list = MCQ_BANK.filter(q => {
    if (mcqCat !== "all" && q.cat !== mcqCat) return false;
    if (mcqSrc === "guide" && !q.src.includes("指导书")) return false;
    if (mcqSrc === "choice" && !q.src.includes("选择判断")) return false;
    if (mcqSrc === "supplement" && !q.src.startsWith("补充·")) return false;
    if (mcqSrc === "wrong" && !STATE.wrongIds["mcq_" + q.id]) return false;
    return true;
  });
  mcqDeck = createZhanDeck(list);
}

function rebuildTfList() {
  const list = TF_BANK.filter(q => {
    if (tfCat !== "all" && q.cat !== tfCat) return false;
    if (tfSrc === "orig" && q.src.startsWith("补充·")) return false;
    if (tfSrc === "supplement" && !q.src.startsWith("补充·")) return false;
    if (tfSrc === "wrong" && !STATE.wrongIds["tf_" + q.id]) return false;
    return true;
  });
  tfDeck = createZhanDeck(list);
}

function shuffleArr(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function shuffleMcqDeck() {
  const arr = [...mcqDeck.base];
  shuffleArr(arr);
  mcqDeck = createZhanDeck(arr);
  renderPractice();
}
function restartMcqDeck() {
  mcqDeck = createZhanDeck(mcqDeck.base);
  renderPractice();
}
function shuffleTfDeck() {
  const arr = [...tfDeck.base];
  shuffleArr(arr);
  tfDeck = createZhanDeck(arr);
  renderPractice();
}
function restartTfDeck() {
  tfDeck = createZhanDeck(tfDeck.base);
  renderPractice();
}

function renderPractice() {
  const body = document.getElementById("practice-body");
  if (!body) return;
  if (pMode === "mcq") renderMcqPanel(body);
  else if (pMode === "tf") renderTfPanel(body);
  else renderWrongPanel(body);
}

function renderMcqPanel(container) {
  if (!mcqDeck.base.length && mcqCat === "all" && mcqSrc === "all") rebuildMcqList();
  const zhanOn = isZhanOn();
  const pend = zhanPendingCount(mcqDeck);
  const pct = mcqDeck.base.length
    ? (zhanOn ? Math.round((mcqDeck.slain.size / mcqDeck.base.length) * 100) : Math.round(((mcqDeck.idx + 1) / mcqDeck.queue.length) * 100))
    : 0;

  let cardHtml = `<div class="card">当前筛选条件下暂无题目。</div>`;
  if (mcqDeck.finished) {
    cardHtml = zhanVictoryCard(mcqDeck, "restartMcqDeck()", "shuffleMcqDeck()", "moveMcq(-1)");
  } else if (mcqDeck.queue.length) {
    const q = mcqDeck.queue[mcqDeck.idx];
    const st = mcqDeck.session[mcqDeck.idx] || { done: false, ok: false, sel: "" };
    const wKey = "mcq_" + q.id;
    const prevWrong = mcqDeck.wrongCnt[String(q.id)] || 0;
    const isRevenge = prevWrong > 0 && !st.done;

    cardHtml = `<div class="q-card" style="${isRevenge ? "border-left:4px solid var(--bad);" : ""}">
      <div class="q-meta">
        <span class="tag blue">队列 ${mcqDeck.idx + 1} / ${mcqDeck.queue.length} · 题 #${q.id}</span>
        <span class="tag purple">${q.cat}</span>
        <span class="tag">${q.src}</span>
        ${isRevenge ? `<span class="tag bad" style="font-weight:700;">🔁 回炉复仇题（已错 ${prevWrong} 次 · 做对即斩！）</span>` : ""}
        ${STATE.wrongIds[wKey] ? '<span class="tag bad">🔥 错题本</span>' : ""}
      </div>
      <div class="q-stem">${escapeHtml(q.q)}</div>
      <div class="opts">
        ${q.opts.map(o => {
          const k = o[0];
          let cls = "opt-btn";
          if (st.done) {
            if (k === q.ans) cls += " correct";
            else if (st.sel === k) cls += " wrong";
          }
          return `<button class="${cls}" onclick="pickMcq('${k}')">${escapeHtml(o)}</button>`;
        }).join("")}
      </div>
      <div class="exp-box ${st.done ? "show" : ""}" style="${st.done ? (st.ok ? "border-left-color:var(--good);background:var(--good-soft);" : "border-left-color:var(--bad);background:var(--bad-soft);") : ""}">
        ${zhanFeedbackBanner(st, zhanOn)}
        <b>正确答案：${q.ans}</b><br/><b>解析：</b>${escapeHtml(q.exp)}
      </div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
      <button class="btn" onclick="moveMcq(-1)">← 上一题</button>
      <div class="filter-row">
        <span class="muted">队列跳至：</span>
        <input type="number" min="1" max="${mcqDeck.queue.length}" value="${mcqDeck.idx + 1}" style="width:74px;padding:5px 8px;" onchange="jumpMcq(this.value)" />
      </div>
      <button class="btn primary" onclick="moveMcq(1)">${zhanNextLabel(mcqDeck, st, zhanOn)}</button>
    </div>`;
  }

  const suppMcqCnt = MCQ_BANK.filter(x => x.src.startsWith("补充·")).length;
  const guideMcqCnt = MCQ_BANK.filter(x => x.src.includes("指导书")).length;
  const choiceMcqCnt = MCQ_BANK.filter(x => x.src.includes("选择判断")).length;
  const wrongMcqCnt = MCQ_BANK.filter(x => STATE.wrongIds["mcq_" + x.id]).length;

  container.innerHTML = `
    <div class="card">
      <div class="card-header-row">
        <div>
          <span class="tag good">⚔️ 本轮已斩 ${mcqDeck.slain.size} / ${mcqDeck.base.length}</span>
          <span class="tag ${pend > 0 ? "bad" : "blue"}">🔁 待复仇 ${pend} 题</span>
          <span class="tag blue">累计掌握 ${Object.keys(STATE.mcqDoneOk || {}).length}/${MCQ_BANK.length}</span>
        </div>
        <div class="filter-row">
          <select onchange="mcqSrc=this.value;rebuildMcqList();renderPractice()">
            <option value="all" ${mcqSrc === "all" ? "selected" : ""}>全部来源 (${MCQ_BANK.length})</option>
            <option value="supplement" ${mcqSrc === "supplement" ? "selected" : ""}>✨ 仅刷最新补充题库 (${suppMcqCnt})</option>
            <option value="guide" ${mcqSrc === "guide" ? "selected" : ""}>⭐ 任务指导书原题 (${guideMcqCnt})</option>
            <option value="choice" ${mcqSrc === "choice" ? "selected" : ""}>选择判断原题 (${choiceMcqCnt})</option>
            <option value="wrong" ${mcqSrc === "wrong" ? "selected" : ""}>🔥 仅刷单选错题本 (${wrongMcqCnt})</option>
          </select>
          <select onchange="mcqCat=this.value;rebuildMcqList();renderPractice()">
            <option value="all" ${mcqCat === "all" ? "selected" : ""}>全部专题</option>
            <option value="基础与复杂度" ${mcqCat === "基础与复杂度" ? "selected" : ""}>基础与复杂度</option>
            <option value="分治与排序" ${mcqCat === "分治与排序" ? "selected" : ""}>分治与排序查找</option>
            <option value="动态规划" ${mcqCat === "动态规划" ? "selected" : ""}>动态规划</option>
            <option value="贪心与图论" ${mcqCat === "贪心与图论" ? "selected" : ""}>贪心与图论</option>
            <option value="回溯与分支限界" ${mcqCat === "回溯与分支限界" ? "selected" : ""}>回溯与分支限界</option>
            <option value="概率与NP完全" ${mcqCat === "概率与NP完全" ? "selected" : ""}>概率算法与 NP</option>
          </select>
          <button class="btn small ${zhanOn ? "good" : ""}" onclick="toggleZhanMode()">${zhanOn ? "⚔️ 斩题模式：开" : "📖 普通模式"}</button>
          <button class="btn small soft" onclick="shuffleMcqDeck()">🔀 打乱</button>
          <button class="btn small" onclick="restartMcqDeck()">↺ 重开</button>
        </div>
      </div>
      <div class="progress-track" style="margin-top:10px;"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>
    ${cardHtml}
  `;
}

function pickMcq(k) {
  const q = mcqDeck.queue[mcqDeck.idx];
  if (!q) return;
  const ok = k === q.ans;
  if (!zhanRecordAnswer(mcqDeck, isZhanOn(), q, ok, k)) return;
  const wKey = "mcq_" + q.id;
  if (ok) {
    STATE.mcqDoneOk[q.id] = true;
  } else {
    STATE.wrongIds[wKey] = true;
  }
  saveStore();
  renderPractice();
}
function moveMcq(d) {
  zhanMove(mcqDeck, d, isZhanOn());
  renderPractice();
}
function jumpMcq(v) {
  if (!mcqDeck.queue.length) return;
  const n = Math.max(1, Math.min(mcqDeck.queue.length, parseInt(v, 10) || 1));
  mcqDeck.finished = false;
  mcqDeck.idx = n - 1;
  renderPractice();
}

function renderTfPanel(container) {
  if (!tfDeck.base.length && tfCat === "all" && tfSrc === "all") rebuildTfList();
  const zhanOn = isZhanOn();
  const pend = zhanPendingCount(tfDeck);
  const pct = tfDeck.base.length
    ? (zhanOn ? Math.round((tfDeck.slain.size / tfDeck.base.length) * 100) : Math.round(((tfDeck.idx + 1) / tfDeck.queue.length) * 100))
    : 0;

  let cardHtml = `<div class="card">当前筛选条件下暂无判断题。</div>`;
  if (tfDeck.finished) {
    cardHtml = zhanVictoryCard(tfDeck, "restartTfDeck()", "shuffleTfDeck()", "moveTf(-1)");
  } else if (tfDeck.queue.length) {
    const q = tfDeck.queue[tfDeck.idx];
    const st = tfDeck.session[tfDeck.idx] || { done: false, ok: false, sel: "" };
    const wKey = "tf_" + q.id;
    const prevWrong = tfDeck.wrongCnt[String(q.id)] || 0;
    const isRevenge = prevWrong > 0 && !st.done;
    const opts = ["正确", "错误"];

    cardHtml = `<div class="q-card" style="${isRevenge ? "border-left:4px solid var(--bad);" : ""}">
      <div class="q-meta">
        <span class="tag blue">队列 ${tfDeck.idx + 1} / ${tfDeck.queue.length} · 题 #${q.id}</span>
        <span class="tag purple">${q.cat}</span>
        <span class="tag">${q.src}</span>
        ${isRevenge ? `<span class="tag bad" style="font-weight:700;">🔁 回炉复仇题（已错 ${prevWrong} 次 · 做对即斩！）</span>` : ""}
        ${STATE.wrongIds[wKey] ? '<span class="tag bad">🔥 错题本</span>' : ""}
      </div>
      <div class="q-stem">${escapeHtml(q.q)}</div>
      <div class="opts">
        ${opts.map(o => {
          let cls = "opt-btn";
          if (st.done) {
            if (o === q.ans) cls += " correct";
            else if (st.sel === o) cls += " wrong";
          }
          return `<button class="${cls}" onclick="pickTf('${o}')">${o === "正确" ? "√ 正确" : "× 错误"}</button>`;
        }).join("")}
      </div>
      <div class="exp-box ${st.done ? "show" : ""}" style="${st.done ? (st.ok ? "border-left-color:var(--good);background:var(--good-soft);" : "border-left-color:var(--bad);background:var(--bad-soft);") : ""}">
        ${zhanFeedbackBanner(st, zhanOn)}
        <b>题库答案：${q.ans === "正确" ? "√ 正确" : "× 错误"}</b><br/><b>解析：</b>${escapeHtml(q.exp)}
      </div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
      <button class="btn" onclick="moveTf(-1)">← 上一题</button>
      <div class="filter-row">
        <span class="muted">队列跳至：</span>
        <input type="number" min="1" max="${tfDeck.queue.length}" value="${tfDeck.idx + 1}" style="width:74px;padding:5px 8px;" onchange="jumpTf(this.value)" />
      </div>
      <button class="btn primary" onclick="moveTf(1)">${zhanNextLabel(tfDeck, st, zhanOn)}</button>
    </div>`;
  }

  const suppTfCnt = TF_BANK.filter(x => x.src.startsWith("补充·")).length;
  const origTfCnt = TF_BANK.length - suppTfCnt;
  const wrongTfCnt = TF_BANK.filter(x => STATE.wrongIds["tf_" + x.id]).length;

  container.innerHTML = `
    <div class="card">
      <div class="card-header-row">
        <div>
          <span class="tag good">⚔️ 本轮已斩 ${tfDeck.slain.size} / ${tfDeck.base.length}</span>
          <span class="tag ${pend > 0 ? "bad" : "blue"}">🔁 待复仇 ${pend} 题</span>
          <span class="tag blue">累计掌握 ${Object.keys(STATE.tfDoneOk || {}).length}/${TF_BANK.length}</span>
        </div>
        <div class="filter-row">
          <select onchange="tfSrc=this.value;rebuildTfList();renderPractice()">
            <option value="all" ${tfSrc === "all" ? "selected" : ""}>全部来源 (${TF_BANK.length})</option>
            <option value="supplement" ${tfSrc === "supplement" ? "selected" : ""}>✨ 仅刷最新补充题库 (${suppTfCnt})</option>
            <option value="orig" ${tfSrc === "orig" ? "selected" : ""}>原选择判断题库 (${origTfCnt})</option>
            <option value="wrong" ${tfSrc === "wrong" ? "selected" : ""}>🔥 仅刷判断错题本 (${wrongTfCnt})</option>
          </select>
          <select onchange="tfCat=this.value;rebuildTfList();renderPractice()">
            <option value="all" ${tfCat === "all" ? "selected" : ""}>全部专题</option>
            <option value="基础与复杂度" ${tfCat === "基础与复杂度" ? "selected" : ""}>基础与复杂度</option>
            <option value="分治与排序" ${tfCat === "分治与排序" ? "selected" : ""}>分治与排序查找</option>
            <option value="动态规划" ${tfCat === "动态规划" ? "selected" : ""}>动态规划</option>
            <option value="贪心与图论" ${tfCat === "贪心与图论" ? "selected" : ""}>贪心与图论</option>
            <option value="回溯与分支限界" ${tfCat === "回溯与分支限界" ? "selected" : ""}>回溯与分支限界</option>
            <option value="概率与NP完全" ${tfCat === "概率与NP完全" ? "selected" : ""}>概率算法与 NP</option>
          </select>
          <button class="btn small ${zhanOn ? "good" : ""}" onclick="toggleZhanMode()">${zhanOn ? "⚔️ 斩题模式：开" : "📖 普通模式"}</button>
          <button class="btn small soft" onclick="shuffleTfDeck()">🔀 打乱</button>
          <button class="btn small" onclick="restartTfDeck()">↺ 重开</button>
        </div>
      </div>
      <div class="progress-track" style="margin-top:10px;"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>
    ${cardHtml}
  `;
}

function pickTf(ans) {
  const q = tfDeck.queue[tfDeck.idx];
  if (!q) return;
  const ok = ans === q.ans;
  if (!zhanRecordAnswer(tfDeck, isZhanOn(), q, ok, ans)) return;
  const wKey = "tf_" + q.id;
  if (ok) {
    STATE.tfDoneOk[q.id] = true;
  } else {
    STATE.wrongIds[wKey] = true;
  }
  saveStore();
  renderPractice();
}
function moveTf(d) {
  zhanMove(tfDeck, d, isZhanOn());
  renderPractice();
}
function jumpTf(v) {
  if (!tfDeck.queue.length) return;
  const n = Math.max(1, Math.min(tfDeck.queue.length, parseInt(v, 10) || 1));
  tfDeck.finished = false;
  tfDeck.idx = n - 1;
  renderPractice();
}

function startWrongZhan(kind) {
  STATE.zhanMode = true;
  saveStore();
  if (kind === "mcq") {
    mcqCat = "all"; mcqSrc = "wrong"; rebuildMcqList(); switchPractice("mcq");
  } else {
    tfCat = "all"; tfSrc = "wrong"; rebuildTfList(); switchPractice("tf");
  }
}

function renderWrongPanel(container) {
  const keys = Object.keys(STATE.wrongIds || {}).filter(k => STATE.wrongIds[k]);
  if (!keys.length) {
    container.innerHTML = `<div class="card"><div class="card-title">🎉 错题本目前空空如也！</div><p class="muted">在单选或判断题库中做错任何题目，都会自动持久化收录到这里，方便考前逐题清零！</p></div>`;
    return;
  }
  const cards = keys.map(wKey => {
    const isMcq = wKey.startsWith("mcq_");
    const id = parseInt(wKey.split("_")[1], 10);
    const q = isMcq ? MCQ_BANK.find(x => x.id === id) : TF_BANK.find(x => x.id === id);
    if (!q) return "";
    const st = wrongSession[wKey] || { done: false, ok: false, sel: "" };
    const opts = isMcq ? q.opts : ["正确", "错误"];
    return `<div class="q-card">
      <div class="q-meta">
        <span class="tag bad">${isMcq ? "单选错题" : "判断错题"}</span>
        <span class="tag purple">${q.cat}</span>
        <span class="tag">${q.src}</span>
        <button class="btn small good" style="margin-left:auto;" onclick="removeWrong('${wKey}')">✅ 已彻底搞懂（移出错题本）</button>
      </div>
      <div class="q-stem">${escapeHtml(q.q)}</div>
      <div class="opts">
        ${opts.map(o => {
          const k = isMcq ? o[0] : o;
          let cls = "opt-btn";
          if (st.done) {
            if (k === q.ans) cls += " correct";
            else if (st.sel === k) cls += " wrong";
          }
          return `<button class="${cls}" onclick="pickWrong('${wKey}','${k}')">${escapeHtml(isMcq ? o : (o === "正确" ? "√ 正确" : "× 错误"))}</button>`;
        }).join("")}
      </div>
      <div class="exp-box ${st.done ? "show" : ""}">
        <b>正确答案：${q.ans}</b><br/><b>解析：</b>${escapeHtml(q.exp)}
      </div>
    </div>`;
  }).join("");

  const wrongMcqN = keys.filter(k => k.startsWith("mcq_")).length;
  const wrongTfN = keys.filter(k => k.startsWith("tf_")).length;
  container.innerHTML = `
    <div class="card">
      <div class="card-header-row">
        <div><strong>个人持久化错题本</strong> · 当前待清零 <span class="tag bad">${keys.length} 题</span>（重做正确可手动移出）</div>
        <div class="filter-row">
          ${wrongMcqN ? `<button class="btn small primary" onclick="startWrongZhan('mcq')">⚔️ 单选错题斩题重刷 (${wrongMcqN})</button>` : ""}
          ${wrongTfN ? `<button class="btn small primary" onclick="startWrongZhan('tf')">⚔️ 判断错题斩题重刷 (${wrongTfN})</button>` : ""}
          <button class="btn small" onclick="wrongSession={};renderPractice()">重置本页作答</button>
        </div>
      </div>
    </div>
    ${cards}
  `;
}

function pickWrong(wKey, k) {
  const isMcq = wKey.startsWith("mcq_");
  const id = parseInt(wKey.split("_")[1], 10);
  const q = isMcq ? MCQ_BANK.find(x => x.id === id) : TF_BANK.find(x => x.id === id);
  if (!q) return;
  wrongSession[wKey] = { done: true, ok: k === q.ans, sel: k };
  renderPractice();
}

function removeWrong(wKey) {
  delete STATE.wrongIds[wKey];
  delete wrongSession[wKey];
  saveStore();
  renderPractice();
}

// ========== VIEW 7: 120-MIN MOCK EXAM ==========
let mockSeconds = 120 * 60;
let mockTimerHandle = null;
let mockGraded = false;
let lastObjScore = 0;

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

function toggleTimer() {
  const btn = document.getElementById("timer-start-btn");
  if (mockTimerHandle) {
    clearInterval(mockTimerHandle);
    mockTimerHandle = null;
    btn.textContent = "▶ 继续计时";
  } else {
    mockTimerHandle = setInterval(() => {
      if (mockSeconds > 0) mockSeconds--;
      const disp = document.getElementById("mock-timer");
      disp.textContent = formatTime(mockSeconds);
      disp.classList.toggle("urgent", mockSeconds <= 900);
      if (mockSeconds === 0) {
        clearInterval(mockTimerHandle);
        mockTimerHandle = null;
        alert("⏰ 120 分钟考试时间到！请点击「交卷批改」查看得分与评分细则。");
      }
    }, 1000);
    btn.textContent = "⏸ 暂停计时";
  }
}

function renderMockPaper() {
  const p = document.getElementById("mock-paper");
  if (!p) return;
  let html = "";

  html += `<div class="card"><div class="card-title">一、单项选择题（共 15 题，每题 2 分，共 30 分）</div>`;
  MOCK_EXAM.single.forEach((item, i) => {
    html += `<div style="padding:11px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:600;margin-bottom:6px;white-space:pre-wrap;">${i + 1}. ${escapeHtml(item.q)}</div>
      <div style="display:grid;gap:5px;">
        ${item.opts.map(o => `<label style="cursor:pointer;"><input type="radio" name="ms-${i}" value="${o[0]}" /> ${escapeHtml(o)}</label>`).join("")}
      </div>
      <div class="exp-box" id="ms-exp-${i}"></div>
    </div>`;
  });
  html += `</div>`;

  html += `<div class="card"><div class="card-title">二、判断题（共 10 题，每题 1 分，共 10 分）</div>`;
  MOCK_EXAM.judge.forEach((item, i) => {
    html += `<div style="padding:10px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:600;margin-bottom:6px;">${i + 1}. ${escapeHtml(item.q)}</div>
      <div style="display:flex;gap:16px;">
        <label style="cursor:pointer;"><input type="radio" name="mj-${i}" value="正确" /> 正确 (√)</label>
        <label style="cursor:pointer;"><input type="radio" name="mj-${i}" value="错误" /> 错误 (×)</label>
      </div>
      <div class="exp-box" id="mj-exp-${i}"></div>
    </div>`;
  });
  html += `</div>`;

  html += `<div class="card"><div class="card-title">三、算法手算追踪与填表大题（共 3 题，每题 10 分，共 30 分）</div>`;
  MOCK_EXAM.traceBig.forEach((item, i) => {
    html += `<div style="padding:12px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:700;margin-bottom:6px;white-space:pre-wrap;">${i + 1}. ${escapeHtml(item.q)}</div>
      <textarea id="mtb-in-${i}" rows="5" style="width:100%;" placeholder="写出完整手算步骤、表格与最终结论..."></textarea>
      <div class="exp-box" id="mtb-exp-${i}">
        <b>标准答案与评分要点（10 分）：</b><div style="white-space:pre-wrap;margin:6px 0;">${escapeHtml(item.ref)}</div>
        <div class="filter-row" style="margin-top:8px;"><b>本题自评得分（0–10分）：</b><input type="number" class="subj-score" min="0" max="10" value="0" oninput="recalcMockTotal()" style="width:80px;" /></div>
      </div>
    </div>`;
  });
  html += `</div>`;

  html += `<div class="card"><div class="card-title">四、算法设计与编程大题（共 3 题，每题 10 分，共 30 分）</div>`;
  MOCK_EXAM.codeBig.forEach((item, i) => {
    html += `<div style="padding:12px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:700;margin-bottom:6px;white-space:pre-wrap;">${i + 1}. ${escapeHtml(item.q)}</div>
      <textarea id="mcb-in-${i}" rows="6" style="width:100%;font-family:Consolas,monospace;" placeholder="写出伪代码或 C/C++ 代码，并分析时间与空间复杂度..."></textarea>
      <div class="exp-box" id="mcb-exp-${i}">
        <b>参考代码与评分要点（10 分）：</b><pre class="code-block"><code>${escapeHtml(item.ref)}</code></pre>
        <div style="margin:6px 0;">${escapeHtml(item.rubric)}</div>
        <div class="filter-row" style="margin-top:8px;"><b>本题自评得分（0–10分）：</b><input type="number" class="subj-score" min="0" max="10" value="0" oninput="recalcMockTotal()" style="width:80px;" /></div>
      </div>
    </div>`;
  });
  html += `</div>`;

  p.innerHTML = html;
}

function gradeMock() {
  if (mockTimerHandle) toggleTimer();
  mockGraded = true;
  let scoreS = 0, scoreJ = 0;

  MOCK_EXAM.single.forEach((item, i) => {
    const sel = document.querySelector(`input[name="ms-${i}"]:checked`)?.value || "";
    const ok = sel === item.ans;
    if (ok) scoreS += 2;
    const box = document.getElementById(`ms-exp-${i}`);
    box.style.borderLeftColor = ok ? "var(--good)" : "var(--bad)";
    box.style.background = ok ? "var(--good-soft)" : "var(--bad-soft)";
    box.innerHTML = `${ok ? "✅ 正确 (+2分)" : `❌ 答错（你选：${sel || "未答"}，正解：${item.ans}）`} ｜ ${escapeHtml(item.exp)}`;
    box.classList.add("show");
  });

  MOCK_EXAM.judge.forEach((item, i) => {
    const sel = document.querySelector(`input[name="mj-${i}"]:checked`)?.value || "";
    const ok = sel === item.ans;
    if (ok) scoreJ += 1;
    const box = document.getElementById(`mj-exp-${i}`);
    box.style.borderLeftColor = ok ? "var(--good)" : "var(--bad)";
    box.style.background = ok ? "var(--good-soft)" : "var(--bad-soft)";
    box.innerHTML = `${ok ? "✅ 正确 (+1分)" : `❌ 答错（你选：${sel || "未答"}，正解：${item.ans}）`} ｜ ${escapeHtml(item.exp)}`;
    box.classList.add("show");
  });

  MOCK_EXAM.traceBig.forEach((_, i) => document.getElementById(`mtb-exp-${i}`).classList.add("show"));
  MOCK_EXAM.codeBig.forEach((_, i) => document.getElementById(`mcb-exp-${i}`).classList.add("show"));

  lastObjScore = scoreS + scoreJ;
  const sum = document.getElementById("mock-summary");
  sum.style.display = "block";
  sum.innerHTML = `<div class="card" style="border-left:5px solid var(--good);">
    <div class="card-title">🎯 客观题自动阅卷完成！（6 道大题标准答案已全部展开，请在下方输入自评分实时汇总总分）</div>
    <div class="grid-4" style="margin-top:10px;">
      <div class="mini-box"><div class="mini-head">客观题得分 (自动)</div><strong style="font-size:20px;">${lastObjScore} / 40</strong><br/><span class="muted">单选${scoreS}/30 · 判断${scoreJ}/10</span></div>
      <div class="mini-box"><div class="mini-head">大题得分 (自评)</div><strong style="font-size:20px;" id="mock-subj-score">0 / 60</strong><br/><span class="muted">在各题参考答案下输入分值</span></div>
      <div class="mini-box"><div class="mini-head">全卷总分</div><strong style="font-size:22px;color:var(--primary);" id="mock-total-score">${lastObjScore} / 100</strong></div>
      <div class="mini-box"><div class="mini-head">用时情况</div><strong>已用 ${formatTime(120 * 60 - mockSeconds)}</strong><br/><span class="muted">目标：客观≥34，总分≥85</span></div>
    </div>
  </div>`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function recalcMockTotal() {
  if (!mockGraded) return;
  let subj = 0;
  document.querySelectorAll(".subj-score").forEach(inp => {
    const max = parseFloat(inp.max) || 0;
    subj += Math.min(max, Math.max(0, parseFloat(inp.value) || 0));
  });
  document.getElementById("mock-subj-score").textContent = `${subj} / 60`;
  document.getElementById("mock-total-score").textContent = `${lastObjScore + subj} / 100`;
}

function resetMock() {
  if (mockTimerHandle) toggleTimer();
  mockSeconds = 120 * 60;
  mockGraded = false;
  document.getElementById("mock-timer").textContent = "120:00";
  document.getElementById("mock-timer").classList.remove("urgent");
  document.getElementById("timer-start-btn").textContent = "▶ 开始计时";
  document.getElementById("mock-summary").style.display = "none";
  renderMockPaper();
}

// ========== GLOBAL INSTANT SEARCH ==========
let SEARCH_INDEX = [];
function buildSearchIndex() {
  const idx = [];
  CHAPTERS.forEach((c, i) => idx.push({ type: "📖 白话专题", title: c.title, text: c.title + " " + c.keywords, action: () => goView("chapters", i) }));
  BIG_PROBLEMS.forEach(b => idx.push({
    type: "💻 大题 #" + b.id, title: `[${b.src}] ${b.title}`,
    text: b.title + " " + b.prompt + " " + b.idea + " " + b.code + " " + b.src,
    action: () => {
      document.getElementById("big-cat").value = "all";
      document.getElementById("big-status").value = "all";
      renderBigList();
      goView("big");
      setTimeout(() => document.getElementById("big-card-" + b.id)?.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
    }
  }));
  FLASHCARDS.forEach((f, i) => idx.push({
    type: "🃏 翻牌记忆卡", title: f.q, text: f.q + " " + f.kw + " " + f.a,
    action: () => { flashFilter = "all"; flashIdx = i; renderFlash(); goView("flash"); }
  }));
  MCQ_BANK.forEach(m => idx.push({
    type: "📝 原题单选", title: `[${m.src}] ${m.q.slice(0, 44)}`,
    text: m.q + " " + m.opts.join(" ") + " " + m.exp + " " + m.src,
    action: () => {
      mcqCat = "all"; mcqSrc = "all"; rebuildMcqList();
      const pos = mcqDeck.queue.findIndex(x => x.id === m.id);
      mcqDeck.idx = pos >= 0 ? pos : 0;
      switchPractice("mcq");
      goView("practice");
    }
  }));
  TF_BANK.forEach(t => idx.push({
    type: "✔️ 原题判断", title: `[${t.src}] ${t.q.slice(0, 44)}`,
    text: t.q + " " + t.exp + " " + t.src,
    action: () => {
      tfCat = "all"; tfSrc = "all"; rebuildTfList();
      const pos = tfDeck.queue.findIndex(x => x.id === t.id);
      tfDeck.idx = pos >= 0 ? pos : 0;
      switchPractice("tf");
      goView("practice");
    }
  }));
  return idx;
}

function initSearch() {
  SEARCH_INDEX = buildSearchIndex();
  const input = document.getElementById("global-search");
  const dd = document.getElementById("search-dropdown");
  if (!input || !dd) return;

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { dd.classList.remove("show"); return; }
    const hits = SEARCH_INDEX.filter(item => item.text.toLowerCase().includes(q)).slice(0, 14);
    if (!hits.length) {
      dd.innerHTML = `<div class="search-hit"><div class="search-hit-sub">未找到「${escapeHtml(q)}」，换个关键词试试（如：主定理、背包、Horspool、Warshall、哈夫曼、N皇后、舍伍德、NP）</div></div>`;
    } else {
      dd.innerHTML = hits.map((h, i) =>
        `<div class="search-hit" data-hit="${i}"><div class="search-hit-title">${h.type} · ${escapeHtml(h.title)}</div></div>`
      ).join("");
      dd.querySelectorAll(".search-hit").forEach((el, i) => {
        el.addEventListener("click", () => {
          hits[i].action();
          dd.classList.remove("show");
          input.value = "";
        });
      });
    }
    dd.classList.add("show");
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrap")) dd.classList.remove("show");
  });
}

// ========== BOOTSTRAP ==========
document.addEventListener("DOMContentLoaded", () => {
  if (STATE.theme === "dark") document.documentElement.dataset.theme = "dark";

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => goView(btn.dataset.view));
  });
  document.getElementById("menu-toggle")?.addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });
  document.getElementById("theme-btn")?.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "" : "dark";
    document.documentElement.dataset.theme = next;
    STATE.theme = next;
    saveStore();
  });
  document.getElementById("reset-all-btn")?.addEventListener("click", () => {
    if (confirm("确定要清空所有本地打卡、专题完成、大题掌握与错题本记录吗？")) {
      localStorage.removeItem(STORE_KEY);
      STATE = loadStore();
      renderHome(); selectChapter(activeChapterIdx); renderBigList(); renderFlash(); renderPractice(); updateOverallProgress();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!document.getElementById("view-flash")?.classList.contains("active")) return;
    if (["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;
    if (e.code === "Space") { e.preventDefault(); document.getElementById("active-flash")?.classList.toggle("flipped"); }
    else if (e.code === "ArrowRight") moveFlash(1);
    else if (e.code === "ArrowLeft") moveFlash(-1);
  });

  renderHome();
  selectChapter(0);
  initLabPresets();
  runMasterLab();
  runKnapsackLab();
  runLcsLab();
  runHuffmanLab();
  renderBigList();
  renderFlash();
  rebuildMcqList();
  rebuildTfList();
  renderPractice();
  renderMockPaper();
  initSearch();
  updateOverallProgress();
});
