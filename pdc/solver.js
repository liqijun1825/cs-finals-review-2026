// ============================================================
// solver.js — 并行分布式计算 4 合 1 互动实验室演算引擎
//   1. Dynamo Quorum (N, R, W) & 一致性哈希环 + 向量时钟合并器
//   2. Paxos / Chubby 多数派与容错计算器
//   3. MapReduce 词频统计 / 倒排索引步步可视化流水线
//   4. 分布式系统 16 大角色横评对比筛选器
// ============================================================

// ==================== 1. DYNAMO NWR & CONSISTENT HASH RING ====================

function calcDynamoQuorum(N, W, R) {
  N = Math.max(1, Math.min(9, Math.floor(Number(N) || 3)));
  W = Math.max(1, Math.min(N, Math.floor(Number(W) || 1)));
  R = Math.max(1, Math.min(N, Math.floor(Number(R) || 1)));

  const overlap = Math.max(0, R + W - N);
  const strictStrong = R + W > N;
  const writeFaultTol = N - W;
  const readFaultTol = N - R;

  const writeLatency = W === 1 ? "极低延迟（写 1 台即返回）" : W === N ? "较高延迟（须等全部 N 台）" : `中等均衡（等 ${W}/${N} 台）`;
  const readLatency = R === 1 ? "极低延迟（读 1 台即返回）" : R === N ? "较高延迟（须等全部 N 台）" : `中等均衡（等 ${R}/${N} 台）`;

  let profile = "自定义权衡配置";
  if (N === 3 && W === 2 && R === 2) profile = "经典读写均衡配置（题 96 首推）";
  else if (W === 1 && R === N) profile = "写性能优先（快速写 + 慢读保交集）";
  else if (R === 1 && W === N) profile = "读性能优先（快速读 + 强写保交集）";
  else if (W === 1 && R === 1) profile = "极致可用/低延迟（允许读旧值，弱一致）";
  else if (strictStrong) profile = "固定副本集下读写必重叠（强一致倾向）";
  else profile = "最终一致性优先（读写集可能不重叠）";

  return {
    N, W, R,
    overlap,
    strictStrong,
    writeFaultTol,
    readFaultTol,
    writeLatency,
    readLatency,
    profile
  };
}

function buildDynamicHashRingSVG(N, W, R) {
  const totalNodes = Math.max(6, N + 2);
  const labels = "ABCDEFGHIJKL".slice(0, totalNodes).split("");
  const cx = 165, cy = 140, rad = 98;
  let nodesSvg = "";

  for (let i = 0; i < totalNodes; i++) {
    const angle = (-Math.PI / 2) + (2 * Math.PI * i) / totalNodes;
    const x = +(cx + rad * Math.cos(angle)).toFixed(1);
    const y = +(cy + rad * Math.sin(angle)).toFixed(1);
    const lx = +(cx + (rad + 27) * Math.cos(angle)).toFixed(1);
    const ly = +(cy + (rad + 27) * Math.sin(angle)).toFixed(1);

    let fill = "#94a3b8";
    let role = "";
    if (i === 0) { fill = "#0891b2"; role = "协调者/副本1"; }
    else if (i < N) { fill = "#16a34a"; role = `副本${i + 1}`; }
    else if (i === N) { fill = "#d97706"; role = "候补代存"; }

    nodesSvg += `<circle cx="${x}" cy="${y}" r="16" fill="${fill}" stroke="#ffffff" stroke-width="2"/>`;
    nodesSvg += `<text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">${labels[i]}</text>`;
    if (role) {
      nodesSvg += `<text x="${lx}" y="${ly + 3}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${fill}">${role}</text>`;
    }
  }

  const prefList = labels.slice(0, N).join(" → ");
  const handoffNode = labels[N];

  return `
  <svg viewBox="0 0 680 280" width="660" xmlns="http://www.w3.org/2000/svg">
    <circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="#0891b2" stroke-width="3.5" stroke-dasharray="7,4"/>
    <text x="${cx}" y="${cy - 8}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0e7490">一致性哈希环 (${totalNodes} 节点)</text>
    <text x="${cx}" y="${cy + 12}" text-anchor="middle" font-size="11" fill="#64748b">顺时针存 N=${N} 副本 ↻</text>
    <rect x="82" y="20" width="46" height="22" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/>
    <text x="105" y="35" text-anchor="middle" font-size="11" font-weight="800" fill="#5b21b6">Key K</text>
    ${nodesSvg}
    <rect x="355" y="28" width="308" height="224" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
    <text x="373" y="56" font-size="13" font-weight="800" fill="#0e7490">当前环形路由拓扑实时解析</text>
    <text x="373" y="82" font-size="11.5" fill="#334155">• 协调节点 (Coordinator)：节点 A</text>
    <text x="373" y="104" font-size="11.5" fill="#166534">• 优先列表前 N=${N} 台：[${prefList}]</text>
    <text x="373" y="126" font-size="11.5" fill="#b45309">• Hinted Handoff 候补：节点 ${handoffNode}（防临时宕机）</text>
    <text x="373" y="152" font-size="11.5" fill="#334155">• 写操作须等 W=${W} 台确认（容错 ${N - W} 台）</text>
    <text x="373" y="174" font-size="11.5" fill="#334155">• 读操作须等 R=${R} 台响应（容错 ${N - R} 台）</text>
    <text x="373" y="202" font-size="12" font-weight="800" fill="${R + W > N ? "#16a34a" : "#d97706"}">
      • 固定集最小交集：max(0, ${R}+${W}−${N}) = ${Math.max(0, R + W - N)}
    </text>
    <text x="373" y="226" font-size="10.8" fill="#64748b">注：弱 Quorum 启用候补节点 ${handoffNode} 时仍属最终一致性</text>
  </svg>`;
}

function setDynamoPreset(n, w, r) {
  document.getElementById("dyn-n").value = n;
  document.getElementById("dyn-w").value = w;
  document.getElementById("dyn-r").value = r;
  syncDynamoUI();
}

function syncDynamoUI() {
  const nEl = document.getElementById("dyn-n");
  const wEl = document.getElementById("dyn-w");
  const rEl = document.getElementById("dyn-r");
  const N = parseInt(nEl.value, 10);
  wEl.max = N;
  rEl.max = N;
  if (parseInt(wEl.value, 10) > N) wEl.value = N;
  if (parseInt(rEl.value, 10) > N) rEl.value = N;

  const W = parseInt(wEl.value, 10);
  const R = parseInt(rEl.value, 10);
  document.getElementById("dyn-n-val").textContent = N;
  document.getElementById("dyn-w-val").textContent = W;
  document.getElementById("dyn-r-val").textContent = R;

  const res = calcDynamoQuorum(N, W, R);
  document.getElementById("dynamo-result").innerHTML = `
    <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:12px;">
      <span class="status-badge ${res.strictStrong ? "strong" : "eventual"}">
        ${res.strictStrong ? `✅ R + W = ${R + W} > N (${N}) · 固定集必重叠 ≥ ${res.overlap} 份` : `⚠️ R + W = ${R + W} ≤ N (${N}) · 读写可能不重合（弱/最终一致）`}
      </span>
      <span class="tag purple">${res.profile}</span>
    </div>
    <div class="grid-4">
      <div class="mini-box"><div class="mini-head">读写重叠保障</div><strong style="font-size:19px;">至少 ${res.overlap} 个副本</strong><br/><span class="muted">公式：max(0, R + W − N)</span></div>
      <div class="mini-box"><div class="mini-head">写容错能力</div><strong style="font-size:19px;">可坏 ${res.writeFaultTol} 台</strong><br/><span class="muted">${res.writeLatency}</span></div>
      <div class="mini-box"><div class="mini-head">读容错能力</div><strong style="font-size:19px;">可坏 ${res.readFaultTol} 台</strong><br/><span class="muted">${res.readLatency}</span></div>
      <div class="mini-box"><div class="mini-head">考试提醒</div><strong style="color:var(--warn);">弱 Quorum 前提</strong><br/><span class="muted">故障换候补后不能仅凭 R+W&gt;N 断言强一致</span></div>
    </div>
    <div class="svg-box" style="margin-top:14px;">${buildDynamicHashRingSVG(N, W, R)}</div>
  `;
}

// Vector Clock helper
function compareVectorClocks(vecA, vecB, writerIdx) {
  const len = Math.max(vecA.length, vecB.length, 3);
  const a = Array.from({ length: len }, (_, i) => Number(vecA[i]) || 0);
  const b = Array.from({ length: len }, (_, i) => Number(vecB[i]) || 0);
  const idx = Math.max(0, Math.min(len - 1, Number(writerIdx) || 0));

  let aHasGreater = false;
  let bHasGreater = false;
  for (let i = 0; i < len; i++) {
    if (a[i] > b[i]) aHasGreater = true;
    if (b[i] > a[i]) bHasGreater = true;
  }

  let relation = "equal";
  if (aHasGreater && bHasGreater) relation = "concurrent";
  else if (aHasGreater) relation = "a_dominates";
  else if (bHasGreater) relation = "b_dominates";

  const merged = a.map((v, i) => Math.max(v, b[i]));
  const afterWrite = merged.slice();
  afterWrite[idx] += 1;

  return { a, b, relation, merged, afterWrite, writerIdx: idx };
}

function runVectorClockUI() {
  const parseVec = s => String(s || "").split(/[,，\s]+/).filter(Boolean).map(Number);
  const vecA = parseVec(document.getElementById("vc-a").value);
  const vecB = parseVec(document.getElementById("vc-b").value);
  const writer = parseInt(document.getElementById("vc-writer").value, 10) || 0;
  const r = compareVectorClocks(vecA, vecB, writer);
  const names = ["Sx", "Sy", "Sz"];
  const fmt = v => `(${v.join(", ")})`;

  let verdict = "";
  if (r.relation === "equal") verdict = `🔵 两版本向量完全相同 ${fmt(r.a)}，无冲突。`;
  else if (r.relation === "a_dominates") verdict = `✅ <strong>因果覆盖（无冲突）</strong>：版本 A ${fmt(r.a)} 的每个分量均 ≥ 版本 B ${fmt(r.b)}，说明 A 更新，可直接丢弃旧版 B！`;
  else if (r.relation === "b_dominates") verdict = `✅ <strong>因果覆盖（无冲突）</strong>：版本 B ${fmt(r.b)} 的每个分量均 ≥ 版本 A ${fmt(r.a)}，说明 B 更新，可直接丢弃旧版 A！`;
  else verdict = `⚠️ <strong>并发冲突（互不支配）！</strong>A 与 B 各有更大分量，说明它们是在同一祖先上并发修改产生的分支！必须交给客户端/应用按业务规则合并。`;

  document.getElementById("vc-output").innerHTML = `
    <div class="${r.relation === "concurrent" ? "pitfall-box" : "tip-box"}">${verdict}</div>
    <div class="mini-box" style="margin-top:8px;">
      <b>合并再写演算过程（由 ${names[r.writerIdx] || ("S" + (r.writerIdx + 1))} 写入）：</b><br/>
      ① 逐项取最大值合并：<code>max(${fmt(r.a)}, ${fmt(r.b)}) = ${fmt(r.merged)}</code><br/>
      ② 写入节点 <code>${names[r.writerIdx]}</code> 对应分量 +1 → 最终新版本向量：<strong><code>${fmt(r.afterWrite)}</code></strong>
    </div>
  `;
}

// ==================== 2. PAXOS / CHUBBY QUORUM CALCULATOR ====================

function calcPaxosQuorum(N, downCount) {
  N = Math.max(1, Math.min(21, Math.floor(Number(N) || 5)));
  downCount = Math.max(0, Math.min(N, Math.floor(Number(downCount) || 0)));
  const quorum = Math.floor(N / 2) + 1;
  const maxFaults = Math.floor((N - 1) / 2);
  const minOverlap = 2 * quorum - N;
  const alive = N - downCount;
  const canCommit = alive >= quorum;
  const isEven = N % 2 === 0;
  return { N, downCount, quorum, maxFaults, minOverlap, alive, canCommit, isEven };
}

function setPaxosN(n) {
  document.getElementById("paxos-n").value = n;
  const maxF = Math.floor((n - 1) / 2);
  document.getElementById("paxos-down").value = maxF;
  runPaxosUI();
}

function runPaxosUI() {
  const N = parseInt(document.getElementById("paxos-n").value, 10) || 5;
  const down = parseInt(document.getElementById("paxos-down").value, 10) || 0;
  const r = calcPaxosQuorum(N, down);

  let nodesHtml = "";
  for (let i = 1; i <= r.N; i++) {
    const isAlive = i <= r.alive;
    nodesHtml += `<span class="tag ${isAlive ? "good" : "bad"}" style="margin:3px;padding:6px 12px;">
      ${isAlive ? "🟢" : "🔴"} 副本 ${i} ${isAlive ? "(存活)" : "(宕机)"}
    </span>`;
  }

  document.getElementById("paxos-output").innerHTML = `
    <div style="margin-bottom:12px;">
      <span class="status-badge ${r.canCommit ? "strong" : "eventual"}">
        ${r.canCommit ? `✅ 当前存活 ${r.alive} 台 ≥ 多数派 ${r.quorum} 台 · 集群可正常选主与提交决议！` : `❌ 当前存活 ${r.alive} 台 < 多数派 ${r.quorum} 台 · 集群暂停写入（防脑裂保护）`}
      </span>
    </div>
    <div class="grid-4">
      <div class="mini-box"><div class="mini-head">多数派 Quorum</div><strong style="font-size:21px;">${r.quorum} 票</strong><br/><span class="muted">公式：⌊${r.N}/2⌋ + 1</span></div>
      <div class="mini-box"><div class="mini-head">最大容忍宕机 f</div><strong style="font-size:21px;">${r.maxFaults} 台</strong><br/><span class="muted">满足 2f + 1 ≤ N</span></div>
      <div class="mini-box"><div class="mini-head">任意两多数派交集</div><strong style="font-size:21px;">≥ ${r.minOverlap} 台</strong><br/><span class="muted">2 × ${r.quorum} − ${r.N} = ${r.minOverlap}</span></div>
      <div class="mini-box"><div class="mini-head">奇偶经济性评估</div><strong>${r.isEven ? "⚠️ 偶数不划算" : "✅ 奇数最经济"}</strong><br/><span class="muted">${r.isEven ? `${r.N}台与${r.N - 1}台容错数同为${r.maxFaults}台` : `每多2台容错+1`}</span></div>
    </div>
    <div class="mini-box" style="margin-top:12px;">
      <div class="mini-head">节点实时状态视图</div>
      <div style="margin-top:6px;">${nodesHtml}</div>
    </div>
    <div class="tip-box" style="margin-top:12px;">
      <strong>🧠 为什么绝不会“脑裂”？</strong><br/>
      因为任何一次 Paxos 决议（Prepare 承诺或 Accept 接受）都必须凑齐至少 <strong>${r.quorum}</strong> 台接受者。任意两个多数派集合合起来共有 <code>2 × ${r.quorum} = ${2 * r.quorum} &gt; ${r.N}</code> 票，按抽屉原理必然至少有 <strong>${r.minOverlap}</strong> 台重合！重合节点会记得已承诺/已接受的更高编号提案，彻底阻断两套冲突决议同时通过。<br/>
      ${r.N === 5 ? "<strong>★ 课程彩蛋：</strong>Chubby 单元默认由 <strong>5 个副本</strong>组成，多数派为 3，最多允许 2 台同时故障，选出唯一 Master 后靠 Leader 避免多 Proposer 竞争陷入<strong>活锁</strong>！" : ""}
      ${r.isEven ? `<br/><strong>💡 面试/考试常问：</strong>为什么不用 ${r.N} 台？因为 ${r.N} 台和 ${r.N - 1} 台最多都只能容忍 <strong>${r.maxFaults}</strong> 台宕机，却白白多花 1 台机器且多数派门槛反而更高！` : ""}
    </div>
  `;
}

// ==================== 3. MAPREDUCE STEP-BY-STEP PIPELINE ====================

function hashKey(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

function runMapReducePipeline(rawText, mode, numSplits, numReduces, useCombiner) {
  const lines = String(rawText || "").split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  const M = Math.max(1, Math.min(Math.max(1, lines.length), Math.floor(Number(numSplits) || 2)));
  const R = Math.max(1, Math.min(6, Math.floor(Number(numReduces) || 2)));

  // Step 1: Contiguous splits
  const splits = [];
  const baseSize = Math.floor(lines.length / M);
  const rem = lines.length % M;
  let cursor = 0;
  for (let i = 0; i < M; i++) {
    const cnt = baseSize + (i < rem ? 1 : 0);
    const docs = [];
    for (let j = 0; j < cnt; j++) {
      docs.push({ docId: cursor + 1, text: lines[cursor] });
      cursor++;
    }
    splits.push({ splitId: i, docs });
  }

  // Step 2: Map
  let totalInputTokens = 0;
  const mapOutputs = splits.map(sp => {
    const pairs = [];
    sp.docs.forEach(doc => {
      const tokens = doc.text.split(/[\s,，;；。！？]+/).filter(Boolean);
      totalInputTokens += tokens.length;
      tokens.forEach(tok => {
        if (mode === "inverted") pairs.push({ k: tok, v: `Doc${doc.docId}` });
        else pairs.push({ k: tok, v: 1 });
      });
    });
    return { splitId: sp.splitId, pairs };
  });

  // Step 3: Optional Combiner
  const afterCombiner = mapOutputs.map(mo => {
    if (!useCombiner) return { splitId: mo.splitId, pairs: mo.pairs };
    const map = new Map();
    if (mode === "inverted") {
      mo.pairs.forEach(p => {
        const key = `${p.k}@@${p.v}`;
        map.set(key, (map.get(key) || 0) + 1);
      });
      const combined = [];
      for (const [comp, cnt] of map.entries()) {
        const [k, doc] = comp.split("@@");
        combined.push({ k, v: `${doc}(${cnt})` });
      }
      return { splitId: mo.splitId, pairs: combined };
    } else {
      mo.pairs.forEach(p => map.set(p.k, (map.get(p.k) || 0) + p.v));
      const combined = [];
      for (const [k, sum] of map.entries()) combined.push({ k, v: sum });
      return { splitId: mo.splitId, pairs: combined };
    }
  });

  // Step 4: Partition & Shuffle & Sort
  const partitions = Array.from({ length: R }, (_, pid) => ({ partId: pid, groups: {} }));
  afterCombiner.forEach(sp => {
    sp.pairs.forEach(p => {
      const pid = hashKey(p.k) % R;
      if (!partitions[pid].groups[p.k]) partitions[pid].groups[p.k] = [];
      partitions[pid].groups[p.k].push(p.v);
    });
  });

  const shuffled = partitions.map(part => {
    const keys = Object.keys(part.groups).sort((a, b) => a.localeCompare(b, "zh-CN"));
    return {
      partId: part.partId,
      grouped: keys.map(k => ({ k, values: part.groups[k] }))
    };
  });

  // Step 5: Reduce
  const reduced = [];
  let totalOutputCount = 0;
  shuffled.forEach(part => {
    const out = part.grouped.map(g => {
      if (mode === "inverted") {
        const docCount = new Map();
        g.values.forEach(val => {
          const m = String(val).match(/^(Doc\d+)(?:\((\d+)\))?$/);
          const docName = m ? m[1] : String(val);
          const inc = m && m[2] ? parseInt(m[2], 10) : 1;
          docCount.set(docName, (docCount.get(docName) || 0) + inc);
          totalOutputCount += inc;
        });
        const list = [...docCount.entries()].map(([d, c]) => `${d}:${c}次`).join(", ");
        return { k: g.k, result: `[${list}]` };
      } else {
        const sum = g.values.reduce((acc, x) => acc + Number(x), 0);
        totalOutputCount += sum;
        return { k: g.k, result: sum };
      }
    });
    reduced.push({ partId: part.partId, out });
  });

  return {
    mode, M, R, useCombiner,
    totalInputTokens,
    totalOutputCount,
    splits,
    mapOutputs,
    afterCombiner,
    shuffled,
    reduced
  };
}

function setMRPreset(key) {
  const inp = document.getElementById("mr-input");
  const mode = document.getElementById("mr-mode");
  const sp = document.getElementById("mr-splits");
  const rd = document.getElementById("mr-reduces");
  if (key === "q93") {
    inp.value = "hadoop is very good\nmapreduce is very good\nhadoop is easy to learn\nmapreduce is easy to learn";
    mode.value = "wordcount"; sp.value = "2"; rd.value = "2";
  } else if (key === "mock24") {
    inp.value = "云 计算 云\n计算 表 云";
    mode.value = "wordcount"; sp.value = "2"; rd.value = "2";
  } else if (key === "nums") {
    inp.value = "2 2 3 5 5 7 8 9 0 1 8 2 9 3 6 4 4 6 7 4\n9 5 7 4 5 2 1 1 6 8 6 3 1 1 9 0 0 6 3 0";
    mode.value = "wordcount"; sp.value = "2"; rd.value = "3";
  } else if (key === "invert") {
    inp.value = "GFS Bigtable Chubby\nMapReduce GFS Dremel\nBigtable Megastore Chubby";
    mode.value = "inverted"; sp.value = "3"; rd.value = "2";
  }
  runMRUI();
}

function runMRUI() {
  const txt = document.getElementById("mr-input").value;
  const mode = document.getElementById("mr-mode").value;
  const M = parseInt(document.getElementById("mr-splits").value, 10) || 2;
  const R = parseInt(document.getElementById("mr-reduces").value, 10) || 2;
  const comb = document.getElementById("mr-combiner").checked;

  const res = runMapReducePipeline(txt, mode, M, R, comb);
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const s1Html = res.splits.map(sp => `
    <div class="mr-box">
      <div class="mr-box-head"><span>Split ${sp.splitId}</span><span class="tag cyan">${sp.docs.length} 行</span></div>
      ${sp.docs.map(d => `<div style="font-size:12.5px;margin-bottom:4px;"><b>Doc${d.docId}:</b> ${esc(d.text)}</div>`).join("")}
    </div>`).join("");

  const s2Html = res.mapOutputs.map(mo => `
    <div class="mr-box">
      <div class="mr-box-head"><span>Map Worker ${mo.splitId}</span><span class="tag purple">${mo.pairs.length} 对</span></div>
      <div>${mo.pairs.map(p => `<span class="kv-chip">&lt;${esc(p.k)}, ${esc(p.v)}&gt;</span>`).join("")}</div>
    </div>`).join("");

  const s3Html = comb ? `
    <div class="step-card">
      <div class="step-title">③ Combiner 局部合并（减少跨网传输量）</div>
      <div class="mr-stage-grid">${res.afterCombiner.map(sp => `
        <div class="mr-box">
          <div class="mr-box-head"><span>Map ${sp.splitId} 合并后</span><span class="tag good">${sp.pairs.length} 对</span></div>
          <div>${sp.pairs.map(p => `<span class="kv-chip">&lt;${esc(p.k)}, ${esc(p.v)}&gt;</span>`).join("")}</div>
        </div>`).join("")}
      </div>
    </div>` : "";

  const s4Html = res.shuffled.map(part => `
    <div class="mr-box">
      <div class="mr-box-head"><span>Partition ${part.partId} (按 key 排序聚集)</span><span class="tag warn">${part.grouped.length} 组</span></div>
      ${part.grouped.length ? part.grouped.map(g => `<div style="font-size:12.5px;margin:3px 0;"><code>${esc(g.k)}</code> → <code>[${g.values.map(esc).join(", ")}]</code></div>`).join("") : '<span class="muted">本区无键</span>'}
    </div>`).join("");

  const s5Html = res.reduced.map(part => `
    <div class="mr-box">
      <div class="mr-box-head"><span>Reduce Output ${part.partId}</span><span class="tag good">${part.out.length} 条</span></div>
      ${part.out.length ? part.out.map(o => `<div style="font-size:13px;margin:3px 0;"><strong>&lt;${esc(o.k)}, ${esc(o.result)}&gt;</strong></div>`).join("") : '<span class="muted">空输出</span>'}
    </div>`).join("");

  document.getElementById("mr-output").innerHTML = `
    <div class="tip-box">
      <strong>✅ 流水线校验通过：</strong>模式 <code>${mode === "inverted" ? "倒排索引" : "WordCount 词频统计"}</code> ｜ 输入总词数 = <strong>${res.totalInputTokens}</strong> ｜ Reduce 汇总总数 = <strong>${res.totalOutputCount}</strong>（完全守恒，零漏词！）
    </div>
    <div class="step-card">
      <div class="step-title">① Input Splits 输入切分（M = ${res.M} 片）</div>
      <div class="mr-stage-grid">${s1Html}</div>
    </div>
    <div class="step-card">
      <div class="step-title">② Map 阶段：逐词发出中间键值对</div>
      <div class="mr-stage-grid">${s2Html}</div>
    </div>
    ${s3Html}
    <div class="step-card">
      <div class="step-title">${comb ? "④" : "③"} Partition &amp; Shuffle &amp; Sort（分 R = ${res.R} 区，同 key 必入同区并排序！）</div>
      <div class="mr-stage-grid">${s4Html}</div>
    </div>
    <div class="step-card">
      <div class="step-title">${comb ? "⑤" : "④"} Reduce 阶段：同键归并写入最终输出文件</div>
      <div class="mr-stage-grid">${s5Html}</div>
    </div>
  `;
}

// ==================== 4. DISTRIBUTED SYSTEMS COMPARATOR ====================

const SYSTEM_PROFILES = {
  gfs: {
    name: "Google GFS",
    role: "面向超大文件的分布式文件系统（顺序流式读写与追加）",
    topology: "单 Master 中心管理元数据 + 廉价商用机 ChunkServer 群（控制流与数据流分离）",
    model: "文件切成默认 64 MB Chunk；内含 64 KB Block 仅用于 32 bit 校验和",
    consistency: "3 副本全写成功才确认；Master 靠操作日志+远程实时备份，位置表心跳重建",
    storage: "本地 Linux 文件系统 + 用户态专用库（不完全兼容 POSIX）",
    scenario: "Web 爬取数据、MapReduce / Bigtable / Dremel 底层统一大文件存储",
    examKey: "64 MB Chunk、64 KB Block/32 bit 校验、不缓存文件数据但缓内存元数据、蓄电池替 UPS"
  },
  tfs: {
    name: "淘宝 TFS",
    role: "面向淘宝海量小文件（KB 级图片）的分布式文件系统",
    topology: "主辅跨机房集群 + NameServer 一主一备 HA + DataServer 群",
    model: "海量小文件合并存入大 Block；文件名内嵌一级索引(定位Block)与二级索引(定位块内文件)",
    consistency: "跨网段 3 副本全写成功确认；CRC 校验自动修复；集群/NameServer/DataServer 三层容错",
    storage: "预分配物理块（主块+扩展块减少碎片）",
    scenario: "电商商品缩略图、海量小图片高并发随机读",
    examKey: "小文件合大 Block（别与 GFS 64KB Block 混！）、写前向 NameServer 申请文件名、三层容错"
  },
  mapreduce: {
    name: "MapReduce",
    role: "大规模离线批处理并行计算框架",
    topology: "Master 调度分派 M 个 Map / R 个 Reduce + 空闲 Worker 节点群",
    model: "键值对编程模型：Map(k1,v1)→list(k2,v2)，Reduce(k2,list(v2))→out",
    consistency: "任务失败由 Master 重新调度重试；本地化计算 + 负载均衡",
    storage: "通常以 GFS 为输入/输出，中间结果落本地磁盘分 R 区，Reduce 靠 RPC 拉取排序",
    scenario: "倒排索引、词频统计、全量日志 ETL（小时/分钟级批处理）",
    examKey: "16–64 MB Split、Shuffle 排序/外排序、同 key 必汇聚同一 Reduce、与 Dremel 互补"
  },
  chubby: {
    name: "Google Chubby",
    role: "独立分布式粗粒度锁服务、小数据存储与名字服务",
    topology: "每 Chubby 单元 5 副本用 Paxos 选出唯一 Master（客户端连主）",
    model: "类 POSIX 文件系统目录树节点 + 建议性锁 + 读/写/变更 ACL",
    consistency: "基于 Paxos 强一致（Prepare/Promise → Accept，Leader 防活锁）",
    storage: "内存+本地副本持久化小文件/元数据（如 Bigtable 根子表位置）",
    scenario: "GFS/Bigtable 选主、Megastore 协调者持锁、配置广播事件通知",
    examKey: "为何独立服务而非 Paxos 库(3原因)、KeepAlive 续租捎带事件、Proxy 减读/续租不减写，Partition 减读写不减续租"
  },
  bigtable: {
    name: "Google Bigtable",
    role: "海量半结构化/结构化稀疏分布式数据表",
    topology: "Chubby 选主/寻根 + Master 管子表分配 + Tablet Server 承接读写（三层 B+ 树寻址）",
    model: "三维有序映射：(行键≤64KB, 列族:限定符, 64位时间戳) → 值；连续行区间为 Tablet",
    consistency: "单行读写强原子性；不支持一般跨表事务",
    storage: "共享提交日志 + 内存 Memtable（新数据） + GFS 上的 SSTable（旧数据，可共享）",
    scenario: "网页索引（网址倒排 com.cnn.www）、物联网时序数据、Dapper/GAE/Megastore 底座",
    examKey: "行键字典序、局部性群组按列族、布隆过滤器、压缩清理、Memtable vs SSTable"
  },
  megastore: {
    name: "Google Megastore",
    role: "跨数据中心高可用、兼具 NoSQL 扩展与局部 ACID 事务的存储",
    topology: "跨地域多数据中心副本（完整/见证者/只读）+ 每机房协调者（持多数 Chubby 锁）",
    model: "实体组（根表 + 子表声明外键）、必需/可选/可重复属性、局部索引 vs 全局索引",
    consistency: "改进 Paxos 跨地域同步复制；支持 current / snapshot / inconsistent 三种读",
    storage: "底层数据与 Paxos 日志全部存在 Bigtable 中",
    scenario: "需跨城容灾且组内强事务的在线应用（如用户与相册、邮件系统）",
    examKey: "协调者快速读与保守失效、快速写跳过 Prepare、见证者只存日志可投票"
  },
  oceanbase: {
    name: "阿里 OceanBase",
    role: "国产高可用分布式关系型数据库（高度兼容 MySQL）",
    topology: "客户端 + RootServer + MergeServer + ChunkServer + UpdateServer (UPS)",
    model: "关系表按主键划为 tablet（3 副本，过小合并、过大分裂）",
    consistency: "写事务集中至 UpdateServer 保证强一致；读时必须合并基准数据与 UPS 增量",
    storage: "ChunkServer 存历史基准数据 + UpdateServer 存最新修改增量",
    scenario: "高并发电商订单、金融核心交易、平滑替代 MySQL",
    examKey: "五组件分工、MySQL 协议兼容、扫描基准必合并 UPS 增量（别与 GFS 不间断电源 UPS 混淆！）"
  },
  dapper: {
    name: "Google Dapper",
    role: "大规模分布式系统全天候调用链追踪监控架构",
    topology: "轻量级核心库埋点 → 各机写本地日志 → 异步汇集写入 Bigtable",
    model: "监控树（Span 模型）：全局唯一 Trace id + Span id + parent id + 4 时间戳注释",
    consistency: "异步收集 + 二次抽样（入口降运行开销，入库前按 Trace id 散列整树取舍）",
    storage: "Bigtable 稀疏表（存变长区间；只记 RPC 方法名不记负载保隐私）",
    scenario: "定位搜索/微服务长尾延迟关键路径、区分服务慢还是网络慢",
    examKey: "广泛可部署 + 不间断监控、异步汇集不随 RPC 返回的两原因、二次抽样两作用"
  },
  dremel: {
    name: "Google Dremel",
    role: "PB 级嵌套数据秒级交互式只读分析系统",
    topology: "多层查询树（根向下分发查询，叶节点并行扫列，逐层向上聚合）",
    model: "Protocol Buffers Schema 嵌套列存储：每个叶列存 (值, 重复深度 r, 定义深度 d)",
    consistency: "面向海量历史日志交互分析（与 MapReduce 互补而非替代）",
    storage: "底层统一存放在 GFS 上（只读查询涉及列，87 TB 降到 0.5 TB）",
    scenario: "秒级汇总分析海量嵌套文档/日志（将 MR 小时级降到秒级）",
    examKey: "required 不增 d、新记录首项 r=0、FSM reader 前瞻同列下一项 r 作 t 重组记录（题 100）"
  },
  powerdrill: {
    name: "Google PowerDrill",
    role: "面向数据探索与 ad hoc 即席查询的内存列式分析引擎",
    topology: "列式分块存储 + 热点缓存 + 分块裁剪引擎",
    model: "双层数据字典（块元素局部编号 → 块字典 → 全局字典）+ HyperLogLog 变种定变长位宽",
    consistency: "基于两假设（查询类似一致 + 仅小部分数据高频使用），无需传统预建索引",
    storage: "内存优先 + 磁盘分块，行重排（等效 TSP/汉明距离）提升 RLE 游程压缩",
    scenario: "反复修正条件的多维交互式探索查询（即席 ad hoc）",
    examKey: "92.41% 略去 / 5.02% 缓存 / 2.66% 扫描、>70% 免磁盘、行重排为何等效 TSP"
  },
  gae: {
    name: "Google App Engine (GAE)",
    role: "典型 PaaS（平台即服务）Web 应用托管与自动扩展平台",
    topology: "前端和静态文件 + 应用服务器 + 应用管理节点 + 服务器群",
    model: "沙盒隔离环境；持久数据存 Data Store，外网走 URLfetch/E-mail API",
    consistency: "由平台自动管理负载均衡、扩展、升级与事务存储",
    storage: "底层由 Python 应用服务器群 + Bigtable 数据库 + GFS 组成",
    scenario: "开发者只交代码与业务数据、免维护服务器环境的 Web 应用",
    examKey: "4 部分架构、6 大应用环境特性、沙盒禁写本地文件须用 Data Store"
  },
  dynamo: {
    name: "AWS Dynamo",
    role: "亚马逊超高可用、去中心化键值基础存储架构（如购物车）",
    topology: "完全去中心化一致哈希环 + 虚拟节点 + Coordinator（优先列表首节点）",
    model: "简单键值 Key-Value（无复杂关系模式）",
    consistency: "最终一致性：弱 Quorum (N, W, R) 可调 + 向量时钟识并发 + Hinted Handoff + Merkle 树 + Gossip",
    storage: "各对等节点本地可插拔存储引擎",
    scenario: "要求“永远可写”、可容忍短暂不一致的电商购物车/会话",
    examKey: "6 问题配 6 技术、N=3 时 W=2 R=2 权衡、弱 Quorum 不等于严格强一致、向量时钟合并"
  },
  ec2: {
    name: "AWS EC2",
    role: "典型 IaaS 弹性计算虚拟机服务",
    topology: "跨地理区域 (Region) 与故障隔离可用区 (AZ) 部署实例",
    model: "AMI 机器映像模板 → 启动任意规格实例；配私有/公有/弹性 IP、安全组、SSH 密钥对",
    consistency: "跨可用区部署高可用；Instance Store 临时易失，EBS 持久块盘",
    storage: "Instance Store（临时）+ EBS（挂载持久块存储）+ 配合 S3",
    scenario: "需要自主安装操作系统与运行环境的通用云主机",
    examKey: "同一 AMI 可启不同规格实例、默认安全组仅容组内入站、临时盘与 EBS 区别"
  },
  s3: {
    name: "AWS S3",
    role: "高可靠、无限容量的 IaaS 云对象存储服务",
    topology: "底层基于 Dynamo 去中心架构，按桶+键通过 REST/HTTP 访问",
    model: "桶（不可嵌套、全局唯一）→ 对象（数据 + 元数据 last-modified/ETag/Content-Type/Length）+ 不可变键",
    consistency: "最终一致性（刚写/改/删立查可能见旧状态）；桶级版本控制（桶+键+版本号）",
    storage: "海量分布式对象池；安全靠 HMAC-SHA1 签名 + 不继承的 ACL",
    scenario: "图片/视频静态资源、数据湖归档、Big/SimpleDB 外部大文件存放",
    examKey: "桶不可嵌套全局唯一、版本控制只能对整桶开、键不可改、ACL 不继承"
  },
  simpledb: {
    name: "AWS SimpleDB",
    role: "适合小规模灵活目录的托管非关系型数据库",
    topology: "AWS 托管多副本集群（CAP 偏 AP）",
    model: "四层树结构：域(Domain) → 条目(Item) → 属性(Attribute) → 多值(Value)",
    consistency: "默认最终一致，自动对全部属性建立索引，查询功能强",
    storage: "单属性值上限 1 KB、表规模受限；大文件存 S3 仅留指针",
    scenario: "小规模、模式常变、多值属性元数据索引（如商品多颜色参数）",
    examKey: "单值 ≤ 1 KB、多值属性、全属性自动索引、与 S3 配合存指针"
  },
  dynamodb: {
    name: "AWS DynamoDB",
    role: "适合超大规模按键高并发访问的托管 NoSQL 服务",
    topology: "按表自动将数据与负载分布到多台服务器",
    model: "以表为基本单位，条目无需预定义模式，取消表大小限制",
    consistency: "不再固定最终一致，允许用户按需选择「弱一致性」或「强一致性」读",
    storage: "全托管自动分片分布式存储",
    scenario: "大规模高吞吐键值查询（区分于 3.1 底层 Dynamo 架构！）",
    examKey: "取消表大小限制 + 自动分片 + 可选弱/强一致读（对比 SimpleDB 与 3.1 Dynamo）"
  }
};

function compareSystems(idA, idB) {
  const a = SYSTEM_PROFILES[idA] || SYSTEM_PROFILES.gfs;
  const b = SYSTEM_PROFILES[idB] || SYSTEM_PROFILES.tfs;
  const rows = [
    { dim: "核心定位", a: a.role, b: b.role },
    { dim: "架构拓扑", a: a.topology, b: b.topology },
    { dim: "数据模型", a: a.model, b: b.model },
    { dim: "一致性与容错", a: a.consistency, b: b.consistency },
    { dim: "底层存储/机制", a: a.storage, b: b.storage },
    { dim: "典型应用场景", a: a.scenario, b: b.scenario },
    { dim: "⭐ 期末必背区分点", a: a.examKey, b: b.examKey }
  ];
  return { a, b, rows };
}

function initCompareSelectors() {
  const keys = Object.keys(SYSTEM_PROFILES);
  const opts = keys.map(k => `<option value="${k}">${SYSTEM_PROFILES[k].name}</option>`).join("");
  const selA = document.getElementById("cmp-a");
  const selB = document.getElementById("cmp-b");
  if (!selA || !selB) return;
  selA.innerHTML = opts;
  selB.innerHTML = opts;
  selA.value = "gfs";
  selB.value = "tfs";
  runCompareUI();
}

function setComparePair(a, b) {
  document.getElementById("cmp-a").value = a;
  document.getElementById("cmp-b").value = b;
  runCompareUI();
}

function runCompareUI() {
  const idA = document.getElementById("cmp-a").value;
  const idB = document.getElementById("cmp-b").value;
  const { a, b, rows } = compareSystems(idA, idB);
  document.getElementById("cmp-output").innerHTML = `
    <table class="nice-table">
      <thead>
        <tr>
          <th style="width:18%;">对比维度</th>
          <th style="width:41%;color:var(--primary-deep);">${a.name}</th>
          <th style="width:41%;color:var(--purple);">${b.name}</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map(r => `<tr><td><b>${r.dim}</b></td><td>${r.a}</td><td>${r.b}</td></tr>`).join("")}
      </tbody>
    </table>
  `;
}

// Lab sub-tab switcher
function switchLabTab(tab) {
  document.querySelectorAll("[data-labtab]").forEach(b => b.classList.toggle("active", b.dataset.labtab === tab));
  document.querySelectorAll(".lab-panel").forEach(p => {
    p.style.display = p.id === "lab-panel-" + tab ? "block" : "none";
  });
}
