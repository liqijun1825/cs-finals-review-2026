// ============================================================
// app.js — 并行分布式计算零基础期末复习总站 · 核心交互与状态引擎
// ============================================================

const STORE_KEY = "pdc_exam_2027_v1";

function loadStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return Object.assign({
        theme: "",
        planMode: "plan5",
        planDone: {},
        chaptersDone: {},
        flashMaster: {},
        objOk: {},
        wrongIds: [],
        subjDone: {},
        zhanMode: true
      }, parsed, { zhanMode: parsed.zhanMode !== false });
    }
  } catch (e) {}
  return {
    theme: "",
    planMode: "plan5",
    planDone: {},
    chaptersDone: {},
    flashMaster: {},
    objOk: {},
    wrongIds: [],
    subjDone: {},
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
    n.classList.toggle("active", n.dataset.view === viewId);
  });
  document.getElementById("sidebar").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (viewId === "chapters" && typeof param === "number") {
    selectChapter(param);
  } else if (viewId === "lab" && typeof param === "string") {
    switchLabTab(param);
  }
}

function updateOverallProgress() {
  const chCount = Object.values(STATE.chaptersDone).filter(Boolean).length;
  const fCount = Object.values(STATE.flashMaster).filter(Boolean).length;
  const qCount = Object.values(STATE.objOk).filter(Boolean).length;
  const totalUnits = CHAPTERS.length + FLASHCARDS.length + OBJECTIVE_BANK.length;
  const doneUnits = chCount + fCount + qCount;
  const pct = totalUnits ? Math.round((doneUnits / totalUnits) * 100) : 0;

  document.getElementById("overall-pct").textContent = pct + "%";
  document.getElementById("overall-bar").style.width = pct + "%";
  document.getElementById("overall-detail").textContent =
    `专题 ${chCount}/${CHAPTERS.length} · 记忆卡 ${fCount}/${FLASHCARDS.length} · 客观题 ${qCount}/${OBJECTIVE_BANK.length}`;

  const wCnt = document.getElementById("wrong-tab-cnt");
  if (wCnt) wCnt.textContent = (STATE.wrongIds || []).length;
}

// ========== HOME: TRAPS & STUDY PLAN ==========
function renderHome() {
  document.getElementById("trap-grid").innerHTML = EXAM_TRAPS.map(t =>
    `<div class="trap-item"><b>${t.title}</b><div>${t.desc}</div></div>`
  ).join("");
  renderPlan();
}

function switchPlan(mode) {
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
        <span class="tag ${doneCnt === d.tasks.length ? "good" : "cyan"}">${doneCnt}/${d.tasks.length} · ${d.goal}</span>
      </div>
      ${d.tasks.map(t => {
        const paramArg = t.param === undefined ? "undefined" : JSON.stringify(t.param);
        return `
        <div class="plan-task ${STATE.planDone[t.id] ? "done" : ""}">
          <input type="checkbox" ${STATE.planDone[t.id] ? "checked" : ""} onchange="togglePlanTask('${t.id}', this.checked)" />
          <span style="flex:1;" onclick="togglePlanTask('${t.id}', !STATE.planDone['${t.id}'])">${t.text}</span>
          <button class="btn small soft" onclick='goView("${t.view}", ${paramArg})'>前往 →</button>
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
  activeChapterIdx = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
  renderChapterTabs();
  const c = CHAPTERS[activeChapterIdx];
  const learned = !!STATE.chaptersDone[c.id];
  document.getElementById("chapter-content").innerHTML = `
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
      <button class="btn" ${activeChapterIdx === 0 ? "disabled" : ""} onclick="selectChapter(${Math.max(0, activeChapterIdx - 1)})">← 上一专题</button>
      <button class="btn primary" ${activeChapterIdx === CHAPTERS.length - 1 ? "disabled" : ""} onclick="selectChapter(${Math.min(CHAPTERS.length - 1, activeChapterIdx + 1)})">下一专题 →</button>
    </div>
  `;
}

function toggleChapterDone(chId) {
  STATE.chaptersDone[chId] = !STATE.chaptersDone[chId];
  saveStore();
  selectChapter(activeChapterIdx);
}

// ========== VIEW 4: FLASHCARDS ==========
let flashFilter = "all";
let flashIdx = 0;

function getFlashList() {
  return flashFilter === "todo" ? FLASHCARDS.filter(c => !STATE.flashMaster[c.id]) : FLASHCARDS;
}
function setFlashFilter(m) {
  flashFilter = m;
  flashIdx = 0;
  renderFlash();
}
function renderFlash() {
  const masterCnt = FLASHCARDS.filter(c => STATE.flashMaster[c.id]).length;
  document.getElementById("f-ok-cnt").textContent = masterCnt;
  document.getElementById("f-todo-cnt").textContent = FLASHCARDS.length - masterCnt;

  const list = getFlashList();
  const stage = document.getElementById("flash-stage");
  if (!list.length) {
    stage.innerHTML = `<div class="flash-card"><div class="flash-q">🎉 全部 24 张高频概念与大题记忆卡已全部掌握！</div><p class="muted">点上方「全部 (24)」可随时抽背巩固。</p></div>`;
    return;
  }
  if (flashIdx >= list.length) flashIdx = 0;
  const c = list[flashIdx];
  const isOk = !!STATE.flashMaster[c.id];
  stage.innerHTML = `
    <div class="flash-card" id="active-flash" onclick="this.classList.toggle('flipped')">
      <div class="q-meta">
        <span class="tag cyan">卡片 ${flashIdx + 1} / ${list.length}</span>
        <span class="tag purple">${escapeHtml(c.cat)}</span>
        ${isOk ? '<span class="tag good">✅ 已牢记</span>' : '<span class="tag warn">待背诵</span>'}
      </div>
      <div class="flash-q">${escapeHtml(c.q)}</div>
      <div class="muted">👆 点击卡片（或按 <code>Space</code> 空格键）翻转查看【橙色采分关键词骨架 + 满分展开】</div>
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

// ========== VIEW 5: PRACTICE CENTER (OBJECTIVE ZHAN + SUBJECTIVE + WRONG BOOK) ==========
let pMode = "objective";
let objTopicFilter = "all";
let objTypeFilter = "all";
let objSrcFilter = "all";
let objDeck = createZhanDeck(OBJECTIVE_BANK);
let subjTopicFilter = "all";

function isZhanOn() {
  return STATE.zhanMode !== false;
}

function toggleZhanMode() {
  STATE.zhanMode = !isZhanOn();
  if (STATE.zhanMode) zhanSyncUnslain(objDeck);
  saveStore();
  renderPractice();
}

function checkFillGroups(userInput, acceptGroups) {
  const norm = String(userInput || "").trim().toUpperCase();
  if (!norm) return false;
  return acceptGroups.every(group => group.some(tok => norm.includes(tok.toUpperCase())));
}

function switchPractice(mode) {
  pMode = mode;
  document.querySelectorAll("[data-pmode]").forEach(b => b.classList.toggle("active", b.dataset.pmode === mode));
  if (mode === "objective" && !objDeck.base.length) rebuildObjList();
  renderPractice();
}

function rebuildObjList() {
  const list = OBJECTIVE_BANK.filter(q =>
    (objTopicFilter === "all" || q.topic === objTopicFilter) &&
    (objTypeFilter === "all" || q.type === objTypeFilter) &&
    (objSrcFilter === "all" || (objSrcFilter === "wrong" ? STATE.wrongIds.includes(q.id) : q.source === objSrcFilter))
  );
  objDeck = createZhanDeck(list);
}

function shuffleObjList() {
  const arr = [...objDeck.base];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  objDeck = createZhanDeck(arr);
  renderPractice();
}

function restartObjList() {
  objDeck = createZhanDeck(objDeck.base);
  renderPractice();
}

function startWrongZhanObj() {
  STATE.zhanMode = true;
  saveStore();
  objSrcFilter = "wrong";
  objTypeFilter = "all";
  objTopicFilter = "all";
  rebuildObjList();
  switchPractice("objective");
}

function addWrongId(id) {
  if (!Array.isArray(STATE.wrongIds)) STATE.wrongIds = [];
  if (!STATE.wrongIds.includes(id)) {
    STATE.wrongIds.push(id);
    saveStore();
  }
}

function removeWrongId(id) {
  if (!Array.isArray(STATE.wrongIds)) return;
  STATE.wrongIds = STATE.wrongIds.filter(x => x !== id);
  saveStore();
}

function renderPractice() {
  const body = document.getElementById("practice-body");
  if (pMode === "objective") renderObjectivePanel(body);
  else if (pMode === "subjective") renderSubjectivePanel(body);
  else renderWrongPanel(body);
}

function renderObjectivePanel(container) {
  const zhanOn = isZhanOn();
  const topics = [...new Set(OBJECTIVE_BANK.map(q => q.topic))];
  const pend = zhanPendingCount(objDeck);
  const pct = objDeck.base.length
    ? (zhanOn ? Math.round((objDeck.slain.size / objDeck.base.length) * 100) : Math.round(((objDeck.idx + 1) / objDeck.queue.length) * 100))
    : 0;

  let cardHtml = `<div class="card">当前筛选条件下暂无题目，请放宽筛选条件。</div>`;
  if (objDeck.finished) {
    cardHtml = zhanVictoryCard(objDeck, "restartObjList()", "shuffleObjList()", "moveObj(-1)");
  } else if (objDeck.queue.length) {
    const q = objDeck.queue[objDeck.idx];
    const st = objDeck.session[objDeck.idx] || { done: false, ok: false, sel: "" };
    const prevWrong = objDeck.wrongCnt[String(q.id)] || 0;
    const isRevenge = prevWrong > 0 && !st.done;

    let inputHtml = "";
    if (q.type === "fill") {
      inputHtml = `
        <div class="filter-row">
          <input type="text" id="obj-fill-in" style="flex:1;min-width:240px;" placeholder="输入各空答案（多空用空格或 / 隔开，大小写不敏感）" value="${escapeHtml(st.sel || "")}" ${st.done ? "disabled" : ""} onkeydown="if(event.key==='Enter')submitObjFill()" />
          <button class="btn primary small" onclick="submitObjFill()" ${st.done ? "disabled" : ""}>核对斩题</button>
          <button class="btn soft small" onclick="revealObjFill()" ${st.done ? "disabled" : ""}>不会，看答案并回炉</button>
        </div>`;
    } else {
      inputHtml = `<div class="opts">${q.opts.map(o => {
        const k = q.type === "judge" ? o : o[0];
        let cls = "opt-btn";
        if (st.done) {
          if (k === q.ans) cls += " correct";
          else if (st.sel === k) cls += " wrong";
        }
        return `<button class="${cls}" onclick="pickObjOption('${k}')">${escapeHtml(o)}</button>`;
      }).join("")}</div>`;
    }

    const typeLabel = q.type === "single" ? "单选题" : q.type === "judge" ? "判断题" : "填空题";
    cardHtml = `
      <div class="q-card" style="${isRevenge ? "border-left:4px solid var(--bad);" : ""}">
        <div class="q-meta">
          <span class="tag cyan">队列 ${objDeck.idx + 1} / ${objDeck.queue.length}（题号 #${q.id}）</span>
          <span class="tag purple">${escapeHtml(q.topic)}</span>
          <span class="tag">${typeLabel}</span>
          <span class="tag ${q.source === "官方100题" ? "warn" : "good"}">${q.source}</span>
          ${isRevenge ? `<span class="tag bad" style="font-weight:700;">🔁 回炉复仇题（已错 ${prevWrong} 次 · 做对即斩！）</span>` : ""}
          ${STATE.objOk[q.id] ? '<span class="tag good">✅ 曾答对</span>' : ""}
          ${STATE.wrongIds.includes(q.id) ? '<span class="tag bad">📌 在错题本中</span>' : ""}
        </div>
        <div class="q-stem">${escapeHtml(q.q)}</div>
        ${inputHtml}
        <div class="exp-box ${st.done ? "show" : ""}" style="${st.done ? (st.ok ? "border-left-color:var(--good);background:var(--good-soft);" : "border-left-color:var(--bad);background:var(--bad-soft);") : ""}">
          ${zhanFeedbackBanner(st, zhanOn)}
          <b>标准答案：</b>${escapeHtml(q.ans)}<br/>
          <b>解析：</b>${escapeHtml(q.exp)}
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
        <button class="btn" onclick="moveObj(-1)">← 上一题</button>
        <span class="muted">已斩 ${objDeck.slain.size} / ${objDeck.base.length} 题${pend > 0 ? ` · 待复仇 ${pend} 题` : ""}</span>
        <button class="btn primary" onclick="moveObj(1)">${zhanNextLabel(objDeck, st, zhanOn)}</button>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="card">
      <div class="card-header-row" style="margin-bottom:10px;">
        <div>
          <span class="tag good">⚔️ 本轮已斩 ${objDeck.slain.size} / ${objDeck.base.length}</span>
          <span class="tag ${pend > 0 ? "bad" : "cyan"}">🔁 待复仇 ${pend} 题</span>
          <span class="tag bad">错题本 ${STATE.wrongIds.length} 题</span>
        </div>
        <div class="filter-row">
          <button class="btn small ${zhanOn ? "good" : ""}" onclick="toggleZhanMode()">${zhanOn ? "⚔️ 斩题模式：开" : "📖 普通模式"}</button>
          <button class="btn small soft" onclick="shuffleObjList()">🔀 随机打乱</button>
          <button class="btn small" onclick="restartObjList()">↺ 重开本轮</button>
        </div>
      </div>
      <div class="filter-row">
        <select onchange="objSrcFilter=this.value;rebuildObjList();renderPractice()">
          <option value="all" ${objSrcFilter === "all" ? "selected" : ""}>全部来源 (${OBJECTIVE_BANK.length}题)</option>
          <option value="官方100题" ${objSrcFilter === "官方100题" ? "selected" : ""}>⭐ 仅官方复习文档 (1–79)</option>
          <option value="课件补充" ${objSrcFilter === "课件补充" ? "selected" : ""}>📘 仅 PPT 课件补充 (25题)</option>
          <option value="wrong" ${objSrcFilter === "wrong" ? "selected" : ""}>🔥 仅刷错题本 (${STATE.wrongIds.length}题)</option>
        </select>
        <select onchange="objTypeFilter=this.value;rebuildObjList();renderPractice()">
          <option value="all" ${objTypeFilter === "all" ? "selected" : ""}>全部题型</option>
          <option value="single" ${objTypeFilter === "single" ? "selected" : ""}>单选题</option>
          <option value="judge" ${objTypeFilter === "judge" ? "selected" : ""}>判断题</option>
          <option value="fill" ${objTypeFilter === "fill" ? "selected" : ""}>填空题</option>
        </select>
        <select onchange="objTopicFilter=this.value;rebuildObjList();renderPractice()">
          <option value="all" ${objTopicFilter === "all" ? "selected" : ""}>全部专题</option>
          ${topics.map(t => `<option value="${t}" ${objTopicFilter === t ? "selected" : ""}>${t}</option>`).join("")}
        </select>
      </div>
      <div class="progress-track" style="margin-top:10px;"><div class="progress-fill" style="width:${pct}%"></div></div>
    </div>
    ${cardHtml}
  `;
}

function pickObjOption(k) {
  const q = objDeck.queue[objDeck.idx];
  if (!q) return;
  const ok = k === q.ans;
  if (!zhanRecordAnswer(objDeck, isZhanOn(), q, ok, k)) return;
  if (ok) { STATE.objOk[q.id] = true; saveStore(); }
  else { addWrongId(q.id); }
  renderPractice();
}

function submitObjFill() {
  const q = objDeck.queue[objDeck.idx];
  if (!q) return;
  const val = document.getElementById("obj-fill-in")?.value || "";
  const ok = checkFillGroups(val, q.acceptGroups || []);
  if (!zhanRecordAnswer(objDeck, isZhanOn(), q, ok, val)) return;
  if (ok) { STATE.objOk[q.id] = true; saveStore(); }
  else { addWrongId(q.id); }
  renderPractice();
}

function revealObjFill() {
  const q = objDeck.queue[objDeck.idx];
  if (!q) return;
  if (!zhanRecordAnswer(objDeck, isZhanOn(), q, false, "")) return;
  addWrongId(q.id);
  renderPractice();
}

function moveObj(delta) {
  zhanMove(objDeck, delta, isZhanOn());
  renderPractice();
}

function renderSubjectivePanel(container) {
  const topics = [...new Set(SUBJECTIVE_OFFICIAL.map(x => x.topic))];
  const list = subjTopicFilter === "all" ? SUBJECTIVE_OFFICIAL : SUBJECTIVE_OFFICIAL.filter(x => x.topic === subjTopicFilter);
  const doneCnt = SUBJECTIVE_OFFICIAL.filter(x => STATE.subjDone[x.id]).length;

  container.innerHTML = `
    <div class="card">
      <div class="card-header-row">
        <div><strong>官方 21 道简答与综合压轴题（题 80–100，含补全题 100）</strong> · 已掌握 <span class="tag good">${doneCnt}/21</span></div>
        <select onchange="subjTopicFilter=this.value;renderPractice()">
          <option value="all" ${subjTopicFilter === "all" ? "selected" : ""}>全部专题 (21题)</option>
          ${topics.map(t => `<option value="${t}" ${subjTopicFilter === t ? "selected" : ""}>${t}</option>`).join("")}
        </select>
      </div>
    </div>
    ${list.map(s => `
      <div class="q-card" id="subj-card-${s.id}">
        <div class="q-meta">
          <span class="tag cyan">官题 #${s.id}</span>
          <span class="tag ${s.kind === "主观" ? "warn" : "purple"}">${s.kind === "主观" ? "综合压轴题" : "简答题"}</span>
          <span class="tag">${escapeHtml(s.topic)}</span>
          ${STATE.subjDone[s.id] ? '<span class="tag good">✅ 已掌握</span>' : ""}
        </div>
        <div class="q-stem">${escapeHtml(s.q)}</div>
        <textarea rows="3" style="width:100%;" placeholder="先自己打草稿列出机制名与核心要点，再展开核对标准答案..."></textarea>
        <div class="filter-row" style="margin-top:8px;">
          <button class="btn small ${STATE.subjDone[s.id] ? "good" : "primary"}" onclick="toggleSubjDone(${s.id})">
            ${STATE.subjDone[s.id] ? "✅ 已掌握（点击取消）" : "☑ 标记已掌握"}
          </button>
        </div>
        <details class="fold">
          <summary>👁️ 展开官方参考答案与得分要点</summary>
          <div style="white-space:pre-wrap;font-size:14px;line-height:1.75;">${escapeHtml(s.ans)}</div>
          ${s.key ? `<div class="muted" style="margin-top:8px;">📌 考查知识点：${escapeHtml(s.key)}</div>` : ""}
        </details>
      </div>
    `).join("")}
  `;
}

function toggleSubjDone(id) {
  STATE.subjDone[id] = !STATE.subjDone[id];
  saveStore();
  renderPractice();
}

let wrongSession = {};
function renderWrongPanel(container) {
  const wrongItems = OBJECTIVE_BANK.filter(q => STATE.wrongIds.includes(q.id));
  if (!wrongItems.length) {
    container.innerHTML = `<div class="card"><div class="card-title">🎉 错题本目前空空如也！</div><p class="muted">在「客观题库」里答错或直接看答案的题会自动收入此处；保持清零状态就是最好的考前信心！</p></div>`;
    return;
  }

  container.innerHTML = `
    <div class="card">
      <div class="card-header-row">
        <div><strong>错题专项清零</strong> · 当前待消灭 <span class="tag bad">${wrongItems.length} 题</span>（重做答对后可点击移出错题本！）</div>
        <div class="filter-row">
          <button class="btn small primary" onclick="startWrongZhanObj()">⚔️ 进入斩题模式重刷错题 (${wrongItems.length})</button>
          <button class="btn small" onclick="wrongSession={};renderPractice()">重置本页作答</button>
        </div>
      </div>
    </div>
    ${wrongItems.map(q => {
      const st = wrongSession[q.id] || { done: false, ok: false, sel: "" };
      let inputHtml = "";
      if (q.type === "fill") {
        inputHtml = `<div class="filter-row">
          <input type="text" id="wfill-${q.id}" style="flex:1;min-width:220px;" placeholder="重填答案..." />
          <button class="btn primary small" onclick="checkWrongFill(${q.id})">核对</button>
        </div>`;
      } else {
        inputHtml = `<div class="opts">${q.opts.map(o => {
          const k = q.type === "judge" ? o : o[0];
          let cls = "opt-btn";
          if (st.done) {
            if (k === q.ans) cls += " correct";
            else if (st.sel === k) cls += " wrong";
          }
          return `<button class="${cls}" onclick="pickWrongOpt(${q.id},'${k}')">${escapeHtml(o)}</button>`;
        }).join("")}</div>`;
      }
      return `<div class="q-card">
        <div class="q-meta">
          <span class="tag bad">错题 #${q.id}</span>
          <span class="tag purple">${escapeHtml(q.topic)}</span>
          <span class="tag">${q.source}</span>
          <button class="btn small good" style="margin-left:auto;" onclick="removeWrongId(${q.id});renderPractice()">✔ 移出错题本</button>
        </div>
        <div class="q-stem">${escapeHtml(q.q)}</div>
        ${inputHtml}
        <div class="exp-box ${st.done ? "show" : ""}">
          <b>${st.ok ? "✅ 这次做对了！点右上角可移出错题本" : "❌ 仍需强化"}</b><br/>
          <b>标准答案：</b>${escapeHtml(q.ans)}<br/>
          <b>解析：</b>${escapeHtml(q.exp)}
        </div>
      </div>`;
    }).join("")}
  `;
}

function pickWrongOpt(id, k) {
  const q = OBJECTIVE_BANK.find(x => x.id === id);
  const ok = k === q.ans;
  wrongSession[id] = { done: true, ok, sel: k };
  if (ok) { STATE.objOk[id] = true; saveStore(); }
  renderPractice();
}

function checkWrongFill(id) {
  const q = OBJECTIVE_BANK.find(x => x.id === id);
  const val = document.getElementById("wfill-" + id)?.value || "";
  const ok = checkFillGroups(val, q.acceptGroups || []);
  wrongSession[id] = { done: true, ok, sel: val };
  if (ok) { STATE.objOk[id] = true; saveStore(); }
  renderPractice();
}

// ========== VIEW 6: 120-MIN / 60-MIN CLOSED-BOOK MOCK EXAM ==========
let mockTotalDuration = 120 * 60;
let mockSeconds = 120 * 60;
let mockTimerHandle = null;
let mockGraded = false;
let lastObjScore = 0;

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

function toggleMockDuration() {
  if (mockTimerHandle) toggleTimer();
  mockTotalDuration = mockTotalDuration === 120 * 60 ? 60 * 60 : 120 * 60;
  mockSeconds = mockTotalDuration;
  document.getElementById("mock-timer").textContent = formatTime(mockSeconds);
  document.getElementById("mock-timer").classList.remove("urgent");
  document.getElementById("timer-mode-btn").textContent = mockTotalDuration === 120 * 60 ? "切为60分极速" : "切为120分正式";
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
        alert("⏰ 模拟考试时间到！请点击「交卷批改」查看得分与评分标准。");
      }
    }, 1000);
    btn.textContent = "⏸ 暂停计时";
  }
}

function renderMockPaper() {
  const p = document.getElementById("mock-paper");
  let html = "";

  // I. Single (10 * 2 = 20)
  html += `<div class="card"><div class="card-title">一、单项选择题（共 10 题，每题 2 分，共 20 分 · 自动阅卷）</div>`;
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

  // II. Judge (5 * 2 = 10)
  html += `<div class="card"><div class="card-title">二、判断题（共 5 题，每题 2 分，共 10 分 · 自动阅卷）</div>`;
  MOCK_EXAM.judge.forEach((item, i) => {
    html += `<div style="padding:10px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:600;margin-bottom:6px;">${escapeHtml(item.q)}</div>
      <div style="display:flex;gap:16px;">
        <label style="cursor:pointer;"><input type="radio" name="mj-${i}" value="对" /> 对 (√)</label>
        <label style="cursor:pointer;"><input type="radio" name="mj-${i}" value="错" /> 错 (×)</label>
      </div>
      <div class="exp-box" id="mj-exp-${i}"></div>
    </div>`;
  });
  html += `</div>`;

  // III. Fill (5 * 2 = 10)
  html += `<div class="card"><div class="card-title">三、填空题（共 5 题，每题 2 分，共 10 分 · 自动阅卷）</div>`;
  MOCK_EXAM.fill.forEach((item, i) => {
    html += `<div style="padding:10px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:600;margin-bottom:6px;">${escapeHtml(item.q)}</div>
      <input type="text" id="mf-in-${i}" style="width:100%;max-width:420px;" placeholder="输入答案..." />
      <div class="exp-box" id="mf-exp-${i}"></div>
    </div>`;
  });
  html += `</div>`;

  // IV. Short Answer (3 * 8 = 24)
  html += `<div class="card"><div class="card-title">四、简答题（共 3 题，每题 8 分，共 24 分 · 对照评分点自评）</div>`;
  MOCK_EXAM.short.forEach((item, i) => {
    html += `<div style="padding:12px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:700;margin-bottom:6px;">${escapeHtml(item.q)}</div>
      <textarea id="msh-in-${i}" rows="4" style="width:100%;" placeholder="按要点分段作答（每题 4 个得分点，每点 2 分）..."></textarea>
      <div class="exp-box" id="msh-exp-${i}">
        <b>官方评分参考（${item.max} 分）：</b>
        <div style="white-space:pre-wrap;margin:6px 0;">${escapeHtml(item.ref)}</div>
        <div class="filter-row" style="margin-top:8px;"><b>本题自评得分（0–${item.max}分）：</b><input type="number" class="subj-score" min="0" max="${item.max}" value="0" oninput="recalcMockTotal()" style="width:82px;" /></div>
      </div>
    </div>`;
  });
  html += `</div>`;

  // V. Comprehensive (3 * 12 = 36)
  html += `<div class="card"><div class="card-title">五、综合应用与书面推导题（共 3 题，每题 12 分，共 36 分 · 对照评分点自评）</div>`;
  MOCK_EXAM.comp.forEach((item, i) => {
    html += `<div style="padding:12px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:700;margin-bottom:6px;">${escapeHtml(item.q)}</div>
      <textarea id="mco-in-${i}" rows="6" style="width:100%;" placeholder="分步骤写清推导过程、机制名称与验算结果..."></textarea>
      <div class="exp-box" id="mco-exp-${i}">
        <b>官方评分参考（${item.max} 分）：</b>
        <div style="white-space:pre-wrap;margin:6px 0;">${escapeHtml(item.ref)}</div>
        <div class="filter-row" style="margin-top:8px;"><b>本题自评得分（0–${item.max}分）：</b><input type="number" class="subj-score" min="0" max="${item.max}" value="0" oninput="recalcMockTotal()" style="width:82px;" /></div>
      </div>
    </div>`;
  });
  html += `</div>`;

  p.innerHTML = html;
}

function gradeMock() {
  if (mockTimerHandle) toggleTimer();
  mockGraded = true;
  let scoreS = 0, scoreJ = 0, scoreF = 0;

  MOCK_EXAM.single.forEach((item, i) => {
    const sel = document.querySelector(`input[name="ms-${i}"]:checked`)?.value || "";
    const ok = sel === item.ans;
    if (ok) scoreS += item.pts;
    const box = document.getElementById(`ms-exp-${i}`);
    box.style.borderLeftColor = ok ? "var(--good)" : "var(--bad)";
    box.style.background = ok ? "var(--good-soft)" : "var(--bad-soft)";
    box.innerHTML = `${ok ? `✅ 正确 (+${item.pts}分)` : `❌ 答错（你选：${sel || "未答"}，正解：${item.ans}）`} ｜ ${escapeHtml(item.exp)}`;
    box.classList.add("show");
  });

  MOCK_EXAM.judge.forEach((item, i) => {
    const sel = document.querySelector(`input[name="mj-${i}"]:checked`)?.value || "";
    const ok = sel === item.ans;
    if (ok) scoreJ += item.pts;
    const box = document.getElementById(`mj-exp-${i}`);
    box.style.borderLeftColor = ok ? "var(--good)" : "var(--bad)";
    box.style.background = ok ? "var(--good-soft)" : "var(--bad-soft)";
    box.innerHTML = `${ok ? `✅ 正确 (+${item.pts}分)` : `❌ 答错（你选：${sel || "未答"}，正解：${item.ans}）`} ｜ ${escapeHtml(item.exp)}`;
    box.classList.add("show");
  });

  MOCK_EXAM.fill.forEach((item, i) => {
    const val = document.getElementById(`mf-in-${i}`).value || "";
    const ok = checkFillGroups(val, item.acceptGroups);
    if (ok) scoreF += item.pts;
    const box = document.getElementById(`mf-exp-${i}`);
    box.style.borderLeftColor = ok ? "var(--good)" : "var(--bad)";
    box.style.background = ok ? "var(--good-soft)" : "var(--bad-soft)";
    box.innerHTML = `${ok ? `✅ 正确 (+${item.pts}分)` : "❌ 需核对"} ｜ 参考答案：<b>${escapeHtml(item.ans)}</b>`;
    box.classList.add("show");
  });

  MOCK_EXAM.short.forEach((_, i) => document.getElementById(`msh-exp-${i}`).classList.add("show"));
  MOCK_EXAM.comp.forEach((_, i) => document.getElementById(`mco-exp-${i}`).classList.add("show"));

  lastObjScore = scoreS + scoreJ + scoreF;
  const sum = document.getElementById("mock-summary");
  sum.style.display = "block";
  sum.innerHTML = `<div class="card" style="border-left:5px solid var(--good);">
    <div class="card-title">🎯 客观题 40 分自动阅卷完成！（主观题 60 分评分点已全部展开，请在下方填自评分汇总总分）</div>
    <div class="grid-4" style="margin-top:10px;">
      <div class="mini-box"><div class="mini-head">客观题得分 (自动)</div><strong style="font-size:20px;">${lastObjScore} / 40</strong><br/><span class="muted">单选${scoreS}/20 · 判断${scoreJ}/10 · 填空${scoreF}/10</span></div>
      <div class="mini-box"><div class="mini-head">主观题得分 (自评)</div><strong style="font-size:20px;" id="mock-subj-score">0 / 60</strong><br/><span class="muted">简答24分 + 综合36分</span></div>
      <div class="mini-box"><div class="mini-head">全卷总分</div><strong style="font-size:22px;color:var(--primary-deep);" id="mock-total-score">${lastObjScore} / 100</strong></div>
      <div class="mini-box"><div class="mini-head">用时情况</div><strong>已用 ${formatTime(mockTotalDuration - mockSeconds)}</strong><br/><span class="muted">目标：客观≥34，总分≥85</span></div>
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
  mockSeconds = mockTotalDuration;
  mockGraded = false;
  document.getElementById("mock-timer").textContent = formatTime(mockSeconds);
  document.getElementById("mock-timer").classList.remove("urgent");
  document.getElementById("timer-start-btn").textContent = "▶ 开始计时";
  document.getElementById("mock-summary").style.display = "none";
  renderMockPaper();
}

// ========== GLOBAL INSTANT SEARCH ==========
function buildSearchIndex() {
  const idx = [];
  CHAPTERS.forEach((c, i) => idx.push({
    type: "📖 白话专题",
    title: c.title,
    text: c.title + " " + c.keywords,
    action: () => goView("chapters", i)
  }));
  Object.keys(SYSTEM_PROFILES).forEach(k => {
    const s = SYSTEM_PROFILES[k];
    idx.push({
      type: "⚖️ 系统横评",
      title: s.name + " — " + s.role,
      text: s.name + " " + s.role + " " + s.model + " " + s.consistency + " " + s.examKey,
      action: () => {
        goView("lab", "compare");
        document.getElementById("cmp-a").value = k;
        runCompareUI();
      }
    });
  });
  FLASHCARDS.forEach((f, i) => idx.push({
    type: "🃏 记忆卡",
    title: f.q.slice(0, 56),
    text: f.cat + " " + f.q + " " + f.kw + " " + f.a,
    action: () => { flashFilter = "all"; flashIdx = i; renderFlash(); goView("flash"); }
  }));
  OBJECTIVE_BANK.forEach((q, i) => idx.push({
    type: `📝 题 #${q.id} (${q.topic})`,
    title: q.q.slice(0, 54),
    text: q.q + " " + q.ans + " " + q.exp + " " + q.topic,
    action: () => {
      objTopicFilter = "all"; objTypeFilter = "all"; objSrcFilter = "all";
      objDeck = createZhanDeck(OBJECTIVE_BANK);
      objDeck.idx = i;
      pMode = "objective";
      document.querySelectorAll("[data-pmode]").forEach(b => b.classList.toggle("active", b.dataset.pmode === "objective"));
      renderPractice();
      goView("practice");
    }
  }));
  SUBJECTIVE_OFFICIAL.forEach(s => idx.push({
    type: `✍️ 官题 #${s.id}`,
    title: s.q.slice(0, 54),
    text: s.q + " " + s.ans + " " + s.key + " " + s.topic,
    action: () => {
      subjTopicFilter = "all";
      switchPractice("subjective");
      goView("practice");
      setTimeout(() => document.getElementById("subj-card-" + s.id)?.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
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
    const hits = SEARCH_INDEX.filter(item => item.text.toLowerCase().includes(q)).slice(0, 14);
    if (!hits.length) {
      dd.innerHTML = `<div class="search-hit"><div class="search-hit-sub">未找到「${escapeHtml(q)}」，换个关键词试试（如：GFS、TFS、Paxos、Quorum、向量时钟、Dremel、PowerDrill、OpenStack）</div></div>`;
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
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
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
    if (confirm("确定要清空所有本地打卡、专题完成、记忆卡与错题本进度吗？")) {
      localStorage.removeItem(STORE_KEY);
      STATE = loadStore();
      renderHome(); selectChapter(activeChapterIdx); renderFlash(); renderPractice(); updateOverallProgress();
    }
  });

  // Keyboard shortcuts on Flashcard view
  document.addEventListener("keydown", (e) => {
    if (!document.getElementById("view-flash").classList.contains("active")) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
    if (e.code === "Space") { e.preventDefault(); document.getElementById("active-flash")?.classList.toggle("flipped"); }
    else if (e.code === "ArrowRight") moveFlash(1);
    else if (e.code === "ArrowLeft") moveFlash(-1);
  });

  renderHome();
  selectChapter(0);
  syncDynamoUI();
  runVectorClockUI();
  runPaxosUI();
  runMRUI();
  initCompareSelectors();
  renderFlash();
  renderPractice();
  renderMockPaper();
  initSearch();
  updateOverallProgress();
});
