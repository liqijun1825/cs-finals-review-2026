// ============================================================
// app.js — 数据库零基础期末复习总站 · 核心交互与状态引擎
// ============================================================

const STORE_KEY = "db_exam_2026_zero_basis_v1";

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
        mistakesOk: parsed.mistakesOk || {},
        flashMaster: parsed.flashMaster || {},
        sqlDone: parsed.sqlDone || {},
        objOk: parsed.objOk || {},
        objWrong: parsed.objWrong || {},
        objDeckSnap: parsed.objDeckSnap || null,
        mDeckSnap: parsed.mDeckSnap || null,
        zhanMode: parsed.zhanMode !== false
      };
    }
  } catch (e) {}
  return {
    theme: "",
    planMode: "plan5",
    planDone: {},
    chaptersDone: {},
    mistakesOk: {},
    flashMaster: {},
    sqlDone: {},
    objOk: {},
    objWrong: {},
    objDeckSnap: null,
    mDeckSnap: null,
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
  }
}

function updateOverallProgress() {
  const chCount = Object.values(STATE.chaptersDone).filter(Boolean).length;
  const mCount = Object.values(STATE.mistakesOk).filter(Boolean).length;
  const fCount = Object.values(STATE.flashMaster).filter(Boolean).length;
  const objCount = OBJECTIVE_102.filter(q => STATE.objOk && STATE.objOk[q.id]).length;
  const totalUnits = CHAPTERS.length + MISTAKES_35.length + FLASHCARDS.length;
  const doneUnits = chCount + mCount + fCount;
  const pct = Math.round((doneUnits / totalUnits) * 100);
  document.getElementById("overall-pct").textContent = pct + "%";
  document.getElementById("overall-bar").style.width = pct + "%";
  document.getElementById("overall-detail").textContent =
    `章节 ${chCount}/${CHAPTERS.length} · 错题 ${mCount}/${MISTAKES_35.length} · 卡 ${fCount}/${FLASHCARDS.length} · 题 ${objCount}/${OBJECTIVE_102.length}`;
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
        <span class="tag ${doneCnt === d.tasks.length ? "good" : "blue"}">${doneCnt}/${d.tasks.length} · ${d.goal}</span>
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

// ========== VIEW 4: SQL BOOTCAMP ==========
const SQL_CHEAT_HTML = `
  <div class="grid-2">
    <div>
      <strong>1. 建/改/删对象 + 权限控制 (DDL / DCL)</strong>
      <pre class="code-block"><code>CREATE TABLE 表(主码 列类型 PRIMARY KEY, 列2 类型 NOT NULL, 外码 类型, FOREIGN KEY(外码) REFERENCES 主表(主码));
ALTER TABLE 表 ADD 新列 类型; / MODIFY COLUMN 列 新类型; / DROP COLUMN 列;
CREATE VIEW 视图名 AS SELECT ...;   DROP VIEW 视图名;
CREATE INDEX 索引名 ON 表(列 DESC);  DROP INDEX 索引名 ON 表;
GRANT SELECT, UPDATE(列) ON 表 TO 用户;
REVOKE UPDATE(列) ON 表 FROM 用户;</code></pre>
    </div>
    <div>
      <strong>2. 查询与增删改骨架 (DQL / DML)</strong>
      <pre class="code-block"><code>SELECT [DISTINCT] 列, COUNT(*)/AVG/SUM/MAX/MIN
FROM 表1 [LEFT] JOIN 表2 ON 表1.键 = 表2.键
WHERE 条件 (BETWEEN..AND / IN / LIKE '%_' / IS [NOT] NULL)
GROUP BY 分组列 HAVING 聚合条件
ORDER BY 列1 DESC, 列2 ASC LIMIT 5;
INSERT INTO 表(列...) VALUES (...);
UPDATE 表 SET 列=值 WHERE 条件;
DELETE FROM 表 WHERE 条件;</code></pre>
    </div>
  </div>`;

function toggleSqlCheat() {
  const el = document.getElementById("sql-cheat");
  if (!el.innerHTML) el.innerHTML = SQL_CHEAT_HTML;
  el.style.display = el.style.display === "none" ? "block" : "none";
}

function renderSqlList() {
  const sc = document.getElementById("sql-scene").value;
  const kd = document.getElementById("sql-kind").value;
  const items = SQL_BANK.filter(x => (sc === "all" || x.scene === sc) && (kd === "all" || x.kind === kd));
  document.getElementById("sql-count").textContent = `当前显示 ${items.length} 道 SQL 题`;
  document.getElementById("sql-list").innerHTML = items.map(s => `
    <div class="q-card" id="sql-card-${s.id}">
      <div class="q-meta">
        <span class="tag blue">#${s.id} · ${s.scene}</span>
        <span class="tag purple">${s.kind}</span>
        <span class="muted" style="font-size:12px;">涉及表：${s.schema}</span>
        ${STATE.sqlDone[s.id] ? '<span class="tag good">✅ 已掌握</span>' : ""}
      </div>
      <div class="q-stem">${s.q}</div>
      <textarea id="sql-in-${s.id}" rows="3" style="width:100%;font-family:Consolas,monospace;" placeholder="在此默写你的 SQL 命令..."></textarea>
      <div class="filter-row" style="margin-top:10px;">
        <button class="btn primary small" onclick="checkSqlKeywords(${s.id})">🔎 关键词自动体检</button>
        <button class="btn soft small" onclick="toggleSqlRef(${s.id})">👁️ 显示 / 隐藏标准答案</button>
        <button class="btn small ${STATE.sqlDone[s.id] ? "good" : ""}" onclick="toggleSqlMaster(${s.id})">${STATE.sqlDone[s.id] ? "✅ 已掌握" : "标记已掌握"}</button>
      </div>
      <div id="sql-fb-${s.id}" class="exp-box"></div>
      <div id="sql-ref-${s.id}" class="exp-box" style="background:var(--surface-2);border-left-color:var(--good);">
        <b>标准参考 SQL：</b>
        <pre class="code-block"><code>${escapeHtml(s.sql)}</code></pre>
      </div>
    </div>
  `).join("");
}

function checkSqlKeywords(id) {
  const s = SQL_BANK.find(x => x.id === id);
  const val = (document.getElementById("sql-in-" + id).value || "").toUpperCase();
  const fb = document.getElementById("sql-fb-" + id);
  if (!val.trim()) {
    fb.innerHTML = "请先在输入框中试着默写几句 SQL 再体检，或直接点「显示标准答案」学习！";
    fb.classList.add("show");
    return;
  }
  const missing = s.must.filter(kw => !val.includes(kw.toUpperCase()));
  const warnNull = /=\s*NULL/.test(val);
  let msg = missing.length === 0
    ? `✅ <b>核心语法关键词全部命中！</b>（命中：<code>${s.must.join("</code>、<code>")}</code>）建议再点「标准答案」核对表名、字段与条件细节。`
    : `⚠️ <b>可能漏掉了以下核心关键词：</b><code>${missing.join("</code>、<code>")}</code>`;
  if (warnNull) msg += `<br/><span style="color:var(--bad);font-weight:700;">❌ 检测到 "= NULL" 禁区！判断空值必须写 IS NULL！</span>`;
  fb.innerHTML = msg;
  fb.classList.add("show");
}

function toggleSqlRef(id) {
  document.getElementById("sql-ref-" + id).classList.toggle("show");
}

function toggleSqlMaster(id) {
  STATE.sqlDone[id] = !STATE.sqlDone[id];
  saveStore();
  renderSqlList();
}

// ========== VIEW 5: E-R STUDIO ==========
let activeErIdx = 0;
function renderErView() {
  document.getElementById("er-tabs").innerHTML = ER_SETS.map((e, i) =>
    `<button class="seg-btn ${i === activeErIdx ? "active" : ""}" onclick="selectEr(${i})">${e.title}</button>`
  ).join("");
  const cur = ER_SETS[activeErIdx];
  document.getElementById("er-stage").innerHTML = `
    <div class="card">
      <div class="card-header-row">
        <div class="card-title" style="margin:0;">${cur.title}</div>
        <span class="tag good">${cur.badge}</span>
      </div>
      <div class="svg-box">${cur.svg}</div>
      ${cur.qas.map((qa, idx) => `
        <details class="fold" ${idx === 0 ? "open" : ""}>
          <summary>${qa.q}</summary>
          <div style="white-space:pre-wrap;font-size:14px;line-height:1.75;">${qa.a}</div>
        </details>
      `).join("")}
    </div>
  `;
}
function selectEr(i) { activeErIdx = i; renderErView(); }

// ========== VIEW 6: FLASHCARDS ==========
let flashFilter = "all";
let flashIdx = 0;
function getFlashList() {
  return flashFilter === "todo" ? FLASHCARDS.filter(c => !STATE.flashMaster[c.id]) : FLASHCARDS;
}
function setFlashFilter(m) { flashFilter = m; flashIdx = 0; renderFlash(); }
function renderFlash() {
  const masterCnt = FLASHCARDS.filter(c => STATE.flashMaster[c.id]).length;
  document.getElementById("f-ok-cnt").textContent = masterCnt;
  document.getElementById("f-todo-cnt").textContent = FLASHCARDS.length - masterCnt;

  const list = getFlashList();
  const stage = document.getElementById("flash-stage");
  if (!list.length) {
    stage.innerHTML = `<div class="flash-card"><div class="flash-q">🎉 全部 ${FLASHCARDS.length} 张核心简答与口诀记忆卡已全部标记为【已牢记】！</div><p class="muted">可以点击上方「全部 (${FLASHCARDS.length})」随时抽查复习。</p></div>`;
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
      <div class="muted">👆 点击卡片（或按 <code>Space</code> 空格键）翻转查看【潘sir关键词骨架 + 满分展开】</div>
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
  if (flashFilter === "todo" && ok) {
    renderFlash();
  } else {
    moveFlash(1);
  }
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

// ========== ZHAN DECK SNAPSHOT PERSISTENCE (AUTO-RESUME & BANK-GROWTH SAFE) ==========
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
    base,
    queue,
    idx: Math.max(0, Math.min(queue.length - 1, Number(snap.idx) || 0)),
    session,
    slain,
    wrongCnt: snap.wrongCnt && typeof snap.wrongCnt === "object" ? { ...snap.wrongCnt } : {},
    requeueTotal: Number(snap.requeueTotal) || 0,
    finished: !!snap.finished
  };

  if (expectedList && (snap.filter === "all" || snap.filter === "new")) {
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

function seedDeckFromOkMap(items, okMap) {
  const deck = createZhanDeck(items);
  let firstUnslain = -1;
  deck.queue.forEach((q, i) => {
    if (okMap && okMap[q.id]) {
      deck.slain.add(String(q.id));
      deck.session[i] = {
        done: true,
        ok: true,
        sel: q.type === "multi" ? [...String(q.ans)] : [q.ans],
        prevMiss: 0,
        missNum: 0,
        requeueSteps: 0
      };
    } else if (firstUnslain < 0) {
      firstUnslain = i;
    }
  });
  if (deck.base.length > 0 && deck.slain.size >= deck.base.length) {
    deck.finished = true;
    deck.idx = deck.queue.length - 1;
  } else if (firstUnslain >= 0) {
    deck.idx = firstUnslain;
  }
  return deck;
}

function getObjListByFilter(f) {
  if (f === "all") return [...OBJECTIVE_102];
  if (f === "new") return OBJECTIVE_102.filter(x => x.isNew);
  if (f === "new33") return OBJECTIVE_102.slice(287);
  if (f === "unslain") return OBJECTIVE_102.filter(x => !(STATE.objOk && STATE.objOk[x.id]));
  if (f === "wrong") return OBJECTIVE_102.filter(x => STATE.objWrong && STATE.objWrong[x.id]);
  return OBJECTIVE_102.filter(x => x.tag === f);
}

// ========== VIEW 7: PRACTICE CENTER ==========
let pMode = "mistakes";
let mChFilter = "all";
let mViewMode = "zhan"; // "zhan" (百词斩逐题斩题) | "list" (全表总览)
let mSession = {};
let mDeck = createZhanDeck(MISTAKES_35);
let objFilter = "all";
let objDeck = createZhanDeck(OBJECTIVE_102);

function saveObjDeckSnap() {
  STATE.objDeckSnap = packZhanDeck(objDeck, objFilter);
  saveStore();
}

function saveMDeckSnap() {
  STATE.mDeckSnap = packZhanDeck(mDeck, mChFilter);
  saveStore();
}

function initDbDecks() {
  if (!STATE.objOk) STATE.objOk = {};
  if (!STATE.objWrong) STATE.objWrong = {};

  const os = STATE.objDeckSnap;
  if (os && os.filter) {
    const expected = (os.filter === "all" || os.filter === "new") ? getObjListByFilter(os.filter) : null;
    const restored = unpackZhanDeck(os, OBJECTIVE_102, expected);
    if (restored) {
      objFilter = os.filter;
      objDeck = restored;
    } else {
      objFilter = "all";
      objDeck = seedDeckFromOkMap(OBJECTIVE_102, STATE.objOk);
    }
  } else if (Object.values(STATE.objOk).some(Boolean)) {
    objFilter = "all";
    objDeck = seedDeckFromOkMap(OBJECTIVE_102, STATE.objOk);
    STATE.objDeckSnap = packZhanDeck(objDeck, objFilter);
    saveStore();
  } else {
    objFilter = "all";
    objDeck = createZhanDeck(OBJECTIVE_102);
  }

  const ms = STATE.mDeckSnap;
  if (ms && ms.filter) {
    const restoredM = unpackZhanDeck(ms, MISTAKES_35, null);
    if (restoredM) {
      mChFilter = ms.filter;
      mDeck = restoredM;
    } else {
      mChFilter = "all";
      mDeck = seedDeckFromOkMap(MISTAKES_35, STATE.mistakesOk);
    }
  } else if (Object.values(STATE.mistakesOk).some(Boolean)) {
    mChFilter = "all";
    mDeck = seedDeckFromOkMap(MISTAKES_35, STATE.mistakesOk);
    STATE.mDeckSnap = packZhanDeck(mDeck, mChFilter);
    saveStore();
  } else {
    mChFilter = "all";
    mDeck = createZhanDeck(MISTAKES_35);
  }
}

function markOld287Mastered() {
  if (!STATE.objOk) STATE.objOk = {};
  if (!STATE.objWrong) STATE.objWrong = {};
  OBJECTIVE_102.slice(0, 287).forEach(q => {
    STATE.objOk[q.id] = true;
    delete STATE.objWrong[q.id];
  });
  objFilter = "unslain";
  objDeck = createZhanDeck(getObjListByFilter("unslain"));
  document.querySelectorAll("[data-pmode]").forEach(b => b.classList.toggle("active", b.dataset.pmode === "objective"));
  saveObjDeckSnap();
  renderPractice();
}

function isZhanOn() {
  return STATE.zhanMode !== false;
}

function toggleZhanMode() {
  STATE.zhanMode = !isZhanOn();
  if (STATE.zhanMode) {
    zhanSyncUnslain(objDeck);
    zhanSyncUnslain(mDeck);
  }
  STATE.objDeckSnap = packZhanDeck(objDeck, objFilter);
  STATE.mDeckSnap = packZhanDeck(mDeck, mChFilter);
  saveStore();
  renderPractice();
}

function rebuildMistakesDeck() {
  const items = mChFilter === "all" ? MISTAKES_35 : MISTAKES_35.filter(x => x.ch === mChFilter);
  mDeck = createZhanDeck(items);
  saveMDeckSnap();
}

function shuffleMistakesDeck() {
  const arr = [...mDeck.base];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  mDeck = createZhanDeck(arr);
  saveMDeckSnap();
  renderPractice();
}

function restartMistakesDeck() {
  mDeck = createZhanDeck(mDeck.base);
  saveMDeckSnap();
  renderPractice();
}

function switchPractice(mode, btn) {
  pMode = mode;
  if (mode === "objective" && objFilter === "new") {
    objFilter = "all";
    objDeck = createZhanDeck(OBJECTIVE_102);
    saveObjDeckSnap();
  }
  document.querySelectorAll("[data-pmode]").forEach(b => b.classList.toggle("active", b.dataset.pmode === mode));
  renderPractice();
}

function openNewSampleDrill() {
  pMode = "objective";
  objFilter = "new";
  objDeck = createZhanDeck(OBJECTIVE_102.filter(x => x.isNew));
  saveObjDeckSnap();
  document.querySelectorAll("[data-pmode]").forEach(b => b.classList.toggle("active", b.dataset.pmode === "newsample"));
  goView("practice");
  renderPractice();
}

function renderPractice() {
  const body = document.getElementById("practice-body");
  if (pMode === "mistakes") renderMistakesPanel(body);
  else if (pMode === "objective") renderObjectivePanel(body);
  else renderAlgoPanel(body);
}

function renderMistakesPanel(container) {
  const items = mChFilter === "all" ? MISTAKES_35 : MISTAKES_35.filter(x => x.ch === mChFilter);
  const okTotal = Object.values(STATE.mistakesOk).filter(Boolean).length;
  const zhanOn = isZhanOn();

  const filterSelect = `
    <select onchange="mChFilter=this.value;rebuildMistakesDeck();renderPractice()">
      <option value="all" ${mChFilter === "all" ? "selected" : ""}>全部 35 题</option>
      <option value="第1章" ${mChFilter === "第1章" ? "selected" : ""}>第1章 概述 (6)</option>
      <option value="第2章" ${mChFilter === "第2章" ? "selected" : ""}>第2章 关系代数 (3)</option>
      <option value="第3章" ${mChFilter === "第3章" ? "selected" : ""}>第3章 SQL (5)</option>
      <option value="第4章" ${mChFilter === "第4章" ? "selected" : ""}>第4章 辅助对象 (5)</option>
      <option value="第5章" ${mChFilter === "第5章" ? "selected" : ""}>第5章 规范化 (4)</option>
      <option value="第6章" ${mChFilter === "第6章" ? "selected" : ""}>第6章 安全恢复 (5)</option>
      <option value="第7章" ${mChFilter === "第7章" ? "selected" : ""}>第7章 数据库设计 (7)</option>
    </select>`;

  if (mViewMode === "zhan") {
    const pend = zhanPendingCount(mDeck);
    const pct = mDeck.base.length
      ? (zhanOn ? Math.round((mDeck.slain.size / mDeck.base.length) * 100) : Math.round(((mDeck.idx + 1) / mDeck.queue.length) * 100))
      : 0;

    let stageHtml = `<div class="card">当前筛选暂无错题。</div>`;
    if (mDeck.finished) {
      stageHtml = zhanVictoryCard(mDeck, "restartMistakesDeck()", "shuffleMistakesDeck()", "moveMistakeZhan(-1)");
    } else if (mDeck.queue.length) {
      const m = mDeck.queue[mDeck.idx];
      const st = mDeck.session[mDeck.idx] || { done: false, ok: false, sel: [] };
      const kStr = String(m.id);
      const prevWrong = mDeck.wrongCnt[kStr] || 0;
      const isRevenge = prevWrong > 0 && !st.done;

      let inputArea = "";
      if (m.type === "fill") {
        inputArea = `<div class="filter-row">
          <input type="text" id="mzfill-in" style="flex:1;min-width:220px;" placeholder="输入答案（多空用 / 或空格隔开）" value="${escapeHtml(st.sel?.[0] || "")}" ${st.done ? "disabled" : ""} onkeydown="if(event.key==='Enter')checkMZhanFill()" />
          <button class="btn primary small" onclick="checkMZhanFill()" ${st.done ? "disabled" : ""}>核对斩题</button>
          <button class="btn soft small" onclick="revealMZhanFill()" ${st.done ? "disabled" : ""}>不会，看答案并回炉</button>
        </div>`;
      } else if (m.type === "multi") {
        inputArea = `<div class="opts">${m.opts.map(o => {
          const k = o[0];
          let cls = "opt-btn";
          if (st.done) {
            if (m.ans.includes(k)) cls += " correct";
            else if (st.sel.includes(k)) cls += " wrong";
          } else if (st.sel.includes(k)) cls += " selected";
          return `<button class="${cls}" onclick="toggleMZhanMulti('${k}')">${o}</button>`;
        }).join("")}</div><button class="btn primary small" style="margin-top:8px;" onclick="submitMZhanMulti()" ${st.done ? "disabled" : ""}>提交多选</button>`;
      } else {
        inputArea = `<div class="opts">${m.opts.map(o => {
          const k = m.type === "judge" ? o : o[0];
          let cls = "opt-btn";
          if (st.done) {
            if (k === m.ans) cls += " correct";
            else if (st.sel[0] === k) cls += " wrong";
          }
          return `<button class="${cls}" onclick="pickMZhanSingle('${k}')">${o}</button>`;
        }).join("")}</div>`;
      }

      stageHtml = `<div class="q-card" style="${isRevenge ? "border-left:4px solid var(--bad);" : ""}">
        <div class="q-meta">
          <span class="tag blue">队列 ${mDeck.idx + 1} / ${mDeck.queue.length} · 错题 #${m.id}</span>
          <span class="tag purple">${m.ch}</span>
          <span class="tag">${m.src}</span>
          <span class="tag bad">曾错答：${m.prev}</span>
          ${isRevenge ? `<span class="tag bad" style="font-weight:700;">🔁 回炉复仇题（本轮已错 ${prevWrong} 次 · 做对即斩！）</span>` : ""}
          ${STATE.mistakesOk[m.id] ? '<span class="tag good">✅ 累计已攻克</span>' : ""}
        </div>
        <div class="q-stem">${m.q}</div>
        ${inputArea}
        <div class="exp-box ${st.done ? "show" : ""}" style="${st.done ? (st.ok ? "border-left-color:var(--good);background:var(--good-soft);" : "border-left-color:var(--bad);background:var(--bad-soft);") : ""}">
          ${zhanFeedbackBanner(st, zhanOn)}
          <b>官方正解：</b>${m.ans}<br/><b>防坑解析：</b>${m.exp}
        </div>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
        <button class="btn" onclick="moveMistakeZhan(-1)">← 上一题</button>
        <span class="muted" style="font-size:12.5px;">已斩 ${mDeck.slain.size} / ${mDeck.base.length} 题${pend > 0 ? ` · 待复仇 ${pend} 题` : ""}</span>
        <button class="btn primary" onclick="moveMistakeZhan(1)">${zhanNextLabel(mDeck, st, zhanOn)}</button>
      </div>`;
    }

    container.innerHTML = `
      <div class="card">
        <div class="card-header-row">
          <div>
            <strong>个人 35 错题 · ⚔️ 百词斩式斩题</strong>
            <span class="tag good">⚔️ 本轮已斩 ${mDeck.slain.size} / ${mDeck.base.length}</span>
            <span class="tag ${pend > 0 ? "bad" : "blue"}">🔁 待复仇 ${pend} 题</span>
            <span class="tag purple">累计攻克 ${okTotal} / 35</span>
          </div>
          <div class="filter-row">
            ${filterSelect}
            <button class="btn small ${zhanOn ? "good" : ""}" onclick="toggleZhanMode()">${zhanOn ? "⚔️ 斩题模式：开" : "📖 普通模式"}</button>
            <button class="btn small soft" onclick="shuffleMistakesDeck()">🔀 打乱</button>
            <button class="btn small" onclick="restartMistakesDeck()">↺ 重开本轮</button>
            <button class="btn small" onclick="mViewMode='list';renderPractice()">📋 切到全表总览</button>
          </div>
        </div>
        <div class="progress-track" style="margin-top:10px;"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>
      ${stageHtml}
    `;
    return;
  }

  container.innerHTML = `
    <div class="card">
      <div class="card-header-row">
        <div><strong>个人 35 道雨课堂错题专项清零（全表总览）</strong> · 累计攻克 <span class="tag good">${okTotal} / 35</span></div>
        <div class="filter-row">
          ${filterSelect}
          <button class="btn small primary" onclick="mViewMode='zhan';renderPractice()">⚔️ 切回逐题斩题模式</button>
          <button class="btn small" onclick="mSession={};renderPractice()">重置本页作答</button>
        </div>
      </div>
    </div>
    ${items.map(m => {
      const st = mSession[m.id] || { done: false, ok: false, sel: [] };
      let inputArea = "";
      if (m.type === "fill") {
        inputArea = `<div class="filter-row"><input type="text" id="mfill-${m.id}" style="flex:1;min-width:220px;" placeholder="输入答案（多空用 / 或空格隔开）"/><button class="btn primary small" onclick="checkMFill(${m.id})">核对</button></div>`;
      } else if (m.type === "multi") {
        inputArea = `<div class="opts">${m.opts.map(o => {
          const k = o[0];
          let cls = "opt-btn";
          if (st.done) {
            if (m.ans.includes(k)) cls += " correct";
            else if (st.sel.includes(k)) cls += " wrong";
          } else if (st.sel.includes(k)) cls += " selected";
          return `<button class="${cls}" onclick="toggleMMulti(${m.id},'${k}')">${o}</button>`;
        }).join("")}</div><button class="btn primary small" style="margin-top:8px;" onclick="submitMMulti(${m.id})">提交多选</button>`;
      } else {
        inputArea = `<div class="opts">${m.opts.map(o => {
          const k = m.type === "judge" ? o : o[0];
          let cls = "opt-btn";
          if (st.done) {
            if (k === m.ans) cls += " correct";
            else if (st.sel[0] === k) cls += " wrong";
          }
          return `<button class="${cls}" onclick="submitMSingle(${m.id},'${k}')">${o}</button>`;
        }).join("")}</div>`;
      }
      return `<div class="q-card">
        <div class="q-meta">
          <span class="tag blue">#${m.id} · ${m.ch}</span>
          <span class="tag">${m.src}</span>
          <span class="tag bad">曾错答：${m.prev}</span>
          ${STATE.mistakesOk[m.id] ? '<span class="tag good">✅ 已攻克</span>' : ""}
        </div>
        <div class="q-stem">${m.q}</div>
        ${inputArea}
        <div class="exp-box ${st.done ? "show" : ""}">
          <b>官方正解：</b>${m.ans}<br/><b>防坑解析：</b>${m.exp}
        </div>
      </div>`;
    }).join("")}
  `;
}

function pickMZhanSingle(key) {
  const m = mDeck.queue[mDeck.idx];
  if (!m) return;
  const ok = key === m.ans;
  if (!zhanRecordAnswer(mDeck, isZhanOn(), m, ok, [key])) return;
  if (ok) STATE.mistakesOk[m.id] = true;
  saveMDeckSnap();
  renderPractice();
}
function toggleMZhanMulti(key) {
  const st = mDeck.session[mDeck.idx] || { done: false, ok: false, sel: [] };
  if (st.done) return;
  st.sel = st.sel.includes(key) ? st.sel.filter(x => x !== key) : [...st.sel, key];
  mDeck.session[mDeck.idx] = st;
  renderPractice();
}
function submitMZhanMulti() {
  const m = mDeck.queue[mDeck.idx];
  if (!m) return;
  const st = mDeck.session[mDeck.idx] || { done: false, ok: false, sel: [] };
  if (st.done) return;
  const ok = [...st.sel].sort().join("") === m.ans;
  zhanRecordAnswer(mDeck, isZhanOn(), m, ok, st.sel);
  if (ok) STATE.mistakesOk[m.id] = true;
  saveMDeckSnap();
  renderPractice();
}
function checkMZhanFill() {
  const m = mDeck.queue[mDeck.idx];
  if (!m) return;
  const val = (document.getElementById("mzfill-in")?.value || "").trim();
  const up = val.toUpperCase();
  const ok = up.length > 0 && m.accept.every(tok => up.includes(tok.toUpperCase()));
  if (!zhanRecordAnswer(mDeck, isZhanOn(), m, ok, [val])) return;
  if (ok) STATE.mistakesOk[m.id] = true;
  saveMDeckSnap();
  renderPractice();
}
function revealMZhanFill() {
  const m = mDeck.queue[mDeck.idx];
  if (!m) return;
  if (!zhanRecordAnswer(mDeck, isZhanOn(), m, false, [""])) return;
  saveMDeckSnap();
  renderPractice();
}
function moveMistakeZhan(d) {
  zhanMove(mDeck, d, isZhanOn());
  saveMDeckSnap();
  renderPractice();
}

function submitMSingle(id, key) {
  const m = MISTAKES_35.find(x => x.id === id);
  const ok = key === m.ans;
  mSession[id] = { done: true, ok, sel: [key] };
  if (ok) { STATE.mistakesOk[id] = true; saveStore(); }
  renderPractice();
}
function toggleMMulti(id, key) {
  const st = mSession[id] || { done: false, ok: false, sel: [] };
  if (st.done) return;
  st.sel = st.sel.includes(key) ? st.sel.filter(x => x !== key) : [...st.sel, key];
  mSession[id] = st;
  renderPractice();
}
function submitMMulti(id) {
  const m = MISTAKES_35.find(x => x.id === id);
  const st = mSession[id] || { done: false, ok: false, sel: [] };
  const ok = [...st.sel].sort().join("") === m.ans;
  mSession[id] = { done: true, ok, sel: st.sel };
  if (ok) { STATE.mistakesOk[id] = true; saveStore(); }
  renderPractice();
}
function checkMFill(id) {
  const m = MISTAKES_35.find(x => x.id === id);
  const val = (document.getElementById("mfill-" + id)?.value || "").trim().toUpperCase();
  const ok = val.length > 0 && m.accept.every(tok => val.includes(tok.toUpperCase()));
  mSession[id] = { done: true, ok, sel: [val] };
  if (ok) { STATE.mistakesOk[id] = true; saveStore(); }
  renderPractice();
}

function setObjFilter(f) {
  objFilter = f;
  objDeck = createZhanDeck(getObjListByFilter(f));
  document.querySelectorAll("[data-pmode]").forEach(b => {
    b.classList.toggle("active", b.dataset.pmode === (f === "new" ? "newsample" : "objective"));
  });
  saveObjDeckSnap();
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

  let cardHtml = `<div class="card">当前筛选暂无题目（如果选了“本轮错题”，说明你暂时零失误！🎉）</div>`;
  if (objDeck.finished) {
    cardHtml = zhanVictoryCard(objDeck, "restartObj()", "shuffleObj()", "moveObj(-1)");
  } else if (objDeck.queue.length) {
    const q = objDeck.queue[objDeck.idx];
    const st = objDeck.session[objDeck.idx] || { done: false, ok: false, sel: [] };
    const prevWrong = objDeck.wrongCnt[String(q.id)] || 0;
    const isRevenge = prevWrong > 0 && !st.done;

    let optHtml = "";
    if (q.type === "multi") {
      optHtml = `<div class="opts">${q.opts.map(o => {
        const k = o[0];
        let cls = "opt-btn";
        if (st.done) {
          if (q.ans.includes(k)) cls += " correct";
          else if (st.sel.includes(k)) cls += " wrong";
        } else if (st.sel.includes(k)) cls += " selected";
        return `<button class="${cls}" onclick="toggleObjMulti('${k}')">${o}</button>`;
      }).join("")}</div><button class="btn primary small" style="margin-top:8px;" onclick="submitObjMulti()" ${st.done ? "disabled" : ""}>提交多选</button>`;
    } else {
      optHtml = `<div class="opts">${q.opts.map(o => {
        const k = q.type === "judge" ? o : o[0];
        let cls = "opt-btn";
        if (st.done) {
          if (k === q.ans) cls += " correct";
          else if (st.sel[0] === k) cls += " wrong";
        }
        return `<button class="${cls}" onclick="pickObjSingle('${k}')">${o}</button>`;
      }).join("")}</div>`;
    }
    cardHtml = `<div class="q-card" style="${isRevenge ? "border-left:4px solid var(--bad);" : ""}">
      <div class="q-meta">
        <span class="tag blue">队列 ${objDeck.idx + 1} / ${objDeck.queue.length}</span>
        <span class="tag purple">${q.tag}</span>
        ${q.isNew ? '<span class="tag warn">✨ 新增补充</span>' : ""}
        <span class="tag">${q.type === "judge" ? "判断题" : q.type === "multi" ? "多选题" : "单选题"}</span>
        ${isRevenge ? `<span class="tag bad" style="font-weight:700;">🔁 回炉复仇题（已错 ${prevWrong} 次 · 做对即斩！）</span>` : ""}
        ${STATE.objOk?.[q.id] ? '<span class="tag good">✅ 累计已斩</span>' : ""}
      </div>
      <div class="q-stem">${q.q}</div>
      ${optHtml}
      <div class="exp-box ${st.done ? "show" : ""}" style="${st.done ? (st.ok ? "border-left-color:var(--good);background:var(--good-soft);" : "border-left-color:var(--bad);background:var(--bad-soft);") : ""}">
        ${zhanFeedbackBanner(st, zhanOn)}
        <b>正确答案：</b>${q.ans}<br/><b>解析：</b>${q.exp}
      </div>
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
      <button class="btn" onclick="moveObj(-1)">← 上一题</button>
      <span class="muted" style="font-size:12.5px;">已斩 ${objDeck.slain.size} / ${objDeck.base.length} 题${pend > 0 ? ` · 待复仇 ${pend} 题` : ""}</span>
      <button class="btn primary" onclick="moveObj(1)">${zhanNextLabel(objDeck, st, zhanOn)}</button>
    </div>`;
  }

  const totalObj = OBJECTIVE_102.length;
  const cumOk = OBJECTIVE_102.filter(x => STATE.objOk && STATE.objOk[x.id]).length;
  const cumWrong = OBJECTIVE_102.filter(x => STATE.objWrong && STATE.objWrong[x.id]).length;
  const old287Done = OBJECTIVE_102.slice(0, 287).filter(x => STATE.objOk && STATE.objOk[x.id]).length;
  const new33Cnt = Math.max(0, totalObj - 287);
  const newCnt = OBJECTIVE_102.filter(x => x.isNew).length;
  const cnt2425 = OBJECTIVE_102.filter(x => x.tag === "24-25官方样题").length;
  const cnt2021 = OBJECTIVE_102.filter(x => x.tag === "2021数据库题库").length;
  const cntOutlook = OBJECTIVE_102.filter(x => x.tag === "考前展望").length;
  const cntJudge = OBJECTIVE_102.filter(x => x.tag === "高频判断").length;
  const cntSingle = OBJECTIVE_102.filter(x => x.tag === "高频单选").length;
  const cntMulti = OBJECTIVE_102.filter(x => x.tag === "多选强化").length;

  const recoverBanner = old287Done < 287 ? `
    <div class="card" style="border-left:4px solid var(--good);background:var(--good-soft);padding:12px 16px;margin-bottom:12px;">
      <div class="card-header-row" style="gap:10px;flex-wrap:wrap;">
        <div style="font-size:13.5px;"><b>💡 昨天已刷完原 287 题但本地没同步上？</b>（当前累计已斩 ${cumOk}/${totalObj}，现已开启自动断点续刷，刷新不再丢失！）</div>
        <button class="btn good small" onclick="markOld287Mastered()">✅ 一键恢复原 287 题进度 → 只刷今日新增 ${new33Cnt} 题</button>
      </div>
    </div>` : "";

  container.innerHTML = `
    ${recoverBanner}
    <div class="card">
      <div class="card-header-row">
        <div>
          <span class="tag good">⚔️ 本轮已斩 ${objDeck.slain.size} / ${objDeck.base.length}</span>
          <span class="tag blue">✅ 累计已斩 ${cumOk} / ${totalObj}</span>
          <span class="tag ${pend > 0 ? "bad" : "purple"}">🔁 待复仇 ${pend} 题</span>
          <span class="tag bad">持久错题本 ${cumWrong} 题</span>
        </div>
        <div class="filter-row">
          <select onchange="setObjFilter(this.value)">
            <option value="all" ${objFilter === "all" ? "selected" : ""}>全部 ${totalObj} 题</option>
            <option value="unslain" ${objFilter === "unslain" ? "selected" : ""}>📌 仅刷未斩题目 (${totalObj - cumOk})</option>
            <option value="new33" ${objFilter === "new33" ? "selected" : ""}>🆕 仅刷今日新增 ${new33Cnt} 题 (n186–n218)</option>
            <option value="new" ${objFilter === "new" ? "selected" : ""}>✨ 仅刷最新补充样题 (${newCnt})</option>
            <option value="24-25官方样题" ${objFilter === "24-25官方样题" ? "selected" : ""}>📘 24-25官方样题 (${cnt2425})</option>
            <option value="2021数据库题库" ${objFilter === "2021数据库题库" ? "selected" : ""}>📗 2021数据库题库精选 (${cnt2021})</option>
            <option value="考前展望" ${objFilter === "考前展望" ? "selected" : ""}>⭐ 考前展望原题 (${cntOutlook})</option>
            <option value="高频判断" ${objFilter === "高频判断" ? "selected" : ""}>高频判断题 (${cntJudge})</option>
            <option value="高频单选" ${objFilter === "高频单选" ? "selected" : ""}>高频单选题 (${cntSingle})</option>
            <option value="多选强化" ${objFilter === "多选强化" ? "selected" : ""}>高频多选题 (${cntMulti})</option>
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
  if (!zhanRecordAnswer(objDeck, isZhanOn(), q, ok, [k])) return;
  if (!STATE.objOk) STATE.objOk = {};
  if (!STATE.objWrong) STATE.objWrong = {};
  if (ok) {
    STATE.objOk[q.id] = true;
    delete STATE.objWrong[q.id];
  } else {
    STATE.objWrong[q.id] = true;
  }
  saveObjDeckSnap();
  renderPractice();
}
function toggleObjMulti(k) {
  const st = objDeck.session[objDeck.idx] || { done: false, ok: false, sel: [] };
  if (st.done) return;
  st.sel = st.sel.includes(k) ? st.sel.filter(x => x !== k) : [...st.sel, k];
  objDeck.session[objDeck.idx] = st;
  renderPractice();
}
function submitObjMulti() {
  const q = objDeck.queue[objDeck.idx];
  if (!q) return;
  const st = objDeck.session[objDeck.idx] || { done: false, ok: false, sel: [] };
  if (st.done) return;
  const ok = [...st.sel].sort().join("") === q.ans;
  zhanRecordAnswer(objDeck, isZhanOn(), q, ok, st.sel);
  if (!STATE.objOk) STATE.objOk = {};
  if (!STATE.objWrong) STATE.objWrong = {};
  if (ok) {
    STATE.objOk[q.id] = true;
    delete STATE.objWrong[q.id];
  } else {
    STATE.objWrong[q.id] = true;
  }
  saveObjDeckSnap();
  renderPractice();
}
function moveObj(d) {
  zhanMove(objDeck, d, isZhanOn());
  saveObjDeckSnap();
  renderPractice();
}

function renderAlgoPanel(container) {
  container.innerHTML = ALGO_15.map(a => `
    <div class="q-card">
      <div class="q-meta">
        <span class="tag blue">算法强化 #${a.id}</span>
        <span class="tag purple">${a.cat}</span>
        ${a.lab ? `<button class="btn small soft" style="margin-left:auto;" onclick='sendToLab(${JSON.stringify(a.lab)})'>🧮 送入演算器看步步推导</button>` : ""}
      </div>
      <div class="q-stem">${a.q}</div>
      <details class="fold">
        <summary>👁️ 展开查看标准演算过程（建议先在草稿纸上独立手算）</summary>
        <div style="white-space:pre-wrap;font-size:14px;">${escapeHtml(a.a)}</div>
      </details>
    </div>
  `).join("");
}

function sendToLab(cfg) {
  document.getElementById("lab-u").value = cfg.u || "";
  document.getElementById("lab-f").value = cfg.f || "";
  document.getElementById("lab-x").value = cfg.x || "";
  document.getElementById("lab-rho").value = cfg.rho || "";
  goView("lab");
  runLab();
}

// ========== VIEW 8: 90-MIN MOCK EXAM ==========
let mockSeconds = 90 * 60;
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
        alert("⏰ 90 分钟考试时间到！请点击「交卷批改」查看得分与评分标准。");
      }
    }, 1000);
    btn.textContent = "⏸ 暂停计时";
  }
}

function renderMockPaper() {
  const p = document.getElementById("mock-paper");
  let html = "";

  // I. Judge
  html += `<div class="card"><div class="card-title">一、判断题（共 10 题，每题 1 分，共 10 分）</div>`;
  MOCK_EXAM.judge.forEach((item, i) => {
    html += `<div style="padding:10px 0;border-bottom:1px solid var(--border);" id="mj-wrap-${i}">
      <div style="font-weight:600;margin-bottom:6px;">${item.q}</div>
      <div style="display:flex;gap:14px;">
        <label><input type="radio" name="mj-${i}" value="正确" /> 正确 (√)</label>
        <label><input type="radio" name="mj-${i}" value="错误" /> 错误 (×)</label>
      </div>
      <div class="exp-box" id="mj-exp-${i}"></div>
    </div>`;
  });
  html += `</div>`;

  // II. Single
  html += `<div class="card"><div class="card-title">二、单项选择题（共 25 题，每题 1 分，共 25 分）</div>`;
  MOCK_EXAM.single.forEach((item, i) => {
    html += `<div style="padding:11px 0;border-bottom:1px solid var(--border);" id="ms-wrap-${i}">
      <div style="font-weight:600;margin-bottom:6px;">${item.q}</div>
      <div style="display:grid;gap:5px;">
        ${item.opts.map(o => `<label style="cursor:pointer;"><input type="radio" name="ms-${i}" value="${o[0]}" /> ${o}</label>`).join("")}
      </div>
      <div class="exp-box" id="ms-exp-${i}"></div>
    </div>`;
  });
  html += `</div>`;

  // III. Fill
  html += `<div class="card"><div class="card-title">三、综合速算填空题（共 5 题，每题 1 分，共 5 分）</div>`;
  MOCK_EXAM.fill.forEach((item, i) => {
    html += `<div style="padding:10px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:600;margin-bottom:6px;">${item.q}</div>
      <input type="text" id="mf-in-${i}" style="width:100%;max-width:420px;" placeholder="输入答案..." />
      <div class="exp-box" id="mf-exp-${i}"></div>
    </div>`;
  });
  html += `</div>`;

  // IV. Essay
  html += `<div class="card"><div class="card-title">四、问答题（共 3 题，每题 5 分，共 15 分）</div>`;
  MOCK_EXAM.essay.forEach((item, i) => {
    html += `<div style="padding:12px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:700;margin-bottom:6px;">${item.q}</div>
      <textarea id="me-in-${i}" rows="4" style="width:100%;" placeholder="用关键词骨架 + 自己的话分点作答..."></textarea>
      <div class="exp-box" id="me-exp-${i}">
        <b>采分评分参考：</b><div style="white-space:pre-wrap;margin:6px 0;">${item.ref}</div>
        <div class="filter-row" style="margin-top:8px;"><b>本题自评得分（0–${item.max}分）：</b><input type="number" class="subj-score" min="0" max="${item.max}" value="0" oninput="recalcMockTotal()" style="width:80px;" /></div>
      </div>
    </div>`;
  });
  html += `</div>`;

  // V. E-R
  html += `<div class="card"><div class="card-title">五、E-R 读图理解与转换题（1 题 4 问，共 15 分）</div>
    <div class="svg-box">${ER_SETS[3].svg}</div>
    <div style="white-space:pre-wrap;font-weight:600;margin-bottom:8px;">${MOCK_EXAM.er.q}</div>
    <textarea id="mer-in" rows="7" style="width:100%;" placeholder="依次作答 1) 2) 3) 4)，第 4 问记得标明主码和外码..."></textarea>
    <div class="exp-box" id="mer-exp">
      <b>满分评分标准（15 分）：</b><div style="white-space:pre-wrap;margin:6px 0;">${MOCK_EXAM.er.ref}</div>
      <div class="filter-row" style="margin-top:8px;"><b>本题自评得分（0–15分）：</b><input type="number" class="subj-score" min="0" max="15" value="0" oninput="recalcMockTotal()" style="width:80px;" /></div>
    </div>
  </div>`;

  // VI. SQL
  html += `<div class="card"><div class="card-title">六、SQL 命令设计题（15 条命令，每题 2 分，共 30 分）</div>
    <div class="tip-box"><b>4 张基本表：</b><code>部门(<u>部门号</u>,部门名,城市)</code> ｜ <code>员工(<u>工号</u>,姓名,性别,职务,工资,入职日期,部门号)</code> ｜ <code>产品(<u>产品号</u>,产品名,类别,单价)</code> ｜ <code>销售记录(<u>单号</u>,工号,产品号,销售数量,销售日期)</code></div>`;
  MOCK_EXAM.sql.forEach((item, i) => {
    html += `<div style="padding:10px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:600;margin-bottom:6px;">${item.q}</div>
      <textarea id="msql-in-${i}" rows="2" style="width:100%;font-family:Consolas,monospace;" placeholder="写出标准 SQL 命令..."></textarea>
      <div class="exp-box" id="msql-exp-${i}">
        <b>标准答案（2分）：</b><pre class="code-block"><code>${escapeHtml(item.ref)}</code></pre>
        <div class="filter-row" style="margin-top:6px;"><b>本题自评（0–2分）：</b><input type="number" class="subj-score" min="0" max="2" value="0" oninput="recalcMockTotal()" style="width:72px;" /></div>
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
  let scoreJ = 0, scoreS = 0, scoreF = 0;

  MOCK_EXAM.judge.forEach((item, i) => {
    const sel = document.querySelector(`input[name="mj-${i}"]:checked`)?.value || "";
    const ok = sel === item.ans;
    if (ok) scoreJ += 1;
    const box = document.getElementById(`mj-exp-${i}`);
    box.style.borderLeftColor = ok ? "var(--good)" : "var(--bad)";
    box.style.background = ok ? "var(--good-soft)" : "var(--bad-soft)";
    box.innerHTML = `${ok ? "✅ 正确 (+1分)" : `❌ 答错（你选：${sel || "未答"}，正解：${item.ans}）`} ｜ ${item.exp}`;
    box.classList.add("show");
  });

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

  MOCK_EXAM.fill.forEach((item, i) => {
    const val = (document.getElementById(`mf-in-${i}`).value || "").trim().toUpperCase();
    const ok = val.length > 0 && item.accept.every(tok => val.includes(tok.toUpperCase()));
    if (ok) scoreF += item.pts;
    const box = document.getElementById(`mf-exp-${i}`);
    box.style.borderLeftColor = ok ? "var(--good)" : "var(--bad)";
    box.style.background = ok ? "var(--good-soft)" : "var(--bad-soft)";
    box.innerHTML = `${ok ? "✅ 正确 (+1分)" : "❌ 需核对"} ｜ 参考答案：<b>${item.ans}</b>`;
    box.classList.add("show");
  });

  // Reveal all subjective answers for self-grading
  MOCK_EXAM.essay.forEach((_, i) => document.getElementById(`me-exp-${i}`).classList.add("show"));
  document.getElementById("mer-exp").classList.add("show");
  MOCK_EXAM.sql.forEach((_, i) => document.getElementById(`msql-exp-${i}`).classList.add("show"));

  lastObjScore = scoreJ + scoreS + scoreF;
  const sum = document.getElementById("mock-summary");
  sum.style.display = "block";
  sum.innerHTML = `<div class="card" style="border-left:5px solid var(--good);">
    <div class="card-title">🎯 客观题自动阅卷完成！（主观题参考答案已全部展开，请在各题下方输入自评分自动汇总总分）</div>
    <div class="grid-4" style="margin-top:10px;">
      <div class="mini-box"><div class="mini-head">客观题得分 (自动)</div><strong style="font-size:20px;">${lastObjScore} / 40</strong><br/><span class="muted">判断${scoreJ}/10 · 单选${scoreS}/25 · 填空${scoreF}/5</span></div>
      <div class="mini-box"><div class="mini-head">主观题得分 (自评)</div><strong style="font-size:20px;" id="mock-subj-score">0 / 60</strong><br/><span class="muted">在下方问答/ER/SQL框填自评分</span></div>
      <div class="mini-box"><div class="mini-head">全卷总分</div><strong style="font-size:22px;color:var(--primary);" id="mock-total-score">${lastObjScore} / 100</strong></div>
      <div class="mini-box"><div class="mini-head">用时情况</div><strong>已用 ${formatTime(90 * 60 - mockSeconds)}</strong><br/><span class="muted">目标：客观≥34，主观≥50</span></div>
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
  mockSeconds = 90 * 60;
  mockGraded = false;
  document.getElementById("mock-timer").textContent = "90:00";
  document.getElementById("mock-timer").classList.remove("urgent");
  document.getElementById("timer-start-btn").textContent = "▶ 开始计时";
  document.getElementById("mock-summary").style.display = "none";
  renderMockPaper();
}

// ========== GLOBAL INSTANT SEARCH ==========
function buildSearchIndex() {
  const idx = [];
  CHAPTERS.forEach((c, i) => idx.push({ type: "📖 白话章节", title: c.title, text: c.title + " " + c.keywords, action: () => goView("chapters", i) }));
  MISTAKES_35.forEach(m => idx.push({
    type: "🎯 个人错题 #" + m.id,
    title: m.q.slice(0, 48),
    text: m.q + " " + m.ans + " " + m.exp + " " + m.ch,
    action: () => {
      mChFilter = "all";
      mDeck = createZhanDeck(MISTAKES_35);
      const pos = mDeck.queue.findIndex(x => x.id === m.id);
      mDeck.idx = pos >= 0 ? pos : 0;
      switchPractice("mistakes");
      goView("practice");
    }
  }));
  FLASHCARDS.forEach((f, i) => idx.push({ type: "🃏 简答记忆卡", title: f.q, text: f.q + " " + f.kw + " " + f.a, action: () => { flashFilter = "all"; flashIdx = i; renderFlash(); goView("flash"); } }));
  SQL_BANK.forEach(s => idx.push({ type: "💻 SQL #" + s.id, title: `[${s.scene}] ${s.q}`, text: s.q + " " + s.sql + " " + s.schema + " " + s.kind, action: () => { document.getElementById("sql-scene").value = s.scene; document.getElementById("sql-kind").value = "all"; renderSqlList(); goView("sql"); setTimeout(() => document.getElementById("sql-card-" + s.id)?.scrollIntoView({ behavior: "smooth", block: "center" }), 120); } }));
  ER_SETS.forEach((e, i) => idx.push({ type: "🗺️ E-R大题", title: e.title, text: e.title + " " + e.qas.map(x => x.q + x.a).join(" "), action: () => { selectEr(i); goView("er"); } }));
  OBJECTIVE_102.forEach((q, i) => {
    const plain = q.q.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    idx.push({
      type: `📝 客观题 [${q.tag}]`,
      title: plain.slice(0, 52),
      text: plain + " " + q.opts.join(" ") + " " + q.exp + " " + q.tag,
      action: () => {
        objFilter = "all";
        objDeck = createZhanDeck(OBJECTIVE_102);
        objDeck.idx = i;
        switchPractice("objective");
        goView("practice");
      }
    });
  });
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
      dd.innerHTML = `<div class="search-hit"><div class="search-hit-sub">未找到「${escapeHtml(q)}」，换个关键词试试（如：笛卡尔积、候选码、HAVING、日志、新奥尔良、触发器）</div></div>`;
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
    if (confirm("确定要清空所有本地打卡、章节完成和错题攻克进度吗？")) {
      localStorage.removeItem(STORE_KEY);
      STATE = loadStore();
      initDbDecks();
      renderHome(); selectChapter(activeChapterIdx); renderSqlList(); renderFlash(); renderPractice(); updateOverallProgress();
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

  renderHome();
  selectChapter(0);
  renderLabPresets();
  runLab();
  calcJoin();
  renderSqlList();
  renderErView();
  renderFlash();
  initDbDecks();
  renderPractice();
  renderMockPaper();
  initSearch();
  updateOverallProgress();
});
