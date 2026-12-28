// ============================================================
// app.js — 计算机图形学零基础期末冲刺总站 · 核心交互与状态引擎
// ============================================================

const STORE_KEY = "cg_exam_2027_v1";

function loadStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {
    theme: "",
    planMode: "plan5",
    planDone: {},
    chaptersDone: {},
    flashMaster: {},
    calcDone: {}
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

// ========== VIEW 4: FLASHCARDS ==========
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
let objFilter = "all";
let objList = [...OBJECTIVE_75];
let objIdx = 0;
let objSession = {};
let objWrongSet = new Set();

function switchPractice(mode) {
  pMode = mode;
  document.querySelectorAll("[data-pmode]").forEach(b => b.classList.toggle("active", b.dataset.pmode === mode));
  renderPractice();
}

function renderPractice() {
  const body = document.getElementById("practice-body");
  if (pMode === "objective") renderObjectivePanel(body);
  else renderCalcPanel(body);
}

function setObjFilter(f) {
  objFilter = f;
  if (f === "all") objList = [...OBJECTIVE_75];
  else if (f === "wrong") objList = [...objWrongSet];
  else if (f === "judge") objList = OBJECTIVE_75.filter(x => x.type === "judge");
  else if (f === "single") objList = OBJECTIVE_75.filter(x => x.type === "single");
  else objList = OBJECTIVE_75.filter(x => x.ch === f);
  objIdx = 0;
  objSession = {};
  renderPractice();
}

function shuffleObj() {
  for (let i = objList.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [objList[i], objList[j]] = [objList[j], objList[i]];
  }
  objIdx = 0;
  objSession = {};
  renderPractice();
}

function renderObjectivePanel(container) {
  const okCnt = Object.values(objSession).filter(x => x.done && x.ok).length;
  const q = objList[objIdx];
  const st = objSession[objIdx] || { done: false, ok: false, sel: "" };

  let cardHtml = `<div class="card">当前筛选暂无题目（如果选了“本轮错题”，说明你目前零失误！🎉）</div>`;
  if (q) {
    const optHtml = `<div class="opts">${q.opts.map(o => {
      const k = q.type === "judge" ? o : o[0];
      let cls = "opt-btn";
      if (st.done) {
        if (k === q.ans) cls += " correct";
        else if (st.sel === k) cls += " wrong";
      }
      return `<button class="${cls}" onclick="pickObjSingle('${k}')">${escapeHtml(o)}</button>`;
    }).join("")}</div>`;

    cardHtml = `<div class="q-card">
      <div class="q-meta">
        <span class="tag rose">第 ${objIdx + 1} / ${objList.length} 题（题库 #${q.id}）</span>
        <span class="tag purple">${q.ch}</span>
        <span class="tag">${q.type === "judge" ? "判断题" : "单选题"}</span>
      </div>
      <div class="q-stem">${escapeHtml(q.q)}</div>
      ${optHtml}
      <div class="exp-box ${st.done ? "show" : ""}"><b>正确答案：</b>${escapeHtml(q.ans)}<br/><b>解析：</b>${escapeHtml(q.exp)}</div>
    </div>
    <div style="display:flex;justify-content:space-between;">
      <button class="btn" onclick="moveObj(-1)">← 上一题</button>
      <button class="btn primary" onclick="moveObj(1)">下一题 →</button>
    </div>`;
  }

  container.innerHTML = `
    <div class="card">
      <div class="card-header-row">
        <div>本轮答对 <span class="tag good">${okCnt}</span> · 自动收错题 <span class="tag bad">${objWrongSet.size}</span></div>
        <div class="filter-row">
          <select onchange="setObjFilter(this.value)">
            <option value="all" ${objFilter === "all" ? "selected" : ""}>全部 75 道高频题</option>
            <option value="judge" ${objFilter === "judge" ? "selected" : ""}>仅判断题 (30题)</option>
            <option value="single" ${objFilter === "single" ? "selected" : ""}>仅单选题 (45题)</option>
            <option value="第1章 实体造型" ${objFilter === "第1章 实体造型" ? "selected" : ""}>第1章 实体造型 (10)</option>
            <option value="第2章 曲线曲面" ${objFilter === "第2章 曲线曲面" ? "selected" : ""}>第2章 曲线曲面 (10)</option>
            <option value="第3章 几何变换" ${objFilter === "第3章 几何变换" ? "selected" : ""}>第3章 几何变换 (12)</option>
            <option value="第4章 观察与投影" ${objFilter === "第4章 观察与投影" ? "selected" : ""}>第4章 观察与投影 (15)</option>
            <option value="第5章 图形裁剪" ${objFilter === "第5章 图形裁剪" ? "selected" : ""}>第5章 图形裁剪 (12)</option>
            <option value="第6章 图元光栅化" ${objFilter === "第6章 图元光栅化" ? "selected" : ""}>第6章 图元光栅化 (8)</option>
            <option value="第7章 填充与反走样" ${objFilter === "第7章 填充与反走样" ? "selected" : ""}>第7章 填充与反走样 (8)</option>
            <option value="wrong" ${objFilter === "wrong" ? "selected" : ""}>🔥 仅刷本轮错题 (${objWrongSet.size})</option>
          </select>
          <button class="btn small soft" onclick="shuffleObj()">🔀 随机打乱</button>
        </div>
      </div>
      <div class="progress-track" style="margin-top:10px;"><div class="progress-fill" style="width:${objList.length ? Math.round(((objIdx + 1) / objList.length) * 100) : 0}%"></div></div>
    </div>
    ${cardHtml}
  `;
}

function pickObjSingle(k) {
  if (objSession[objIdx]?.done) return;
  const q = objList[objIdx];
  const ok = k === q.ans;
  objSession[objIdx] = { done: true, ok, sel: k };
  if (!ok) objWrongSet.add(q);
  renderPractice();
}
function moveObj(d) {
  if (!objList.length) return;
  objIdx = (objIdx + d + objList.length) % objList.length;
  renderPractice();
}

function renderCalcPanel(container) {
  const doneCnt = Object.values(STATE.calcDone || {}).filter(Boolean).length;
  container.innerHTML = `
    <div class="card">
      <div class="card-header-row">
        <div><strong>16 道期末计算 / 推导 / 填表大题精练</strong> · 已掌握 <span class="tag good">${doneCnt} / ${CALC_16.length}</span></div>
        <span class="muted">建议先拿草稿纸独立手算，再展开参考步骤或点击“送入实验室”验证！</span>
      </div>
    </div>
    ${CALC_16.map(a => `
      <div class="q-card" id="calc-card-${a.id}">
        <div class="q-meta">
          <span class="tag rose">大题 #${a.id}</span>
          <span class="tag purple">${a.cat}</span>
          ${STATE.calcDone[a.id] ? '<span class="tag good">✅ 已掌握</span>' : ""}
          <div style="margin-left:auto;display:flex;gap:8px;flex-wrap:wrap;">
            ${a.lab ? `<button class="btn small soft" onclick='sendToLab(${JSON.stringify(a.lab)})'>🧪 送入实验室验算</button>` : ""}
            <button class="btn small ${STATE.calcDone[a.id] ? "good" : ""}" onclick="toggleCalcDone(${a.id})">${STATE.calcDone[a.id] ? "✅ 已掌握" : "标记已掌握"}</button>
          </div>
        </div>
        <div class="q-stem">${escapeHtml(a.q)}</div>
        <details class="fold">
          <summary>👁️ 展开查看完整手算推导步骤</summary>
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

  // I. Judge (15 * 1 = 15)
  html += `<div class="card"><div class="card-title">一、判断题（共 15 题，每题 1 分，共 15 分 · 自动批改）</div>`;
  MOCK_EXAM.judge.forEach((item, i) => {
    html += `<div style="padding:10px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:600;margin-bottom:6px;">${escapeHtml(item.q)}</div>
      <div style="display:flex;gap:14px;">
        <label style="cursor:pointer;"><input type="radio" name="mj-${i}" value="正确" /> 正确 (√)</label>
        <label style="cursor:pointer;"><input type="radio" name="mj-${i}" value="错误" /> 错误 (×)</label>
      </div>
      <div class="exp-box" id="mj-exp-${i}"></div>
    </div>`;
  });
  html += `</div>`;

  // II. Single (20 * 1.5 = 30)
  html += `<div class="card"><div class="card-title">二、单项选择题（共 20 题，每题 1.5 分，共 30 分 · 自动批改）</div>`;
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

  // III. Fill (5 * 2 = 10)
  html += `<div class="card"><div class="card-title">三、填空与速算题（共 5 题，每题 2 分，共 10 分 · 自动批改）</div>`;
  MOCK_EXAM.fill.forEach((item, i) => {
    html += `<div style="padding:10px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:600;margin-bottom:6px;">${escapeHtml(item.q)}</div>
      <input type="text" id="mf-in-${i}" style="width:100%;max-width:420px;" placeholder="输入答案..." />
      <div class="exp-box" id="mf-exp-${i}"></div>
    </div>`;
  });
  html += `</div>`;

  // IV. Essay (3 * 5 = 15)
  html += `<div class="card"><div class="card-title">四、简答与概念辨析题（共 3 题，每题 5 分，共 15 分 · 对照标准自评）</div>`;
  MOCK_EXAM.essay.forEach((item, i) => {
    html += `<div style="padding:12px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:700;margin-bottom:6px;">${escapeHtml(item.q)}</div>
      <textarea id="me-in-${i}" rows="4" style="width:100%;" placeholder="用关键词骨架 + 自己语言分点作答..."></textarea>
      <div class="exp-box" id="me-exp-${i}">
        <b>评分标准参考：</b><div style="white-space:pre-wrap;margin:6px 0;">${escapeHtml(item.ref)}</div>
        <div class="filter-row" style="margin-top:8px;"><b>本题自评得分（0–${item.max}分）：</b><input type="number" class="subj-score" min="0" max="${item.max}" step="0.5" value="0" oninput="recalcMockTotal()" style="width:82px;" /></div>
      </div>
    </div>`;
  });
  html += `</div>`;

  // V. Big Calc (3 * 10 = 30)
  html += `<div class="card"><div class="card-title">五、综合计算与算法填表大题（共 3 题，每题 10 分，共 30 分 · 对照标准自评）</div>`;
  MOCK_EXAM.big.forEach((item, i) => {
    html += `<div style="padding:12px 0;border-bottom:1px solid var(--border);">
      <div style="font-weight:700;white-space:pre-wrap;margin-bottom:6px;">${escapeHtml(item.q)}</div>
      <textarea id="mb-in-${i}" rows="6" style="width:100%;font-family:Consolas,monospace;" placeholder="可在草稿纸演算后把关键矩阵、交点或像素表录入这里..."></textarea>
      <div class="exp-box" id="mb-exp-${i}">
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
  let scoreJ = 0, scoreS = 0, scoreF = 0;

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

  MOCK_EXAM.single.forEach((item, i) => {
    const sel = document.querySelector(`input[name="ms-${i}"]:checked`)?.value || "";
    const ok = sel === item.ans;
    if (ok) scoreS += 1.5;
    const box = document.getElementById(`ms-exp-${i}`);
    box.style.borderLeftColor = ok ? "var(--good)" : "var(--bad)";
    box.style.background = ok ? "var(--good-soft)" : "var(--bad-soft)";
    box.innerHTML = `${ok ? "✅ 正确 (+1.5分)" : `❌ 答错（你选：${sel || "未答"}，正解：${item.ans}）`} ｜ ${escapeHtml(item.exp)}`;
    box.classList.add("show");
  });

  MOCK_EXAM.fill.forEach((item, i) => {
    const val = (document.getElementById(`mf-in-${i}`).value || "").trim().replace(/\s+/g, "").replace(/−/g, "-").toUpperCase();
    const ok = val.length > 0 && item.accept.every(tok => val.includes(tok.toUpperCase()));
    if (ok) scoreF += item.pts;
    const box = document.getElementById(`mf-exp-${i}`);
    box.style.borderLeftColor = ok ? "var(--good)" : "var(--bad)";
    box.style.background = ok ? "var(--good-soft)" : "var(--bad-soft)";
    box.innerHTML = `${ok ? `✅ 正确 (+${item.pts}分)` : "❌ 需核对"} ｜ 参考答案：<b>${escapeHtml(item.ans)}</b>`;
    box.classList.add("show");
  });

  MOCK_EXAM.essay.forEach((_, i) => document.getElementById(`me-exp-${i}`).classList.add("show"));
  MOCK_EXAM.big.forEach((_, i) => document.getElementById(`mb-exp-${i}`).classList.add("show"));

  lastObjScore = scoreJ + scoreS + scoreF;
  const sum = document.getElementById("mock-summary");
  sum.style.display = "block";
  sum.innerHTML = `<div class="card" style="border-left:5px solid var(--good);">
    <div class="card-title">🎯 客观题与填空题已自动批改！（简答与大题评分标准已全部展开，请在下方输入自评分实时汇总总分）</div>
    <div class="grid-4" style="margin-top:10px;">
      <div class="mini-box"><div class="mini-head">客观+填空 (自动)</div><strong style="font-size:20px;">${lastObjScore} / 55</strong><br/><span class="muted">判断${scoreJ}/15 · 单选${scoreS}/30 · 填空${scoreF}/10</span></div>
      <div class="mini-box"><div class="mini-head">简答+大题 (自评)</div><strong style="font-size:20px;" id="mock-subj-score">0 / 45</strong><br/><span class="muted">在各主观题下方填写自评分</span></div>
      <div class="mini-box"><div class="mini-head">全卷总分</div><strong style="font-size:22px;color:var(--primary);" id="mock-total-score">${lastObjScore} / 100</strong></div>
      <div class="mini-box"><div class="mini-head">用时情况</div><strong>已用 ${formatTime(120 * 60 - mockSeconds)}</strong><br/><span class="muted">2027-01-08 实战目标 ≥ 85</span></div>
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
  document.getElementById("mock-subj-score").textContent = `${subj} / 45`;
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
      objFilter = "all"; objList = [...OBJECTIVE_75]; objIdx = i;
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

  renderHome();
  selectChapter(0);
  initLabPresets();
  runLineLab();
  runClipLab();
  runMatrixLab();
  runBezierLab();
  runEulerLab();
  renderFlash();
  renderPractice();
  renderMockPaper();
  initSearch();
  updateOverallProgress();
});
