// ============================================================
// solver.js — 零基础规范化五大算法步步演算器 + JOIN 行数计算器
// ============================================================

const LAB_PRESETS = [
  { label: "第12课 P8 例1 (单候选码)", u: "ABCDE", f: "A->D, E->D, D->B, BC->D, CD->A", x: "CE", rho: "" },
  { label: "第12课 P9 例2 (2候选码)", u: "ABCDE", f: "A->C, A->D, E->D, D->B, BC->D, CD->A", x: "AE", rho: "" },
  { label: "第12课 P10 例3 (4候选码)", u: "ABCDE", f: "A->E, A->D, E->D, D->B, BC->D, CD->A", x: "BC", rho: "" },
  { label: "第12课 P11 例4 (无L类)", u: "ABCDE", f: "A->E, A->C, A->D, E->D, D->B, BC->D, CD->A", x: "A", rho: "" },
  { label: "第12课 P12 主观题", u: "ABCDE", f: "AB->C, AD->E, BE->A, B->D", x: "AB", rho: "" },
  { label: "第12课 P18 / 作业5-2 Q3 (3NF非BCNF)", u: "ABC", f: "AB->C, B->C, AC->B", x: "AC", rho: "" },
  { label: "双码防漏 (3NF非BCNF)", u: "ABCD", f: "AB->CD, C->A", x: "BC", rho: "" },
  { label: "经典全主属性 BCNF", u: "ABC", f: "AB->C, BC->A", x: "AB", rho: "" },
  { label: "经典排课表 (2NF)", u: "CTHRS", f: "C->T, HR->C, HT->R, HS->R", x: "HS", rho: "" },
  { label: "第12课 P19 例3 (1NF)", u: "ABCD", f: "A->C, AD->B", x: "AD", rho: "" },
  { label: "作业5-2 Q2 (求最小覆盖)", u: "ABCDEF", f: "AB->E, BC->D, BE->C, CD->B, CE->AF, CF->BD, C->A, D->EF", x: "BC", rho: "" },
  { label: "第13课 P12 (Chase无损)", u: "ABCDE", f: "A->D, E->D, D->B, BC->D, DC->A", x: "CE", rho: "AB, AE, CE, BCD, AC" },
  { label: "作业5-2 Q4 (Chase有损)", u: "ABCDE", f: "A->C, B->D, C->E, DE->C, CE->A", x: "AB", rho: "AD, AB, BE, CDE, AE" },
  { label: "模拟卷真题 (4候选码+3NF)", u: "ABCDE", f: "A->BC, CD->E, B->D, E->A", x: "CD", rho: "" }
];

function parseU(str) {
  const arr = [...new Set(str.toUpperCase().replace(/[^A-Z]/g, "").split(""))];
  return arr.sort();
}

function parseFDs(str) {
  const parts = str.replace(/→|=>|－>/g, "->").split(/[,，;；\n]+/).map(s => s.trim()).filter(Boolean);
  const fds = [];
  for (const p of parts) {
    const seg = p.split("->");
    if (seg.length !== 2) continue;
    const l = [...new Set(seg[0].toUpperCase().replace(/[^A-Z]/g, "").split(""))].sort().join("");
    const r = [...new Set(seg[1].toUpperCase().replace(/[^A-Z]/g, "").split(""))].sort().join("");
    if (l && r) fds.push({ l, r });
  }
  return fds;
}

function computeClosureTrace(attrsStr, fds) {
  const cur = new Set(attrsStr.toUpperCase().replace(/[^A-Z]/g, "").split(""));
  const trace = [`初始集合：{${[...cur].sort().join(", ")}}`];
  let changed = true;
  while (changed) {
    changed = false;
    for (const fd of fds) {
      const lOk = [...fd.l].every(c => cur.has(c));
      if (lOk) {
        const added = [...fd.r].filter(c => !cur.has(c));
        if (added.length) {
          added.forEach(c => cur.add(c));
          trace.push(`应用 ${fd.l} → ${fd.r}，新增 {${added.join(", ")}} ⇒ 当前 {${[...cur].sort().join(", ")}}`);
          changed = true;
        }
      }
    }
  }
  return { set: [...cur].sort(), str: [...cur].sort().join(""), trace };
}

function getSubsetsOfSize(arr, k) {
  const out = [];
  function dfs(start, path) {
    if (path.length === k) { out.push([...path]); return; }
    for (let i = start; i < arr.length; i++) {
      path.push(arr[i]);
      dfs(i + 1, path);
      path.pop();
    }
  }
  dfs(0, []);
  return out;
}

function solveCandidateKeys(U, fds) {
  // Ignore trivial parts when classifying L/R/LR/N
  const nonTriv = [];
  for (const fd of fds) {
    const r = [...fd.r].filter(c => !fd.l.includes(c)).join("");
    if (r) nonTriv.push({ l: fd.l, r });
  }
  const allL = new Set(nonTriv.flatMap(fd => [...fd.l]));
  const allR = new Set(nonTriv.flatMap(fd => [...fd.r]));

  const L = U.filter(a => allL.has(a) && !allR.has(a));
  const R = U.filter(a => !allL.has(a) && allR.has(a));
  const LR = U.filter(a => allL.has(a) && allR.has(a));
  const N = U.filter(a => !allL.has(a) && !allR.has(a));

  const base = [...L, ...N].sort();
  const keys = [];
  const checks = [];

  for (let k = 0; k <= LR.length; k++) {
    const combs = getSubsetsOfSize(LR, k);
    for (const comb of combs) {
      const cand = [...new Set([...base, ...comb])].sort();
      if (!cand.length) continue;
      const candStr = cand.join("");
      if (keys.some(key => [...key].every(c => cand.includes(c)))) continue;
      const cl = computeClosureTrace(candStr, fds);
      const isKey = cl.set.length === U.length && U.every(a => cl.set.includes(a));
      checks.push({ cand: candStr, closure: cl.str, isKey });
      if (isKey) keys.push(candStr);
    }
  }
  return { L, R, LR, N, base, keys, checks };
}

function solveMinimalCover(fds) {
  // Step 1: split right side & remove trivial
  let step1 = [];
  const seen1 = new Set();
  for (const fd of fds) {
    for (const ch of fd.r) {
      if (fd.l.includes(ch)) continue;
      const key = `${fd.l}->${ch}`;
      if (!seen1.has(key)) { seen1.add(key); step1.push({ l: fd.l, r: ch }); }
    }
  }

  // Step 2: remove redundant FDs
  let cur = step1.map(x => ({ ...x }));
  const removedFDs = [];
  let i = 0;
  while (i < cur.length) {
    const target = cur[i];
    const rest = cur.filter((_, idx) => idx !== i);
    const cl = computeClosureTrace(target.l, rest);
    if (cl.set.includes(target.r)) {
      removedFDs.push(`${target.l} → ${target.r}（删去后 (${target.l})⁺ = ${cl.str} 仍含 ${target.r}）`);
      cur.splice(i, 1);
    } else {
      i++;
    }
  }

  // Step 3: remove redundant left attributes
  const reducedLeft = [];
  for (let idx = 0; idx < cur.length; idx++) {
    let { l, r } = cur[idx];
    let changed = true;
    while (changed && l.length > 1) {
      changed = false;
      for (const ch of l) {
        const nl = l.replace(ch, "");
        const cl = computeClosureTrace(nl, cur);
        if (cl.set.includes(r)) {
          reducedLeft.push(`${l} → ${r} 中删去冗余左属性 ${ch}，化简为 ${nl} → ${r}（因 (${nl})⁺=${cl.str} 含 ${r}）`);
          l = nl;
          cur[idx] = { l, r };
          changed = true;
          break;
        }
      }
    }
  }

  // Deduplicate & final redundancy check
  const dedup = [];
  const seenFinal = new Set();
  for (const fd of cur) {
    const k = `${fd.l}->${fd.r}`;
    if (!seenFinal.has(k)) { seenFinal.add(k); dedup.push(fd); }
  }
  let j = 0;
  while (j < dedup.length) {
    const target = dedup[j];
    const rest = dedup.filter((_, idx) => idx !== j);
    const cl = computeClosureTrace(target.l, rest);
    if (cl.set.includes(target.r)) {
      removedFDs.push(`左部化简后二次删去冗余依赖 ${target.l} → ${target.r}`);
      dedup.splice(j, 1);
    } else j++;
  }

  return { step1, removedFDs, reducedLeft, fmin: dedup };
}

function judgeNormalForm(U, fds, keys) {
  const prime = new Set(keys.flatMap(k => [...k]));
  const nonPrime = U.filter(a => !prime.has(a));
  const singleFds = [];
  for (const fd of fds) {
    for (const ch of fd.r) {
      if (!fd.l.includes(ch)) singleFds.push({ l: fd.l, r: ch });
    }
  }
  const isSuperKey = (attrStr) => keys.some(k => [...k].every(c => attrStr.includes(c)));

  // Check 2NF: partial dependency of non-prime on any candidate key
  const viol2 = [];
  for (const k of keys) {
    if (k.length <= 1) continue;
    for (let sz = 1; sz < k.length; sz++) {
      for (const sub of getSubsetsOfSize([...k], sz)) {
        const subStr = sub.join("");
        const cl = computeClosureTrace(subStr, fds);
        const bad = nonPrime.filter(np => cl.set.includes(np));
        if (bad.length) viol2.push(`非主属性 {${bad.join(",")}} 部分依赖于候选码 ${k}（因为真子集 ${subStr} → ${bad.join(",")}）`);
      }
    }
  }
  const pass2 = viol2.length === 0;

  // Check 3NF: for every nontrivial X->A, X superkey or A prime
  const viol3 = [];
  for (const fd of singleFds) {
    if (!isSuperKey(fd.l) && !prime.has(fd.r)) {
      viol3.push(`非平凡依赖 ${fd.l} → ${fd.r}：左部 ${fd.l} 不是超码，且右部 ${fd.r} 是非主属性`);
    }
  }
  const pass3 = pass2 && viol3.length === 0;

  // Check BCNF: for every nontrivial X->A, X superkey
  const violBC = [];
  for (const fd of singleFds) {
    if (!isSuperKey(fd.l)) {
      violBC.push(`非平凡依赖 ${fd.l} → ${fd.r}：左部 ${fd.l} 不包含任何候选码（不是超码）`);
    }
  }
  const passBC = pass3 && violBC.length === 0;

  const highest = passBC ? "BCNF" : (pass3 ? "3NF" : (pass2 ? "2NF" : "1NF"));
  return { prime: [...prime].sort(), nonPrime, pass2, pass3, passBC, highest, viol2, viol3, violBC };
}

function solveChaseAndDep(U, fds, rhoRaw) {
  const rho = rhoRaw.split(/[,，;；\s]+/).map(s => [...new Set(s.toUpperCase().replace(/[^A-Z]/g, "").split(""))].sort().join("")).filter(Boolean);
  if (rho.length < 2) return null;

  const idx = {};
  U.forEach((a, j) => idx[a] = j);
  const mat = rho.map((sub, i) => U.map((a, j) => sub.includes(a) ? `a${j + 1}` : `b${i + 1}${j + 1}`));
  const steps = [];
  let changed = true, guard = 0;
  while (changed && guard < 40) {
    changed = false; guard++;
    for (const fd of fds) {
      const groups = {};
      for (let i = 0; i < mat.length; i++) {
        const key = [...fd.l].map(a => mat[i][idx[a]]).join("|");
        if (!groups[key]) groups[key] = [];
        groups[key].push(i);
      }
      for (const rows of Object.values(groups)) {
        if (rows.length <= 1) continue;
        for (const a of fd.r) {
          const j = idx[a];
          const vals = rows.map(r => mat[r][j]);
          const hasA = vals.some(v => v.startsWith("a"));
          const target = hasA ? `a${j + 1}` : [...vals].sort()[0];
          const diff = rows.filter(r => mat[r][j] !== target);
          if (diff.length) {
            diff.forEach(r => mat[r][j] = target);
            steps.push(`应用 ${fd.l} → ${fd.r}：行 [${rows.map(x => "R" + (x + 1)).join(",")}] 左部相同，将列 ${a} 统一改为 ${target}`);
            changed = true;
          }
        }
      }
    }
  }
  const fullARows = mat.map((row, i) => row.every(v => v.startsWith("a")) ? `R${i + 1}(${rho[i]})` : null).filter(Boolean);
  const lossless = fullARows.length > 0;

  // Dependency preservation
  const G = [];
  const projInfo = [];
  for (let i = 0; i < rho.length; i++) {
    const Z = [...rho[i]];
    const found = [];
    for (let sz = 1; sz <= Z.length; sz++) {
      for (const sub of getSubsetsOfSize(Z, sz)) {
        const subStr = sub.join("");
        const cl = computeClosureTrace(subStr, fds).set.filter(a => Z.includes(a) && !sub.includes(a));
        if (cl.length) {
          found.push(`${subStr}→${cl.join("")}`);
          cl.forEach(a => G.push({ l: subStr, r: a }));
        }
      }
    }
    projInfo.push(`Π_${rho[i]}(F) 含：{${found.length ? found.join(", ") : "∅"}}`);
  }
  const missing = [];
  for (const fd of fds) {
    const clG = computeClosureTrace(fd.l, G);
    const missR = [...fd.r].filter(a => !clG.set.includes(a));
    if (missR.length) missing.push(`${fd.l} → ${fd.r}（在投影并集 G 下 (${fd.l})⁺ = ${clG.str}）`);
  }
  return { rho, mat, steps, lossless, fullARows, projInfo, depPres: missing.length === 0, missing };
}

function renderLabPresets() {
  const wrap = document.getElementById("lab-presets");
  if (!wrap) return;
  wrap.innerHTML = LAB_PRESETS.map((p, i) =>
    `<button class="btn small soft" onclick="loadPreset(${i})">${p.label}</button>`
  ).join("");
}

function loadPreset(i) {
  const p = LAB_PRESETS[i];
  document.getElementById("lab-u").value = p.u;
  document.getElementById("lab-f").value = p.f;
  document.getElementById("lab-x").value = p.x;
  document.getElementById("lab-rho").value = p.rho;
  runLab();
}

function runLab() {
  const out = document.getElementById("lab-output");
  const U = parseU(document.getElementById("lab-u").value);
  const fds = parseFDs(document.getElementById("lab-f").value);
  const X = document.getElementById("lab-x").value.toUpperCase().replace(/[^A-Z]/g, "");
  const rhoRaw = document.getElementById("lab-rho").value.trim();

  if (!U.length || !fds.length) {
    out.innerHTML = `<div class="card"><div class="pitfall-box"><strong>输入格式有误：</strong>请输入有效的属性集（如 <code>ABCDE</code>）和函数依赖集（如 <code>A->B, B->C</code>）。</div></div>`;
    return;
  }

  const ck = solveCandidateKeys(U, fds);
  const nf = judgeNormalForm(U, fds, ck.keys);
  const mc = solveMinimalCover(fds);
  const clX = X ? computeClosureTrace(X, fds) : null;
  const chase = rhoRaw ? solveChaseAndDep(U, fds, rhoRaw) : null;

  let html = "";

  // Summary card
  html += `<div class="card">
    <div class="card-header-row">
      <div class="card-title" style="margin:0;">✅ 演算结论总览</div>
      <span class="nf-badge">最高范式：${nf.highest}</span>
    </div>
    <div class="grid-4" style="margin-top:12px;">
      <div class="mini-box"><div class="mini-head">全部候选码</div><strong>${ck.keys.join(" 、 ") || "无"}</strong></div>
      <div class="mini-box"><div class="mini-head">主属性 / 非主属性</div>主：<b>{${nf.prime.join(",")}}</b><br/>非主：<b>{${nf.nonPrime.join(",") || "∅ 无"}}</b></div>
      <div class="mini-box"><div class="mini-head">${X ? `属性集 (${X})⁺ 闭包` : "属性集闭包"}</div><strong>${clX ? `{${clX.set.join(", ")}}` : "未指定 X"}</strong></div>
      <div class="mini-box"><div class="mini-head">最小函数依赖集 Fmin</div><strong>{ ${mc.fmin.map(d => `${d.l}→${d.r}`).join(", ")} }</strong></div>
    </div>
  </div>`;

  // Step 1: Closure
  if (clX) {
    html += `<div class="card">
      <div class="card-title">① 求属性集闭包 (${X})⁺ 的每一步</div>
      <div class="step-card">${clX.trace.map(t => `<div>• ${t}</div>`).join("")}</div>
      <div class="tip-box"><b>最终结果：</b><code>(${X})⁺ = {${clX.set.join(", ")}}</code>${clX.set.length === U.length ? "（已包含全部属性 U，说明 " + X + " 是超码！）" : ""}</div>
    </div>`;
  }

  // Step 2: Candidate keys
  html += `<div class="card">
    <div class="card-title">② L / R / LR / N 分类法求全部候选码</div>
    <div class="grid-4" style="margin-bottom:12px;">
      <div class="mini-box"><div class="mini-head">L 类（只在左部·必选）</div>{${ck.L.join(", ") || "∅"}}</div>
      <div class="mini-box"><div class="mini-head">N 类（从未出现·必选）</div>{${ck.N.join(", ") || "∅"}}</div>
      <div class="mini-box"><div class="mini-head">R 类（只在右部·绝不选）</div>{${ck.R.join(", ") || "∅"}}</div>
      <div class="mini-box"><div class="mini-head">LR 类（左右都有·待组合）</div>{${ck.LR.join(", ") || "∅"}}</div>
    </div>
    <div class="step-card">
      <div class="step-title">必选基础集 X₀ = L ∪ N = {${ck.base.join(", ") || "∅"}}，依次试算闭包：</div>
      ${ck.checks.map(c => `<div>• 试算 <code>(${c.cand})⁺ = {${c.closure}}</code> ${c.isKey ? '<span class="tag good">＝ U ⇒ 候选码！</span>' : '<span class="muted">≠ U，继续补充 LR</span>'}</div>`).join("")}
    </div>
  </div>`;

  // Step 3: Normal Form Judge
  const diagAdvice = nf.highest === "1NF"
    ? "🩺 <b>零基础白话诊断（为何卡在 1NF？怎么改？）：</b>当前存在<b>非主属性对复合候选码的部分依赖</b>（也就是说某些列只靠候选码的一部分就能决定，整张表会把这部分信息重复存很多遍，引发插入/删除/更新异常）。<b>升级到 2NF 的办法：</b>把上面红色标出的部分依赖（左部真子集 + 被它推出的非主属性）单独抽出来建一张新表，原表只留该真子集作为外键即可！"
    : nf.highest === "2NF"
    ? "🩺 <b>零基础白话诊断（为何卡在 2NF？怎么改？）：</b>虽然没有部分依赖，但存在<b>“中间商”传递依赖</b>（非主属性先通过某个非超码的中间列间接依赖于候选码）。<b>升级到 3NF 的办法：</b>把上面红色标出的 <code>X → A</code>（左部非超码、右部非主属性）单独拆成一张新表 <code>R1(X, A)</code>，原表删去 <code>A</code>、保留 <code>X</code> 作外键！"
    : nf.highest === "3NF"
    ? "🩺 <b>零基础白话诊断（已是 3NF，为何进不了 BCNF？）：</b>所有非主属性都已乖乖听话（或者根本没有非主属性，全都是主属性！），所以稳过 3NF。但它还存在<b>某条非平凡依赖的左部不是超码</b>（即主属性被非超码决定了），仍有轻微冗余与插删异常。<b>升级到 BCNF 的办法：</b>把违例的 <code>X → A</code> 拆成 <code>R1(X, A)</code> 和 <code>R2(U − A)</code>（注意：拆到 BCNF 可保证无损连接，但有时会丢失原 F 中的某条函数依赖！）。"
    : "🏆 <b>零基础白话诊断（恭喜通关 BCNF！）：</b>表中每一条非平凡函数依赖的决定因子（左部）都是超码，既消除了非主属性的部分/传递依赖，也消除了主属性对非超码的依赖，不存在因函数依赖引起的冗余和更新异常！";

  html += `<div class="card">
    <div class="card-title">③ 1NF → 2NF → 3NF → BCNF 三连问逐级判定</div>
    <div class="step-card">
      <div class="step-title">第 1 关（查 2NF）：有没有“非主属性”部分依赖某个候选码？</div>
      ${nf.pass2 ? `<div class="tip-box">✅ <b>通过 2NF！</b>${nf.nonPrime.length === 0 ? "所有属性都是主属性（非主属性为空），天然满足 2NF。" : (ck.keys.every(k => k.length === 1) ? "所有候选码都是单属性，不可能存在“码的一部分”，天然满足 2NF。" : "所有非主属性均完全依赖于候选码，无部分依赖。")}</div>` : `<div class="pitfall-box">❌ <b>止步 1NF！</b><br/>${nf.viol2.join("<br/>")}</div>`}
    </div>
    <div class="step-card">
      <div class="step-title">第 2 关（查 3NF）：有没有“非主属性”传递依赖候选码（即存在左部非超码且右部非主属性）？</div>
      ${nf.pass3 ? `<div class="tip-box">✅ <b>通过 3NF！</b>${nf.nonPrime.length === 0 ? "全为主属性（无非主属性），直接跳过 2NF 和 3NF，必属 3NF！" : "每条非平凡依赖均满足“左部是超码”或“右部为主属性”，无非主属性传递依赖。"}</div>` : (nf.pass2 ? `<div class="pitfall-box">❌ <b>止步 2NF！</b><br/>${nf.viol3.join("<br/>")}</div>` : `<div class="muted">未过 2NF，直接判定最高为 1NF。</div>`)}
    </div>
    <div class="step-card">
      <div class="step-title">第 3 关（查 BCNF）：是否每条非平凡依赖的左部都是超码（包含候选码）？</div>
      ${nf.passBC ? `<div class="tip-box">🏆 <b>通过 BCNF！</b>所有非平凡函数依赖的决定因子都包含候选码！</div>` : (nf.pass3 ? `<div class="pitfall-box">❌ <b>止步 3NF（不满足 BCNF）！</b><br/>${nf.violBC.join("<br/>")}</div>` : `<div class="muted">未过 3NF，不满足 BCNF。</div>`)}
    </div>
    <div class="analogy-box" style="margin-top:12px;">${diagAdvice}</div>
  </div>`;

  // Step 4: Minimal cover
  html += `<div class="card">
    <div class="card-title">④ 三步法求最小函数依赖集 Fmin（去无可去）</div>
    <div class="step-card">
      <div class="step-title">第 1 步：右部拆成单属性（并去掉平凡依赖）</div>
      <div><code>{ ${mc.step1.map(d => `${d.l}→${d.r}`).join(", ")} }</code></div>
    </div>
    <div class="step-card">
      <div class="step-title">第 2 步：逐条删去冗余函数依赖</div>
      ${mc.removedFDs.length ? mc.removedFDs.map(s => `<div>• 删去 ${s}</div>`).join("") : "<div>• 无冗余函数依赖。</div>"}
    </div>
    <div class="step-card">
      <div class="step-title">第 3 步：删去多属性左部的冗余属性</div>
      ${mc.reducedLeft.length ? mc.reducedLeft.map(s => `<div>• ${s}</div>`).join("") : "<div>• 所有左部均无冗余属性。</div>"}
    </div>
    <div class="tip-box"><b>最终最小函数依赖集 Fmin：</b><code>{ ${mc.fmin.map(d => `${d.l}→${d.r}`).join(", ")} }</code>（注：删去顺序不同时，同一 F 可能有多个等价的 Fmin）</div>
  </div>`;

  // Step 5: Chase & Dependency Preservation
  if (chase) {
    html += `<div class="card">
      <div class="card-title">⑤ 模式分解 ρ = { ${chase.rho.join(", ")} } 无损连接（Chase 追赶法）与保持依赖测试</div>
      <div class="step-card">
        <div class="step-title">追赶法修改轨迹：</div>
        ${chase.steps.length ? chase.steps.map(s => `<div>• ${s}</div>`).join("") : "<div>• 没有任何行被修改。</div>"}
      </div>
      <table class="nice-table">
        <thead><tr><th>子模式</th>${U.map(a => `<th>${a}</th>`).join("")}</tr></thead>
        <tbody>
          ${chase.mat.map((row, i) => {
            const allA = row.every(v => v.startsWith("a"));
            return `<tr style="${allA ? "background:var(--good-soft);font-weight:800;" : ""}"><td>R${i + 1}(${chase.rho[i]})</td>${row.map(v => `<td>${v}</td>`).join("")}</tr>`;
          }).join("")}
        </tbody>
      </table>
      ${chase.lossless
        ? `<div class="tip-box">✅ <b>具有无损连接性！</b>因为行 ${chase.fullARows.join("、")} 全部变成了 a 型元素！</div>`
        : `<div class="pitfall-box">❌ <b>不具有无损连接性！</b>最终表中没有任何一行全为 a 型元素。</div>`}
      <div class="step-card" style="margin-top:12px;">
        <div class="step-title">保持函数依赖性检验：</div>
        ${chase.projInfo.map(p => `<div>• ${p}</div>`).join("")}
        ${chase.depPres
          ? `<div class="tip-box">✅ <b>保持函数依赖！</b>F 中的所有函数依赖均可由各子模式投影的并集 G 推出。</div>`
          : `<div class="pitfall-box">❌ <b>不保持函数依赖！</b>丢失依赖：${chase.missing.join("；")}</div>`}
      </div>
    </div>`;
  }

  out.innerHTML = html;
}

function calcJoin() {
  const m = Math.max(0, parseInt(document.getElementById("join-m").value || "0", 10));
  const n = Math.max(0, parseInt(document.getElementById("join-n").value || "0", 10));
  const maxRows = m * n;
  const box = document.getElementById("join-result");
  if (!box) return;
  box.innerHTML = `
    <div class="mini-box"><div class="mini-head">INNER JOIN（内连接）</div>最少：<b>0</b> 行<br/>最多：<b>${maxRows}</b> 行（m×n 笛卡尔积）</div>
    <div class="mini-box"><div class="mini-head">LEFT JOIN（左外连接）</div>最少：<b>${m}</b> 行（保左表全部）<br/>最多：<b>${maxRows}</b> 行</div>
    <div class="mini-box"><div class="mini-head">RIGHT JOIN（右外连接）</div>最少：<b>${n}</b> 行（保右表全部）<br/>最多：<b>${maxRows}</b> 行</div>
    <div class="mini-box"><div class="mini-head">FULL JOIN（全外连接）</div>最多：<b>${maxRows}</b> 行<br/>无匹配：<b>${m + n}</b> 行（课堂标答）<br/><span class="muted" style="font-size:11.5px;">严格数学下界为 max(m,n)=${Math.max(m, n)}</span></div>
  `;
}
