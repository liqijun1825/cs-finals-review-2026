// ============================================================
// app.js — 计算机组成原理与系统结构 · 零基础期末复习总站核心引擎
// localStorage key: coa_exam_2027_v1
// ============================================================

const STORE_KEY = "coa_exam_2027_v1";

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
        probsDone: parsed.probsDone || {},
        flashMaster: parsed.flashMaster || {},
        mcqOk: parsed.mcqOk || {},
        mcqWrong: parsed.mcqWrong || {},
        pracDeckSnap: parsed.pracDeckSnap || null,
        zhanMode: parsed.zhanMode !== false
      };
    }
  } catch (e) {}
  return {
    theme: "",
    planMode: "plan5",
    planDone: {},
    chaptersDone: {},
    probsDone: {},
    flashMaster: {},
    mcqOk: {},
    mcqWrong: {},
    pracDeckSnap: null,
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

// ========== NAVIGATION & OVERALL PROGRESS ==========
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
  }
}

function updateOverallProgress() {
  const chCount = Object.values(STATE.chaptersDone).filter(Boolean).length;
  const probCount = BIG_PROBLEMS.filter(p => STATE.probsDone[p.id]).length;
  const flashCount = Object.values(STATE.flashMaster).filter(Boolean).length;
  const mcqCount = MCQ_120.filter(q => STATE.mcqOk[q.id]).length;

  const totalUnits = CHAPTERS.length + BIG_PROBLEMS.length + FLASHCARDS.length + MCQ_120.length;
  const doneUnits = chCount + probCount + flashCount + mcqCount;
  const pct = Math.round((doneUnits / totalUnits) * 100);

  document.getElementById("overall-pct").textContent = pct + "%";
  document.getElementById("overall-bar").style.width = pct + "%";
  document.getElementById("overall-detail").textContent =
    `章节 ${chCount}/${CHAPTERS.length} · 大题 ${probCount}/${BIG_PROBLEMS.length} · 卡 ${flashCount}/${FLASHCARDS.length} · 题 ${mcqCount}/${MCQ_120.length}`;
}

// ========== HOME: EXAM COUNTDOWN, TRAPS & STUDY PLAN ==========
function renderHome() {
  document.getElementById("trap-grid").innerHTML = EXAM_TRAPS.map(t =>
    `<div class="trap-item"><b>${t.title}</b><div>${t.desc}</div></div>`
  ).join("");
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
  document.getElementById("plan-container").innerHTML = days.map(d => {
    const doneCnt = d.tasks.filter(t => STATE.planDone[t.id]).length;
    return `<div class="plan-day">
      <div class="plan-day-head">
        <strong>${d.day}</strong>
        <span class="tag ${doneCnt === d.tasks.length ? "good" : "orange"}">${doneCnt}/${d.tasks.length} · ${d.goal}</span>
      </div>
      ${d.tasks.map(t => `
        <div class="plan-task ${STATE.planDone[t.id] ? "done" : ""}">
          <input type="checkbox" ${STATE.planDone[t.id] ? "checked" : ""} onchange="togglePlanTask('${t.id}', this.checked)" />
          <span style="flex:1;" onclick="togglePlanTask('${t.id}', !STATE.planDone['${t.id}'])">${t.text}</span>
          <button class="btn small soft" onclick="goView('${t.view}', ${t.param !== undefined ? t.param : "undefined"})">前往 →</button>
        </div>
      `).join("")}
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
  activeChapterIdx = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
  renderChapterTabs();
  const c = CHAPTERS[activeChapterIdx];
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
      <button class="btn" ${activeChapterIdx === 0 ? "disabled" : ""} onclick="selectChapter(${activeChapterIdx - 1})">← 上一章</button>
      <button class="btn primary" ${activeChapterIdx === CHAPTERS.length - 1 ? "disabled" : ""} onclick="selectChapter(${activeChapterIdx + 1})">下一章 →</button>
    </div>
  `;
}

function toggleChapterDone(chId) {
  STATE.chaptersDone[chId] = !STATE.chaptersDone[chId];
  saveStore();
  selectChapter(activeChapterIdx);
}

// ========== VIEW 4: 16 BIG PROBLEMS ==========
function renderProblems() {
  const filter = document.getElementById("prob-filter").value;
  const items = filter === "all" ? BIG_PROBLEMS : BIG_PROBLEMS.filter(p => p.tag === filter);
  const doneTotal = BIG_PROBLEMS.filter(p => STATE.probsDone[p.id]).length;
  document.getElementById("prob-done-pill").textContent = `已独立做出 ${doneTotal}/${BIG_PROBLEMS.length}`;

  document.getElementById("problems-list").innerHTML = items.map(p => {
    const done = !!STATE.probsDone[p.id];
    return `<div class="q-card" id="prob-card-${p.id}">
      <div class="q-meta">
        <span class="tag ${p.tag === "官方参考" ? "orange" : p.tag === "学习通作业" ? "good" : "purple"}">${p.tag} #${p.id}</span>
        <span class="tag">${p.ch}</span>
        ${done ? '<span class="tag good">✅ 已独立做出</span>' : ""}
        <div style="margin-left:auto;display:flex;gap:6px;flex-wrap:wrap;">
          ${p.lab ? `<button class="btn small soft" onclick="goView('lab');switchLabTab('${p.lab.tab}');">🧮 送入演算实验室</button>` : ""}
          <button class="btn small ${done ? "good" : ""}" onclick="toggleProbDone(${p.id})">${done ? "✅ 已掌握" : "标记已做出"}</button>
        </div>
      </div>
      <div style="font-size:16px;font-weight:800;margin:6px 0 8px;">${p.title}</div>
      <div style="font-size:14.2px;">${p.stem}</div>
      <details class="fold">
        <summary>👁️ 展开查看老师板书级分步解析（建议先在草稿纸独立手算）</summary>
        <div style="font-size:14px;line-height:1.8;">${p.solution}</div>
      </details>
    </div>`;
  }).join("");
}

function toggleProbDone(id) {
  STATE.probsDone[id] = !STATE.probsDone[id];
  saveStore();
  renderProblems();
}

// ========== VIEW 5: 28 FLASHCARDS ==========
let flashCat = "all";
let flashOnlyTodo = false;
let flashIdx = 0;

function getFlashList() {
  return FLASHCARDS.filter(c => {
    const catOk = flashCat === "all" || c.cat === flashCat;
    const todoOk = !flashOnlyTodo || !STATE.flashMaster[c.id];
    return catOk && todoOk;
  });
}

function setFlashCat(cat) {
  flashCat = cat;
  flashIdx = 0;
  renderFlash();
}

function toggleFlashTodo() {
  flashOnlyTodo = !flashOnlyTodo;
  flashIdx = 0;
  const btn = document.getElementById("flash-todo-btn");
  btn.classList.toggle("primary", flashOnlyTodo);
  btn.classList.toggle("warn", !flashOnlyTodo);
  renderFlash();
}

function renderFlash() {
  const masterCnt = FLASHCARDS.filter(c => STATE.flashMaster[c.id]).length;
  document.getElementById("f-ok-cnt").textContent = masterCnt;
  document.getElementById("f-todo-cnt").textContent = FLASHCARDS.length - masterCnt;

  const list = getFlashList();
  const stage = document.getElementById("flash-stage");
  if (!list.length) {
    stage.innerHTML = `<div class="flash-card"><div class="flash-q">🎉 当前筛选下的简答记忆卡已全部标记为【已牢记】！</div><p class="muted">可点击右上角切换全部分类或关闭“只看未掌握”随时抽查。</p></div>`;
    return;
  }
  if (flashIdx >= list.length) flashIdx = 0;
  const c = list[flashIdx];
  const isOk = !!STATE.flashMaster[c.id];
  stage.innerHTML = `
    <div class="flash-card" id="active-flash" onclick="this.classList.toggle('flipped')">
      <div class="q-meta">
        <span class="tag orange">卡片 ${flashIdx + 1} / ${list.length}</span>
        <span class="tag purple">${c.cat}</span>
        ${isOk ? '<span class="tag good">✅ 已牢记</span>' : '<span class="tag warn">待背诵</span>'}
      </div>
      <div class="flash-q">${c.q}</div>
      <div class="muted">👆 点击卡片（或按 <code>Space</code> 空格键）翻转查看【橙色关键词骨架 + 满分展开】</div>
      <div class="flash-ans">
        <div class="kw-strip">🔑 采分关键词骨架：${c.kw}</div>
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
  if (flashOnlyTodo && ok) renderFlash();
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
  if (base.length !== snap.baseIds.length || queue.length !== snap.queueIds.length) return null;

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

function savePracDeckSnap() {
  STATE.pracDeckSnap = packZhanDeck(pracDeck, pracFilter);
  saveStore();
}

function initCoaDeck() {
  const snap = STATE.pracDeckSnap;
  if (snap && snap.filter) {
    const expected = snap.filter === "all" ? MCQ_120 : null;
    const restored = unpackZhanDeck(snap, MCQ_120, expected);
    if (restored) {
      pracFilter = snap.filter;
      pracDeck = restored;
      const sel = document.getElementById("prac-ch");
      if (sel) sel.value = pracFilter;
      return;
    }
  }
  pracFilter = "all";
  pracDeck = createZhanDeck(MCQ_120);
  if (Object.values(STATE.mcqOk || {}).some(Boolean)) {
    let firstUnslain = -1;
    pracDeck.queue.forEach((q, i) => {
      if (STATE.mcqOk[q.id]) {
        pracDeck.slain.add(String(q.id));
        pracDeck.session[i] = { done: true, ok: true, sel: q.type === "multi" ? [...String(q.ans)] : q.ans, prevMiss: 0, missNum: 0, requeueSteps: 0 };
      } else if (firstUnslain < 0) {
        firstUnslain = i;
      }
    });
    if (pracDeck.slain.size >= pracDeck.base.length) {
      pracDeck.finished = true;
      pracDeck.idx = pracDeck.queue.length - 1;
    } else if (firstUnslain >= 0) {
      pracDeck.idx = firstUnslain;
    }
    savePracDeckSnap();
  }
}

// ========== VIEW 6: PRACTICE CENTER (VERIFIED MCQS · ZHAN MODE) ==========
let pracFilter = "all";
let pracDeck = createZhanDeck(MCQ_120);

function isZhanOn() {
  return STATE.zhanMode !== false;
}

function toggleZhanMode() {
  STATE.zhanMode = !isZhanOn();
  if (STATE.zhanMode) zhanSyncUnslain(pracDeck);
  savePracDeckSnap();
  renderPractice();
}

function rebuildPracticeList() {
  let list;
  if (pracFilter === "all") list = [...MCQ_120];
  else if (pracFilter === "supplement") list = MCQ_120.filter(q => q.id > 120 && !q.src.startsWith("补充·选择题汇总") && !q.src.startsWith("学习通作业·"));
  else if (pracFilter === "xuexitong") list = MCQ_120.filter(q => q.src.startsWith("学习通作业·"));
  else if (pracFilter === "pdf677") list = MCQ_120.filter(q => q.src.startsWith("补充·选择题汇总"));
  else if (pracFilter === "wrong") list = MCQ_120.filter(q => STATE.mcqWrong[q.id]);
  else if (pracFilter === "unmastered") list = MCQ_120.filter(q => !STATE.mcqOk[q.id]);
  else list = MCQ_120.filter(q => q.ch === pracFilter);
  pracDeck = createZhanDeck(list);
}

function setPracticeFilter(f) {
  pracFilter = f;
  document.getElementById("prac-ch").value = f;
  rebuildPracticeList();
  savePracDeckSnap();
  renderPractice();
}

function shufflePractice() {
  const arr = [...pracDeck.base];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  pracDeck = createZhanDeck(arr);
  savePracDeckSnap();
  renderPractice();
}

function resetPracticeSession() {
  pracDeck = createZhanDeck(pracDeck.base);
  savePracDeckSnap();
  renderPractice();
}

function renderPractice() {
  const zhanOn = isZhanOn();
  const okTotal = MCQ_120.filter(q => STATE.mcqOk[q.id]).length;
  const wrongTotal = MCQ_120.filter(q => STATE.mcqWrong[q.id]).length;
  const pend = zhanPendingCount(pracDeck);

  document.getElementById("prac-ok-pill").textContent = `累计攻克 ${okTotal}/${MCQ_120.length}`;
  document.getElementById("prac-wrong-pill").textContent = `错题本 ${wrongTotal} 题`;

  const zhanBtn = document.getElementById("prac-zhan-btn");
  if (zhanBtn) {
    zhanBtn.textContent = zhanOn ? "⚔️ 斩题模式：开（错题回炉）" : "📖 普通模式（不回炉）";
    zhanBtn.classList.toggle("good", zhanOn);
  }
  const statStrip = document.getElementById("prac-zhan-stats");
  if (statStrip) {
    statStrip.innerHTML = `<span class="tag good">⚔️ 本轮已斩 ${pracDeck.slain.size} / ${pracDeck.base.length}</span> <span class="tag ${pend > 0 ? "bad" : "orange"}">🔁 待复仇重刷 ${pend} 题</span>`;
  }

  const barPct = pracDeck.base.length
    ? (zhanOn ? Math.round((pracDeck.slain.size / pracDeck.base.length) * 100) : Math.round(((pracDeck.idx + 1) / pracDeck.queue.length) * 100))
    : 0;
  document.getElementById("prac-bar").style.width = barPct + "%";

  const body = document.getElementById("practice-body");
  if (!pracDeck.base.length) {
    body.innerHTML = `<div class="card">🎉 当前筛选条件下暂无题目！（若正在看「专属错题本」，说明你的错题已经全部清零！）</div>`;
    return;
  }

  if (pracDeck.finished) {
    body.innerHTML = zhanVictoryCard(pracDeck, "resetPracticeSession()", "shufflePractice()", "movePractice(-1)");
    return;
  }

  const q = pracDeck.queue[pracDeck.idx];
  const st = pracDeck.session[pracDeck.idx] || { done: false, ok: false, sel: q.type === "multi" ? [] : "" };
  const prevWrong = pracDeck.wrongCnt[String(q.id)] || 0;
  const isRevenge = prevWrong > 0 && !st.done;
  const isMulti = q.type === "multi";
  const selArr = Array.isArray(st.sel) ? st.sel : (st.sel ? [st.sel] : []);

  const optsHtml = q.opts.map(o => {
    const k = o[0];
    let cls = "opt-btn";
    if (st.done) {
      if (isMulti ? q.ans.includes(k) : k === q.ans) cls += " correct";
      else if (selArr.includes(k)) cls += " wrong";
    } else if (isMulti && selArr.includes(k)) {
      cls += " selected";
    }
    const clickFn = isMulti ? `togglePracticeMulti('${k}')` : `pickPracticeOpt('${k}')`;
    return `<button class="${cls}" onclick="${clickFn}">${o}</button>`;
  }).join("");

  const multiBtn = isMulti
    ? `<button class="btn primary small" style="margin-top:8px;" onclick="submitPracticeMulti()" ${st.done ? "disabled" : ""}>提交多选</button>`
    : "";

  body.innerHTML = `
    <div class="q-card" style="${isRevenge ? "border-left:4px solid var(--bad);" : ""}">
      <div class="q-meta">
        <span class="tag orange">队列 ${pracDeck.idx + 1} / ${pracDeck.queue.length} · 题 #${q.id}</span>
        <span class="tag purple">${q.ch}</span>
        <span class="tag">${q.src}</span>
        ${isMulti ? '<span class="tag warn">多选题</span>' : ""}
        ${isRevenge ? `<span class="tag bad" style="font-weight:700;">🔁 回炉复仇题（已错 ${prevWrong} 次 · 做对即斩！）</span>` : ""}
        ${STATE.mcqOk[q.id] ? '<span class="tag good">✅ 累计已攻克</span>' : ""}
        ${STATE.mcqWrong[q.id] ? '<span class="tag bad">🔥 错题本</span>' : ""}
      </div>
      <div class="q-stem">${q.q}</div>
      <div class="opts">${optsHtml}</div>
      ${multiBtn}
      <div class="exp-box ${st.done ? "show" : ""}" style="${st.done ? (st.ok ? "border-left-color:var(--good);background:var(--good-soft);" : "border-left-color:var(--bad);background:var(--bad-soft);") : ""}">
        ${zhanFeedbackBanner(st, zhanOn)}
        <b>正确答案：${q.ans}</b>${!st.ok ? `（你选 ${isMulti ? selArr.join("") : st.sel}，已自动收入专属错题本）` : ""}<br/>
        <b>解析：</b>${q.exp}
      </div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
      <button class="btn" onclick="movePractice(-1)">← 上一题</button>
      ${STATE.mcqWrong[q.id] ? `<button class="btn small good" onclick="removeWrong(${q.id})">移出错题本</button>` : `<span class="muted" style="font-size:12.5px;">已斩 ${pracDeck.slain.size} / ${pracDeck.base.length} 题${pend > 0 ? ` · 待复仇 ${pend} 题` : ""}</span>`}
      <button class="btn primary" onclick="movePractice(1)">${zhanNextLabel(pracDeck, st, zhanOn)}</button>
    </div>
  `;
}

function pickPracticeOpt(k) {
  const q = pracDeck.queue[pracDeck.idx];
  if (!q) return;
  const ok = k === q.ans;
  if (!zhanRecordAnswer(pracDeck, isZhanOn(), q, ok, k)) return;
  if (ok) {
    STATE.mcqOk[q.id] = true;
    delete STATE.mcqWrong[q.id];
  } else {
    STATE.mcqWrong[q.id] = true;
  }
  savePracDeckSnap();
  renderPractice();
}

function togglePracticeMulti(k) {
  const st = pracDeck.session[pracDeck.idx] || { done: false, ok: false, sel: [] };
  if (st.done) return;
  const cur = Array.isArray(st.sel) ? st.sel : [];
  st.sel = cur.includes(k) ? cur.filter(x => x !== k) : [...cur, k];
  pracDeck.session[pracDeck.idx] = st;
  renderPractice();
}

function submitPracticeMulti() {
  const q = pracDeck.queue[pracDeck.idx];
  if (!q) return;
  const st = pracDeck.session[pracDeck.idx] || { done: false, ok: false, sel: [] };
  if (st.done) return;
  const selArr = Array.isArray(st.sel) ? [...st.sel].sort() : [];
  const ok = selArr.join("") === q.ans;
  zhanRecordAnswer(pracDeck, isZhanOn(), q, ok, selArr);
  if (ok) {
    STATE.mcqOk[q.id] = true;
    delete STATE.mcqWrong[q.id];
  } else {
    STATE.mcqWrong[q.id] = true;
  }
  savePracDeckSnap();
  renderPractice();
}

function removeWrong(id) {
  delete STATE.mcqWrong[id];
  saveStore();
  if (pracFilter === "wrong") { rebuildPracticeList(); savePracDeckSnap(); }
  renderPractice();
}

function movePractice(delta) {
  zhanMove(pracDeck, delta, isZhanOn());
  savePracDeckSnap();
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
      disp.classList.toggle("urgent", mockSeconds <= 600);
      if (mockSeconds === 0) {
        clearInterval(mockTimerHandle);
        mockTimerHandle = null;
        alert("⏰ 120 分钟上机考试时间到！请点击「交卷批改」查看客观题得分与主观题评分标准。");
      }
    }, 1000);
    btn.textContent = "⏸ 暂停计时";
  }
}

function renderMockPaper() {
  const p = document.getElementById("mock-paper");
  let html = "";

  // I. 40 Single-Choice (40 pts)
  html += `<div class="card"><div class="card-title">一、单项选择题（共 40 题，每题 1 分，共 40 分 · 自动阅卷）</div>`;
  MOCK_EXAM.single.forEach((item, i) => {
    html += `<div style="padding:11px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:700;margin-bottom:6px;">${i + 1}. ${item.q} <span class="muted" style="font-weight:400;font-size:12px;">[${item.ch}]</span></div>
      <div style="display:grid;gap:5px;">
        ${item.opts.map(o => `<label style="cursor:pointer;"><input type="radio" name="ms-${i}" value="${o[0]}" /> ${o}</label>`).join("")}
      </div>
      <div class="exp-box" id="ms-exp-${i}"></div>
    </div>`;
  });
  html += `</div>`;

  // II. 5 Short-Answer Essay (20 pts)
  html += `<div class="card"><div class="card-title">二、名词解释与简答题（共 5 题，每题 4 分，共 20 分 · 交卷后展开采分点自评）</div>`;
  MOCK_EXAM.essay.forEach((item, i) => {
    html += `<div style="padding:12px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:700;margin-bottom:6px;">${item.q}</div>
      <textarea id="me-in-${i}" rows="4" style="width:100%;" placeholder="按关键词骨架分点写出要点..."></textarea>
      <div class="exp-box" id="me-exp-${i}">
        <b>采分评分参考：</b><div style="white-space:pre-wrap;margin:6px 0;">${escapeHtml(item.ref)}</div>
        <div class="filter-row" style="margin-top:8px;"><b>本题自评得分（0–${item.max}分）：</b><input type="number" class="subj-score" min="0" max="${item.max}" step="0.5" value="0" oninput="recalcMockTotal()" style="width:82px;" /></div>
      </div>
    </div>`;
  });
  html += `</div>`;

  // III. 4 Calculation & Analysis Problems (40 pts)
  html += `<div class="card"><div class="card-title">三、综合计算与分析题（共 4 大题，共 40 分 · 交卷后对照步步评分标准自评）</div>`;
  MOCK_EXAM.calc.forEach((item, i) => {
    html += `<div style="padding:14px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:800;font-size:15.5px;margin-bottom:6px;color:var(--primary);">${item.title}</div>
      <div style="margin-bottom:8px;font-size:14px;">${item.stem}</div>
      <textarea id="mc-in-${i}" rows="5" style="width:100%;" placeholder="写明公式、中间推导过程和单位..."></textarea>
      <div class="exp-box" id="mc-exp-${i}">
        <b>步步评分标准（共 ${item.max} 分）：</b><div style="margin:6px 0;line-height:1.8;">${item.ref}</div>
        <div class="filter-row" style="margin-top:8px;"><b>本题自评得分（0–${item.max}分）：</b><input type="number" class="subj-score" min="0" max="${item.max}" step="0.5" value="0" oninput="recalcMockTotal()" style="width:82px;" /></div>
      </div>
    </div>`;
  });
  html += `</div>`;

  p.innerHTML = html;
}

function gradeMock() {
  if (mockTimerHandle) toggleTimer();
  mockGraded = true;
  let scoreS = 0;

  MOCK_EXAM.single.forEach((item, i) => {
    const sel = document.querySelector(`input[name="ms-${i}"]:checked`)?.value || "";
    const ok = sel === item.ans;
    if (ok) scoreS += 1;
    const box = document.getElementById(`ms-exp-${i}`);
    box.style.borderLeftColor = ok ? "var(--good)" : "var(--bad)";
    box.style.background = ok ? "var(--good-soft)" : "var(--bad-soft)";
    box.innerHTML = `${ok ? "✅ 正确 (+1分)" : `❌ 答错（你选：${sel || "未答"}，正解：${item.ans}）`} ｜ ${item.exp}`;
    box.classList.add("show");
  });

  MOCK_EXAM.essay.forEach((_, i) => document.getElementById(`me-exp-${i}`).classList.add("show"));
  MOCK_EXAM.calc.forEach((_, i) => document.getElementById(`mc-exp-${i}`).classList.add("show"));

  lastObjScore = scoreS;
  const sum = document.getElementById("mock-summary");
  sum.style.display = "block";
  sum.innerHTML = `<div class="card" style="border-left:5px solid var(--good);">
    <div class="card-title">🎯 40 道选择题自动阅卷完成！（简答与 4 大计算题评分标准已展开，填入自评分自动汇总总分）</div>
    <div class="grid-4" style="margin-top:10px;">
      <div class="mini-box"><div class="mini-head">客观选择题 (自动)</div><strong style="font-size:21px;">${lastObjScore} / 40</strong><br/><span class="muted">答对 ${scoreS} 题，答错 ${40 - scoreS} 题</span></div>
      <div class="mini-box"><div class="mini-head">主观题得分 (自评)</div><strong style="font-size:21px;" id="mock-subj-score">0 / 60</strong><br/><span class="muted">简答 20 分 + 计算 40 分</span></div>
      <div class="mini-box"><div class="mini-head">全卷总分</div><strong style="font-size:22px;color:var(--primary);" id="mock-total-score">${lastObjScore} / 100</strong></div>
      <div class="mini-box"><div class="mini-head">用时情况</div><strong>已用 ${formatTime(120 * 60 - mockSeconds)}</strong><br/><span class="muted">目标：选择 ≥ 34，主观 ≥ 50</span></div>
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
  CHAPTERS.forEach((c, i) => idx.push({
    type: "📖 白话章节",
    title: c.title,
    text: c.title + " " + c.keywords,
    action: () => goView("chapters", i)
  }));
  BIG_PROBLEMS.forEach(p => idx.push({
    type: "✏️ 计算大题 #" + p.id,
    title: p.title,
    text: p.title + " " + p.ch + " " + p.stem + " " + p.solution,
    action: () => {
      document.getElementById("prob-filter").value = "all";
      renderProblems();
      goView("problems");
      setTimeout(() => document.getElementById("prob-card-" + p.id)?.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
    }
  }));
  FLASHCARDS.forEach((f, i) => idx.push({
    type: "🃏 简答记忆卡",
    title: f.q,
    text: f.q + " " + f.kw + " " + f.a,
    action: () => {
      flashCat = "all";
      flashOnlyTodo = false;
      document.getElementById("flash-cat").value = "all";
      flashIdx = i;
      renderFlash();
      goView("flash");
    }
  }));
  MCQ_120.forEach(q => idx.push({
    type: "🔥 选择题 #" + q.id,
    title: `[${q.ch}] ${q.q.replace(/<[^>]+>/g, " ").slice(0, 46)}`,
    text: q.q.replace(/<[^>]+>/g, " ") + " " + q.opts.join(" ") + " " + q.exp + " " + q.src,
    action: () => {
      pracFilter = "all";
      document.getElementById("prac-ch").value = "all";
      pracDeck = createZhanDeck(MCQ_120);
      const pos = pracDeck.queue.findIndex(x => x.id === q.id);
      pracDeck.idx = pos >= 0 ? pos : 0;
      renderPractice();
      goView("practice");
    }
  }));
  return idx;
}

function initSearch() {
  SEARCH_INDEX = buildSearchIndex();
  const input = document.getElementById("global-search");
  const dd = document.getElementById("search-dropdown");

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { dd.classList.remove("show"); return; }
    const hits = SEARCH_INDEX.filter(item => item.text.toLowerCase().includes(q)).slice(0, 14);
    if (!hits.length) {
      dd.innerHTML = `<div class="search-hit"><div class="search-hit-sub">未找到「${escapeHtml(q)}」，换个关键词试试（如：CPI、补码、IEEE、双符号位、Cache、参考9、页表、存在位、流水线、DMA）</div></div>`;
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

// ========== BOOTSTRAP ==========
document.addEventListener("DOMContentLoaded", () => {
  if (STATE.theme === "dark") document.documentElement.dataset.theme = "dark";

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", () => goView(btn.dataset.view));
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
    if (confirm("确定要清空所有本地打卡、章节完成、大题掌握与错题记录吗？")) {
      localStorage.removeItem(STORE_KEY);
      STATE = loadStore();
      renderHome();
      selectChapter(activeChapterIdx);
      renderProblems();
      renderFlash();
      rebuildPracticeList();
      renderPractice();
      updateOverallProgress();
    }
  });

  // Flashcard keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (!document.getElementById("view-flash").classList.contains("active")) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
    if (e.code === "Space") {
      e.preventDefault();
      document.getElementById("active-flash")?.classList.toggle("flipped");
    } else if (e.code === "ArrowRight") {
      moveFlash(1);
    } else if (e.code === "ArrowLeft") {
      moveFlash(-1);
    }
  });

  renderHome();
  selectChapter(0);
  runBinLab();
  runIeeeFromDec();
  runCacheLab();
  runPerfLab();
  runMemLab();
  renderProblems();
  renderFlash();
  initCoaDeck();
  renderPractice();
  renderMockPaper();
  initSearch();
  updateOverallProgress();
});
