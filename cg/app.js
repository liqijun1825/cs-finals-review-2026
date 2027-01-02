// ============================================================
// app.js — 计算机图形学零基础期末冲刺总站 · 核心交互与状态引擎
// ============================================================

const STORE_KEY = "cg_exam_2027_v1";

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
        flashMaster: parsed.flashMaster || {},
        calcDone: parsed.calcDone || {},
        objOk: parsed.objOk || {},
        objWrong: parsed.objWrong || {},
        objDeckSnap: parsed.objDeckSnap || null,
        zhanMode: parsed.zhanMode !== false
      };
    }
  } catch (e) {}
  return {
    theme: "",
    planMode: "plan5",
    planDone: {},
    chaptersDone: {},
    flashMaster: {},
    calcDone: {},
    objOk: {},
    objWrong: {},
    objDeckSnap: null,
    zhanMode: true
  };
}

let STATE = loadStore();
function saveStore() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(STATE)); } catch (e) {}
  updateOverallProgress();
}

// ========== NAVIGATION & PROGRESS ==========
function goView(viewId, param) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  const target = document.getElementById("view-" + viewId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-item").forEach(n => {
    if (viewId === "lab") {
      const tab = typeof param === "string" ? param : (document.querySelector("#lab-tab-bar .seg-btn.active")?.dataset.lab || "raster");
      n.classList.toggle("active", n.dataset.view === "lab" && n.dataset.labtab === tab);
    } else {
      n.classList.toggle("active", n.dataset.view === viewId);
    }
  });

  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (viewId === "chapters" && typeof param === "number") {
    selectChapter(param);
  } else if (viewId === "lab") {
    const tab = typeof param === "string" ? param : "raster";
    switchLabTab(tab);
  }
}

function updateOverallProgress() {
  const chCount = Object.values(STATE.chaptersDone || {}).filter(Boolean).length;
  const fCount = Object.values(STATE.flashMaster || {}).filter(Boolean).length;
  const cCount = Object.values(STATE.calcDone || {}).filter(Boolean).length;
  const totalUnits = CHAPTERS.length + FLASHCARDS.length + CALC_16.length;
  const doneUnits = chCount + fCount + cCount;
  const pct = Math.round((doneUnits / totalUnits) * 100);
  document.getElementById("overall-pct").textContent = pct + "%";
  document.getElementById("overall-bar").style.width = pct + "%";
  document.getElementById("overall-detail").textContent =
    `章节 ${chCount}/${CHAPTERS.length} · 记忆卡 ${fCount}/${FLASHCARDS.length} · 大题 ${cCount}/${CALC_16.length}`;
}

// ========== HOME: TRAPS & STUDY PLAN ==========
function renderHome() {
  document.getElementById("trap-grid").innerHTML = EXAM_TRAPS.map(t =>
    `<div class="trap-item"><b>${t.title}</b><div>${t.desc}</div></div>`
  ).join("");
  renderPlan();
}

function switchPlan(mode, btn) {
  STATE.planMode = mode;
  saveStore();
  document.querySelectorAll("[data-plan]").forEach(b => b.classList.toggle("active", b.dataset.plan === mode));
  renderPlan();
}

function renderPlan() {
  const days = STUDY_PLANS[STATE.planMode] || STUDY_PLANS.plan5;
  document.querySelectorAll("[data-plan]").forEach(b => b.classList.toggle("active", b.dataset.plan === STATE.planMode));
  document.getElementById("plan-container").innerHTML = days.map(d => {
    const doneCnt = d.tasks.filter(t => STATE.planDone[t.id]).length;
    return `<div class="plan-day">
      <div class="plan-day-head">
        <strong>${d.day}</strong>
        <span class="tag ${doneCnt === d.tasks.length ? "good" : "rose"}">${doneCnt}/${d.tasks.length} · ${d.goal}</span>
      </div>
      ${d.tasks.map(t => {
        const paramArg = typeof t.param === "string" ? `'${t.param}'` : (t.param !== undefined ? t.param : "undefined");
        return `<div class="plan-task ${STATE.planDone[t.id] ? "done" : ""}">
          <input type="checkbox" ${STATE.planDone[t.id] ? "checked" : ""} onchange="togglePlanTask('${t.id}', this.checked)" />
          <span style="flex:1;" onclick="togglePlanTask('${t.id}', !STATE.planDone['${t.id}'])">${t.text}</span>
          <button class="btn small soft" onclick="goView('${t.view}', ${paramArg})">前往 →</button>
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
  document.getElementById("chapter-tabs").innerHTML = CHAPTERS.map((c, i) =>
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
  document.getElementById("chapter-content").innerHTML = `
    <div class="card">
      <div class="card-header-row">
        <div class="card-title" style="margin:0;">${c.title}</div>
        <button class="btn ${learned ? "good" : "primary"}" onclick="toggleChapterDone('${c.id}')">
          ${learned ? "✅ 本章已学完（点击取消）" : "☑ 标记本章已学完"}
        </button>
      </div>
    </div>
    ${c.body}
    <div style="display:flex;justify-content:space-between;margin-top:16px;">
      <button class="btn" ${idx === 0 ? "disabled" : ""} onclick="selectChapter(${Math.max(0, idx - 1)})">← 上一章</button>
      <button class="btn primary" ${idx === CHAPTERS.length - 1 ? "disabled" : ""} onclick="selectChapter(${Math.min(CHAPTERS.length - 1, idx + 1)})">下一章 →</button>
    </div>
  `;
}

function toggleChapterDone(chId) {
  STATE.chaptersDone[chId] = !STATE.chaptersDone[chId];
  saveStore();
  selectChapter(activeChapterIdx);
}

function syncDynamicCounts() {
  const objTotal = OBJECTIVE_75.length;
  const flashTotal = FLASHCARDS.length;
  const calcTotal = CALC_16.length;
  const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  setTxt("nav-flash-cnt", flashTotal);
  setTxt("nav-obj-cnt", objTotal);
  setTxt("nav-calc-cnt", calcTotal);
  setTxt("hero-obj-calc", `${objTotal}+${calcTotal}`);
  setTxt("hero-flash-cnt", `${flashTotal}张`);
  setTxt("f-head-cnt", flashTotal);
  setTxt("f-all-cnt", flashTotal);
  setTxt("f-total-cnt", flashTotal);
  setTxt("f-rev-cnt", FLASHCARDS.filter(c => c.cat === "⭐ 上届考后复盘必背").length);
  setTxt("p-obj-head", objTotal);
  setTxt("p-calc-head", calcTotal);
  setTxt("p-obj-tab", objTotal);
  setTxt("p-calc-tab", calcTotal);
}

// ========== HOME QUICK-JUMP HELPERS ==========
function jumpObj(filterKey) {
  setObjFilter(filterKey);
  switchPractice("objective");
  goView("practice");
}
function jumpFlashReview() {
  flashFilter = "review";
  flashIdx = 0;
  renderFlash();
  goView("flash");
}
function jumpFlashById(fid) {
  flashFilter = "all";
  const i = FLASHCARDS.findIndex(c => c.id === fid);
  flashIdx = i >= 0 ? i : 0;
  renderFlash();
  goView("flash");
}
function jumpCalc(filterKey) {
  calcFilter = filterKey || "all";
  switchPractice("calc");
  goView("practice");
}
function jumpCalcById(cid) {
  calcFilter = "all";
  switchPractice("calc");
  goView("practice");
  setTimeout(() => document.getElementById("calc-card-" + cid)?.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
}

// ========== VIEW 4: FLASHCARDS ==========
let flashFilter = "all";
let flashIdx = 0;
function getFlashList() {
  if (flashFilter === "todo") return FLASHCARDS.filter(c => !STATE.flashMaster[c.id]);
  if (flashFilter === "review") return FLASHCARDS.filter(c => c.cat === "⭐ 上届考后复盘必背");
  return FLASHCARDS;
}
function setFlashFilter(m) { flashFilter = m; flashIdx = 0; renderFlash(); }
function renderFlash() {
  const masterCnt = FLASHCARDS.filter(c => STATE.flashMaster[c.id]).length;
  document.getElementById("f-ok-cnt").textContent = masterCnt;
  document.getElementById("f-todo-cnt").textContent = FLASHCARDS.length - masterCnt;

  const list = getFlashList();
  const stage = document.getElementById("flash-stage");
  if (!list.length) {
    stage.innerHTML = `<div class="flash-card"><div class="flash-q">🎉 全部 ${FLASHCARDS.length} 张概念与公式翻牌记忆卡已全部标记为【已牢记】！</div><p class="muted">可以点击上方「全部 (${FLASHCARDS.length})」随时抽查巩固。</p></div>`;
    return;
  }
  if (flashIdx >= list.length) flashIdx = 0;
  const c = list[flashIdx];
  const isOk = !!STATE.flashMaster[c.id];
  stage.innerHTML = `
    <div class="flash-card" id="active-flash" onclick="this.classList.toggle('flipped')">
      <div class="q-meta">
        <span class="tag rose">卡片 ${flashIdx + 1} / ${list.length}</span>
        <span class="tag purple">${c.cat}</span>
        ${c.pastExam ? '<span class="tag gold">⭐ 上届黄标真题</span>' : ''}
        ${isOk ? '<span class="tag good">✅ 已牢记</span>' : '<span class="tag warn">待背诵</span>'}
      </div>
      <div class="flash-q">${escapeHtml(c.q)}</div>
      <div class="muted">👆 点击卡片（或按 <code>Space</code> 空格键）翻转查看【采分关键词骨架 + 满分展开】</div>
      <div class="flash-ans">
        <div class="kw-strip">🔑 采分关键词骨架：${escapeHtml(c.kw)}</div>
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
  if (flashFilter === "todo" && ok) {
    renderFlash();
  } else {
    moveFlash(1);
  }
}

// ========== VIEW 5: PRACTICE CENTER ==========
let pMode = "objective";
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

let objFilter = "all";
let calcFilter = "all";
let objDeck = createZhanDeck(OBJECTIVE_75);
let objWrongSet = new Set();

// ========== ZHAN DECK SNAPSHOT PERSISTENCE ==========
function packZhanDeck(deck, filter) {
  return {
    filter: filter || "all",
    baseIds: deck.base.map(q => String(q.id)),
    queueIds: deck.queue.map(q => String(q.id)),
    idx: deck.idx,
    slain: [...deck.slain],
    wrongCnt: { ...deck.wrongCnt },
    requeueTotal: deck.requeueTotal || 0,
    finished: !!deck.finished,
    session: { ...deck.session }
  };
}

function unpackZhanDeck(snap, allItems, expectedList) {
  if (!snap || !Array.isArray(snap.baseIds) || !Array.isArray(snap.queueIds)) return null;
  const map = new Map(allItems.map(q => [String(q.id), q]));
  const base = snap.baseIds.map(id => map.get(String(id))).filter(Boolean);
  const queue = snap.queueIds.map(id => map.get(String(id))).filter(Boolean);
  if (!base.length || !queue.length) return null;

  const slain = new Set((snap.slain || []).map(String).filter(id => map.has(id)));
  const session = {};
  if (snap.session && typeof snap.session === "object") {
    for (const [k, v] of Object.entries(snap.session)) {
      const i = Number(k);
      if (i >= 0 && i < queue.length && v && typeof v === "object") session[i] = v;
    }
  }
  const deck = {
    base, queue,
    idx: Math.max(0, Math.min(queue.length - 1, Number(snap.idx) || 0)),
    session, slain,
    wrongCnt: snap.wrongCnt && typeof snap.wrongCnt === "object" ? { ...snap.wrongCnt } : {},
    requeueTotal: Number(snap.requeueTotal) || 0,
    finished: !!snap.finished
  };
  if (expectedList && snap.filter === "all") {
    const have = new Set(deck.base.map(q => String(q.id)));
    let firstAddedIdx = -1;
    for (const q of expectedList) {
      const k = String(q.id);
      if (!have.has(k)) {
        if (firstAddedIdx < 0) firstAddedIdx = deck.queue.length;
        deck.base.push(q);
        deck.queue.push(q);
        have.add(k);
      }
    }
    if (firstAddedIdx >= 0 && deck.finished) {
      deck.finished = false;
      deck.idx = firstAddedIdx;
    }
  }
  return deck;
}

function getCgObjList(f) {
  if (f === "all") return [...OBJECTIVE_75];
  if (f === "review") return OBJECTIVE_75.filter(x => x.review);
  if (f === "pastexam") return OBJECTIVE_75.filter(x => x.pastExam);
  if (f === "new38") return OBJECTIVE_75.slice(150);
  if (f === "unslain") return OBJECTIVE_75.filter(x => !(STATE.objOk && STATE.objOk[x.id]));
  if (f === "wrong") return OBJECTIVE_75.filter(x => STATE.objWrong && STATE.objWrong[x.id]);
  if (f === "judge") return OBJECTIVE_75.filter(x => x.type === "judge");
  if (f === "single") return OBJECTIVE_75.filter(x => x.type === "single");
  if (f === "multi") return OBJECTIVE_75.filter(x => x.type === "multi");
  if (f === "fill") return OBJECTIVE_75.filter(x => x.type === "fill");
  return OBJECTIVE_75.filter(x => x.ch === f);
}

function saveObjDeckSnap() {
  STATE.objDeckSnap = packZhanDeck(objDeck, objFilter);
  saveStore();
}

function initCgDeck() {
  if (!STATE.objOk) STATE.objOk = {};
  if (!STATE.objWrong) STATE.objWrong = {};
  const snap = STATE.objDeckSnap;
  if (snap && snap.filter) {
    const expected = snap.filter === "all" ? OBJECTIVE_75 : null;
    const restored = unpackZhanDeck(snap, OBJECTIVE_75, expected);
    if (restored) {
      objFilter = snap.filter;
      objDeck = restored;
      return;
    }
  }
  objFilter = "all";
  objDeck = createZhanDeck(OBJECTIVE_75);
  if (Object.values(STATE.objOk).some(Boolean)) {
    let firstUnslain = -1;
    objDeck.queue.forEach((q, i) => {
      if (STATE.objOk[q.id]) {
        objDeck.slain.add(String(q.id));
        objDeck.session[i] = { done: true, ok: true, sel: q.type === "multi" ? [...String(q.ans)] : q.ans, prevMiss: 0, missNum: 0, requeueSteps: 0 };
      } else if (firstUnslain < 0) {
        firstUnslain = i;
      }
    });
    if (objDeck.slain.size >= objDeck.base.length) {
      objDeck.finished = true;
      objDeck.idx = objDeck.queue.length - 1;
    } else if (firstUnslain >= 0) {
      objDeck.idx = firstUnslain;
    }
    saveObjDeckSnap();
  }
}

function isZhanOn() {
  return STATE.zhanMode !== false;
}

function toggleZhanMode() {
  STATE.zhanMode = !isZhanOn();
  if (STATE.zhanMode) zhanSyncUnslain(objDeck);
  saveObjDeckSnap();
  renderPractice();
}

function switchPractice(mode) {
  pMode = mode;
  document.querySelectorAll("[data-pmode]").forEach(b => b.classList.toggle("active", b.dataset.pmode === mode));
  renderPractice();
}

function checkFillGroups(userInput, acceptGroups) {
  const norm = String(userInput || "").trim().toUpperCase().replace(/\s+/g, "");
  if (!norm) return false;
  return (acceptGroups || []).every(group => group.some(tok => norm.includes(String(tok).toUpperCase().replace(/\s+/g, ""))));
}

function renderPractice() {
  const body = document.getElementById("practice-body");
  if (pMode === "objective") renderObjectivePanel(body);
  else renderCalcPanel(body);
}

function setObjFilter(f) {
  objFilter = f;
  objDeck = createZhanDeck(getCgObjList(f));
  saveObjDeckSnap();
  renderPractice();
}

function setCalcFilter(f) {
  calcFilter = f;
  renderPractice();
}

function shuffleObj() {
  const arr = [...objDeck.base];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  objDeck = createZhanDeck(arr);
  saveObjDeckSnap();
  renderPractice();
}

function restartObj() {
  objDeck = createZhanDeck(objDeck.base);
  saveObjDeckSnap();
  renderPractice();
}

function renderObjectivePanel(container) {
  const zhanOn = isZhanOn();
  const pend = zhanPendingCount(objDeck);
  const pct = objDeck.base.length
    ? (zhanOn ? Math.round((objDeck.slain.size / objDeck.base.length) * 100) : Math.round(((objDeck.idx + 1) / objDeck.queue.length) * 100))
    : 0;
  const revCnt = OBJECTIVE_75.filter(x => x.review).length;
  const pastCnt = OBJECTIVE_75.filter(x => x.pastExam).length;
  const judgeCnt = OBJECTIVE_75.filter(x => x.type === "judge").length;
  const singleCnt = OBJECTIVE_75.filter(x => x.type === "single").length;
  const multiCnt = OBJECTIVE_75.filter(x => x.type === "multi").length;
  const fillCnt = OBJECTIVE_75.filter(x => x.type === "fill").length;
  const chCnt = chName => OBJECTIVE_75.filter(x => x.ch === chName).length;

  let cardHtml = `<div class="card">当前筛选暂无题目（如果选了“本轮错题”，说明你目前零失误！🎉）</div>`;
  if (objDeck.finished) {
    cardHtml = zhanVictoryCard(objDeck, "restartObj()", "shuffleObj()", "moveObj(-1)");
  } else if (objDeck.queue.length) {
    const q = objDeck.queue[objDeck.idx];
    const st = objDeck.session[objDeck.idx] || { done: false, ok: false, sel: q.type === "multi" ? [] : "" };
    const prevWrong = objDeck.wrongCnt[String(q.id)] || 0;
    const isRevenge = prevWrong > 0 && !st.done;

    let optHtml = "";
    if (q.type === "fill") {
      optHtml = `<div class="filter-row">
        <input type="text" id="obj-fill-in" style="flex:1;min-width:240px;" placeholder="输入各空答案（多空用空格或 / 隔开）" value="${escapeHtml(st.sel || "")}" ${st.done ? "disabled" : ""} onkeydown="if(event.key==='Enter')submitObjFill()" />
        <button class="btn primary small" onclick="submitObjFill()" ${st.done ? "disabled" : ""}>核对斩题</button>
        <button class="btn soft small" onclick="revealObjFill()" ${st.done ? "disabled" : ""}>不会，看答案并回炉</button>
      </div>`;
    } else if (q.type === "multi") {
      const selArr = Array.isArray(st.sel) ? st.sel : [];
      optHtml = `<div class="opts">${q.opts.map(o => {
        const k = o[0];
        let cls = "opt-btn";
        if (st.done) {
          if (q.ans.includes(k)) cls += " correct";
          else if (selArr.includes(k)) cls += " wrong";
        } else if (selArr.includes(k)) cls += " selected";
        return `<button class="${cls}" onclick="toggleObjMulti('${k}')">${escapeHtml(o)}</button>`;
      }).join("")}</div><button class="btn primary small" style="margin-top:8px;" onclick="submitObjMulti()" ${st.done ? "disabled" : ""}>提交多选</button>`;
    } else {
      optHtml = `<div class="opts">${q.opts.map(o => {
        const k = q.type === "judge" ? o : o[0];
        let cls = "opt-btn";
        if (st.done) {
          if (k === q.ans) cls += " correct";
          else if (st.sel === k) cls += " wrong";
        }
        return `<button class="${cls}" onclick="pickObjSingle('${k}')">${escapeHtml(o)}</button>`;
      }).join("")}</div>`;
    }

    const typeLabel = q.type === "judge" ? "判断题" : q.type === "multi" ? "多选题" : q.type === "fill" ? "填空题" : "单选题";

    cardHtml = `<div class="q-card" style="${isRevenge ? "border-left:4px solid var(--bad);" : ""}">
      <div class="q-meta">
        <span class="tag rose">队列 ${objDeck.idx + 1} / ${objDeck.queue.length}（题库 #${q.id}）</span>
        <span class="tag purple">${q.ch}</span>
        <span class="tag">${typeLabel}</span>
        ${q.pastExam ? '<span class="tag gold">⭐ 上届黄标真题</span>' : (q.review ? '<span class="tag warn">🔥 考后复盘/模拟卷新增</span>' : '')}
        ${isRevenge ? `<span class="tag bad" style="font-weight:700;">🔁 回炉复仇题（已错 ${prevWrong} 次 · 做对即斩！）</span>` : ""}
        ${STATE.objOk?.[q.id] ? '<span class="tag good">✅ 累计已斩</span>' : ""}
        ${q.src ? `<span class="muted" style="font-size:12px;">${escapeHtml(q.src)}</span>` : ""}
      </div>
      <div class="q-stem">${escapeHtml(q.q)}</div>
      ${q.svg ? `<div class="svg-box q-svg-wrap">${q.svg}</div>` : ""}
      ${optHtml}
      <div class="exp-box ${st.done ? "show" : ""}" style="${st.done ? (st.ok ? "border-left-color:var(--good);background:var(--good-soft);" : "border-left-color:var(--bad);background:var(--bad-soft);") : ""}">
        ${zhanFeedbackBanner(st, zhanOn)}
        <b>正确答案：</b>${escapeHtml(q.ans)}<br/><b>解析：</b>${escapeHtml(q.exp)}
      </div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
      <button class="btn" onclick="moveObj(-1)">← 上一题</button>
      <span class="muted" style="font-size:12.5px;">已斩 ${objDeck.slain.size} / ${objDeck.base.length} 题${pend > 0 ? ` · 待复仇 ${pend} 题` : ""}</span>
      <button class="btn primary" onclick="moveObj(1)">${zhanNextLabel(objDeck, st, zhanOn)}</button>
    </div>`;
  }

  const cumOk = OBJECTIVE_75.filter(x => STATE.objOk && STATE.objOk[x.id]).length;
  const cumWrong = OBJECTIVE_75.filter(x => STATE.objWrong && STATE.objWrong[x.id]).length;
  const new38Cnt = Math.max(0, OBJECTIVE_75.length - 150);

  container.innerHTML = `
    <div class="card">
      <div class="card-header-row">
        <div>
          <span class="tag good">⚔️ 本轮已斩 ${objDeck.slain.size} / ${objDeck.base.length}</span>
          <span class="tag blue">✅ 累计已斩 ${cumOk} / ${OBJECTIVE_75.length}</span>
          <span class="tag ${pend > 0 ? "bad" : "rose"}">🔁 待复仇 ${pend} 题</span>
          <span class="tag bad">持久错题本 ${cumWrong} 题</span>
        </div>
        <div class="filter-row">
          <select onchange="setObjFilter(this.value)">
            <option value="all" ${objFilter === "all" ? "selected" : ""}>全部 ${OBJECTIVE_75.length} 道客观题</option>
            <option value="unslain" ${objFilter === "unslain" ? "selected" : ""}>📌 仅刷未斩题目 (${OBJECTIVE_75.length - cumOk})</option>
            <option value="new38" ${objFilter === "new38" ? "selected" : ""}>🆕 仅刷今日新增 ${new38Cnt} 题 (多选+填空+判断)</option>
            <option value="review" ${objFilter === "review" ? "selected" : ""}>⭐ 仅刷上届复盘与模拟卷新增 (${revCnt}题)</option>
            <option value="pastexam" ${objFilter === "pastexam" ? "selected" : ""}>🔥 仅刷上届黄标真题 (${pastCnt}题)</option>
            <option value="judge" ${objFilter === "judge" ? "selected" : ""}>仅判断题 (${judgeCnt}题)</option>
            <option value="single" ${objFilter === "single" ? "selected" : ""}>仅单选题 (${singleCnt}题)</option>
            <option value="multi" ${objFilter === "multi" ? "selected" : ""}>仅多选题 (${multiCnt}题)</option>
            <option value="fill" ${objFilter === "fill" ? "selected" : ""}>仅填空题 (${fillCnt}题)</option>
            <option value="第1章 实体造型" ${objFilter === "第1章 实体造型" ? "selected" : ""}>第1章 实体造型 (${chCnt("第1章 实体造型")})</option>
            <option value="第2章 曲线曲面" ${objFilter === "第2章 曲线曲面" ? "selected" : ""}>第2章 曲线曲面 (${chCnt("第2章 曲线曲面")})</option>
            <option value="第3章 几何变换" ${objFilter === "第3章 几何变换" ? "selected" : ""}>第3章 几何变换 (${chCnt("第3章 几何变换")})</option>
            <option value="第4章 观察与投影" ${objFilter === "第4章 观察与投影" ? "selected" : ""}>第4章 观察与投影 (${chCnt("第4章 观察与投影")})</option>
            <option value="第5章 图形裁剪" ${objFilter === "第5章 图形裁剪" ? "selected" : ""}>第5章 图形裁剪 (${chCnt("第5章 图形裁剪")})</option>
            <option value="第6章 图元光栅化" ${objFilter === "第6章 图元光栅化" ? "selected" : ""}>第6章 图元光栅化 (${chCnt("第6章 图元光栅化")})</option>
            <option value="第7章 填充与反走样" ${objFilter === "第7章 填充与反走样" ? "selected" : ""}>第7章 填充与反走样 (${chCnt("第7章 填充与反走样")})</option>
            <option value="wrong" ${objFilter === "wrong" ? "selected" : ""}>🔥 仅刷持久错题本 (${cumWrong})</option>
          </select>
          <button class="btn small ${zhanOn ? "good" : ""}" onclick="toggleZhanMode()">${zhanOn ? "⚔️ 斩题模式：开" : "📖 普通模式"}</button>
          <button class="btn small soft" onclick="shuffleObj()">🔀 随机打乱</button>
          <button class="btn small" onclick="restartObj()">↺ 重开本轮</button>
        </div>
      </div>
      <div class="progress-track" style="margin-top:10px;"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>
    ${cardHtml}
  `;
}

function pickObjSingle(k) {
  const q = objDeck.queue[objDeck.idx];
  if (!q) return;
  const ok = k === q.ans;
  if (!zhanRecordAnswer(objDeck, isZhanOn(), q, ok, k)) return;
  if (!STATE.objOk) STATE.objOk = {};
  if (!STATE.objWrong) STATE.objWrong = {};
  if (ok) {
    STATE.objOk[q.id] = true;
    delete STATE.objWrong[q.id];
  } else {
    STATE.objWrong[q.id] = true;
    objWrongSet.add(q);
  }
  saveObjDeckSnap();
  renderPractice();
}
function toggleObjMulti(k) {
  const st = objDeck.session[objDeck.idx] || { done: false, ok: false, sel: [] };
  if (st.done) return;
  const cur = Array.isArray(st.sel) ? st.sel : [];
  st.sel = cur.includes(k) ? cur.filter(x => x !== k) : [...cur, k];
  objDeck.session[objDeck.idx] = st;
  renderPractice();
}
function submitObjMulti() {
  const q = objDeck.queue[objDeck.idx];
  if (!q) return;
  const st = objDeck.session[objDeck.idx] || { done: false, ok: false, sel: [] };
  if (st.done) return;
  const selArr = Array.isArray(st.sel) ? [...st.sel].sort() : [];
  const ok = selArr.join("") === q.ans;
  zhanRecordAnswer(objDeck, isZhanOn(), q, ok, selArr);
  if (!STATE.objOk) STATE.objOk = {};
  if (!STATE.objWrong) STATE.objWrong = {};
  if (ok) {
    STATE.objOk[q.id] = true;
    delete STATE.objWrong[q.id];
  } else {
    STATE.objWrong[q.id] = true;
    objWrongSet.add(q);
  }
  saveObjDeckSnap();
  renderPractice();
}
function submitObjFill() {
  const q = objDeck.queue[objDeck.idx];
  if (!q) return;
  const val = document.getElementById("obj-fill-in")?.value || "";
  const ok = checkFillGroups(val, q.acceptGroups || []);
  if (!zhanRecordAnswer(objDeck, isZhanOn(), q, ok, val)) return;
  if (!STATE.objOk) STATE.objOk = {};
  if (!STATE.objWrong) STATE.objWrong = {};
  if (ok) {
    STATE.objOk[q.id] = true;
    delete STATE.objWrong[q.id];
  } else {
    STATE.objWrong[q.id] = true;
    objWrongSet.add(q);
  }
  saveObjDeckSnap();
  renderPractice();
}
function revealObjFill() {
  const q = objDeck.queue[objDeck.idx];
  if (!q) return;
  if (!zhanRecordAnswer(objDeck, isZhanOn(), q, false, "")) return;
  if (!STATE.objWrong) STATE.objWrong = {};
  STATE.objWrong[q.id] = true;
  objWrongSet.add(q);
  saveObjDeckSnap();
  renderPractice();
}
function moveObj(d) {
  zhanMove(objDeck, d, isZhanOn());
  saveObjDeckSnap();
  renderPractice();
}

function renderCalcPanel(container) {
  const doneCnt = Object.values(STATE.calcDone || {}).filter(Boolean).length;
  const revCnt = CALC_16.filter(a => a.tag === "review").length;
  const mockCnt = CALC_16.filter(a => a.tag === "mocksim").length;
  const coreCnt = CALC_16.filter(a => !a.tag).length;

  let list = CALC_16;
  if (calcFilter === "review") list = CALC_16.filter(a => a.tag === "review");
  else if (calcFilter === "mocksim") list = CALC_16.filter(a => a.tag === "mocksim");
  else if (calcFilter === "core16") list = CALC_16.filter(a => !a.tag);
  else if (calcFilter === "todo") list = CALC_16.filter(a => !STATE.calcDone[a.id]);

  container.innerHTML = `
    <div class="card">
      <div class="card-header-row">
        <div><strong>${CALC_16.length} 道期末计算 / 推导 / 填表大题精练</strong> · 已掌握 <span class="tag good">${doneCnt} / ${CALC_16.length}</span></div>
        <div class="filter-row">
          <select onchange="setCalcFilter(this.value)">
            <option value="all" ${calcFilter === "all" ? "selected" : ""}>全部 ${CALC_16.length} 道计算大题</option>
            <option value="review" ${calcFilter === "review" ? "selected" : ""}>⭐ 上届考后复盘原题 (${revCnt}题)</option>
            <option value="mocksim" ${calcFilter === "mocksim" ? "selected" : ""}>📘 教材模拟卷新增大题 (${mockCnt}题)</option>
            <option value="core16" ${calcFilter === "core16" ? "selected" : ""}>📚 原版 PPT 经典大题 (${coreCnt}题)</option>
            <option value="todo" ${calcFilter === "todo" ? "selected" : ""}>🔁 仅看未掌握 (${CALC_16.length - doneCnt}题)</option>
          </select>
        </div>
      </div>
    </div>
    ${!list.length ? `<div class="card">🎉 当前筛选下的计算大题已全部标记掌握！</div>` : list.map(a => `
      <div class="q-card" id="calc-card-${a.id}">
        <div class="q-meta">
          <span class="tag rose">大题 #${a.id}</span>
          <span class="tag purple">${a.cat}</span>
          ${a.pastExam ? '<span class="tag gold">⭐ 上届复盘原题</span>' : (a.tag === "mocksim" ? '<span class="tag blue">📘 模拟卷精选</span>' : '')}
          ${STATE.calcDone[a.id] ? '<span class="tag good">✅ 已掌握</span>' : ""}
          <div style="margin-left:auto;display:flex;gap:8px;flex-wrap:wrap;">
            ${a.lab ? `<button class="btn small soft" onclick='sendToLab(${JSON.stringify(a.lab)})'>🧪 送入实验室验算</button>` : ""}
            <button class="btn small ${STATE.calcDone[a.id] ? "good" : ""}" onclick="toggleCalcDone(${a.id})">${STATE.calcDone[a.id] ? "✅ 已掌握" : "标记已掌握"}</button>
          </div>
        </div>
        <div class="q-stem">${escapeHtml(a.q)}</div>
        ${a.svg ? `<div class="svg-box q-svg-wrap">${a.svg}</div>` : ""}
        <details class="fold">
          <summary>👁️ 展开查看完整手算推导步骤${a.ansSvg ? "（含高清图解）" : ""}</summary>
          ${a.ansSvg ? `<div class="svg-box q-svg-wrap">${a.ansSvg}</div>` : ""}
          <div style="white-space:pre-wrap;font-size:14px;line-height:1.72;">${escapeHtml(a.a)}</div>
        </details>
      </div>
    `).join("")}
  `;
}

function toggleCalcDone(id) {
  STATE.calcDone[id] = !STATE.calcDone[id];
  saveStore();
  renderPractice();
}

function sendToLab(cfg) {
  goView("lab", cfg.tab);
  if (cfg.tab === "raster") {
    if (cfg.mode === "circle") {
      document.getElementById("cir-xc").value = cfg.xc;
      document.getElementById("cir-yc").value = cfg.yc;
      document.getElementById("cir-r").value = cfg.r;
      setRasterMode("circle");
    } else {
      document.getElementById("line-algo").value = cfg.algo || "bresenham";
      document.getElementById("line-x0").value = cfg.x0;
      document.getElementById("line-y0").value = cfg.y0;
      document.getElementById("line-x1").value = cfg.x1;
      document.getElementById("line-y1").value = cfg.y1;
      setRasterMode("line");
    }
  } else if (cfg.tab === "clip" && cfg.clip) {
    document.getElementById("clip-xl").value = cfg.clip.xl;
    document.getElementById("clip-xr").value = cfg.clip.xr;
    document.getElementById("clip-yb").value = cfg.clip.yb;
    document.getElementById("clip-yt").value = cfg.clip.yt;
    document.getElementById("clip-x1").value = cfg.clip.x1;
    document.getElementById("clip-y1").value = cfg.clip.y1;
    document.getElementById("clip-x2").value = cfg.clip.x2;
    document.getElementById("clip-y2").value = cfg.clip.y2;
    runClipLab();
  } else if (cfg.tab === "matrix" && cfg.mat) {
    document.getElementById("mat-mode").value = cfg.mat.mode;
    document.getElementById("mat-px").value = cfg.mat.px;
    document.getElementById("mat-py").value = cfg.mat.py;
    document.getElementById("mat-p1").value = cfg.mat.p1;
    document.getElementById("mat-p2").value = cfg.mat.p2;
    document.getElementById("mat-p3").value = cfg.mat.p3;
    document.getElementById("mat-p4").value = cfg.mat.p4;
    toggleMatModeFields();
  } else if (cfg.tab === "bezier") {
    if (cfg.bez) {
      cfg.bez.pts.forEach((pt, idx) => {
        document.getElementById("bz-x" + idx).value = pt[0];
        document.getElementById("bz-y" + idx).value = pt[1];
      });
      syncBezierT(cfg.bez.t);
    }
    if (cfg.euler) {
      document.getElementById("eu-v").value = cfg.euler.v;
      document.getElementById("eu-e").value = cfg.euler.e;
      document.getElementById("eu-f").value = cfg.euler.f;
      document.getElementById("eu-h").value = cfg.euler.h;
      document.getElementById("eu-c").value = cfg.euler.c;
      document.getElementById("eu-g").value = cfg.euler.g;
      runEulerLab();
    }
  }
}

// ========== VIEW 6: 120-MIN MOCK EXAM ==========
let mockSeconds = 120 * 60;
let mockTimerHandle = null;
let mockGraded = false;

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
      disp.classList.toggle("urgent", mockSeconds <= 600);
      if (mockSeconds === 0) {
        clearInterval(mockTimerHandle);
        mockTimerHandle = null;
        alert("⏰ 120 分钟考试时间到！请点击「交卷批改」查看得分与评分标准。");
      }
    }, 1000);
    btn.textContent = "⏸ 暂停计时";
  }
}

function renderMockPaper() {
  const p = document.getElementById("mock-paper");
  let html = "";

  // I. Single (10 * 1 = 10)
  html += `<div class="card"><div class="card-title">一、单项选择题（共 ${MOCK_EXAM.single.length} 题，每题 1 分，共 10 分 · 自动批改 · 含上届黄标真题）</div>`;
  MOCK_EXAM.single.forEach((item, i) => {
    html += `<div style="padding:11px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:600;margin-bottom:6px;">${escapeHtml(item.q)}</div>
      <div style="display:grid;gap:5px;">
        ${item.opts.map(o => `<label style="cursor:pointer;"><input type="radio" name="ms-${i}" value="${o[0]}" /> ${escapeHtml(o)}</label>`).join("")}
      </div>
      <div class="exp-box" id="ms-exp-${i}"></div>
    </div>`;
  });
  html += `</div>`;

  // II. Terms (2 * 5 = 10)
  html += `<div class="card"><div class="card-title">二、名词解释（共 ${MOCK_EXAM.terms.length} 题，每题 5 分，共 10 分 · 对照标准自评）</div>`;
  MOCK_EXAM.terms.forEach((item, i) => {
    html += `<div style="padding:12px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:700;margin-bottom:6px;">${escapeHtml(item.q)}</div>
      <textarea id="mt-in-${i}" rows="3" style="width:100%;" placeholder="写出准确定义、构成要素与特点..."></textarea>
      <div class="exp-box" id="mt-exp-${i}">
        <b>评分标准参考（${item.max}分）：</b><div style="white-space:pre-wrap;margin:6px 0;">${escapeHtml(item.ref)}</div>
        <div class="filter-row" style="margin-top:8px;"><b>本题自评得分（0–${item.max}分）：</b><input type="number" class="subj-score" min="0" max="${item.max}" step="0.5" value="0" oninput="recalcMockTotal()" style="width:82px;" /></div>
      </div>
    </div>`;
  });
  html += `</div>`;

  // III. Essay (2 * 5 = 10)
  html += `<div class="card"><div class="card-title">三、简答题（共 ${MOCK_EXAM.essay.length} 题，每题 5 分，共 10 分 · 对照标准自评）</div>`;
  MOCK_EXAM.essay.forEach((item, i) => {
    html += `<div style="padding:12px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:700;margin-bottom:6px;">${escapeHtml(item.q)}</div>
      <textarea id="me-in-${i}" rows="4" style="width:100%;" placeholder="用关键词骨架 + 自己语言分点作答..."></textarea>
      <div class="exp-box" id="me-exp-${i}">
        <b>评分标准参考（${item.max}分）：</b><div style="white-space:pre-wrap;margin:6px 0;">${escapeHtml(item.ref)}</div>
        <div class="filter-row" style="margin-top:8px;"><b>本题自评得分（0–${item.max}分）：</b><input type="number" class="subj-score" min="0" max="${item.max}" step="0.5" value="0" oninput="recalcMockTotal()" style="width:82px;" /></div>
      </div>
    </div>`;
  });
  html += `</div>`;

  // IV. Big Calc (7 * 10 = 70)
  html += `<div class="card"><div class="card-title">四、计算大题（共 ${MOCK_EXAM.big.length} 题，每题 10 分，共 70 分 · 决胜核心 · 对照标准自评）</div>`;
  MOCK_EXAM.big.forEach((item, i) => {
    html += `<div style="padding:14px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:700;white-space:pre-wrap;margin-bottom:8px;">${escapeHtml(item.q)}</div>
      ${item.svg ? `<div class="svg-box q-svg-wrap">${item.svg}</div>` : ""}
      <textarea id="mb-in-${i}" rows="5" style="width:100%;font-family:Consolas,monospace;" placeholder="可在草稿纸演算后把关键矩阵、交点、堆栈或 ET/AET 表录入这里..."></textarea>
      <div class="exp-box" id="mb-exp-${i}">
        ${item.ansSvg ? `<div class="svg-box q-svg-wrap">${item.ansSvg}</div>` : ""}
        <b>满分步骤与分步给分点（${item.max}分）：</b><div style="white-space:pre-wrap;margin:6px 0;">${escapeHtml(item.ref)}</div>
        <div class="filter-row" style="margin-top:8px;"><b>本题自评得分（0–${item.max}分）：</b><input type="number" class="subj-score" min="0" max="${item.max}" step="0.5" value="0" oninput="recalcMockTotal()" style="width:82px;" /></div>
      </div>
    </div>`;
  });
  html += `</div>`;

  p.innerHTML = html;
}

let lastObjScore = 0;
function gradeMock() {
  if (mockTimerHandle) toggleTimer();
  mockGraded = true;
  let scoreS = 0;
  const maxObj = MOCK_EXAM.single.reduce((acc, x) => acc + (x.pts || 1), 0);
  const maxSubj =
    MOCK_EXAM.terms.reduce((acc, x) => acc + x.max, 0) +
    MOCK_EXAM.essay.reduce((acc, x) => acc + x.max, 0) +
    MOCK_EXAM.big.reduce((acc, x) => acc + x.max, 0);

  MOCK_EXAM.single.forEach((item, i) => {
    const sel = document.querySelector(`input[name="ms-${i}"]:checked`)?.value || "";
    const ok = sel === item.ans;
    const pts = item.pts || 1;
    if (ok) scoreS += pts;
    const box = document.getElementById(`ms-exp-${i}`);
    box.style.borderLeftColor = ok ? "var(--good)" : "var(--bad)";
    box.style.background = ok ? "var(--good-soft)" : "var(--bad-soft)";
    box.innerHTML = `${ok ? `✅ 正确 (+${pts}分)` : `❌ 答错（你选：${sel || "未答"}，正解：${item.ans}）`} ｜ ${escapeHtml(item.exp)}`;
    box.classList.add("show");
  });

  MOCK_EXAM.terms.forEach((_, i) => document.getElementById(`mt-exp-${i}`).classList.add("show"));
  MOCK_EXAM.essay.forEach((_, i) => document.getElementById(`me-exp-${i}`).classList.add("show"));
  MOCK_EXAM.big.forEach((_, i) => document.getElementById(`mb-exp-${i}`).classList.add("show"));

  lastObjScore = scoreS;
  const sum = document.getElementById("mock-summary");
  sum.style.display = "block";
  sum.innerHTML = `<div class="card" style="border-left:5px solid var(--good);">
    <div class="card-title">🎯 选择题已自动批改！（名词解释、简答与 7 道计算大题评分标准已全部展开，请在下方输入自评分实时汇总 100 分总分）</div>
    <div class="grid-4" style="margin-top:10px;">
      <div class="mini-box"><div class="mini-head">一、单选 (自动)</div><strong style="font-size:20px;">${lastObjScore} / ${maxObj}</strong><br/><span class="muted">10 题 × 1 分</span></div>
      <div class="mini-box"><div class="mini-head">名词+简答+7大题 (自评)</div><strong style="font-size:20px;" id="mock-subj-score">0 / ${maxSubj}</strong><br/><span class="muted">名词10 + 简答10 + 计算70</span></div>
      <div class="mini-box"><div class="mini-head">全卷总分</div><strong style="font-size:22px;color:var(--primary);" id="mock-total-score">${lastObjScore} / ${maxObj + maxSubj}</strong></div>
      <div class="mini-box"><div class="mini-head">用时情况</div><strong>已用 ${formatTime(120 * 60 - mockSeconds)}</strong><br/><span class="muted">真实分值实战目标 ≥ 85</span></div>
    </div>
  </div>`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function recalcMockTotal() {
  if (!mockGraded) return;
  let subj = 0;
  document.querySelectorAll(".subj-score").forEach(inp => {
    const max = parseFloat(inp.max) || 0;
    const v = Math.min(max, Math.max(0, parseFloat(inp.value) || 0));
    subj += v;
  });
  const maxObj = MOCK_EXAM.single.reduce((acc, x) => acc + (x.pts || 1), 0);
  const maxSubj =
    MOCK_EXAM.terms.reduce((acc, x) => acc + x.max, 0) +
    MOCK_EXAM.essay.reduce((acc, x) => acc + x.max, 0) +
    MOCK_EXAM.big.reduce((acc, x) => acc + x.max, 0);
  document.getElementById("mock-subj-score").textContent = `${subj} / ${maxSubj}`;
  document.getElementById("mock-total-score").textContent = `${lastObjScore + subj} / ${maxObj + maxSubj}`;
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
function buildSearchIndex() {
  const idx = [];
  CHAPTERS.forEach((c, i) => idx.push({
    type: "📖 白话章节", title: c.title,
    text: c.title + " " + c.keywords,
    action: () => goView("chapters", i)
  }));
  FLASHCARDS.forEach((f, i) => idx.push({
    type: "🃏 记忆卡", title: f.q,
    text: f.q + " " + f.kw + " " + f.a + " " + f.cat,
    action: () => { flashFilter = "all"; flashIdx = i; renderFlash(); goView("flash"); }
  }));
  CALC_16.forEach(a => idx.push({
    type: "✏️ 计算大题 #" + a.id, title: `[${a.cat}] ${a.q.slice(0, 44)}`,
    text: a.cat + " " + a.q + " " + a.a,
    action: () => {
      switchPractice("calc");
      goView("practice");
      setTimeout(() => document.getElementById("calc-card-" + a.id)?.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
    }
  }));
  OBJECTIVE_75.forEach((q, i) => idx.push({
    type: "📝 客观题 #" + q.id, title: `[${q.ch}] ${q.q.slice(0, 46)}`,
    text: q.ch + " " + q.q + " " + q.exp,
    action: () => {
      objFilter = "all"; objDeck = createZhanDeck(OBJECTIVE_75); objDeck.idx = i;
      switchPractice("objective"); goView("practice");
    }
  }));
  return idx;
}

let SEARCH_INDEX = [];
function initSearch() {
  SEARCH_INDEX = buildSearchIndex();
  const input = document.getElementById("global-search");
  const dd = document.getElementById("search-dropdown");

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { dd.classList.remove("show"); return; }
    const hits = SEARCH_INDEX.filter(item => item.text.toLowerCase().includes(q)).slice(0, 12);
    if (!hits.length) {
      dd.innerHTML = `<div class="search-hit"><div class="search-hit-sub">未找到「${escapeHtml(q)}」，试试搜：齐次坐标、Bresenham、编码裁剪、伪深度、灭点、Bezier、活动边表、反走样</div></div>`;
    } else {
      dd.innerHTML = hits.map((h, i) =>
        `<div class="search-hit" data-hit="${i}">
          <div class="search-hit-title">${h.type} · ${escapeHtml(h.title)}</div>
        </div>`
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

function escapeHtml(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// ========== BOOTSTRAP ==========
document.addEventListener("DOMContentLoaded", () => {
  if (STATE.theme === "dark") document.documentElement.dataset.theme = "dark";

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => goView(btn.dataset.view, btn.dataset.labtab));
  });
  document.getElementById("menu-toggle").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("open");
  });
  document.getElementById("theme-btn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "" : "dark";
    document.documentElement.dataset.theme = next;
    STATE.theme = next;
    saveStore();
  });
  document.getElementById("reset-all-btn").addEventListener("click", () => {
    if (confirm("确定要清空所有本地打卡、章节完成、记忆卡与大题进度吗？")) {
      localStorage.removeItem(STORE_KEY);
      STATE = loadStore();
      initCgDeck();
      renderHome(); selectChapter(activeChapterIdx); renderFlash(); renderPractice(); updateOverallProgress();
    }
  });

  // Keyboard shortcuts on Flashcard view
  document.addEventListener("keydown", (e) => {
    if (!document.getElementById("view-flash").classList.contains("active")) return;
    if (["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;
    if (e.code === "Space") { e.preventDefault(); document.getElementById("active-flash")?.classList.toggle("flipped"); }
    else if (e.code === "ArrowRight") moveFlash(1);
    else if (e.code === "ArrowLeft") moveFlash(-1);
  });

  syncDynamicCounts();
  renderHome();
  selectChapter(0);
  initLabPresets();
  runLineLab();
  runClipLab();
  runMatrixLab();
  runBezierLab();
  runEulerLab();
  renderFlash();
  initCgDeck();
  renderPractice();
  renderMockPaper();
  initSearch();
  updateOverallProgress();
});
