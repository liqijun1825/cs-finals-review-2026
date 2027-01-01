// ============================================================
// solver.js — 计算机图形学四大交互式可视化实验室演算引擎
// 严格遵循彭老师 PPT 约定：
//   - 2D/3D 几何变换：列向量左乘 P' = M · P（先做放右边）
//   - Cohen-Sutherland：D3D2D1D0 = 上(y>yT) 下(y<yB) 右(x>xR) 左(x<xL)，按 左→右→上→下 求交
//   - Liang-Barsky：Q_L=-dx, Q_R=dx, Q_B=-dy, Q_T=dy；D_L=x0-xL 等
//   - 光栅化：DDA / 中点画线(a=y0-y1, b=x1-x0, Δ0=a+0.5b) / Bresenham(d1=2Δy-Δx) / 中点画圆(d0=1.25-R)
// ============================================================

function fmtNum(v, dec = 3) {
  if (Math.abs(v) < 1e-9) return "0";
  const r = Number(v.toFixed(dec));
  return Object.is(r, -0) ? "0" : String(r);
}

function renderMatrix3Html(M, label) {
  const rows = M.map(r => `<tr>${r.map(v => `<td>${fmtNum(v, 3)}</td>`).join("")}</tr>`).join("");
  return `${label ? `<b>${label} = </b>` : ""}<span class="mat-inline"><table>${rows}</table></span>`;
}

// ============================================================
// LAB 1: 光栅化画线（DDA / 中点 / Bresenham）与中点画圆
// ============================================================
const LINE_PRESETS = [
  { label: "⭐上届黄标真题 Bresenham (0,0)→(6,5)", x0: 0, y0: 0, x1: 6, y1: 5 },
  { label: "模拟卷3 中点画线 (2,1)→(10,5)", x0: 2, y0: 1, x1: 10, y1: 5 },
  { label: "经典必考 (0,0)→(6,4)", x0: 0, y0: 0, x1: 6, y1: 4 },
  { label: "平缓斜率 (0,0)→(5,2)", x0: 0, y0: 0, x1: 5, y1: 2 },
  { label: "平移起点 (1,1)→(8,5)", x0: 1, y0: 1, x1: 8, y1: 5 },
  { label: "斜率近1 (2,1)→(9,7)", x0: 2, y0: 1, x1: 9, y1: 7 },
  { label: "陡峭斜率 k>1 (1,1)→(5,8)", x0: 1, y0: 1, x1: 5, y1: 8 },
  { label: "负斜率 (1,6)→(8,2)", x0: 1, y0: 6, x1: 8, y1: 2 }
];

const CIRCLE_PRESETS = [
  { label: "经典考题 R = 8", xc: 0, yc: 0, r: 8 },
  { label: "期末高频 R = 10", xc: 0, yc: 0, r: 10 },
  { label: "速算小圆 R = 5", xc: 0, yc: 0, r: 5 },
  { label: "非原点圆心 (2,−1), R = 6", xc: 2, yc: -1, r: 6 }
];

function solveDDALine(x0, y0, x1, y1) {
  const dxAll = x1 - x0;
  const dyAll = y1 - y0;
  const dm = Math.max(Math.abs(dxAll), Math.abs(dyAll));
  const dx = dm === 0 ? 0 : dxAll / dm;
  const dy = dm === 0 ? 0 : dyAll / dm;
  const steps = [];
  let x = x0, y = y0;
  for (let i = 0; i <= dm; i++) {
    const px = Math.round(x);
    const py = Math.round(y);
    steps.push({
      i, xFloat: x, yFloat: y, px, py,
      note: i === 0 ? "起点" : `x += ${fmtNum(dx, 3)}, y += ${fmtNum(dy, 3)}`
    });
    x += dx;
    y += dy;
  }
  return { algo: "dda", x0, y0, x1, y1, dxAll, dyAll, dm, dx, dy, steps };
}

function solveMidpointLine(x0, y0, x1, y1) {
  // Exact PPT algorithm when dx >= 0, dy >= 0, dy <= dx (0 <= k <= 1)
  const dxAll = x1 - x0;
  const dyAll = y1 - y0;
  const standard = dxAll > 0 && dyAll >= 0 && dyAll <= dxAll;

  if (standard) {
    const a = y0 - y1;      // -dy <= 0
    const b = x1 - x0;      // dx > 0
    const d1 = a + b;       // Δ < 0 选 Pu(右上)
    const d2 = a;           // Δ >= 0 选 Pd(右)
    let d = a + 0.5 * b;
    let x = x0, y = y0;
    const steps = [{ i: 0, x, y, dBefore: null, d2Before: null, choice: "起点", inc: "初值 Δ₀ = a + 0.5b = " + fmtNum(d, 2) + "（整数版 2Δ₀ = " + fmtNum(2 * d, 0) + "）" }];
    for (let i = 1; i <= b; i++) {
      const dPrev = d;
      let choice, inc;
      x += 1;
      if (d < 0) {
        y += 1;
        d = d + d1;
        choice = "Δ < 0 → 选右上 P_u (y+1)";
        inc = `Δ + (a+b) = ${fmtNum(dPrev, 2)} + (${d1}) = ${fmtNum(d, 2)}`;
      } else {
        d = d + d2;
        choice = "Δ ≥ 0 → 选右方 P_d (y不变)";
        inc = `Δ + a = ${fmtNum(dPrev, 2)} + (${d2}) = ${fmtNum(d, 2)}`;
      }
      steps.push({ i, x, y, dBefore: dPrev, d2Before: 2 * dPrev, choice, inc });
    }
    return { algo: "midpoint", standard: true, x0, y0, x1, y1, a, b, d1, d2, d0: a + 0.5 * b, steps };
  }

  // General octant mapping via symmetry so arbitrary endpoints still render cleanly
  const sx = x1 >= x0 ? 1 : -1;
  const sy = y1 >= y0 ? 1 : -1;
  const adx = Math.abs(dxAll);
  const ady = Math.abs(dyAll);
  const steep = ady > adx;
  const maj = steep ? ady : adx;
  const min = steep ? adx : ady;
  const a = -min, b = maj;
  let d = a + 0.5 * b;
  let x = x0, y = y0;
  const steps = [{ i: 0, x, y, dBefore: null, d2Before: null, choice: "起点（对称映射到主位移方向）", inc: `主步长=${maj}, 次步长=${min}, Δ₀=${fmtNum(d, 2)}` }];
  for (let i = 1; i <= maj; i++) {
    const dPrev = d;
    if (steep) y += sy; else x += sx;
    let choice, inc;
    if (d < 0) {
      if (steep) x += sx; else y += sy;
      d += a + b;
      choice = "Δ < 0 → 对角步进";
      inc = `Δ → ${fmtNum(d, 2)}`;
    } else {
      d += a;
      choice = "Δ ≥ 0 → 主轴直行";
      inc = `Δ → ${fmtNum(d, 2)}`;
    }
    steps.push({ i, x, y, dBefore: dPrev, d2Before: 2 * dPrev, choice, inc });
  }
  return { algo: "midpoint", standard: false, x0, y0, x1, y1, a, b, d1: a + b, d2: a, d0: a + 0.5 * b, steps };
}

function solveBresenhamLine(x0, y0, x1, y1) {
  const dxAll = x1 - x0;
  const dyAll = y1 - y0;
  const standard = dxAll > 0 && dyAll >= 0 && dyAll <= dxAll;

  if (standard) {
    const dx = dxAll, dy = dyAll;
    const dd = 2 * dy;
    const du = 2 * (dy - dx);
    let d = 2 * dy - dx;
    let x = x0, y = y0;
    const steps = [{ i: 0, x, y, dBefore: null, choice: "起点", inc: `初值 d₁ = 2Δy − Δx = ${d}（d_d = ${dd}, d_u = ${du}）` }];
    for (let i = 1; i <= dx; i++) {
      const dPrev = d;
      x += 1;
      let choice, inc;
      if (d < 0) {
        d += dd;
        choice = "d < 0 → 选右方 P_d (y不变)";
        inc = `d + 2Δy = ${dPrev} + (${dd}) = ${d}`;
      } else {
        y += 1;
        d += du;
        choice = "d ≥ 0 → 选右上 P_u (y+1)";
        inc = `d + 2(Δy−Δx) = ${dPrev} + (${du}) = ${d}`;
      }
      steps.push({ i, x, y, dBefore: dPrev, choice, inc });
    }
    return { algo: "bresenham", standard: true, x0, y0, x1, y1, dx, dy, dd, du, d0: 2 * dy - dx, steps };
  }

  // General 8-octant Bresenham
  const sx = x1 >= x0 ? 1 : -1;
  const sy = y1 >= y0 ? 1 : -1;
  const adx = Math.abs(dxAll);
  const ady = Math.abs(dyAll);
  const steep = ady > adx;
  const maj = steep ? ady : adx;
  const min = steep ? adx : ady;
  let d = 2 * min - maj;
  const dd = 2 * min, du = 2 * (min - maj);
  let x = x0, y = y0;
  const steps = [{ i: 0, x, y, dBefore: null, choice: "起点（通用8象限Bresenham）", inc: `d₁ = ${d}` }];
  for (let i = 1; i <= maj; i++) {
    const dPrev = d;
    if (steep) y += sy; else x += sx;
    let choice, inc;
    if (d < 0) {
      d += dd;
      choice = "d < 0 → 主轴直行";
      inc = `d → ${d}`;
    } else {
      if (steep) x += sx; else y += sy;
      d += du;
      choice = "d ≥ 0 → 对角步进";
      inc = `d → ${d}`;
    }
    steps.push({ i, x, y, dBefore: dPrev, choice, inc });
  }
  return { algo: "bresenham", standard: false, x0, y0, x1, y1, dx: maj, dy: min, dd, du, d0: 2 * min - maj, steps };
}

function solveMidpointCircle(xc, yc, R) {
  let x = 0, y = R;
  let dExact = 1.25 - R;
  let dInt = 1 - R;
  const octantSteps = [];
  const allPixels = new Map();

  function addSym(ox, oy) {
    const pts = [
      [xc + ox, yc + oy], [xc + oy, yc + ox], [xc + oy, yc - ox], [xc + ox, yc - oy],
      [xc - ox, yc - oy], [xc - oy, yc - ox], [xc - oy, yc + ox], [xc - ox, yc + oy]
    ];
    for (const [px, py] of pts) allPixels.set(`${px},${py}`, [px, py]);
  }

  let stepIdx = 0;
  while (x <= y) {
    addSym(x, y);
    const curX = x, curY = y, curDEx = dExact, curDInt = dInt;
    let choice, incFormula;
    if (dInt < 0) {
      choice = "d < 0 (M在圆内) → 下一点选 P₁(x+1, y)";
      incFormula = `d + 2x + 3 = ${curDInt} + ${2 * curX + 3} = ${curDInt + 2 * curX + 3}`;
      dExact += 2 * curX + 3;
      dInt += 2 * curX + 3;
      x += 1;
    } else {
      choice = "d ≥ 0 (M在圆外/上) → 下一点选 P₂(x+1, y−1)";
      incFormula = `d + 2(x−y) + 5 = ${curDInt} + (${2 * (curX - curY) + 5}) = ${curDInt + 2 * (curX - curY) + 5}`;
      dExact += 2 * (curX - curY) + 5;
      dInt += 2 * (curX - curY) + 5;
      x += 1;
      y -= 1;
    }
    octantSteps.push({
      i: stepIdx++,
      ox: curX, oy: curY,
      px: xc + curX, py: yc + curY,
      dExact: curDEx,
      dInt: curDInt,
      choice: curX >= curY ? "到达 x ≥ y，1/8圆弧结束！" : choice,
      incFormula: curX >= curY ? "八分对称补全整圆" : incFormula
    });
  }
  return { xc, yc, R, octantSteps, allPixels: [...allPixels.values()] };
}

function renderPixelGridSvg(pixels, idealDrawFn, opts) {
  const { minX, maxX, minY, maxY, title, highlightSet } = opts;
  const cols = maxX - minX + 1;
  const rows = maxY - minY + 1;
  const cell = Math.max(16, Math.min(34, Math.floor(380 / Math.max(cols, rows))));
  const padL = 44, padT = 32, padR = 20, padB = 34;
  const W = padL + cols * cell + padR;
  const H = padT + rows * cell + padB;
  const cxOf = x => padL + (x - minX + 0.5) * cell;
  const cyOf = y => padT + (maxY - y + 0.5) * cell;

  let svg = `<svg viewBox="0 0 ${W} ${H}" width="${Math.min(540, W)}" xmlns="http://www.w3.org/2000/svg">`;
  svg += `<rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="#ffffff" stroke="#ecdbe8"/>`;
  svg += `<text x="${W / 2}" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="#be185d">${title}</text>`;

  // Grid cells
  for (let gx = minX; gx <= maxX; gx++) {
    for (let gy = minY; gy <= maxY; gy++) {
      const rx = padL + (gx - minX) * cell;
      const ry = padT + (maxY - gy) * cell;
      svg += `<rect x="${rx}" y="${ry}" width="${cell}" height="${cell}" fill="#faf5fa" stroke="#e2d9e8" stroke-width="0.9"/>`;
    }
  }
  // Highlighted pixels
  for (const [px, py] of pixels) {
    const rx = padL + (px - minX) * cell;
    const ry = padT + (maxY - py) * cell;
    const isOct = highlightSet && highlightSet.has(`${px},${py}`);
    svg += `<rect x="${rx + 1}" y="${ry + 1}" width="${cell - 2}" height="${cell - 2}" rx="3" fill="${isOct ? "#db2777" : "#f472b6"}" fill-opacity="${isOct ? "0.78" : "0.48"}" stroke="${isOct ? "#9d174d" : "#db2777"}" stroke-width="1.2"/>`;
    svg += `<circle cx="${cxOf(px)}" cy="${cyOf(py)}" r="2.2" fill="#831843"/>`;
  }
  // Axis ticks
  const stepX = cols > 18 ? 2 : 1;
  const stepY = rows > 18 ? 2 : 1;
  for (let gx = minX; gx <= maxX; gx += stepX) {
    svg += `<text x="${cxOf(gx)}" y="${H - 12}" text-anchor="middle" font-size="10.5" fill="#64748b">${gx}</text>`;
  }
  for (let gy = minY; gy <= maxY; gy += stepY) {
    svg += `<text x="${padL - 8}" y="${cyOf(gy) + 3.5}" text-anchor="end" font-size="10.5" fill="#64748b">${gy}</text>`;
  }
  // Ideal mathematical overlay
  svg += idealDrawFn(cxOf, cyOf, cell);
  svg += `</svg>`;
  return svg;
}

function setRasterMode(mode) {
  const isLine = mode === "line";
  document.getElementById("rmode-line-btn").classList.toggle("active", isLine);
  document.getElementById("rmode-circle-btn").classList.toggle("active", !isLine);
  document.getElementById("raster-line-ctrl").style.display = isLine ? "block" : "none";
  document.getElementById("raster-circle-ctrl").style.display = isLine ? "none" : "block";
  if (isLine) runLineLab(); else runCircleLab();
}

function runLineLab() {
  const algo = document.getElementById("line-algo").value;
  const x0 = parseInt(document.getElementById("line-x0").value, 10) || 0;
  const y0 = parseInt(document.getElementById("line-y0").value, 10) || 0;
  const x1 = parseInt(document.getElementById("line-x1").value, 10) || 0;
  const y1 = parseInt(document.getElementById("line-y1").value, 10) || 0;

  let res, pixels, tableHtml, summaryHtml;
  if (algo === "dda") {
    res = solveDDALine(x0, y0, x1, y1);
    pixels = res.steps.map(s => [s.px, s.py]);
    summaryHtml = `<div class="formula-box"><b>DDA 参数：</b><code>Δx = ${res.dxAll}</code>，<code>Δy = ${res.dyAll}</code>，步数 <code>dm = max(|Δx|,|Δy|) = ${res.dm}</code>，每步增量 <code>dx = ${fmtNum(res.dx, 3)}</code>，<code>dy = ${fmtNum(res.dy, 3)}</code>。</div>`;
    tableHtml = `<table class="nice-table"><tr><th>步 i</th><th>浮点 x</th><th>浮点 y</th><th>点亮像素 (round)</th><th>说明</th></tr>` +
      res.steps.map(s => `<tr><td>${s.i}</td><td>${fmtNum(s.xFloat, 3)}</td><td>${fmtNum(s.yFloat, 3)}</td><td><b>(${s.px}, ${s.py})</b></td><td>${s.note}</td></tr>`).join("") + `</table>`;
  } else if (algo === "midpoint") {
    res = solveMidpointLine(x0, y0, x1, y1);
    pixels = res.steps.map(s => [s.x, s.y]);
    summaryHtml = `<div class="formula-box"><b>中点画线参数（PPT P24）：</b><code>a = y₀ − y₁ = ${res.a}</code>，<code>b = x₁ − x₀ = ${res.b}</code>，初值 <code>Δ₀ = a + 0.5b = ${fmtNum(res.d0, 2)}</code>（整数化 <code>2Δ₀ = ${fmtNum(2 * res.d0, 0)}</code>）；<code>Δ &lt; 0</code> 选右上 <code>P_u</code> 加 <code>a+b = ${res.d1}</code>，<code>Δ ≥ 0</code> 选右 <code>P_d</code> 加 <code>a = ${res.d2}</code>。${res.standard ? "" : "<br/><span class='muted'>（当前直线超出 0 ≤ k ≤ 1 标准象限，已自动按对称主轴步进演算）</span>"}</div>`;
    tableHtml = `<table class="nice-table"><tr><th>步 i</th><th>判别前 Δ (整数版 2Δ)</th><th>决策分支</th><th>点亮像素</th><th>递推更新</th></tr>` +
      res.steps.map(s => `<tr><td>${s.i}</td><td>${s.dBefore === null ? "—" : `${fmtNum(s.dBefore, 2)} (${fmtNum(s.d2Before, 0)})`}</td><td>${s.choice}</td><td><b>(${s.x}, ${s.y})</b></td><td><code>${s.inc}</code></td></tr>`).join("") + `</table>`;
  } else {
    res = solveBresenhamLine(x0, y0, x1, y1);
    pixels = res.steps.map(s => [s.x, s.y]);
    summaryHtml = `<div class="formula-box"><b>Bresenham 参数（PPT P26）：</b><code>Δx = ${res.dx}</code>，<code>Δy = ${res.dy}</code>，初值 <code>d₁ = 2Δy − Δx = ${res.d0}</code>；<code>d &lt; 0</code> 选右方 <code>P_d</code> 加 <code>2Δy = ${res.dd}</code>，<code>d ≥ 0</code> 选右上 <code>P_u</code> 加 <code>2(Δy − Δx) = ${res.du}</code>。${res.standard ? "" : "<br/><span class='muted'>（已自动适配通用 8 象限 Bresenham 步进）</span>"}</div>`;
    tableHtml = `<table class="nice-table"><tr><th>步 i</th><th>判别前 dᵢ</th><th>决策分支</th><th>点亮像素</th><th>整数递推更新</th></tr>` +
      res.steps.map(s => `<tr><td>${s.i}</td><td>${s.dBefore === null ? "—" : s.dBefore}</td><td>${s.choice}</td><td><b>(${s.x}, ${s.y})</b></td><td><code>${s.inc}</code></td></tr>`).join("") + `</table>`;
  }

  const minX = Math.min(x0, x1) - 1, maxX = Math.max(x0, x1) + 1;
  const minY = Math.min(y0, y1) - 1, maxY = Math.max(y0, y1) + 1;
  const hl = new Set(pixels.map(p => `${p[0]},${p[1]}`));
  const svg = renderPixelGridSvg(pixels, (cxOf, cyOf) =>
    `<line x1="${cxOf(x0)}" y1="${cyOf(y0)}" x2="${cxOf(x1)}" y2="${cyOf(y1)}" stroke="#1e293b" stroke-width="2.2" stroke-dasharray="5,3"/>
     <circle cx="${cxOf(x0)}" cy="${cyOf(y0)}" r="4.5" fill="#16a34a"/>
     <circle cx="${cxOf(x1)}" cy="${cyOf(y1)}" r="4.5" fill="#7c3aed"/>`,
    { minX, maxX, minY, maxY, title: `理想直线 (${x0},${y0})→(${x1},${y1}) 与点亮像素共 ${pixels.length} 个`, highlightSet: hl }
  );

  document.getElementById("raster-output").innerHTML = `
    <div class="card">
      ${summaryHtml}
      <div class="grid-2" style="align-items:start;">
        <div class="svg-box" style="margin:0;">${svg}<div class="muted" style="margin-top:6px;">🟢 起点 · 🟣 终点 · 虚线为理想数学直线 · 深玫红方格为算法点亮的像素</div></div>
        <div style="overflow-x:auto;">${tableHtml}</div>
      </div>
    </div>`;
}

function runCircleLab() {
  const xc = parseInt(document.getElementById("cir-xc").value, 10) || 0;
  const yc = parseInt(document.getElementById("cir-yc").value, 10) || 0;
  const R = Math.max(2, Math.min(18, parseInt(document.getElementById("cir-r").value, 10) || 8));
  const res = solveMidpointCircle(xc, yc, R);
  const octSet = new Set(res.octantSteps.map(s => `${s.px},${s.py}`));

  const svg = renderPixelGridSvg(res.allPixels, (cxOf, cyOf, cell) =>
    `<circle cx="${cxOf(xc)}" cy="${cyOf(yc)}" r="${R * cell}" fill="none" stroke="#1e293b" stroke-width="1.8" stroke-dasharray="5,3"/>
     <circle cx="${cxOf(xc)}" cy="${cyOf(yc)}" r="3.5" fill="#7c3aed"/>`,
    { minX: xc - R - 1, maxX: xc + R + 1, minY: yc - R - 1, maxY: yc + R + 1, title: `中点画圆 圆心(${xc},${yc}) R=${R}（深红为第1八分圆，浅粉为对称7份）`, highlightSet: octSet }
  );

  const tableHtml = `<table class="nice-table">
    <tr><th>步</th><th>第1八分圆 (x,y)</th><th>实际像素</th><th>d (1.25−R / 整数1−R)</th><th>决策与递推</th></tr>
    ${res.octantSteps.map(s => `<tr>
      <td>${s.i}</td><td><b>(${s.ox}, ${s.oy})</b></td><td>(${s.px}, ${s.py})</td>
      <td>${fmtNum(s.dExact, 2)} / <b>${s.dInt}</b></td>
      <td>${s.choice}<br/><code>${s.incFormula}</code></td>
    </tr>`).join("")}
  </table>`;

  document.getElementById("raster-output").innerHTML = `
    <div class="card">
      <div class="formula-box"><b>中点画圆法（PPT 11 P32–33）：</b>从 <code>(0, ${R})</code> 顺时针演算到 <code>x ≤ y</code>，初值 <code>d₀ = 1.25 − R = ${fmtNum(1.25 - R, 2)}</code>（整数简化 <code>d₀ = 1 − R = ${1 - R}</code>）。共算出 <b>${res.octantSteps.length}</b> 个主八分圆像素，利用八分对称生成整圆 <b>${res.allPixels.length}</b> 个像素！</div>
      <div class="grid-2" style="align-items:start;">
        <div class="svg-box" style="margin:0;">${svg}</div>
        <div style="overflow-x:auto;">${tableHtml}</div>
      </div>
    </div>`;
}

// ============================================================
// LAB 2: Cohen-Sutherland 4位编码裁剪 + Liang-Barsky 互验
// ============================================================
const CLIP_PRESETS = [
  { label: "双端窗外穿窗（经典必考）", xl: 2, xr: 8, yb: 2, yt: 6, x1: 1, y1: 5, x2: 9, y2: 1 },
  { label: "单端在窗内（需交换P₁P₂）", xl: 2, xr: 8, yb: 2, yt: 6, x1: 5, y1: 4, x2: 10, y2: 7 },
  { label: "完全可见（简取 0000|0000=0）", xl: 2, xr: 8, yb: 2, yt: 6, x1: 3, y1: 3, x2: 7, y2: 5 },
  { label: "同侧不可见（简弃 code1&code2≠0）", xl: 2, xr: 8, yb: 2, yt: 6, x1: 0, y1: 7, x2: 9, y2: 8 },
  { label: "异侧窗外（裁后弃，防坑！）", xl: 2, xr: 8, yb: 2, yt: 6, x1: 1, y1: 5.5, x2: 3, y2: 7.5 }
];

function computeRegionCode(x, y, xL, xR, yB, yT) {
  let code = 0;
  if (x < xL - 1e-9) code |= 1; // D0: 左
  if (x > xR + 1e-9) code |= 2; // D1: 右
  if (y < yB - 1e-9) code |= 4; // D2: 下
  if (y > yT + 1e-9) code |= 8; // D3: 上
  return code;
}

function codeToBin(c) {
  return c.toString(2).padStart(4, "0");
}

function solveCohenSutherland(x1, y1, x2, y2, xL, xR, yB, yT) {
  let p1 = { x: x1, y: y1 }, p2 = { x: x2, y: y2 };
  const steps = [];
  let accepted = false;

  for (let iter = 1; iter <= 10; iter++) {
    let c1 = computeRegionCode(p1.x, p1.y, xL, xR, yB, yT);
    let c2 = computeRegionCode(p2.x, p2.y, xL, xR, yB, yT);
    const orVal = c1 | c2;
    const andVal = c1 & c2;

    if (orVal === 0) {
      steps.push({
        iter, p1: { ...p1 }, p2: { ...p2 }, c1, c2,
        action: `code1 | code2 = ${codeToBin(c1)} | ${codeToBin(c2)} = 0000 ⇒ 完全可见，【简取】！`
      });
      accepted = true;
      break;
    }
    if (andVal !== 0) {
      steps.push({
        iter, p1: { ...p1 }, p2: { ...p2 }, c1, c2,
        action: `code1 & code2 = ${codeToBin(c1)} & ${codeToBin(c2)} = ${codeToBin(andVal)} ≠ 0（同侧窗外）⇒ 【简弃】！`
      });
      accepted = false;
      break;
    }

    let swapNote = "";
    if (c1 === 0) {
      [p1, p2] = [p2, p1];
      [c1, c2] = [c2, c1];
      swapNote = "P₁在窗内，先交换 P₁ 与 P₂ 保证 P₁ 在窗外；";
    }

    // Strict PPT Slide 19 order: 左(D0) → 右(D1) → 上(D3) → 下(D2)
    let nx = p1.x, ny = p1.y, edgeName = "";
    const dx = p2.x - p1.x, dy = p2.y - p1.y;
    if (c1 & 1) { // 左 x = xL
      nx = xL;
      ny = p1.y + dy * (xL - p1.x) / dx;
      edgeName = `左边界 x = ${xL}`;
    } else if (c1 & 2) { // 右 x = xR
      nx = xR;
      ny = p1.y + dy * (xR - p1.x) / dx;
      edgeName = `右边界 x = ${xR}`;
    } else if (c1 & 8) { // 上 y = yT
      ny = yT;
      nx = p1.x + dx * (yT - p1.y) / dy;
      edgeName = `上边界 y = ${yT}`;
    } else if (c1 & 4) { // 下 y = yB
      ny = yB;
      nx = p1.x + dx * (yB - p1.y) / dy;
      edgeName = `下边界 y = ${yB}`;
    }

    steps.push({
      iter, p1: { ...p1 }, p2: { ...p2 }, c1, c2,
      action: `${swapNote}按「左→右→上→下」对 P₁(${fmtNum(p1.x, 2)}, ${fmtNum(p1.y, 2)}) [码 ${codeToBin(c1)}] 与${edgeName}求交，得交点 (${fmtNum(nx, 3)}, ${fmtNum(ny, 3)}) 并替换 P₁`
    });
    p1 = { x: nx, y: ny };
  }
  return { accepted, clipped: accepted ? [p1, p2] : null, steps };
}

function solveLiangBarsky(x1, y1, x2, y2, xL, xR, yB, yT) {
  const dx = x2 - x1, dy = y2 - y1;
  const edges = [
    { name: "左 L", Q: -dx, D: x1 - xL },
    { name: "右 R", Q: dx, D: xR - x1 },
    { name: "下 B", Q: -dy, D: y1 - yB },
    { name: "上 T", Q: dy, D: yT - y1 }
  ];
  let us = 0, ue = 1, rejected = false, rejectReason = "";
  const rows = [];
  for (const e of edges) {
    if (Math.abs(e.Q) < 1e-12) {
      const kind = e.D < 0 ? "Q=0 且 D<0 ⇒ 平行且在窗外，直接舍弃！" : "Q=0 且 D≥0（在边界内侧，继续看另一边）";
      rows.push({ ...e, u: "—", role: kind });
      if (e.D < 0) { rejected = true; rejectReason = `${e.name}边 Q=0 且 D=${fmtNum(e.D, 2)}<0`; }
    } else {
      const u = e.D / e.Q;
      if (e.Q < 0) {
        us = Math.max(us, u);
        rows.push({ ...e, u: fmtNum(u, 4), role: "Q < 0 ⇒ 始边（参与 u_s = max）" });
      } else {
        ue = Math.min(ue, u);
        rows.push({ ...e, u: fmtNum(u, 4), role: "Q > 0 ⇒ 终边（参与 u_e = min）" });
      }
    }
  }
  if (!rejected && us > ue + 1e-9) {
    rejected = true;
    rejectReason = `u_s (${fmtNum(us, 4)}) > u_e (${fmtNum(ue, 4)})，无可见段`;
  }
  const clipped = rejected ? null : [
    { x: x1 + us * dx, y: y1 + us * dy },
    { x: x1 + ue * dx, y: y1 + ue * dy }
  ];
  return { accepted: !rejected, us, ue, rows, clipped, rejectReason };
}

function runClipLab() {
  let xL = parseFloat(document.getElementById("clip-xl").value);
  let xR = parseFloat(document.getElementById("clip-xr").value);
  let yB = parseFloat(document.getElementById("clip-yb").value);
  let yT = parseFloat(document.getElementById("clip-yt").value);
  if (xL > xR) [xL, xR] = [xR, xL];
  if (yB > yT) [yB, yT] = [yT, yB];
  const x1 = parseFloat(document.getElementById("clip-x1").value);
  const y1 = parseFloat(document.getElementById("clip-y1").value);
  const x2 = parseFloat(document.getElementById("clip-x2").value);
  const y2 = parseFloat(document.getElementById("clip-y2").value);

  const cs = solveCohenSutherland(x1, y1, x2, y2, xL, xR, yB, yT);
  const lb = solveLiangBarsky(x1, y1, x2, y2, xL, xR, yB, yT);

  // Build SVG diagram
  const allX = [xL, xR, x1, x2], allY = [yB, yT, y1, y2];
  const minX = Math.min(...allX) - 2, maxX = Math.max(...allX) + 2;
  const minY = Math.min(...allY) - 2, maxY = Math.max(...allY) + 2;
  const W = 460, H = 310, pad = 34;
  const sx = x => pad + (x - minX) / (maxX - minX) * (W - 2 * pad);
  const sy = y => H - pad - (y - minY) / (maxY - minY) * (H - 2 * pad);

  const xlS = sx(xL), xrS = sx(xR), ybS = sy(yB), ytS = sy(yT);
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="460" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="#fff" stroke="#ecdbe8"/>
    <line x1="${xlS}" y1="10" x2="${xlS}" y2="${H - 10}" stroke="#cbd5e1" stroke-dasharray="4,3"/>
    <line x1="${xrS}" y1="10" x2="${xrS}" y2="${H - 10}" stroke="#cbd5e1" stroke-dasharray="4,3"/>
    <line x1="10" y1="${ytS}" x2="${W - 10}" y2="${ytS}" stroke="#cbd5e1" stroke-dasharray="4,3"/>
    <line x1="10" y1="${ybS}" x2="${W - 10}" y2="${ybS}" stroke="#cbd5e1" stroke-dasharray="4,3"/>
    <rect x="${xlS}" y="${ytS}" width="${xrS - xlS}" height="${ybS - ytS}" fill="#fdf2f8" stroke="#db2777" stroke-width="2.2"/>
    <text x="${(xlS + xrS) / 2}" y="${(ytS + ybS) / 2 + 4}" text-anchor="middle" font-family="Consolas" font-size="13" font-weight="800" fill="#be185d" opacity="0.55">0000 窗口</text>
    <text x="${xlS}" y="${H - 10}" text-anchor="middle" font-size="10.5" fill="#475569">xL=${xL}</text>
    <text x="${xrS}" y="${H - 10}" text-anchor="middle" font-size="10.5" fill="#475569">xR=${xR}</text>
    <text x="${W - 6}" y="${ytS + 4}" text-anchor="end" font-size="10.5" fill="#475569">yT=${yT}</text>
    <text x="${W - 6}" y="${ybS + 4}" text-anchor="end" font-size="10.5" fill="#475569">yB=${yB}</text>
    <line x1="${sx(x1)}" y1="${sy(y1)}" x2="${sx(x2)}" y2="${sy(y2)}" stroke="#94a3b8" stroke-width="2.2" stroke-dasharray="6,4"/>
    <circle cx="${sx(x1)}" cy="${sy(y1)}" r="4.5" fill="#7c3aed"/>
    <text x="${sx(x1) + 6}" y="${sy(y1) - 6}" font-size="11" font-weight="800" fill="#6d28d9">P₁(${x1},${y1})</text>
    <circle cx="${sx(x2)}" cy="${sy(y2)}" r="4.5" fill="#0ea5e9"/>
    <text x="${sx(x2) + 6}" y="${sy(y2) - 6}" font-size="11" font-weight="800" fill="#0369a1">P₂(${x2},${y2})</text>`;

  if (cs.accepted && cs.clipped) {
    const [a, b] = cs.clipped;
    svg += `<line x1="${sx(a.x)}" y1="${sy(a.y)}" x2="${sx(b.x)}" y2="${sy(b.y)}" stroke="#16a34a" stroke-width="4"/>
      <circle cx="${sx(a.x)}" cy="${sy(a.y)}" r="5" fill="#16a34a"/>
      <circle cx="${sx(b.x)}" cy="${sy(b.y)}" r="5" fill="#16a34a"/>`;
  }
  svg += `</svg>`;

  const badge = cs.accepted
    ? `<span class="status-badge ok">✅ 存在可见段：(${fmtNum(cs.clipped[0].x, 3)}, ${fmtNum(cs.clipped[0].y, 3)}) → (${fmtNum(cs.clipped[1].x, 3)}, ${fmtNum(cs.clipped[1].y, 3)})</span>`
    : `<span class="status-badge bad">❌ 线段完全不可见，已被裁剪舍弃</span>`;

  document.getElementById("clip-output").innerHTML = `
    <div class="card">
      <div style="margin-bottom:12px;">${badge}</div>
      <div class="grid-2" style="align-items:start;">
        <div class="svg-box" style="margin:0;">${svg}<div class="muted" style="margin-top:6px;">虚线=原线段 · 绿粗线=裁剪保留部分</div></div>
        <div>
          <div class="step-title">① Cohen-Sutherland 逐轮步步演算（D₃D₂D₁D₀ = 上下右左）</div>
          ${cs.steps.map(s => `<div class="step-card">
            <b>第 ${s.iter} 轮：</b>P₁(${fmtNum(s.p1.x, 2)}, ${fmtNum(s.p1.y, 2)}) 码 <code>${codeToBin(s.c1)}</code> ｜ P₂(${fmtNum(s.p2.x, 2)}, ${fmtNum(s.p2.y, 2)}) 码 <code>${codeToBin(s.c2)}</code><br/>
            <span>${s.action}</span>
          </div>`).join("")}
        </div>
      </div>

      <details class="fold" open style="margin-top:14px;">
        <summary>🔎 同题 Liang-Barsky（梁友栋-Barsky）参数化裁剪互验（PPT 10 P37–39 原版 Q/D 表）</summary>
        <table class="nice-table">
          <tr><th>窗口边</th><th>Qᵢ</th><th>Dᵢ</th><th>uᵢ = Dᵢ / Qᵢ</th><th>判定角色</th></tr>
          ${lb.rows.map(r => `<tr><td><b>${r.name}</b></td><td>${fmtNum(r.Q, 3)}</td><td>${fmtNum(r.D, 3)}</td><td><code>${r.u}</code></td><td>${r.role}</td></tr>`).join("")}
        </table>
        <p style="margin:6px 0 0;"><b>汇总结果：</b>${lb.accepted
          ? `<code>u_s = ${fmtNum(lb.us, 4)}</code>，<code>u_e = ${fmtNum(lb.ue, 4)}</code>（满足 <code>u_s ≤ u_e</code>）⇒ 裁剪端点 <b>(${fmtNum(lb.clipped[0].x, 3)}, ${fmtNum(lb.clipped[0].y, 3)})</b> 与 <b>(${fmtNum(lb.clipped[1].x, 3)}, ${fmtNum(lb.clipped[1].y, 3)})</b>（与 Cohen-Sutherland 100% 一致！）`
          : `舍弃线段（原因：${lb.rejectReason}）。`}</p>
      </details>
    </div>`;
}

// ============================================================
// LAB 3: 2D 齐次坐标复合变换矩阵计算器（严格列向量左乘）
// ============================================================
const MAT_PRESETS = [
  { label: "绕定点 (1,1) 逆时针转 90°", mode: "pivot-rot", px: 3, py: 1, p1: 1, p2: 1, p3: 90, p4: 1 },
  { label: "PPT 05 P34 沿(0,0)→(1,1)拉伸2倍", mode: "stretch-diag", px: 1, py: 0, p1: 0, p2: 0, p3: 2, p4: 1 },
  { label: "PPT 06 先转30°再移7 vs 先移7再转30°", mode: "rt-vs-tr", px: 2, py: 0, p1: 7, p2: 0, p3: 30, p4: 1 },
  { label: "相对定点 (2,2) 放缩 (2, 0.5)", mode: "pivot-scale", px: 4, py: 4, p1: 2, p2: 2, p3: 2, p4: 0.5 }
];

function matT(tx, ty) { return [[1, 0, tx], [0, 1, ty], [0, 0, 1]]; }
function matR(deg) {
  const rad = deg * Math.PI / 180;
  const c = Math.cos(rad), s = Math.sin(rad);
  return [[c, -s, 0], [s, c, 0], [0, 0, 1]];
}
function matS(sx, sy) { return [[sx, 0, 0], [0, sy, 0], [0, 0, 1]]; }
function matSHx(a) { return [[1, a, 0], [0, 1, 0], [0, 0, 1]]; }
function matSHy(b) { return [[1, 0, 0], [b, 1, 0], [0, 0, 1]]; }

function matMul3(A, B) {
  const C = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 3; k++)
        C[i][j] += A[i][k] * B[k][j];
  return C;
}

function matVec3(M, [x, y]) {
  const nx = M[0][0] * x + M[0][1] * y + M[0][2];
  const ny = M[1][0] * x + M[1][1] * y + M[1][2];
  const nw = M[2][0] * x + M[2][1] * y + M[2][2];
  return [nx / nw, ny / nw];
}

function solveMatrixLab(mode, px, py, p1, p2, p3, p4, basicKind) {
  let steps = []; // ordered in EXECUTION order: steps[0] executed FIRST (goes RIGHTMOST!)
  let formulaStr = "";
  let pivot = null;
  let altRes = null;

  if (mode === "pivot-rot") {
    pivot = [p1, p2];
    steps = [
      { name: `T₁ = T(${fmtNum(-p1)}, ${fmtNum(-p2)}) [移至原点]`, M: matT(-p1, -p2) },
      { name: `T₂ = R(${p3}°) [绕原点逆时针转]`, M: matR(p3) },
      { name: `T₃ = T(${fmtNum(p1)}, ${fmtNum(p2)}) [反平移回去]`, M: matT(p1, p2) }
    ];
    formulaStr = `M = T(${fmtNum(p1)}, ${fmtNum(p2)}) · R(${p3}°) · T(${fmtNum(-p1)}, ${fmtNum(-p2)})`;
  } else if (mode === "pivot-scale") {
    pivot = [p1, p2];
    steps = [
      { name: `T₁ = T(${fmtNum(-p1)}, ${fmtNum(-p2)}) [移至原点]`, M: matT(-p1, -p2) },
      { name: `T₂ = S(${p3}, ${p4}) [相对原点放缩]`, M: matS(p3, p4) },
      { name: `T₃ = T(${fmtNum(p1)}, ${fmtNum(p2)}) [反平移回去]`, M: matT(p1, p2) }
    ];
    formulaStr = `M = T(${fmtNum(p1)}, ${fmtNum(p2)}) · S(${p3}, ${p4}) · T(${fmtNum(-p1)}, ${fmtNum(-p2)})`;
  } else if (mode === "stretch-diag") {
    steps = [
      { name: "T₁ = R(−45°) [将(1,1)方向转到X轴]", M: matR(-45) },
      { name: `T₂ = S(${p3}, 1) [沿X轴放缩${p3}倍]`, M: matS(p3, 1) },
      { name: "T₃ = R(+45°) [反旋转回45°方向]", M: matR(45) }
    ];
    formulaStr = `M = R(45°) · S(${p3}, 1) · R(−45°)`;
  } else if (mode === "rt-vs-tr") {
    steps = [
      { name: `T₁ = R(${p3}°) [先绕原点转]`, M: matR(p3) },
      { name: `T₂ = T(${p1}, ${p2}) [再平移]`, M: matT(p1, p2) }
    ];
    formulaStr = `方案A（先转后移）：M_A = T(${p1}, ${p2}) · R(${p3}°)`;
    const M_B = matMul3(matR(p3), matT(p1, p2));
    altRes = {
      formula: `方案B（先移后转）：M_B = R(${p3}°) · T(${p1}, ${p2})`,
      M: M_B,
      after: matVec3(M_B, [px, py])
    };
  } else {
    const kind = basicKind || "T";
    if (kind === "T") { steps = [{ name: `T(${p1}, ${p2})`, M: matT(p1, p2) }]; formulaStr = `M = T(${p1}, ${p2})`; }
    else if (kind === "R") { steps = [{ name: `R(${p3}°)`, M: matR(p3) }]; formulaStr = `M = R(${p3}°)`; }
    else if (kind === "S") { steps = [{ name: `S(${p3}, ${p4})`, M: matS(p3, p4) }]; formulaStr = `M = S(${p3}, ${p4})`; }
    else if (kind === "SHx") { steps = [{ name: `SHₓ(${p3})`, M: matSHx(p3) }]; formulaStr = `M = SHₓ(${p3})`; }
    else { steps = [{ name: `SHᵧ(${p4})`, M: matSHy(p4) }]; formulaStr = `M = SHᵧ(${p4})`; }
  }

  // Left-multiply in execution order: M = T_n * ... * T_2 * T_1
  let M_total = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  for (const st of steps) {
    M_total = matMul3(st.M, M_total);
  }
  const after = matVec3(M_total, [px, py]);
  return { steps, formulaStr, M_total, before: [px, py], after, pivot, altRes };
}

function toggleMatModeFields() {
  const mode = document.getElementById("mat-mode").value;
  document.getElementById("f-xf").style.display = (mode === "stretch-diag") ? "none" : "flex";
  document.getElementById("f-yf").style.display = (mode === "stretch-diag") ? "none" : "flex";
  document.getElementById("f-sy").style.display = (mode === "pivot-scale" || mode === "basic") ? "flex" : "none";
  document.getElementById("f-sub").style.display = (mode === "basic") ? "flex" : "none";
  runMatrixLab();
}

function runMatrixLab() {
  const px = parseFloat(document.getElementById("mat-px").value) || 0;
  const py = parseFloat(document.getElementById("mat-py").value) || 0;
  const mode = document.getElementById("mat-mode").value;
  const p1 = parseFloat(document.getElementById("mat-p1").value) || 0;
  const p2 = parseFloat(document.getElementById("mat-p2").value) || 0;
  const p3 = parseFloat(document.getElementById("mat-p3").value) || 0;
  const p4 = parseFloat(document.getElementById("mat-p4").value) || 1;
  const basicKind = document.getElementById("mat-basic-kind").value;

  const res = solveMatrixLab(mode, px, py, p1, p2, p3, p4, basicKind);

  // Build SVG showing unit shape or small L-triangle around test point
  const shapeBefore = mode === "stretch-diag"
    ? [[0, 0], [1, 0], [1, 1], [0, 1]]
    : [[px, py], [px + 1.4, py], [px, py + 1.0]];
  const shapeAfter = shapeBefore.map(pt => matVec3(res.M_total, pt));
  const shapeAlt = res.altRes ? shapeBefore.map(pt => matVec3(res.altRes.M, pt)) : [];

  const allPts = [...shapeBefore, ...shapeAfter, ...shapeAlt, [0, 0]];
  if (res.pivot) allPts.push(res.pivot);
  const minX = Math.min(...allPts.map(p => p[0])) - 1.5;
  const maxX = Math.max(...allPts.map(p => p[0])) + 1.5;
  const minY = Math.min(...allPts.map(p => p[1])) - 1.5;
  const maxY = Math.max(...allPts.map(p => p[1])) + 1.5;
  const span = Math.max(maxX - minX, maxY - minY, 4);
  const cxMid = (minX + maxX) / 2, cyMid = (minY + maxY) / 2;
  const W = 400, H = 310, pad = 30;
  const scale = (Math.min(W, H) - 2 * pad) / span;
  const sx = x => W / 2 + (x - cxMid) * scale;
  const sy = y => H / 2 - (y - cyMid) * scale;

  const polyStr = pts => pts.map(p => `${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join(" ");
  let svg = `<svg viewBox="0 0 ${W} ${H}" width="400" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="#fff" stroke="#ecdbe8"/>
    <line x1="12" y1="${sy(0)}" x2="${W - 12}" y2="${sy(0)}" stroke="#94a3b8" stroke-width="1.4"/>
    <line x1="${sx(0)}" y1="12" x2="${sx(0)}" y2="${H - 12}" stroke="#94a3b8" stroke-width="1.4"/>
    <text x="${W - 16}" y="${sy(0) - 5}" font-size="11" fill="#64748b">X</text>
    <text x="${sx(0) + 6}" y="22" font-size="11" fill="#64748b">Y</text>
    <polygon points="${polyStr(shapeBefore)}" fill="#7c3aed" fill-opacity="0.18" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5,3"/>
    <polygon points="${polyStr(shapeAfter)}" fill="#db2777" fill-opacity="0.25" stroke="#db2777" stroke-width="2.5"/>`;
  if (shapeAlt.length) {
    svg += `<polygon points="${polyStr(shapeAlt)}" fill="#0ea5e9" fill-opacity="0.22" stroke="#0ea5e9" stroke-width="2.2"/>`;
  }
  if (res.pivot) {
    svg += `<circle cx="${sx(res.pivot[0])}" cy="${sy(res.pivot[1])}" r="5" fill="#f59e0b"/>
      <text x="${sx(res.pivot[0]) + 7}" y="${sy(res.pivot[1]) - 5}" font-size="11" font-weight="800" fill="#d97706">定点O'(${res.pivot[0]},${res.pivot[1]})</text>`;
  }
  svg += `<circle cx="${sx(res.before[0])}" cy="${sy(res.before[1])}" r="4.5" fill="#7c3aed"/>
    <text x="${sx(res.before[0]) + 6}" y="${sy(res.before[1]) + 14}" font-size="11" font-weight="800" fill="#6d28d9">P(${fmtNum(res.before[0], 2)},${fmtNum(res.before[1], 2)})</text>
    <circle cx="${sx(res.after[0])}" cy="${sy(res.after[1])}" r="5" fill="#db2777"/>
    <text x="${sx(res.after[0]) + 6}" y="${sy(res.after[1]) - 6}" font-size="11" font-weight="800" fill="#be185d">P'(${fmtNum(res.after[0], 2)},${fmtNum(res.after[1], 2)})</text>`;
  svg += `</svg>`;

  let altHtml = "";
  if (res.altRes) {
    altHtml = `<div class="pitfall-box" style="margin-top:12px;">
      <strong>⚠️ 对比顺序颠倒（验证矩阵乘法不满足交换律！）：</strong><br/>
      ${res.altRes.formula}<br/>
      <div style="margin:6px 0;">${renderMatrix3Html(res.altRes.M, "M_B")}</div>
      点 P(${fmtNum(px, 2)}, ${fmtNum(py, 2)}) 经方案B变为：<b>(${fmtNum(res.altRes.after[0], 3)}, ${fmtNum(res.altRes.after[1], 3)})</b>（图中蓝色图形），与方案A完全不同！
    </div>`;
  }

  document.getElementById("matrix-output").innerHTML = `
    <div class="card">
      <div class="grid-2" style="align-items:start;">
        <div>
          <div class="step-title">① 变换分解与顺序（列向量左乘：先做的放最右边！）</div>
          <div class="formula-box"><code>${res.formulaStr}</code></div>
          ${res.steps.map((s, idx) => `<div style="margin:8px 0;"><b>第 ${idx + 1} 步执行：</b>${s.name}<br/>${renderMatrix3Html(s.M, "")}</div>`).join("")}
          <div class="tip-box">
            <b>② 复合总矩阵 M 与点坐标结果：</b><br/>
            <div style="margin:6px 0;">${renderMatrix3Html(res.M_total, "M")}</div>
            输入 <code>P = [${fmtNum(px, 2)}, ${fmtNum(py, 2)}, 1]ᵀ</code> ⇒ 输出 <code><b>P' = [${fmtNum(res.after[0], 3)}, ${fmtNum(res.after[1], 3)}, 1]ᵀ</b></code>
          </div>
          ${altHtml}
        </div>
        <div class="svg-box" style="margin:0;">${svg}<div class="muted" style="margin-top:6px;">🟣 虚线紫色=变换前 · 🩷 实线玫红=变换后${shapeAlt.length ? " · 🔵 蓝色=顺序颠倒结果" : ""}</div></div>
      </div>
    </div>`;
}

// ============================================================
// LAB 4: 三次 Bezier 曲线演算器 & 欧拉公式校验器
// ============================================================
const BEZ_PRESETS = [
  { label: "对称拱桥 (0,0)(2,6)(6,6)(8,0)", pts: [[0, 0], [2, 6], [6, 6], [8, 0]], t: 0.5 },
  { label: "S形拐点曲线 (0,0)(2,8)(6,-2)(8,6)", pts: [[0, 0], [2, 8], [6, -2], [8, 6]], t: 0.5 },
  { label: "经典手算整点 (0,0)(0,4)(4,4)(4,0)", pts: [[0, 0], [0, 4], [4, 4], [4, 0]], t: 0.5 }
];

const EULER_PRESETS = [
  { label: "立方体 (V8 E12 F6)", v: 8, e: 12, f: 6, h: 0, c: 1, g: 0 },
  { label: "正四面体 (V4 E6 F4)", v: 4, e: 6, f: 4, h: 0, c: 1, g: 0 },
  { label: "正八面体 (V6 E12 F8)", v: 6, e: 12, f: 8, h: 0, c: 1, g: 0 },
  { label: "带1方通孔方框(顶底带洞 V16 E24 F10 H2 G1)", v: 16, e: 24, f: 10, h: 2, c: 1, g: 1 },
  { label: "顶面挖盲槽(不贯穿 H=1, G=0)", v: 16, e: 24, f: 11, h: 1, c: 1, g: 0 },
  { label: "非法拓扑示例 (V8 E10 F6)", v: 8, e: 10, f: 6, h: 0, c: 1, g: 0 }
];

function solveCubicBezier(pts, t) {
  const u = 1 - t;
  const B = [u * u * u, 3 * t * u * u, 3 * t * t * u, t * t * t];
  const x = B[0] * pts[0][0] + B[1] * pts[1][0] + B[2] * pts[2][0] + B[3] * pts[3][0];
  const y = B[0] * pts[0][1] + B[1] * pts[1][1] + B[2] * pts[2][1] + B[3] * pts[3][1];

  // de Casteljau 3 levels
  const lerp = (a, b) => [u * a[0] + t * b[0], u * a[1] + t * b[1]];
  const L1 = [lerp(pts[0], pts[1]), lerp(pts[1], pts[2]), lerp(pts[2], pts[3])];
  const L2 = [lerp(L1[0], L1[1]), lerp(L1[1], L1[2])];
  const L3 = lerp(L2[0], L2[1]);

  const tan0 = [3 * (pts[1][0] - pts[0][0]), 3 * (pts[1][1] - pts[0][1])];
  const tan1 = [3 * (pts[3][0] - pts[2][0]), 3 * (pts[3][1] - pts[2][1])];
  return { t, B, pt: [x, y], L1, L2, L3, tan0, tan1 };
}

function syncBezierT(val) {
  const v = Math.max(0, Math.min(1, parseFloat(val) || 0));
  document.getElementById("bz-t-range").value = v;
  document.getElementById("bz-t").value = v;
  document.getElementById("bz-t-lbl").textContent = v.toFixed(2);
  runBezierLab();
}

function runBezierLab() {
  const pts = [
    [parseFloat(document.getElementById("bz-x0").value) || 0, parseFloat(document.getElementById("bz-y0").value) || 0],
    [parseFloat(document.getElementById("bz-x1").value) || 0, parseFloat(document.getElementById("bz-y1").value) || 0],
    [parseFloat(document.getElementById("bz-x2").value) || 0, parseFloat(document.getElementById("bz-y2").value) || 0],
    [parseFloat(document.getElementById("bz-x3").value) || 0, parseFloat(document.getElementById("bz-y3").value) || 0]
  ];
  const t = Math.max(0, Math.min(1, parseFloat(document.getElementById("bz-t").value) || 0));
  const res = solveCubicBezier(pts, t);

  // Sample 50 curve points for SVG
  const curvePts = [];
  for (let i = 0; i <= 50; i++) curvePts.push(solveCubicBezier(pts, i / 50).pt);
  const all = [...pts, ...curvePts];
  const minX = Math.min(...all.map(p => p[0])) - 1, maxX = Math.max(...all.map(p => p[0])) + 1;
  const minY = Math.min(...all.map(p => p[1])) - 1, maxY = Math.max(...all.map(p => p[1])) + 1;
  const W = 440, H = 290, pad = 34;
  const sx = x => pad + (x - minX) / Math.max(1e-6, maxX - minX) * (W - 2 * pad);
  const sy = y => H - pad - (y - minY) / Math.max(1e-6, maxY - minY) * (H - 2 * pad);
  const toLine = arr => arr.map(p => `${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join(" ");

  const svg = `<svg viewBox="0 0 ${W} ${H}" width="440" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="#fff" stroke="#ecdbe8"/>
    <polyline points="${toLine(pts)}" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5,4"/>
    <polyline points="${toLine(res.L1)}" fill="none" stroke="#7c3aed" stroke-width="1.8"/>
    <line x1="${sx(res.L2[0][0])}" y1="${sy(res.L2[0][1])}" x2="${sx(res.L2[1][0])}" y2="${sy(res.L2[1][1])}" stroke="#0ea5e9" stroke-width="2.2"/>
    <polyline points="${toLine(curvePts)}" fill="none" stroke="#db2777" stroke-width="3.2"/>
    ${pts.map((p, i) => `<circle cx="${sx(p[0])}" cy="${sy(p[1])}" r="4.5" fill="#1e293b"/><text x="${sx(p[0]) + 6}" y="${sy(p[1]) - 6}" font-size="11" font-weight="800" fill="#1e293b">P${i}(${p[0]},${p[1]})</text>`).join("")}
    ${res.L1.map(p => `<circle cx="${sx(p[0])}" cy="${sy(p[1])}" r="3.5" fill="#7c3aed"/>`).join("")}
    ${res.L2.map(p => `<circle cx="${sx(p[0])}" cy="${sy(p[1])}" r="3.8" fill="#0ea5e9"/>`).join("")}
    <circle cx="${sx(res.pt[0])}" cy="${sy(res.pt[1])}" r="6" fill="#db2777" stroke="#fff" stroke-width="2"/>
    <text x="${sx(res.pt[0]) + 8}" y="${sy(res.pt[1]) + 16}" font-size="11.5" font-weight="900" fill="#be185d">P(${t.toFixed(2)})=(${fmtNum(res.pt[0], 2)},${fmtNum(res.pt[1], 2)})</text>
  </svg>`;

  document.getElementById("bezier-output").innerHTML = `
    <div class="card">
      <div class="grid-2" style="align-items:start;">
        <div class="svg-box" style="margin:0;">${svg}<div class="muted" style="margin-top:6px;">灰虚线=控制多边形 · 紫线=de Casteljau 1级 · 蓝线=2级切线 · 玫红=Bezier曲线</div></div>
        <div>
          <div class="step-title">① Bernstein 基函数权重（权性验证：四项之和恒 = 1）</div>
          <div class="formula-box">
            <code>B₀,₃(${t.toFixed(2)}) = (1−t)³ = ${fmtNum(res.B[0], 4)}</code><br/>
            <code>B₁,₃(${t.toFixed(2)}) = 3t(1−t)² = ${fmtNum(res.B[1], 4)}</code><br/>
            <code>B₂,₃(${t.toFixed(2)}) = 3t²(1−t) = ${fmtNum(res.B[2], 4)}</code><br/>
            <code>B₃,₃(${t.toFixed(2)}) = t³ = ${fmtNum(res.B[3], 4)}</code><br/>
            <b>曲线点 P(${t.toFixed(2)}) = (${fmtNum(res.pt[0], 4)}, ${fmtNum(res.pt[1], 4)})</b>
          </div>
          <div class="step-title">② de Casteljau 三级几何递推验证</div>
          <div class="mini-box">
            <b>第 1 级：</b>P₀,₁(${fmtNum(res.L1[0][0], 3)}, ${fmtNum(res.L1[0][1], 3)}) · P₁,₁(${fmtNum(res.L1[1][0], 3)}, ${fmtNum(res.L1[1][1], 3)}) · P₂,₁(${fmtNum(res.L1[2][0], 3)}, ${fmtNum(res.L1[2][1], 3)})<br/>
            <b>第 2 级：</b>P₀,₂(${fmtNum(res.L2[0][0], 3)}, ${fmtNum(res.L2[0][1], 3)}) · P₁,₂(${fmtNum(res.L2[1][0], 3)}, ${fmtNum(res.L2[1][1], 3)})<br/>
            <b>第 3 级：</b><b>P₀,₃ = (${fmtNum(res.L3[0], 4)}, ${fmtNum(res.L3[1], 4)})</b>（与 Bernstein 公式精确相等！）<br/>
            <b>端点切矢：</b><code>P'(0) = 3(P₁−P₀) = (${fmtNum(res.tan0[0], 2)}, ${fmtNum(res.tan0[1], 2)})</code>；<code>P'(1) = 3(P₃−P₂) = (${fmtNum(res.tan1[0], 2)}, ${fmtNum(res.tan1[1], 2)})</code>
          </div>
        </div>
      </div>
    </div>`;
}

function validateEuler(V, E, F, H, C, G) {
  const lhs = V - E + F - H;
  const rhs = 2 * (C - G);
  const simpleValid = (H === 0 && C === 1 && G === 0) && (V - E + F === 2);
  const valid = lhs === rhs && V > 0 && E > 0 && F > 0;
  return { V, E, F, H, C, G, lhs, rhs, valid, simpleValid };
}

function runEulerLab() {
  const V = parseInt(document.getElementById("eu-v").value, 10) || 0;
  const E = parseInt(document.getElementById("eu-e").value, 10) || 0;
  const F = parseInt(document.getElementById("eu-f").value, 10) || 0;
  const H = parseInt(document.getElementById("eu-h").value, 10) || 0;
  const C = parseInt(document.getElementById("eu-c").value, 10) || 1;
  const G = parseInt(document.getElementById("eu-g").value, 10) || 0;
  const r = validateEuler(V, E, F, H, C, G);
  const isSimple = (H === 0 && C === 1 && G === 0);

  document.getElementById("euler-output").innerHTML = `
    <div class="${r.valid ? "tip-box" : "pitfall-box"}">
      <div style="margin-bottom:6px;"><span class="status-badge ${r.valid ? "ok" : "bad"}">${r.valid ? "✅ 拓扑合法（满足欧拉公式）" : "❌ 拓扑非法（不满足欧拉公式！）"}</span></div>
      ${isSimple
        ? `简单多面体检验：<code>V − E + F = ${V} − ${E} + ${F} = <b>${V - E + F}</b></code>（理论要求 = <b>2</b>）`
        : `广义欧拉-庞加莱公式检验：左边 <code>V − E + F − H = ${V} − ${E} + ${F} − ${H} = <b>${r.lhs}</b></code>；右边 <code>2(C − G) = 2×(${C} − ${G}) = <b>${r.rhs}</b></code>`}
      <br/><span class="muted">⚠️ 考试防坑：通孔穿过两个面时，往往在顶面和底面各产生 1 个面内环，所以 <code>G = 1</code> 时常伴随 <code>H = 2</code>（例如带 1 个方形通孔的方框：<code>V=16, E=32, F=16, H=2, C=1, G=1 ⇒ 16−32+16−2 = −2 ≠ 0</code>？注意若把顶/底面分成多个无内环的简单面则 <code>H=0</code>，此时 <code>V=16, E=32, F=16, H=0 ⇒ 16−32+16−0 = 0 = 2(1−1)</code>！若顶底面保持带洞整面则 <code>F=10, E=24, V=16, H=2 ⇒ 16−24+10−2 = 0 = 2(1−1)</code>！）</span>
    </div>`;
}

// ============================================================
// PRESET RENDERERS & LAB TAB SWITCHER
// ============================================================
function switchLabTab(tabName) {
  document.querySelectorAll("#lab-tab-bar .seg-btn").forEach(b => b.classList.toggle("active", b.dataset.lab === tabName));
  document.querySelectorAll(".lab-panel").forEach(p => p.classList.toggle("active", p.id === "lab-panel-" + tabName));
  if (tabName === "raster") {
    if (document.getElementById("rmode-circle-btn").classList.contains("active")) runCircleLab();
    else runLineLab();
  } else if (tabName === "clip") runClipLab();
  else if (tabName === "matrix") runMatrixLab();
  else if (tabName === "bezier") { runBezierLab(); runEulerLab(); }
}

function initLabPresets() {
  document.getElementById("line-presets").innerHTML = LINE_PRESETS.map((p, i) =>
    `<button class="btn small soft" onclick="applyLinePreset(${i})">${p.label}</button>`).join("");
  document.getElementById("circle-presets").innerHTML = CIRCLE_PRESETS.map((p, i) =>
    `<button class="btn small soft" onclick="applyCirclePreset(${i})">${p.label}</button>`).join("");
  document.getElementById("clip-presets").innerHTML = CLIP_PRESETS.map((p, i) =>
    `<button class="btn small soft" onclick="applyClipPreset(${i})">${p.label}</button>`).join("");
  document.getElementById("mat-presets").innerHTML = MAT_PRESETS.map((p, i) =>
    `<button class="btn small soft" onclick="applyMatPreset(${i})">${p.label}</button>`).join("");
  document.getElementById("bez-presets").innerHTML = BEZ_PRESETS.map((p, i) =>
    `<button class="btn small soft" onclick="applyBezPreset(${i})">${p.label}</button>`).join("");
  document.getElementById("euler-presets").innerHTML = EULER_PRESETS.map((p, i) =>
    `<button class="btn small soft" onclick="applyEulerPreset(${i})">${p.label}</button>`).join("");
}

function applyLinePreset(i) {
  const p = LINE_PRESETS[i];
  document.getElementById("line-x0").value = p.x0;
  document.getElementById("line-y0").value = p.y0;
  document.getElementById("line-x1").value = p.x1;
  document.getElementById("line-y1").value = p.y1;
  runLineLab();
}
function applyCirclePreset(i) {
  const p = CIRCLE_PRESETS[i];
  document.getElementById("cir-xc").value = p.xc;
  document.getElementById("cir-yc").value = p.yc;
  document.getElementById("cir-r").value = p.r;
  runCircleLab();
}
function applyClipPreset(i) {
  const p = CLIP_PRESETS[i];
  document.getElementById("clip-xl").value = p.xl;
  document.getElementById("clip-xr").value = p.xr;
  document.getElementById("clip-yb").value = p.yb;
  document.getElementById("clip-yt").value = p.yt;
  document.getElementById("clip-x1").value = p.x1;
  document.getElementById("clip-y1").value = p.y1;
  document.getElementById("clip-x2").value = p.x2;
  document.getElementById("clip-y2").value = p.y2;
  runClipLab();
}
function applyMatPreset(i) {
  const p = MAT_PRESETS[i];
  document.getElementById("mat-mode").value = p.mode;
  document.getElementById("mat-px").value = p.px;
  document.getElementById("mat-py").value = p.py;
  document.getElementById("mat-p1").value = p.p1;
  document.getElementById("mat-p2").value = p.p2;
  document.getElementById("mat-p3").value = p.p3;
  document.getElementById("mat-p4").value = p.p4;
  toggleMatModeFields();
}
function applyBezPreset(i) {
  const p = BEZ_PRESETS[i];
  p.pts.forEach((pt, idx) => {
    document.getElementById("bz-x" + idx).value = pt[0];
    document.getElementById("bz-y" + idx).value = pt[1];
  });
  syncBezierT(p.t);
}
function applyEulerPreset(i) {
  const p = EULER_PRESETS[i];
  document.getElementById("eu-v").value = p.v;
  document.getElementById("eu-e").value = p.e;
  document.getElementById("eu-f").value = p.f;
  document.getElementById("eu-h").value = p.h;
  document.getElementById("eu-c").value = p.c;
  document.getElementById("eu-g").value = p.g;
  runEulerLab();
}
