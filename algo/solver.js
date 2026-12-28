// ============================================================
// solver.js — 四大算法交互式可视化实验室引擎
//   1. 主定理 (Master Theorem) 步步演算器
//   2. 0-1 背包 DP 二维填表、回溯与可拆分背包对照器
//   3. LCS 最长公共子序列 DP 填表与方向箭头还原器
//   4. 哈夫曼 (Huffman) 编码树构造、SVG 渲染与 WPL 验算器
// ============================================================

// ==================== 1. MASTER THEOREM ====================
const MASTER_PRESETS = [
  { label: "二分查找 T(n)=T(n/2)+1", a: 1, b: 2, d: 0, k: 0 },
  { label: "归并排序 / 最近点对 T(n)=2T(n/2)+n", a: 2, b: 2, d: 1, k: 0 },
  { label: "Karatsuba大整数 T(n)=3T(n/2)+n", a: 3, b: 2, d: 1, k: 0 },
  { label: "Strassen矩阵乘 T(n)=7T(n/2)+n²", a: 7, b: 2, d: 2, k: 0 },
  { label: "朴素分治矩阵乘 T(n)=8T(n/2)+n²", a: 8, b: 2, d: 2, k: 0 },
  { label: "⭐原题247: 8T(3n/7)+1", a: 8, b: 7 / 3, d: 0, k: 0 },
  { label: "⭐原题264: 3T(n/2)+2n^1.5", a: 3, b: 2, d: 1.5, k: 0 },
  { label: "扩展Case2: 2T(n/2)+n·log n", a: 2, b: 2, d: 1, k: 1 },
  { label: "Case3样例: 2T(n/2)+n²", a: 2, b: 2, d: 2, k: 0 }
];

function fmtNum(v) {
  if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v));
  return Number(v.toFixed(4)).toString();
}

function fmtPolyPow(expVal, exactSym) {
  if (Math.abs(expVal) < 1e-9) return "1";
  if (Math.abs(expVal - 1) < 1e-9) return "n";
  if (exactSym) return `n<sup>${exactSym}</sup>`;
  return `n<sup>${fmtNum(expVal)}</sup>`;
}

function fmtLogPow(k) {
  if (Math.abs(k) < 1e-9) return "";
  if (Math.abs(k - 1) < 1e-9) return "log n";
  return `log<sup>${fmtNum(k)}</sup> n`;
}

function combineTheta(nPart, logPart) {
  if (nPart === "1" && !logPart) return "Θ(1)";
  if (nPart === "1") return `Θ(${logPart})`;
  if (!logPart) return `Θ(${nPart})`;
  return `Θ(${nPart} · ${logPart})`;
}

function solveMasterTheorem(a, b, d, k = 0) {
  if (!(a >= 1) || !(b > 1) || !(d >= 0) || !Number.isFinite(k)) {
    return { error: "参数需满足：a ≥ 1，b > 1，d ≥ 0，k 为实数。" };
  }
  const p = Math.log(a) / Math.log(b);
  const eps = 1e-7;
  const bDisp = Math.abs(b - 7 / 3) < 1e-4 ? "7/3" : fmtNum(b);
  const exactSym = Math.abs(p - Math.round(p)) < 1e-6 ? null : `log<sub>${bDisp}</sub> ${fmtNum(a)}`;
  const pNice = fmtNum(p);
  const critPoly = fmtPolyPow(p, exactSym);
  const fnPoly = fmtPolyPow(d, null);
  const fnLog = fmtLogPow(k);
  const fnStr = fnPoly === "1" && !fnLog ? "1" : (fnPoly === "1" ? fnLog : (fnLog ? `${fnPoly} · ${fnLog}` : fnPoly));

  let caseNo, caseName, compareSign, thetaHtml, thetaPlain, reason, dominant;
  if (p > d + eps) {
    caseNo = 1;
    caseName = "Case 1（叶层工作量占主导）";
    compareSign = ">";
    dominant = "leaf";
    thetaHtml = `Θ(${critPoly})`;
    thetaPlain = Math.abs(p - Math.round(p)) < 1e-6
      ? (Math.round(p) === 1 ? "Θ(n)" : `Θ(n^${Math.round(p)})`)
      : `Θ(n^(log_${bDisp} ${fmtNum(a)}))`;
    reason = `因为 p = log_${bDisp}(${fmtNum(a)}) ≈ ${pNice} > d = ${fmtNum(d)}，每层递归的总工作量按几何级数递增，绝大多数开销集中在最底层的叶子节点，所以总复杂度由临界项 n<sup>p</sup> 决定。`;
  } else if (Math.abs(p - d) <= eps) {
    caseNo = 2;
    compareSign = "=";
    dominant = "equal";
    if (k > -1 + eps) {
      caseName = "Case 2（各层工作量势均力敌，k > -1）";
      const logPart = fmtLogPow(k + 1);
      thetaHtml = combineTheta(fnPoly, logPart);
      thetaPlain = (fnPoly === "1" ? "" : (Math.abs(d - 1) < 1e-9 ? "n" : `n^${fmtNum(d)}`))
        + (fnPoly === "1" ? "" : " ")
        + (Math.abs(k + 1 - 1) < 1e-9 ? "log n" : `log^${fmtNum(k + 1)} n`);
      thetaPlain = `Θ(${thetaPlain.trim()})`;
      reason = `因为 p = ${pNice} = d = ${fmtNum(d)} 且 k = ${fmtNum(k)} > -1，递归树共有 Θ(log n) 层、每层工作量同阶，累加后额外多乘一个 log n，得 ${thetaHtml}。`;
    } else if (Math.abs(k + 1) <= eps) {
      caseName = "Case 2 边界（k = -1）";
      thetaHtml = fnPoly === "1" ? "Θ(log log n)" : `Θ(${fnPoly} · log log n)`;
      thetaPlain = fnPoly === "1" ? "Θ(log log n)" : `Θ(n^${fmtNum(d)} log log n)`;
      reason = `因为 p = d 且 k = -1，各层求和呈调和级数，结果为 ${thetaHtml}。`;
    } else {
      caseName = "Case 2 衰减（k < -1）";
      thetaHtml = `Θ(${critPoly})`;
      thetaPlain = `Θ(n^${pNice})`;
      reason = `因为 p = d 但 k = ${fmtNum(k)} < -1，级数收敛，复杂度由临界项 ${critPoly} 决定。`;
    }
  } else {
    caseNo = 3;
    caseName = "Case 3（根部合并代价占主导）";
    compareSign = "<";
    dominant = "root";
    thetaHtml = combineTheta(fnPoly, fnLog);
    thetaPlain = `Θ(${fnStr.replace(/<sup>/g, "^").replace(/<\/sup>/g, "")})`;
    reason = `因为 p = log_${bDisp}(${fmtNum(a)}) ≈ ${pNice} < d = ${fmtNum(d)}（且对多项式合并函数满足正则条件 a·f(n/b) ≤ c·f(n)），每层工作量按几何级数衰减，总复杂度由顶层合并代价 f(n) 决定。`;
  }

  return {
    a, b, bDisp, d, k, p, pNice, exactSym, critPoly, fnStr,
    caseNo, caseName, compareSign, dominant, thetaHtml, thetaPlain, reason
  };
}

// ==================== 2. 0-1 KNAPSACK & FRACTIONAL ====================
const KNAPSACK_PRESETS = [
  { label: "⭐自测大题04 (C=5, w=[2,3,4], v=[3,4,6])", w: "2, 3, 4", v: "3, 4, 6", c: 5 },
  { label: "⭐原题348/349 (C=50, w=[10,15,30], v=[60,100,120])", w: "10, 15, 30", v: "60, 100, 120", c: 50 },
  { label: "经典教材例 (C=10, w=[2,2,6,5,4], v=[6,3,5,4,6])", w: "2, 2, 6, 5, 4", v: "6, 3, 5, 4, 6", c: 10 },
  { label: "小型入门 (C=7, w=[1,3,4,5], v=[1,4,5,7])", w: "1, 3, 4, 5", v: "1, 4, 5, 7", c: 7 }
];

function solveKnapsack01(weights, values, C) {
  const n = weights.length;
  const dp = Array.from({ length: n + 1 }, () => Array(C + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    const wi = weights[i - 1], vi = values[i - 1];
    for (let j = 0; j <= C; j++) {
      if (j < wi) dp[i][j] = dp[i - 1][j];
      else dp[i][j] = Math.max(dp[i - 1][j], dp[i - 1][j - wi] + vi);
    }
  }
  // Traceback
  const chosen = Array(n).fill(0);
  const pathCells = [];
  let rem = C;
  for (let i = n; i >= 1; i--) {
    pathCells.push([i, rem]);
    if (rem >= weights[i - 1] && dp[i][rem] === dp[i - 1][rem - weights[i - 1]] + values[i - 1] && dp[i][rem] !== dp[i - 1][rem]) {
      chosen[i - 1] = 1;
      rem -= weights[i - 1];
    } else if (rem >= weights[i - 1] && dp[i][rem] === dp[i - 1][rem - weights[i - 1]] + values[i - 1] && dp[i][rem] === dp[i - 1][rem]) {
      // tie: skip item i for canonical vector matching textbook (e.g. (0,1,1))
      chosen[i - 1] = 0;
    }
  }
  pathCells.push([0, rem]);
  const chosenItems = [];
  let totalW = 0;
  for (let i = 0; i < n; i++) {
    if (chosen[i]) {
      chosenItems.push({ idx: i + 1, w: weights[i], v: values[i] });
      totalW += weights[i];
    }
  }
  return { n, C, weights, values, dp, optimalValue: dp[n][C], totalW, chosen, chosenItems, pathCells };
}

function solveFractionalKnapsack(weights, values, C) {
  const items = weights.map((w, i) => ({ idx: i + 1, w, v: values[i], ratio: values[i] / w }));
  items.sort((a, b) => b.ratio - a.ratio);
  let left = C;
  let totalVal = 0;
  const x = Array(weights.length).fill(0);
  const steps = [];
  for (const it of items) {
    if (left <= 0) break;
    const take = Math.min(1, left / it.w);
    x[it.idx - 1] = take;
    totalVal += take * it.v;
    left -= take * it.w;
    steps.push({ ...it, take, gained: take * it.v, remAfter: left });
  }
  return { totalVal: Number(totalVal.toFixed(4)), x, steps };
}

// ==================== 3. LCS ====================
const LCS_PRESETS = [
  { label: "经典教材例: ABCBDAB & BDCABA", x: "ABCBDAB", y: "BDCABA" },
  { label: "复习册入门例: ABC & AC", x: "ABC", y: "AC" },
  { label: "进阶测试: AGGTAB & GXTXAYB", x: "AGGTAB", y: "GXTXAYB" },
  { label: "基因序列: ACCGGTCG & GTCGTTCG", x: "ACCGGTCG", y: "GTCGTTCG" }
];

function solveLCS(s1, s2) {
  const m = s1.length, n = s2.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  const dir = Array.from({ length: m + 1 }, () => Array(n + 1).fill(""));
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i - 1] === s2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
        dir[i][j] = "↖";
      } else if (dp[i - 1][j] >= dp[i][j - 1]) {
        dp[i][j] = dp[i - 1][j];
        dir[i][j] = "↑";
      } else {
        dp[i][j] = dp[i][j - 1];
        dir[i][j] = "←";
      }
    }
  }
  const path = [];
  const matches = [];
  const chars = [];
  let i = m, j = n;
  while (i > 0 && j > 0) {
    path.push([i, j]);
    if (dir[i][j] === "↖") {
      matches.push([i, j]);
      chars.push(s1[i - 1]);
      i--; j--;
    } else if (dir[i][j] === "↑") {
      i--;
    } else {
      j--;
    }
  }
  path.push([i, j]);
  chars.reverse();
  return { s1, s2, m, n, dp, dir, length: dp[m][n], lcs: chars.join(""), path, matches };
}

// ==================== 4. HUFFMAN CODING ====================
const HUFFMAN_PRESETS = [
  { label: "CLRS经典例 (WPL=224): A:5, B:9, C:12, D:13, E:16, F:45", text: "A:5, B:9, C:12, D:13, E:16, F:45" },
  { label: "复习册例 (WPL=37): a:2, b:3, c:7, d:8", text: "a:2, b:3, c:7, d:8" },
  { label: "模拟卷选07 (WPL=21): a:1, b:2, c:3, d:6", text: "a:1, b:2, c:3, d:6" },
  { label: "5字符测试 (WPL=62): A:3, B:5, C:7, D:8, E:11", text: "A:3, B:5, C:7, D:8, E:11" }
];

function parseHuffmanInput(str) {
  const parts = str.split(/[,，;；\n]+/).map(s => s.trim()).filter(Boolean);
  const items = [];
  for (const p of parts) {
    const m = p.split(/[:：=\s]+/).filter(Boolean);
    if (m.length >= 2) {
      const w = parseFloat(m[1]);
      if (Number.isFinite(w) && w > 0) items.push({ ch: m[0], weight: w });
    }
  }
  return items;
}

function solveHuffman(items) {
  if (!items || items.length === 0) return { error: "请至少输入 1 个合法的「字符:正权值」项。" };
  let uid = 0;
  const nodes = items.map((it, idx) => ({
    id: uid++, label: it.ch, weight: it.weight, left: null, right: null, isLeaf: true, order: idx
  }));
  const steps = [];
  if (nodes.length === 1) {
    const only = nodes[0];
    return {
      root: only,
      steps: [],
      codes: [{ ch: only.label, weight: only.weight, code: "0", len: 1, contrib: only.weight }],
      wpl: only.weight,
      mergeSum: 0
    };
  }
  const pq = [...nodes];
  let stepNo = 1;
  while (pq.length > 1) {
    pq.sort((a, b) => (a.weight - b.weight) || (a.id - b.id));
    const left = pq.shift();
    const right = pq.shift();
    const merged = {
      id: uid++,
      label: `(${left.label}+${right.label})`,
      weight: Number((left.weight + right.weight).toFixed(6)),
      left, right, isLeaf: false
    };
    steps.push({
      step: stepNo++,
      leftLabel: left.label, leftWeight: left.weight,
      rightLabel: right.label, rightWeight: right.weight,
      sum: merged.weight
    });
    pq.push(merged);
  }
  const root = pq[0];
  const codes = [];
  function dfs(node, prefix) {
    if (node.isLeaf) {
      const code = prefix || "0";
      codes.push({
        ch: node.label,
        weight: node.weight,
        code,
        len: code.length,
        contrib: Number((node.weight * code.length).toFixed(6))
      });
      return;
    }
    dfs(node.left, prefix + "0");
    dfs(node.right, prefix + "1");
  }
  dfs(root, "");
  codes.sort((a, b) => a.len - b.len || b.weight - a.weight || a.ch.localeCompare(b.ch));
  const wpl = Number(codes.reduce((acc, c) => acc + c.contrib, 0).toFixed(6));
  const mergeSum = Number(steps.reduce((acc, s) => acc + s.sum, 0).toFixed(6));
  return { root, steps, codes, wpl, mergeSum };
}

function renderHuffmanSvg(root) {
  if (!root) return "";
  // Assign inorder x positions & depth y positions
  let leafX = 0;
  let maxDepth = 0;
  function layout(node, depth) {
    if (!node) return;
    if (depth > maxDepth) maxDepth = depth;
    if (node.isLeaf) {
      node._x = leafX++;
      node._y = depth;
    } else {
      layout(node.left, depth + 1);
      layout(node.right, depth + 1);
      node._x = (node.left._x + node.right._x) / 2;
      node._y = depth;
    }
  }
  layout(root, 0);
  const dx = Math.max(66, Math.min(92, 620 / Math.max(leafX, 2)));
  const dy = 68;
  const padX = 44, padY = 34;
  const W = Math.max(360, (leafX - 1) * dx + padX * 2);
  const H = maxDepth * dy + padY * 2 + 24;

  let edges = "", circles = "";
  function draw(node) {
    const cx = padX + node._x * dx;
    const cy = padY + node._y * dy;
    if (node.left) {
      const lx = padX + node.left._x * dx;
      const ly = padY + node.left._y * dy;
      edges += `<line x1="${cx}" y1="${cy}" x2="${lx}" y2="${ly}" stroke="#64748b" stroke-width="2"/>`;
      edges += `<text x="${(cx + lx) / 2 - 10}" y="${(cy + ly) / 2 + 3}" font-size="12" font-weight="800" fill="#059669">0</text>`;
      draw(node.left);
    }
    if (node.right) {
      const rx = padX + node.right._x * dx;
      const ry = padY + node.right._y * dy;
      edges += `<line x1="${cx}" y1="${cy}" x2="${rx}" y2="${ry}" stroke="#64748b" stroke-width="2"/>`;
      edges += `<text x="${(cx + rx) / 2 + 8}" y="${(cy + ry) / 2 + 3}" font-size="12" font-weight="800" fill="#2563eb">1</text>`;
      draw(node.right);
    }
    if (node.isLeaf) {
      circles += `<rect x="${cx - 24}" y="${cy - 18}" width="48" height="36" rx="9" fill="#059669" stroke="#047857" stroke-width="1.5"/>`;
      circles += `<text x="${cx}" y="${cy - 2}" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">${escapeHtmlSafe(node.label)}</text>`;
      circles += `<text x="${cx}" y="${cy + 13}" text-anchor="middle" fill="#d1fae5" font-size="11">${node.weight}</text>`;
    } else {
      circles += `<circle cx="${cx}" cy="${cy}" r="18" fill="#2563eb" stroke="#1d4ed8" stroke-width="1.5"/>`;
      circles += `<text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">${node.weight}</text>`;
    }
  }
  draw(root);
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${edges}${circles}</svg>`;
}

function escapeHtmlSafe(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// ==================== UI BINDINGS ====================
function switchLabTab(tab) {
  document.querySelectorAll("[data-labtab]").forEach(b => b.classList.toggle("active", b.dataset.labtab === tab));
  document.querySelectorAll(".lab-panel").forEach(p => p.classList.toggle("active", p.id === "lab-panel-" + tab));
}

function initLabPresets() {
  const mp = document.getElementById("master-presets");
  if (mp) {
    mp.innerHTML = MASTER_PRESETS.map((p, i) =>
      `<button class="btn small soft" onclick="loadMasterPreset(${i})">${p.label}</button>`
    ).join("");
  }
  const kp = document.getElementById("kp-presets");
  if (kp) {
    kp.innerHTML = KNAPSACK_PRESETS.map((p, i) =>
      `<button class="btn small soft" onclick="loadKnapsackPreset(${i})">${p.label}</button>`
    ).join("");
  }
  const lp = document.getElementById("lcs-presets");
  if (lp) {
    lp.innerHTML = LCS_PRESETS.map((p, i) =>
      `<button class="btn small soft" onclick="loadLcsPreset(${i})">${p.label}</button>`
    ).join("");
  }
  const hp = document.getElementById("huff-presets");
  if (hp) {
    hp.innerHTML = HUFFMAN_PRESETS.map((p, i) =>
      `<button class="btn small soft" onclick="loadHuffmanPreset(${i})">${p.label}</button>`
    ).join("");
  }
}

function loadMasterPreset(i) {
  const p = MASTER_PRESETS[i];
  document.getElementById("mt-a").value = p.a;
  document.getElementById("mt-b").value = Number(p.b.toFixed(6));
  document.getElementById("mt-d").value = p.d;
  document.getElementById("mt-k").value = p.k;
  runMasterLab();
}

function runMasterLab() {
  const out = document.getElementById("master-output");
  if (!out) return;
  const a = parseFloat(document.getElementById("mt-a").value);
  const b = parseFloat(document.getElementById("mt-b").value);
  const d = parseFloat(document.getElementById("mt-d").value);
  const k = parseFloat(document.getElementById("mt-k").value) || 0;
  const res = solveMasterTheorem(a, b, d, k);
  if (res.error) {
    out.innerHTML = `<div class="card"><div class="pitfall-box">❌ ${res.error}</div></div>`;
    return;
  }
  out.innerHTML = `
    <div class="card">
      <div class="card-header-row">
        <div class="card-title" style="margin:0;">推演结论：${res.caseName}</div>
        <span class="result-badge">T(n) = ${res.thetaHtml}</span>
      </div>
      <div class="compare-bar">
        <div class="compare-node ${res.dominant === "leaf" || res.dominant === "equal" ? "win" : ""}">
          临界项 n<sup>log<sub>b</sub>a</sup> = ${res.critPoly}（指数 p ≈ ${res.pNice}）
        </div>
        <strong style="font-size:20px;color:var(--primary);">${res.compareSign}</strong>
        <div class="compare-node ${res.dominant === "root" || res.dominant === "equal" ? "win" : ""}">
          合并项 f(n) = Θ(${res.fnStr})（多项式指数 d = ${fmtNum(res.d)}）
        </div>
      </div>
      <div class="step-card">
        <div class="step-title">第 1 步：识别参数</div>
        <div>递归式为 <code>T(n) = ${fmtNum(res.a)}·T(n / ${res.bDisp}) + Θ(${res.fnStr})</code>，即 <code>a = ${fmtNum(res.a)}</code>，<code>b = ${res.bDisp}</code>，<code>d = ${fmtNum(res.d)}</code>，<code>k = ${fmtNum(res.k)}</code>。</div>
      </div>
      <div class="step-card">
        <div class="step-title">第 2 步：计算临界指数 p = log<sub>b</sub> a</div>
        <div><code>p = log<sub>${res.bDisp}</sub>(${fmtNum(res.a)}) = ln(${fmtNum(res.a)}) / ln(${res.bDisp}) ≈ ${res.pNice}</code>，对应叶层增长阶 <code>${res.critPoly}</code>。</div>
      </div>
      <div class="step-card">
        <div class="step-title">第 3 步：对比 p 与 d，套用主定理判定</div>
        <div>${res.reason}</div>
      </div>
    </div>
  `;
}

function loadKnapsackPreset(i) {
  const p = KNAPSACK_PRESETS[i];
  document.getElementById("kp-w").value = p.w;
  document.getElementById("kp-v").value = p.v;
  document.getElementById("kp-c").value = p.c;
  runKnapsackLab();
}

function runKnapsackLab() {
  const out = document.getElementById("kp-output");
  if (!out) return;
  const wArr = document.getElementById("kp-w").value.split(/[,，\s]+/).filter(Boolean).map(Number);
  const vArr = document.getElementById("kp-v").value.split(/[,，\s]+/).filter(Boolean).map(Number);
  const C = Math.floor(Number(document.getElementById("kp-c").value));
  if (!wArr.length || wArr.length !== vArr.length || wArr.some(x => !Number.isInteger(x) || x <= 0) || vArr.some(x => !Number.isFinite(x) || x < 0) || !(C >= 1 && C <= 60)) {
    out.innerHTML = `<div class="card"><div class="pitfall-box">❌ 请输入数量一致的正整数重量 w、非负价值 v，以及 1–60 之间的整数容量 C。</div></div>`;
    return;
  }
  const r = solveKnapsack01(wArr, vArr, C);
  const frac = solveFractionalKnapsack(wArr, vArr, C);
  const pathSet = new Set(r.pathCells.map(([i, j]) => `${i},${j}`));
  const chosenSet = new Set();
  for (let idx = 0; idx < r.pathCells.length - 1; idx++) {
    const [i, j] = r.pathCells[idx];
    if (i >= 1 && r.chosen[i - 1] === 1) chosenSet.add(`${i},${j}`);
  }

  // Decide displayed capacity columns: full if C <= 20, or step by gcd (up to <= 16 cols) + notice
  let cols = [];
  if (C <= 20) {
    for (let j = 0; j <= C; j++) cols.push(j);
  } else {
    const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
    let step = C;
    wArr.forEach(w => { step = gcd(step, w); });
    if (step < 5 && C > 25) step = 1;
    for (let j = 0; j <= C; j += step) cols.push(j);
    if (cols[cols.length - 1] !== C) cols.push(C);
  }

  let tbl = `<table class="dp-table"><thead><tr><th>物品 i (w, v) \\ 容量 j</th>${cols.map(j => `<th>${j}</th>`).join("")}</tr></thead><tbody>`;
  for (let i = 0; i <= r.n; i++) {
    const rowLbl = i === 0 ? "0（无物品）" : `前 ${i} 件 (w=${wArr[i - 1]}, v=${vArr[i - 1]})`;
    tbl += `<tr><th>${rowLbl}</th>`;
    for (const j of cols) {
      const key = `${i},${j}`;
      const cls = chosenSet.has(key) ? "dp-match" : (pathSet.has(key) ? "dp-path" : "");
      tbl += `<td class="${cls}" title="dp[${i}][${j}] = ${r.dp[i][j]}">${r.dp[i][j]}</td>`;
    }
    tbl += `</tr>`;
  }
  tbl += `</tbody></table>`;

  const fracVec = frac.x.map(v => {
    if (v === 0 || v === 1) return String(v);
    return Number(v.toFixed(3)).toString();
  });

  out.innerHTML = `
    <div class="card">
      <div class="card-header-row">
        <div class="card-title" style="margin:0;">0-1 背包最优解 vs 可拆分背包（贪心）同题对照</div>
        <span class="result-badge">0-1 最优价值 = ${r.optimalValue}</span>
      </div>
      <div class="grid-2" style="margin-top:12px;">
        <div class="mini-box">
          <div class="mini-head">🎒 0-1 背包（动态规划 · 不可拆分）</div>
          <p>最优价值：<strong>${r.optimalValue}</strong>（占用重量 ${r.totalW} / ${C}）<br/>
          选择向量：<code>(${r.chosen.join(", ")})</code><br/>
          入选物品：${r.chosenItems.length ? r.chosenItems.map(it => `物品#${it.idx}(w=${it.w},v=${it.v})`).join(" + ") : "无"}</p>
        </div>
        <div class="mini-box">
          <div class="mini-head">✂️ 可拆分背包（贪心法 · 按 v/w 降序）</div>
          <p>贪心最大价值：<strong>${frac.totalVal}</strong>（必 ≥ 0-1 最优值！）<br/>
          选择向量：<code>(${fracVec.join(", ")})</code><br/>
          装入顺序：${frac.steps.map(s => `物品#${s.idx}(性价比${Number(s.ratio.toFixed(2))}，取${Number((s.take * 100).toFixed(1))}%)`).join(" → ")}</p>
        </div>
      </div>
      <div class="eq-bar">状态转移方程：dp[i][j] = dp[i-1][j]（若 j &lt; w<sub>i</sub>）；否则 max(dp[i-1][j], dp[i-1][j - w<sub>i</sub>] + v<sub>i</sub>)</div>
      <div class="muted" style="font-size:12.5px;">图例：<span class="tag good">深绿格 = 回溯时选中该物品</span>　<span class="tag">浅绿框格 = 回溯时跳过该物品</span></div>
      <div class="table-scroll">${tbl}</div>
    </div>
  `;
}

function loadLcsPreset(i) {
  const p = LCS_PRESETS[i];
  document.getElementById("lcs-x").value = p.x;
  document.getElementById("lcs-y").value = p.y;
  runLcsLab();
}

function runLcsLab() {
  const out = document.getElementById("lcs-output");
  if (!out) return;
  const s1 = (document.getElementById("lcs-x").value || "").trim();
  const s2 = (document.getElementById("lcs-y").value || "").trim();
  if (!s1 || !s2) {
    out.innerHTML = `<div class="card"><div class="pitfall-box">❌ 请输入两个非空字符串。</div></div>`;
    return;
  }
  const r = solveLCS(s1, s2);
  const pathSet = new Set(r.path.map(([i, j]) => `${i},${j}`));
  const matchSet = new Set(r.matches.map(([i, j]) => `${i},${j}`));

  let tbl = `<table class="dp-table"><thead><tr><th>X \\ Y</th><th>∅ (0)</th>`;
  for (let j = 1; j <= r.n; j++) tbl += `<th>${escapeHtmlSafe(s2[j - 1])} (${j})</th>`;
  tbl += `</tr></thead><tbody>`;
  for (let i = 0; i <= r.m; i++) {
    tbl += `<tr><th>${i === 0 ? "∅ (0)" : `${escapeHtmlSafe(s1[i - 1])} (${i})`}</th>`;
    for (let j = 0; j <= r.n; j++) {
      const key = `${i},${j}`;
      const cls = matchSet.has(key) ? "dp-match" : (pathSet.has(key) ? "dp-path" : "");
      const arr = r.dir[i][j] ? `<span class="dp-arrow">${r.dir[i][j]}</span>` : "";
      tbl += `<td class="${cls}">${arr}${r.dp[i][j]}</td>`;
    }
    tbl += `</tr>`;
  }
  tbl += `</tbody></table>`;

  out.innerHTML = `
    <div class="card">
      <div class="card-header-row">
        <div class="card-title" style="margin:0;">LCS 演算结果（时间与空间复杂度均为 Θ(m·n) = Θ(${r.m}×${r.n})）</div>
        <span class="result-badge">长度 = ${r.length} ｜ LCS = "${escapeHtmlSafe(r.lcs || "空串")}"</span>
      </div>
      <div class="eq-bar">若 X[i] = Y[j]：L[i][j] = L[i-1][j-1] + 1（↖）；否则：L[i][j] = max(L[i-1][j], L[i][j-1])（↑ 或 ←）</div>
      <div class="muted" style="font-size:12.5px;">图例：<span class="tag good">深绿格 (↖) = 字符匹配并收入 LCS</span>　<span class="tag">浅绿框格 = 回溯经过路径</span></div>
      <div class="table-scroll">${tbl}</div>
    </div>
  `;
}

function loadHuffmanPreset(i) {
  const p = HUFFMAN_PRESETS[i];
  document.getElementById("huff-in").value = p.text;
  runHuffmanLab();
}

function runHuffmanLab() {
  const out = document.getElementById("huff-output");
  if (!out) return;
  const items = parseHuffmanInput(document.getElementById("huff-in").value || "");
  const r = solveHuffman(items);
  if (r.error) {
    out.innerHTML = `<div class="card"><div class="pitfall-box">❌ ${r.error}</div></div>`;
    return;
  }
  const svg = renderHuffmanSvg(r.root);
  out.innerHTML = `
    <div class="card">
      <div class="card-header-row">
        <div class="card-title" style="margin:0;">哈夫曼编码树构造结果（左分支标 0，右分支标 1）</div>
        <span class="result-badge">带权路径长度 WPL = ${r.wpl}</span>
      </div>
      <div class="tip-box">
        <b>🎯 考场双验算口诀（必考！）：</b><br/>
        ① 按叶子计算：<code>WPL = Σ(权值 × 码长) = ${r.codes.map(c => `${c.weight}×${c.len}`).join(" + ")} = <strong>${r.wpl}</strong></code><br/>
        ② 按合并内部结点计算：<code>WPL = Σ(每次合并新权值) = ${r.steps.length ? r.steps.map(s => s.sum).join(" + ") : "0"} = <strong>${r.mergeSum}</strong></code>（两者必完全相等！）
      </div>
      <div class="svg-box">${svg}</div>
      <div class="grid-2">
        <div>
          <div class="card-title" style="font-size:15px;">📋 贪心合并日志（每次取当前最小两棵树）</div>
          <table class="nice-table">
            <thead><tr><th>步骤</th><th>选最小两项</th><th>合并新权值</th></tr></thead>
            <tbody>
              ${r.steps.map(s => `<tr><td>第 ${s.step} 步</td><td>${escapeHtmlSafe(s.leftLabel)}:${s.leftWeight} + ${escapeHtmlSafe(s.rightLabel)}:${s.rightWeight}</td><td><strong>${s.sum}</strong></td></tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div>
          <div class="card-title" style="font-size:15px;">🔐 最终最优前缀码表</div>
          <table class="nice-table">
            <thead><tr><th>字符</th><th>权值 w</th><th>哈夫曼编码</th><th>码长 l</th><th>w × l</th></tr></thead>
            <tbody>
              ${r.codes.map(c => `<tr><td><strong>${escapeHtmlSafe(c.ch)}</strong></td><td>${c.weight}</td><td><code>${c.code}</code></td><td>${c.len}</td><td>${c.contrib}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

// Export for Node verification when running outside browser
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    MASTER_PRESETS, KNAPSACK_PRESETS, LCS_PRESETS, HUFFMAN_PRESETS,
    solveMasterTheorem, solveKnapsack01, solveFractionalKnapsack, solveLCS, parseHuffmanInput, solveHuffman
  };
}
