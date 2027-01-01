// ============================================================
// data-chapters.js — 零基础全7章+Hadoop精讲、5大防坑、打卡计划、
//                    4套SVG E-R大题、55道SQL实战、24张翻牌卡
// ============================================================

const EXAM_TRAPS = [
  { title: "坑① BEFORE 触发器表述（作业4 Q14）", desc: "本课程官方标答选「在触发事件发生后先执行触发程序，然后再执行数据更新操作」（对照第7课P37流程图），不要误选“触发事件发生前”。" },
  { title: "坑② 三大经典 LDM 数据结构填空（线上期末 Q43）", desc: "层次=「有向树」、网状=「有向图」、关系=「规则二维表」，只填“树/图/二维表”会被扣分！" },
  { title: "坑③ 物理设计 vs 逻辑优化（作业7-1 Q49）", desc: "「建立索引、聚簇」属于物理设计；「水平分解、垂直分解」属于逻辑结构优化（第14课 P25–28）。" },
  { title: "坑④ 需求分析工具 & E-R 合并冲突", desc: "功能建模=DFD(数据流图)，数据建模=ERD(实体-关系图)；局部E-R合并三大冲突仅限「结构、命名、属性」（无“联系冲突”）。" },
  { title: "坑⑤ 作业5-1 Q33 题库答案勘误", desc: "对 F={A→B, A→C, B→C}，数学唯一正确的最小函数依赖集是 {A→B, B→C}（平台曾误标A，因A推不出B→C）。手写主观题务必按正确算法写 {A→B, B→C}！" }
];

const STUDY_PLANS = {
  plan5: [
    {
      day: "Day 1 · 抢下 30 分 SQL 半壁江山",
      goal: "验收：15 条标准 SQL 能在 25 分钟内写出 ≥ 13 条",
      tasks: [
        { id: "p5_d1_1", text: "精读「白话课堂」第 3 章 SQL 全套语法 + 第 4 章建删视图/索引命令", view: "chapters", param: 2 },
        { id: "p5_d1_2", text: "进入「SQL 训练营」独立默写 作业3-2 图书管理 25 题，用自检按钮查漏", view: "sql" },
        { id: "p5_d1_3", text: "在「规范化实验室」底部玩一遍 JOIN 行数计算器，搞懂 30×6=180", view: "lab" }
      ]
    },
    {
      day: "Day 2 · 吃透第 1–2 章基础概念与关系代数",
      goal: "验收：除法 30 秒出答案；关系 6 性质、三级模式零失误",
      tasks: [
        { id: "p5_d2_1", text: "通读「白话课堂」第 1 章（概述）＋ 第 2 章（关系代数）＋ 第 4 章（辅助对象）", view: "chapters", param: 0 },
        { id: "p5_d2_2", text: "纸上手算 作业2-2 全部 16 道关系代数题（重点：差运算“不学”、除法“全部”）", view: "chapters", param: 1 },
        { id: "p5_d2_3", text: "在「刷题中心」刷完《考前展望》22 原题 ＋ 个人错题第 1–4 章", view: "practice" }
      ]
    },
    {
      day: "Day 3 · 攻克第 5 章规范化五大核心算法",
      goal: "验收：闭包、候选码、Fmin、1NF–BCNF、Chase 追赶法形成肌肉记忆",
      tasks: [
        { id: "p5_d3_1", text: "精读「白话课堂」第 5 章大白话讲解与五大算法步骤", view: "chapters", param: 4 },
        { id: "p5_d3_2", text: "用「规范化演算器」逐个跑通全部 11 道预置课程原题，先手算再对步步过程", view: "lab" },
        { id: "p5_d3_3", text: "在「刷题中心 → 20 道算法手算题」独立手算第 5–20 题（1NF–BCNF 全套通关）并核对", view: "practice" }
      ]
    },
    {
      day: "Day 4 · 稳拿 30 分简答与 E-R 读图大题",
      goal: "验收：24 张记忆卡全标「已牢记」；E-R 4 问 15 分钟满分套写",
      tasks: [
        { id: "p5_d4_1", text: "通读「白话课堂」第 6 章（安全/事务/封锁/恢复）＋ 第 7 章（6阶段/DBA）", view: "chapters", param: 5 },
        { id: "p5_d4_2", text: "在「E-R 读图专题」把 4 套 SVG E-R 图的 4 问和关系模式主外码全部过一遍", view: "er" },
        { id: "p5_d4_3", text: "把「翻牌记忆卡」24 张关键词骨架全部刷成“已牢记”", view: "flash" }
      ]
    },
    {
      day: "Day 5 · 90 分钟全真模考 ＋ 35 错题彻底清零",
      goal: "验收：模考 ≥ 85 分；35 道历史错题 100% 消灭",
      tasks: [
        { id: "p5_d5_1", text: "进入「90 分钟模拟考场」点击开始计时，闭卷完成整套 100 分试卷并交卷自评", view: "mock" },
        { id: "p5_d5_2", text: "在「刷题中心」把 35 道个人错题全部刷对一遍，并清空 287 题本轮错题本", view: "practice" },
        { id: "p5_d5_3", text: "考前最后一晚回首页再扫一遍“5 个特有大坑”与 SQL 万能速查卡", view: "sql" }
      ]
    }
  ],
  plan3: [
    {
      day: "第 1 天 · 保底 55 分（SQL 30分 + E-R 15分 + 35错题）",
      goal: "先把占比最高、套路最稳的两大主观题拿到手",
      tasks: [
        { id: "p3_d1_1", text: "速通第 3 章 SQL 语法 + 在「SQL 训练营」练完 作业3-2 前 20 题及 GRANT/REVOKE/VIEW/INDEX", view: "sql" },
        { id: "p3_d1_2", text: "在「E-R 专题」吃透教学系统原题 + 医院系统 + 4 问万能模板", view: "er" },
        { id: "p3_d1_3", text: "在「刷题中心」集中把 35 道个人错题刷完一遍", view: "practice" }
      ]
    },
    {
      day: "第 2 天 · 冲刺 80 分（简答 15分 + 关系代数 + 规范化算法）",
      goal: "吃透所有问答关键词和手算大题套路",
      tasks: [
        { id: "p3_d2_1", text: "刷完「翻牌记忆卡」全部 24 张，记牢橙色关键词骨架", view: "flash" },
        { id: "p3_d2_2", text: "用「规范化演算器」跑懂候选码、闭包、Fmin、范式判断 4 套流程", view: "lab" },
        { id: "p3_d2_3", text: "刷完《考前展望》22 原题 ＋ 287 题高频客观题（含 185 道最新样题）", view: "practice" }
      ]
    },
    {
      day: "第 3 天 · 实战 90 分（全真模拟 + 查漏补缺）",
      goal: "90 分钟节奏适应 + 错题清零",
      tasks: [
        { id: "p3_d3_1", text: "闭卷掐表 90 分钟做完「全真模拟考场」100 分试卷并逐项打分", view: "mock" },
        { id: "p3_d3_2", text: "针对模考错题用顶部全局搜索直达对应章节复盘，最后重刷本轮错题本", view: "practice" }
      ]
    }
  ]
};

// ========== SVG DIAGRAMS ==========
const SVG_THREE_SCHEMA = `
<svg viewBox="0 0 760 270" width="740" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="14" y="16" width="165" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="96" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">外模式1 (教务视图)</text>
  <rect x="200" y="16" width="165" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="282" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">外模式2 (学生视图)</text>
  <rect x="386" y="16" width="165" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="468" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#1e3a8a">外模式n (多个局部)</text>

  <line x1="96" y1="60" x2="282" y2="112" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr)"/>
  <line x1="282" y1="60" x2="282" y2="112" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr)"/>
  <line x1="468" y1="60" x2="282" y2="112" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr)"/>

  <rect x="570" y="66" width="176" height="44" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="658" y="85" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">外模式/模式映像 (多个)</text>
  <text x="658" y="102" text-anchor="middle" font-size="12" fill="#166534">保证【逻辑独立性】</text>

  <rect x="130" y="116" width="305" height="46" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
  <text x="282" y="144" text-anchor="middle" font-size="14" font-weight="800" fill="#4c1d95">模式 / 概念模式（全局逻辑结构 · 唯一1个）</text>

  <line x1="282" y1="162" x2="282" y2="206" stroke="#2563eb" stroke-width="2" marker-end="url(#arr)"/>

  <rect x="570" y="164" width="176" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="658" y="183" text-anchor="middle" font-size="12" font-weight="800" fill="#78350f">模式/内模式映像 (1个)</text>
  <text x="658" y="200" text-anchor="middle" font-size="12" fill="#92400e">保证【物理独立性】</text>

  <rect x="130" y="210" width="305" height="46" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <text x="282" y="238" text-anchor="middle" font-size="14" font-weight="800" fill="#7f1d1d">内模式 / 存储模式（物理存储结构 · 唯一1个）</text>
</svg>`;

const SVG_TRIGGER_FLOW = `
<svg viewBox="0 0 740 165" width="720" xmlns="http://www.w3.org/2000/svg">
  <text x="16" y="34" font-size="13.5" font-weight="800" fill="#d97706">BEFORE 型：</text>
  <rect x="115" y="14" width="110" height="34" rx="7" fill="#eff6ff" stroke="#2563eb"/><text x="170" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">启动DML命令</text>
  <text x="236" y="36" font-size="16" fill="#64748b">→</text>
  <rect x="255" y="14" width="100" height="34" rx="7" fill="#fef3c7" stroke="#d97706"/><text x="305" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">触发事件发生</text>
  <text x="366" y="36" font-size="16" fill="#64748b">→</text>
  <rect x="385" y="14" width="135" height="34" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="452" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">① 先执行触发程序</text>
  <text x="531" y="36" font-size="16" fill="#64748b">→</text>
  <rect x="550" y="14" width="145" height="34" rx="7" fill="#fee2e2" stroke="#dc2626"/><text x="622" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="#7f1d1d">② 再执行数据更新</text>

  <text x="16" y="106" font-size="13.5" font-weight="800" fill="#2563eb">AFTER 型：</text>
  <rect x="115" y="86" width="110" height="34" rx="7" fill="#eff6ff" stroke="#2563eb"/><text x="170" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">启动DML命令</text>
  <text x="236" y="108" font-size="16" fill="#64748b">→</text>
  <rect x="255" y="86" width="130" height="34" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="320" y="108" text-anchor="middle" font-size="12" font-weight="800" fill="#7f1d1d">① 先完成数据更新</text>
  <text x="396" y="108" font-size="16" fill="#64748b">→</text>
  <rect x="415" y="86" width="100" height="34" rx="7" fill="#fef3c7" stroke="#d97706"/><text x="465" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">触发条件满足</text>
  <text x="526" y="108" font-size="16" fill="#64748b">→</text>
  <rect x="545" y="86" width="150" height="34" rx="7" fill="#dcfce7" stroke="#16a34a"/><text x="620" y="108" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">② 再执行触发程序</text>
  <text x="370" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">★ 作业4 Q14 必背：BEFORE 是在触发事件发生后先执行触发程序，再执行数据更新操作！</text>
</svg>`;

const SVG_NF_LAYERS = `
<svg viewBox="0 0 740 120" width="720" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="15" width="115" height="82" rx="10" fill="#fee2e2" stroke="#dc2626"/><text x="67" y="45" text-anchor="middle" font-size="14" font-weight="800" fill="#7f1d1d">1NF</text><text x="67" y="68" text-anchor="middle" font-size="11" fill="#991b1b">属性不可再分</text><text x="67" y="84" text-anchor="middle" font-size="11" fill="#991b1b">(原子性)</text>
  <text x="136" y="60" font-size="18" font-weight="900" fill="#64748b">→</text>
  <rect x="155" y="15" width="155" height="82" rx="10" fill="#fef3c7" stroke="#d97706"/><text x="232" y="45" text-anchor="middle" font-size="14" font-weight="800" fill="#78350f">2NF</text><text x="232" y="68" text-anchor="middle" font-size="11" fill="#92400e">消除【非主属性】</text><text x="232" y="84" text-anchor="middle" font-size="11" fill="#92400e">对码的【部分依赖】</text>
  <text x="321" y="60" font-size="18" font-weight="900" fill="#64748b">→</text>
  <rect x="340" y="15" width="165" height="82" rx="10" fill="#dbeafe" stroke="#2563eb"/><text x="422" y="45" text-anchor="middle" font-size="14" font-weight="800" fill="#1e3a8a">3NF</text><text x="422" y="68" text-anchor="middle" font-size="11" fill="#1d4ed8">消除【非主属性】</text><text x="422" y="84" text-anchor="middle" font-size="11" fill="#1d4ed8">对码的【传递依赖】</text>
  <text x="516" y="60" font-size="18" font-weight="900" fill="#64748b">→</text>
  <rect x="535" y="15" width="192" height="82" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/><text x="631" y="45" text-anchor="middle" font-size="14" font-weight="800" fill="#14532d">BCNF</text><text x="631" y="68" text-anchor="middle" font-size="11" fill="#166534">每条非平凡依赖的左部</text><text x="631" y="84" text-anchor="middle" font-size="11" fill="#166534">都必须包含候选码(超码)</text>
</svg>`;

const SVG_NF_DECISION = `
<svg viewBox="0 0 780 330" width="760" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="nf-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Step 1 -->
  <rect x="190" y="10" width="400" height="48" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
  <text x="390" y="31" text-anchor="middle" font-size="13" font-weight="800" fill="#4c1d95">第 1 步：用 L/R/LR/N 找出【全部候选码】</text>
  <text x="390" y="49" text-anchor="middle" font-size="11.5" fill="#5b21b6">列出【主属性】（在任一候选码中）与【非主属性】（不在任何候选码中）</text>
  <line x1="390" y1="58" x2="390" y2="82" stroke="#475569" stroke-width="1.8" marker-end="url(#nf-arr)"/>

  <!-- Step 2: Check 2NF -->
  <rect x="150" y="84" width="480" height="50" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <text x="390" y="105" text-anchor="middle" font-size="13" font-weight="800" fill="#78350f">第 2 关（查 2NF）：有【非主属性】只靠候选码一部分就能推出吗？</text>
  <text x="390" y="123" text-anchor="middle" font-size="11.5" fill="#92400e">（速判：无非主属性 或 所有候选码都是单属性 ⇒ 必无部分依赖，直接过！）</text>
  <line x1="630" y1="109" x2="672" y2="109" stroke="#dc2626" stroke-width="1.8" marker-end="url(#nf-arr)"/>
  <text x="650" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">有</text>
  <rect x="676" y="89" width="92" height="40" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
  <text x="722" y="114" text-anchor="middle" font-size="13.5" font-weight="900" fill="#991b1b">止步 1NF</text>
  <line x1="390" y1="134" x2="390" y2="160" stroke="#16a34a" stroke-width="1.8" marker-end="url(#nf-arr)"/>
  <text x="418" y="151" font-size="11" font-weight="800" fill="#16a34a">没有 → 通过 2NF</text>

  <!-- Step 3: Check 3NF -->
  <rect x="150" y="162" width="480" height="50" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="390" y="183" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a">第 3 关（查 3NF）：有非平凡依赖 X→A，左部 X 不是超码 且 右部 A 是非主属性吗？</text>
  <text x="390" y="201" text-anchor="middle" font-size="11.5" fill="#1d4ed8">（人话：有没有非主属性通过“非码中间商”间接推出？无非主属性直接过！）</text>
  <line x1="630" y1="187" x2="672" y2="187" stroke="#d97706" stroke-width="1.8" marker-end="url(#nf-arr)"/>
  <text x="650" y="180" text-anchor="middle" font-size="11" font-weight="800" fill="#d97706">有</text>
  <rect x="676" y="167" width="92" height="40" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <text x="722" y="192" text-anchor="middle" font-size="13.5" font-weight="900" fill="#92400e">止步 2NF</text>
  <line x1="390" y1="212" x2="390" y2="238" stroke="#16a34a" stroke-width="1.8" marker-end="url(#nf-arr)"/>
  <text x="418" y="229" font-size="11" font-weight="800" fill="#16a34a">没有 → 通过 3NF</text>

  <!-- Step 4: Check BCNF -->
  <rect x="150" y="240" width="480" height="50" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
  <text x="390" y="261" text-anchor="middle" font-size="13" font-weight="800" fill="#14532d">第 4 关（查 BCNF）：存在非平凡依赖 X→A，左部 X 不是超码（不含任一候选码）吗？</text>
  <text x="390" y="279" text-anchor="middle" font-size="11.5" fill="#166534">（人话：哪怕 A 是主属性，左部 X 也必须是超码！一条不过就掉回 3NF！）</text>
  <line x1="630" y1="265" x2="672" y2="265" stroke="#2563eb" stroke-width="1.8" marker-end="url(#nf-arr)"/>
  <text x="650" y="258" text-anchor="middle" font-size="11" font-weight="800" fill="#2563eb">有</text>
  <rect x="676" y="245" width="92" height="40" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
  <text x="722" y="270" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1e3a8a">止步 3NF</text>

  <line x1="150" y1="265" x2="108" y2="265" stroke="#16a34a" stroke-width="2" marker-end="url(#nf-arr)"/>
  <text x="129" y="258" text-anchor="middle" font-size="11" font-weight="800" fill="#16a34a">没有</text>
  <rect x="12" y="245" width="92" height="40" rx="8" fill="#16a34a" stroke="#15803d" stroke-width="2"/>
  <text x="58" y="270" text-anchor="middle" font-size="14" font-weight="900" fill="#ffffff">🏆 BCNF</text>

  <text x="390" y="318" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">★ 黄金铁律：所有关口必须【先找全候选码】！漏掉一个候选码就会把主属性错当非主属性，导致整题判错！</text>
</svg>`;

// ========== CHAPTERS DATA (ALL 7 CHAPTERS + HADOOP) ==========
const CHAPTERS = [
  {
    id: "ch1", short: "第1章 概述", title: "第一章：数据库系统概述（课程简介 ＋ 线下第 2 课）",
    keywords: "信息 数据 载体 内涵 人工 文件 数据库 整体结构化 数据独立性 DBS DB DBMS DBA 数据模型 三要素 CDM LDM PDM 层次 有向树 网状 有向图 关系 规则二维表 三级模式 两级映像 外模式 模式 内模式 逻辑独立性 物理独立性 数据仓库",
    body: `
      <div class="analogy-box"><strong>💡 零基础一分钟入门：</strong>把<strong>数据库系统 (DBS)</strong> 想象成一座<strong>大学图书馆</strong>！<br/>
      • 书库里整齐摆放的海量图书 ＝ <strong>数据库 (DB)</strong>；<br/>
      • 负责借书、还书、编目录、防偷盗的核心管理系统软件 ＝ <strong>数据库管理系统 (DBMS，核心！)</strong>；<br/>
      • 负责维护馆藏和系统的馆长/运维人员 ＝ <strong>数据库管理员 (DBA)</strong>；<br/>
      • 读者通过不同窗口（手机 App / 借书机）查书 ＝ <strong>外模式（用户视图）</strong>。</div>

      <div class="card">
        <div class="card-title">1. 信息、数据与数据管理三阶段</div>
        <ul>
          <li><strong>信息 vs 数据</strong>：<strong>数据是信息的载体，信息是数据的内涵</strong>；数据与其<strong>语义</strong>密不可分（同一串数字换个表头意思完全不同）。</li>
          <li><strong>数据管理发展三阶段</strong>（时间顺序）：<strong>人工管理阶段 → 文件管理阶段 → 数据库管理阶段</strong>。
            <ul>
              <li>三阶段<strong>最根本的区别</strong>：<strong>数据独立性</strong>。</li>
              <li>数据库阶段与文件系统<strong>最本质的区别</strong>：<strong>数据的整体结构化</strong>。</li>
            </ul>
          </li>
          <li><strong>DBS 广义组成</strong>：<code>硬件 + OS + DB + DBMS + 应用系统/开发工具 + 用户（含DBA）</code>；其中 <strong>DBMS 位于用户与 OS 之间（DBMS 调用 OS）</strong>，是整个系统的核心。</li>
          <li><strong>DBMS 五大功能</strong>：① 数据定义(DDL/DD)；② 数据操作(DML，分<strong>查询和更新</strong>两大类)；③ 运行管理(安全/完整/并发/恢复)；④ 组织存储维护(重组重构/监控)；⑤ 通信与数据转换。</li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">2. 数据模型三要素 &amp; 三种经典逻辑模型（必考！）</div>
        <ul>
          <li><strong>数据模型三要素（填空写全称！）</strong>：<strong>数据结构</strong>（静态，最重要）、<strong>数据操作</strong>（动态）、<strong>数据的完整性约束</strong>。</li>
          <li><strong>三层抽象链</strong>：现实世界 → <strong>第一层：概念模型 (CDM，如 E-R 图，与 DBMS 无关)</strong> → <strong>第二层：逻辑模型 (LDM，面向具体 DBMS)</strong> → <strong>第三层：物理模型 (PDM，面向存储介质)</strong> → 数据库。</li>
          <li><strong>三种经典 LDM 对比（4字核心区别：<code>数据结构</code>）</strong>：
            <table class="nice-table">
              <thead><tr><th>逻辑模型</th><th>精确数据结构（期末填空必背！）</th><th>典型代表</th><th>核心特点</th></tr></thead>
              <tbody>
                <tr><td><b>层次模型</b></td><td><code>有向树</code></td><td>IMS</td><td>父子 1:n，表示 m:n 麻烦</td></tr>
                <tr><td><b>网状模型</b></td><td><code>有向图</code></td><td>DBTG</td><td>支持 m:n，结构复杂独立性差</td></tr>
                <tr><td><b>关系模型</b></td><td><code>规则二维表</code></td><td>MySQL / Oracle</td><td>有严格数学基础，存取路径透明，独立性强</td></tr>
              </tbody>
            </table>
          </li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">3. 三级模式 ＋ 两级映像（为什么采用它？→ 数据独立性！）</div>
        <div class="svg-box">${SVG_THREE_SCHEMA}</div>
        <div class="tip-box"><strong>零基础秒记口诀：</strong><br/>
        • 数量：<strong>外多、模一、内一</strong>（外模式可有多个，模式与内模式各只有 1 个）。<br/>
        • 独立性：改表结构（模式）不动程序 → 靠<strong>外模式/模式映像</strong>（<strong>逻辑独立性</strong>）；改硬盘存储（内模式）不动程序 → 靠<strong>模式/内模式映像</strong>（<strong>物理独立性</strong>）。<br/>
        • 易错题（作业3-1 Q22）：用户使用 DML 语句，实际操作的是<strong>外模式的外部记录</strong>！</div>
        <details class="fold">
          <summary>📌 展开：必背 11 个专有名词中英文全称（作业 1-2 原题）</summary>
          <table class="nice-table">
            <thead><tr><th>缩写</th><th>英文全称</th><th>中文名称</th></tr></thead>
            <tbody>
              <tr><td>DB / DBS</td><td>DataBase / DataBase System</td><td>数据库 / 数据库系统</td></tr>
              <tr><td>DBMS / DBA</td><td>DataBase Management System / DataBase Administrator</td><td>数据库管理系统 / 数据库管理员</td></tr>
              <tr><td>DDL / DML / DQL / DCL</td><td>Definition / Manipulation / Query / Control Language</td><td>数据定义 / 操纵 / 查询 / 控制语言</td></tr>
              <tr><td>CDM / LDM / PDM</td><td>Conceptual / Logical / Physical Data Model</td><td>概念 / 逻辑 / 物理数据模型</td></tr>
            </tbody>
          </table>
        </details>
      </div>`
  },
  {
    id: "ch2", short: "第2章 关系代数", title: "第二章：关系数据库与关系代数（线下第 3 课 ＋ 第 4 课前半）",
    keywords: "域 基数 笛卡尔积 元组 分量 关系 度 目 6大性质 关系模式 超码 候选码 主码 外码 参照关系 被参照关系 实体完整性 参照完整性 用户自定义完整性 关系代数 5种基本运算 并 交 差 选择 投影 连接 自然连接 除 像集 作业2-2",
    body: `
      <div class="analogy-box"><strong>💡 零基础一分钟搞懂核心名词：</strong><br/>
      • <strong>域</strong>＝某一列允许填的“备选池”（比如性别池只有{男,女}，基数=2）；<br/>
      • <strong>笛卡尔积 (×)</strong>＝像点外卖配套餐，把两个集合/表的每一行两两“强行全配对”（<strong>行相乘、列相加</strong>！10行3列 × 15行2列 ＝ <strong>150行5列</strong>）；<br/>
      • <strong>关系</strong>＝从笛卡尔积里挑出有意义的那些行（即规则二维表）；<strong>关系模式</strong>＝表的“空架子/表头”，<strong>关系</strong>＝表里当前填的“具体数据”。</div>

      <div class="card">
        <div class="card-title">1. 关系的 6 大性质、码与三类完整性约束</div>
        <ul>
          <li><strong>6 大性质</strong>：① <strong>不允许完全相同的元组</strong>；② 行序任意；③ 理论无列序；④ 列是同质的（同列同域）；⑤ 不同列可出自同一域但属性名唯一；⑥ <strong>属性值不可再分（原子性，1NF前提）</strong>。</li>
          <li><strong>码的包含链</strong>：<code>主码 ⊆ 候选码 ⊆ 超码 ⊆ 码</code>。
            <ul>
              <li><strong>候选码</strong>：能唯一标识元组的<strong>最小</strong>属性集（一个关系可有多个候选码，只能选 1 个当主码）。</li>
              <li><strong>外码</strong>：表 R 的列 F 参照表 S 的主码 → <strong>R 叫参照关系，S 叫被参照关系</strong>（别说反！）。</li>
            </ul>
          </li>
          <li><strong>三类完整性约束（注意：不含“域完整性”！）</strong>：
            <ol>
              <li><strong>实体完整性（必须有）</strong>：主码值<strong>非空且唯一</strong>；</li>
              <li><strong>参照完整性（应该有）</strong>：外码值<strong>要么为空，要么等于被参照关系 S 的某主码值</strong>；</li>
              <li><strong>用户自定义完整性（可以有）</strong>：按业务语义定义规则（如成绩 0–100）。</li>
            </ol>
          </li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">2. 关系代数 8 大运算速通表（5 种基本运算必背！）</div>
        <div class="pitfall-box"><strong>⚠️ 考场高频辨析：</strong><br/>
        • 关系代数以<strong>集合运算</strong>为基础（关系演算以谓词演算为基础）。<br/>
        • <strong>5 种基本运算</strong>：<strong>并(∪)、差(-)、广义笛卡尔积(×)、选择(σ)、投影(Π)</strong>——<strong>是差不是交！</strong>（因为 <code>R ∩ S = R - (R - S)</code>）。<br/>
        • 传统集合运算（并、交、差）要求两表<strong>相容</strong>（目相同且对应属性同域）；专门关系运算只有<strong>选择、投影、连接、除</strong>（不含笛卡尔积！）。</div>
        <table class="nice-table">
          <thead><tr><th>运算</th><th>符号</th><th>大白话理解</th><th>关键细节</th></tr></thead>
          <tbody>
            <tr><td>选择</td><td><code>σ_条件(R)</code></td><td>横向挑出满足条件的行</td><td>对应 SQL 的 <code>WHERE</code>；优化原则：<b>选择尽可能先做</b></td></tr>
            <tr><td>投影</td><td><code>Π_列(R)</code></td><td>纵向切出指定列</td><td>对应 SQL 的 <code>SELECT</code>；<b>结果必须去重</b>（可能减少行数）</td></tr>
            <tr><td>θ 连接</td><td><code>R ⋈_θ S</code></td><td>先笛卡尔积再按条件挑行</td><td><code>σ_θ(R × S)</code>；不消除重复列</td></tr>
            <tr><td>自然连接</td><td><code>R ⋈ S</code></td><td>所有同名列相等才拼，并合并同名列</td><td><b>消除重复属性列</b>；若无公共属性则退化为笛卡尔积（不为空！）</td></tr>
            <tr><td>除运算</td><td><code>R(X,Y) ÷ S(Y,Z)</code></td><td>查“拿了全勤奖 / 包含全部”的对象</td><td><b>30秒像集法</b>：找 S 中全部 Y 值，看 R 里哪个 X 集齐了所有 Y！</td></tr>
          </tbody>
        </table>
        <div class="pitfall-box"><strong>🚫 写关系代数最易踩的 2 个错（零基础反例秒懂！）：</strong><br/>
        1. 查“<strong>不学</strong>1号课的学生”<strong>严禁写</strong> <code>σ_{课号≠'1'}</code>！<br/>
        &nbsp;&nbsp;&nbsp;<strong>举个 2 行反例秒懂：</strong>假设张三同时选了 <code>(张三, 1号课)</code> 和 <code>(张三, 2号课)</code>。如果你用 <code>课号≠'1'</code>，系统只会删掉第一行，把 <code>(张三, 2号课)</code> 留了下来——结果张三这个明明学了 1 号课的人被误报成“没学 1 号课”！<strong>唯一正解是用差运算</strong>：所有学生 − 学过 1 号课的学生 ＝ <code>Π_姓名(ST) - Π_姓名(σ_{课号='1'}(SC ⋈ ST))</code>。<br/>
        2. 投影在前把后面要筛的列砍掉了（如 <code>σ_{系='IS'}(Π_{学号,姓名}(ST))</code>）是错的，必须<strong>先选择、后投影</strong>！</div>
        <details class="fold">
          <summary>🎯 零基础手把手：30 秒彻底学会最难的「除运算 (÷)」（配实表演算）</summary>
          <p><strong>大白话记忆：</strong>除法 <code>R(X, Y) ÷ S(Y)</code> 就是查“<strong>谁集齐了 S 表里的全部卡（全勤奖）</strong>”！只需 3 步：</p>
          <ol>
            <li><strong>先看除数 S 的公共列 Y 有哪些值</strong>：例如 <code>S</code> 里有 <code>{C1, C2}</code> 两门必修课。</li>
            <li><strong>把被除数 R 按 X 分组，写出每个 X 的“像集”（也就是它拥有哪些 Y）</strong>：
              <div class="mini-rel-wrap">
                <div class="mini-rel-box"><div class="mini-rel-cap">选课表 R(学号, 课号)</div><table class="mini-rel"><thead><tr><th>学号</th><th>课号</th></tr></thead><tbody><tr><td>S1</td><td>C1</td></tr><tr><td>S1</td><td>C2</td></tr><tr><td>S1</td><td>C3</td></tr><tr><td>S2</td><td>C1</td></tr><tr><td>S3</td><td>C1</td></tr><tr><td>S3</td><td>C2</td></tr></tbody></table></div>
                <div class="mini-rel-box"><div class="mini-rel-cap">必修课表 S(课号)</div><table class="mini-rel"><thead><tr><th>课号</th></tr></thead><tbody><tr><td>C1</td></tr><tr><td>C2</td></tr></tbody></table></div>
              </div>
              • <code>S1</code> 的像集 = <code>{C1, C2, C3}</code>（包含了 S 的 <code>{C1, C2}</code> ✅ 保留！）<br/>
              • <code>S2</code> 的像集 = <code>{C1}</code>（缺了 C2 ❌ 淘汰！）<br/>
              • <code>S3</code> 的像集 = <code>{C1, C2}</code>（包含了 S 的 <code>{C1, C2}</code> ✅ 保留！）
            </li>
            <li><strong>结果只留 X 列</strong>：<code>R ÷ S = { S1, S3 }</code>！（注意：结果里<strong>不再出现</strong>公共列 Y，且有多余的 C3 不影响入选！）</li>
          </ol>
        </details>
        <details class="fold">
          <summary>📝 展开：线下第 3 课 P37 除法校验 ＋ 作业 2-2 全部 16 道大题标准解答</summary>
          <p><strong>【线下第3课 P37】</strong> <code>R(班级, 活动) ÷ S(活动, 类型, 限额)</code>：<code>Π_活动(S) = {A1, A2, A3}</code>，集齐全部 3 项的班级是 <strong><code>{C1, C4}</code></strong>（两者都参加了 A1、A2、A3）。</p>
          <p><strong>【作业2-2 Q2 计算结果】</strong>（R 6行4列，S 3行3列）：</p>
          <ul>
            <li>(1) <code>Π3,4(R) ∪ Π1,2(S)</code> = {(C1,D1),(C2,D2),(C3,D3)}</li>
            <li>(2) <code>Π3,4(R) ∩ Π1,2(S)</code> = {(C1,D1),(C2,D2)}</li>
            <li>(3) <code>Π3,4(R) - Π1,2(S)</code> = {(C3,D3)}</li>
            <li>(4) <code>σ_{A='A2'}(R)</code> = {(A2,B2,C1,D1),(A2,B2,C2,D2)}</li>
            <li>(5) <code>R ⋈_{R.C≠S.C} S</code> = 共 <strong>11 行 7 列</strong>（C1配2行×3 + C2配1行×2 + C3配3行×1 = 11行）</li>
            <li>(6) <code>R ⋈ S</code> = 共 <strong>7 行 5 列</strong>（按 C,D 相等自然连接并去重 C,D 列）</li>
            <li>(7) <code>R ÷ S</code> = <strong>{(A1,B1), (A2,B2)}</strong>（因为 (A3,B3) 缺了 (C2,D2)）</li>
            <li>(8) <code>(Π1,2(R) × Π1,2(S)) - R</code> = <strong>{(A3,B3,C2,D2)}</strong></li>
          </ul>
          <p><strong>【作业2-2 Q3 关系代数查询 8 题】</strong>（学生、成绩、课程）：</p>
          <ol>
            <li>王丽所授课程：<code>Π_{课程号,课程名}(σ_{教师姓名='王丽'}(课程))</code></li>
            <li>年龄&gt;21女同学：<code>Π_{学号,姓名}(σ_{性别='女' ∧ 年龄&gt;21}(学生))</code></li>
            <li>20170101所学课名与教师：<code>Π_{课程名,教师姓名}(σ_{学号='20170101'}(成绩) ⋈ 课程)</code></li>
            <li>至少选王丽一门课的男同学：<code>Π_{姓名}(σ_{性别='男'}(学生) ⋈ 成绩 ⋈ σ_{教师姓名='王丽'}(课程))</code></li>
            <li>李静<strong>不学</strong>课程的课号（差）：<code>Π_{课程号}(课程) - Π_{课程号}(σ_{姓名='李静'}(学生) ⋈ 成绩)</code></li>
            <li><strong>至少选两门课</strong>的学生学号（自连接）：<code>Π_{SC1.学号}(σ_{SC1.学号=SC2.学号 ∧ SC1.课程号≠SC2.课程号}(SC1 × SC2))</code></li>
            <li><strong>全部学生都选修</strong>的课程（除）：<code>(Π_{课程号,学号}(成绩) ÷ Π_{学号}(学生)) ⋈ Π_{课程号,课程名}(课程)</code></li>
            <li>选修包含<strong>王丽所授全部课程</strong>的学号（除）：<code>Π_{学号,课程号}(成绩) ÷ Π_{课程号}(σ_{教师姓名='王丽'}(课程))</code></li>
          </ol>
        </details>
      </div>`
  },
  {
    id: "ch3", short: "第3章 SQL语言", title: "第三章：SQL 语言全攻略（30 分主观大题核心！线下第 4/5/6 课）",
    keywords: "SQL 结构化查询语言 DDL DQL DML DCL CREATE ALTER DROP SELECT INSERT UPDATE DELETE GRANT REVOKE WHERE HAVING GROUP BY ORDER BY LIMIT DISTINCT LIKE BETWEEN IN IS NULL COUNT AVG SUM MAX MIN JOIN LEFT RIGHT FULL EXISTS 相关子查询",
    body: `
      <div class="analogy-box"><strong>💡 零基础一分钟记住 SQL 的本质：</strong>SQL（<strong>结构化查询语言</strong>）就像用极简英文跟数据库“下指令”。全书必会的基本命令只有 <strong>9 个动词</strong>，分成 4 大家族：<br/>
      • <strong>DDL 建改删架子（定义）</strong>：<code>CREATE</code>、<code>ALTER</code>、<code>DROP</code><br/>
      • <strong>DQL 查数据（查询）</strong>：<code>SELECT</code><br/>
      • <strong>DML 增改删内容（操纵）</strong>：<code>INSERT</code>、<code>UPDATE</code>、<code>DELETE</code><br/>
      • <strong>DCL 管权限（控制）</strong>：<code>GRANT</code>、<code>REVOKE</code></div>

      <div class="card">
        <div class="card-title">1. SELECT 查询黄金书写顺序（背熟这一行，30 分拿一半！）</div>
        <pre class="code-block"><code>SELECT [DISTINCT] 列名或聚合函数(COUNT/SUM/AVG/MAX/MIN)
FROM   主表
[LEFT/INNER JOIN 副表 ON 连接条件]
[WHERE  行级筛选条件]          -- ① 一行就能定；严禁写聚合函数和 = NULL！
[GROUP BY 分组列]              -- ② 按列把相同值归成一组
[HAVING 分组后统计筛选条件]     -- ③ 多行聚合后才能定（如 HAVING COUNT(*) >= 5）
[ORDER BY 列1 ASC/DESC, 列2 DESC] -- ④ 多级排序各列独立！缺省为升序 ASC
[LIMIT 偏移, 行数];            -- ⑤ 取前 N 行（如 LIMIT 5 或 LIMIT 0, 5）</code></pre>
        <table class="nice-table">
          <thead><tr><th>高频对比点</th><th>正确写法 / 结论</th><th>最容易踩的坑</th></tr></thead>
          <tbody>
            <tr><td><b>空值判断</b></td><td><code>IS NULL</code> / <code>IS NOT NULL</code></td><td>❌ 写 <code>= NULL</code> 必错！</td></tr>
            <tr><td><b>模糊匹配</b></td><td><code>LIKE '张%'</code>（%任意多含空，_恰好1字符）</td><td>❌ 用 <code>*</code> 或 <code>?</code> 必错！</td></tr>
            <tr><td><b>COUNT 差异</b></td><td><code>COUNT(*)</code> 算所有行；<code>COUNT(列)</code> <b>忽略 NULL</b></td><td>❌ 以为 COUNT(score) 也算空值</td></tr>
            <tr><td><b>多级排序</b></td><td><code>ORDER BY 工资, 生日 DESC</code> = 工资<b>升序</b>、生日降序</td><td>❌ 以为两列都降序</td></tr>
            <tr><td><b>WHERE vs HAVING</b></td><td>先 WHERE 筛源行，再 GROUP BY，再 HAVING 筛分组（可同时用！）</td><td>❌ 以为用了 HAVING 就不能用 WHERE</td></tr>
            <tr><td><b>NOT IN 等价</b></td><td><code>NOT IN</code> 等价于 <code>&lt;&gt; ALL</code>；<code>IN</code> 等价于 <code>= ANY</code></td><td>❌ 错选 <code>&lt;&gt; ANY</code></td></tr>
            <tr><td><b>相关子查询</b></td><td>子查询引用父表列，执行次数由<b>父查询表元组数</b>决定；<code>EXISTS</code> 测是否非空</td><td>❌ 以为跟子查询表行数相等</td></tr>
          </tbody>
        </table>
        <details class="fold">
          <summary>🎯 零基础必看：SQL 内部真实执行顺序 &amp; 相关子查询/EXISTS 逐行模拟</summary>
          <p><strong>1. 为什么 WHERE 里不能写 COUNT/AVG，而 HAVING 可以？看真实执行顺序：</strong></p>
          <div class="tip-box"><code>① FROM / JOIN</code>（先找表并拼表） → <code>② WHERE</code>（趁还没分组，先把不合条件的单行踢掉） → <code>③ GROUP BY</code>（按某列分堆） → <code>④ 聚合计算 &amp; HAVING</code>（算完每堆的 COUNT/AVG，再踢掉不合条件的堆） → <code>⑤ SELECT</code>（挑要显示的列/起别名） → <code>⑥ ORDER BY</code>（排序） → <code>⑦ LIMIT</code>（截前几行）。<br/>
          💡 <strong>一秒想通：</strong>执行到 <code>② WHERE</code> 时还没分组算总数，所以 WHERE 里绝对不能写 <code>COUNT(*)>5</code>；而 <code>HAVING</code> 在分组之后执行，专门筛统计值！</div>
          <p><strong>2. 最怕的「相关子查询 &amp; EXISTS」怎么读懂？（想象成 C 语言的嵌套 for 循环！）</strong></p>
          <pre class="code-block"><code>-- 查“工资高于本部门平均工资”的员工
SELECT e1.姓名, e1.工资 FROM 员工 e1
WHERE e1.工资 > (SELECT AVG(e2.工资) FROM 员工 e2 WHERE e2.部门号 = e1.部门号);</code></pre>
          <p><strong>逐行模拟：</strong>外层循环先拎出第 1 名员工 <code>e1 = (张三, 研发部, 9000)</code> → 把 <code>e1.部门号='研发部'</code> 塞进括号里算出研发部平均工资（比如 8000）→ 判断 <code>9000 &gt; 8000</code> 为真，保留张三！接着拎出第 2 名员工重跑一次内层……所以<strong>相关子查询的执行次数 ＝ 外层（父查询）表的行数</strong>！<br/>
          而 <code>EXISTS (子查询)</code> 更简单：只问括号里“<strong>能不能查出至少 1 行</strong>”——能查出就返回真（保留外层当前行），查不出（空集合）就返回假！</p>
        </details>
      </div>

      <div class="card">
        <div class="card-title">2. DDL 建改删表 ＋ DML 增删改核心模板</div>
        <pre class="code-block"><code>-- 建表 & 改表 & 删表
CREATE TABLE 读者 (
  借书证号 VARCHAR(20) PRIMARY KEY,
  姓名 VARCHAR(20) NOT NULL,
  性别 CHAR(2) DEFAULT '男',
  身份证号 CHAR(18) UNIQUE,
  班号 CHAR(6),
  FOREIGN KEY (班号) REFERENCES 班级(班号)
);
ALTER TABLE Teacher ADD 工龄 INT;
ALTER TABLE Teacher MODIFY COLUMN 职称 CHAR(8);
ALTER TABLE Teacher DROP COLUMN 职称;
DROP TABLE Teacher;   -- 结构+数据+约束+索引全删！

-- 增删改（UPDATE/DELETE 不写 WHERE 会改/删全表数据！）
INSERT INTO S VALUES ('98004','陈宇','女',19,'IS');
INSERT INTO S(学号,姓名) VALUES ('98005','邓红');
UPDATE S_BZ SET 补助=补助+50 WHERE 学号 IN (SELECT 学号 FROM S WHERE 籍贯='成都');
DELETE FROM 借阅 WHERE 归还时间 IS NOT NULL;
DELETE 借阅 FROM 借阅 JOIN 上架图书 ON 借阅.图书内部编码=上架图书.内部编码 WHERE 借阅状态='已下架';</code></pre>
        <div class="tip-box">👉 想马上动手练 <strong><code>作业3-2</code> 图书管理全部 25 题 ＋ 其余 5 大系统 30 题</strong>？<button class="btn small primary" onclick="goView('sql')" style="margin-left:8px;">直达 SQL 实战训练营 →</button></div>
      </div>`
  },
  {
    id: "ch4", short: "第4章 辅助对象", title: "第四章：数据库中的辅助对象（第 7 课 ＋ 4.0 学习要点）",
    keywords: "索引 INDEX B-Tree 聚集索引 非聚集索引 最左前缀 视图 VIEW 虚表 WITH CHECK OPTION 逻辑独立性 存储过程 PROCEDURE 触发器 TRIGGER BEFORE AFTER NEW OLD 游标 CURSOR",
    body: `
      <div class="analogy-box"><strong>💡 零基础一分钟记住 5 个辅助对象（全考概念，SQL 只考建删索引和视图！）：</strong><br/>
      • <strong>索引 (INDEX)</strong> ＝ 书前面的<strong>目录</strong>（有序查得快，但目录太多每次增删页都要重印目录，会拖慢增删改！）；<br/>
      • <strong>视图 (VIEW)</strong> ＝ 给基本表戴的一副<strong>滤镜/窗口</strong>（只存一条 <code>SELECT</code> 定义，<strong>不存真实数据</strong>，看它改它本质都在动原表）；<br/>
      • <strong>存储过程 (PROCEDURE)</strong> ＝ 存在数据库服务器里、预先编译好的 <strong>C 语言函数</strong>（用 <code>CALL</code> 调用）；<br/>
      • <strong>触发器 (TRIGGER)</strong> ＝ 装在表上的<strong>红外报警器</strong>（无参数，只要发生 <code>INSERT / UPDATE / DELETE</code> 就自动触发）；<br/>
      • <strong>游标 (CURSOR)</strong> ＝ 逐行扫结果集的<strong>手指指针</strong>（必须放在存储过程/触发器里，四步：声明→打开→提取→关闭）。</div>

      <div class="card">
        <div class="card-title">1. 索引与视图必考命令 ＋ 原则</div>
        <pre class="code-block"><code>-- 必考仅这 4 条！（SHOW INDEX / DESCRIBE 等非标准 SQL 一律不考）
CREATE INDEX idxXM ON Teacher(姓名 DESC);
DROP INDEX idxXM ON Teacher;

CREATE VIEW ST_M AS SELECT 姓名, 性别 FROM ST WHERE 性别 = '男' [WITH CHECK OPTION];
DROP VIEW ST_M;</code></pre>
        <ul>
          <li><strong>索引 6 原则</strong>：高频查/排/分组/连接列建；小表不建；取值重复率高（如性别）<strong>不建</strong>；过多降低增删改效率；按位置分<strong>聚集索引 / 非聚集索引</strong>；<strong>多列索引遵循最左前缀原则</strong>（条件用了第一个字段才生效！）。</li>
          <li><strong>视图 4 作用</strong>：① 简化操作（屏蔽复杂查询）；② 多角度观察同一数据；③ 结合授权提供安全保护；④ 重组数据提高<strong>逻辑独立性</strong>。</li>
          <li><strong>视图更新限制</strong>：含 <code>GROUP BY</code>、聚合函数、<code>DISTINCT</code> 的视图<strong>不可更新</strong>；<code>WITH CHECK OPTION</code> 保证更新后仍满足视图的 <code>WHERE</code> 条件。</li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">2. 触发器 BEFORE / AFTER 与 NEW / OLD（错题重灾区！）</div>
        <div class="svg-box">${SVG_TRIGGER_FLOW}</div>
        <table class="nice-table">
          <thead><tr><th>DML 触发事件（不含 SELECT！）</th><th>OLD（被删旧记录·永远只读）</th><th>NEW（新插记录·BEFORE可改，AFTER不可改）</th></tr></thead>
          <tbody>
            <tr><td><code>INSERT</code></td><td>❌ 非法</td><td>✅ <b>只有 NEW 合法</b></td></tr>
            <tr><td><code>DELETE</code></td><td>✅ <b>只有 OLD 合法</b></td><td>❌ 非法</td></tr>
            <tr><td><code>UPDATE</code></td><td>✅ 合法</td><td>✅ 合法（两者均可用）</td></tr>
          </tbody>
        </table>
        <details class="fold">
          <summary>🎯 零基础必看：SQL 内部真实执行顺序 &amp; 相关子查询/EXISTS 逐行模拟</summary>
          <p><strong>1. 为什么 WHERE 里不能写 COUNT/AVG，而 HAVING 可以？看真实执行顺序：</strong></p>
          <div class="tip-box"><code>① FROM / JOIN</code>（先找表并拼表） → <code>② WHERE</code>（趁还没分组，先把不合条件的单行踢掉） → <code>③ GROUP BY</code>（按某列分堆） → <code>④ 聚合计算 &amp; HAVING</code>（算完每堆的 COUNT/AVG，再踢掉不合条件的堆） → <code>⑤ SELECT</code>（挑要显示的列/起别名） → <code>⑥ ORDER BY</code>（排序） → <code>⑦ LIMIT</code>（截前几行）。<br/>
          💡 <strong>一秒想通：</strong>执行到 <code>② WHERE</code> 时还没分组算总数，所以 WHERE 里绝对不能写 <code>COUNT(*)>5</code>；而 <code>HAVING</code> 在分组之后执行，专门筛统计值！</div>
          <p><strong>2. 最怕的「相关子查询 &amp; EXISTS」怎么读懂？（想象成 C 语言的嵌套 for 循环！）</strong></p>
          <pre class="code-block"><code>-- 查“工资高于本部门平均工资”的员工
SELECT e1.姓名, e1.工资 FROM 员工 e1
WHERE e1.工资 > (SELECT AVG(e2.工资) FROM 员工 e2 WHERE e2.部门号 = e1.部门号);</code></pre>
          <p><strong>逐行模拟：</strong>外层循环先拎出第 1 名员工 <code>e1 = (张三, 研发部, 9000)</code> → 把 <code>e1.部门号='研发部'</code> 塞进括号里算出研发部平均工资（比如 8000）→ 判断 <code>9000 &gt; 8000</code> 为真，保留张三！接着拎出第 2 名员工重跑一次内层……所以<strong>相关子查询的执行次数 ＝ 外层（父查询）表的行数</strong>！<br/>
          而 <code>EXISTS (子查询)</code> 更简单：只问括号里“<strong>能不能查出至少 1 行</strong>”——能查出就返回真（保留外层当前行），查不出（空集合）就返回假！</p>
        </details>
      </div>`
  },
  {
    id: "ch5", short: "第5章 规范化与1NF–BCNF", title: "第五章：关系规范化理论（零基础保姆级吃透 1NF → 2NF → 3NF → BCNF）",
    keywords: "冗余 插入异常 删除异常 更新异常 函数依赖 多值依赖 连接依赖 决定因子 依赖因子 平凡 完全 部分 传递 Armstrong 自反 增广 传递 合并 分解 伪传递 复合 属性集闭包 最小函数依赖集 Fmin 候选码 主属性 非主属性 超码 L R LR N 1NF 2NF 3NF BCNF 模式分解 无损连接 追赶法 Chase 保持函数依赖 作业5-2",
    body: `
      <div class="analogy-box"><strong>💡 零基础一分钟明白：为什么要学“范式（1NF–BCNF）”？</strong><br/>
      想象你是一个完全没学过数据库的新手，随手建了一张 Excel「教务超级大表」，把<strong>学生、课号、成绩、学院、院长</strong>全塞在一张表里。用不了三天就会原地爆炸——出现<strong>四大灾难</strong>：<br/>
      ① <strong>数据冗余</strong>：计算机学院有 500 名学生，院长“王教授”的名字就得重复存 500 遍；<br/>
      ② <strong>插入异常</strong>：学校刚成立“人工智能学院”，还没招到学生，因为学号（主码）不能为空，学院信息根本<strong>插不进去</strong>；<br/>
      ③ <strong>删除异常</strong>：某冷门专业最后 1 名学生退学了，删掉这行后，该专业和院长信息也<strong>连带人间蒸发</strong>；<br/>
      ④ <strong>更新异常</strong>：院长换人了，你得把 500 行全改一遍，漏改一行数据库就自相矛盾！<br/>
      👉 <strong>范式（1NF → 2NF → 3NF → BCNF）就是一套越来越严格的“体检标准”：把一张有毛病的大烂表，科学拆成几张干净的小表！</strong></div>

      <div class="card">
        <div class="card-title">0. 零基础前哨站：先用人话秒懂 6 个核心术语（看不懂术语后面全白学！）</div>
        <table class="nice-table">
          <thead><tr><th>术语</th><th>符号 / 定义</th><th>零基础人话翻译 &amp; 例子</th></tr></thead>
          <tbody>
            <tr><td><b>函数依赖</b></td><td><code>X → Y</code><br/>（X 决定因子，Y 依赖因子）</td><td><b>“只要我知道 X，就能唯一锁死 Y！”</b><br/>例：<code>学号 → 姓名</code>（知道学号就能唯一确定姓名）；反过来 <code>姓名 ↛ 学号</code>（因为可能有重名！）。<br/>★ 口诀：若 X 与 Y 是 <b>1:n</b> 联系，必是<b>多端决定一端</b> <code>Y → X</code>（如多学生属 1 班 ⇒ <code>学号 → 班号</code>）。</td></tr>
            <tr><td><b>平凡 vs 非平凡</b></td><td><code>Y ⊆ X</code> 为平凡<br/><code>Y ⊈ X</code> 为非平凡</td><td><b>废话 vs 干货！</b><br/><code>(学号,课号) → 学号</code> 是废话（知道了两样当然知道其中一样＝平凡，判范式时直接忽略！）；<code>(学号,课号) → 成绩</code> 才是干货（非平凡）。</td></tr>
            <tr><td><b>超码 vs 候选码</b></td><td>超码：<code>X⁺ = U</code><br/>候选码：<b>最小</b>超码</td><td><b>超码</b>＝能唯一找出某一行的一堆列，哪怕夹带废话列（如 <code>(学号, 姓名)</code> 也能唯一锁人，但“姓名”多余）。<br/><b>候选码</b>＝把多余列全踢掉后，<b>一个都不能少</b>的“最小身份证”（如 <code>学号</code>）。一张表可有<b>多个候选码</b>！</td></tr>
            <tr><td><b>主属性 vs 非主属性</b></td><td><b>★ 考试头号大坑！</b></td><td><b>主属性</b>＝只要出现在<b>任意一个</b>候选码里的列都算！（不是只有主键里的才算！）<br/><b>非主属性</b>＝在所有候选码里都找不到它的“局外人”。<br/>例：若候选码有 <code>AB</code> 和 <code>BC</code>，则 <code>A,B,C</code> 全是主属性，只有 <code>D</code> 是非主属性！</td></tr>
            <tr><td><b>完全 vs 部分依赖</b></td><td><code>X →f Y</code>（完全）<br/><code>X →p Y</code>（部分）</td><td>想象一个<b>双人密码箱 <code>(学号, 课号)</code></b>：<br/>• 查<b>成绩</b>必须同时给出学号和课号才行 ⇒ <b>完全函数依赖</b>；<br/>• 查<b>姓名</b>只靠“学号”一个人就够了，“课号”纯属打酱油 ⇒ <b>部分函数依赖</b>！（只有<b>多属性复合码</b>才可能产生部分依赖！）</td></tr>
            <tr><td><b>传递函数依赖</b></td><td><code>X → Y, Y → Z</code><br/>(Y ⊈ X, Z ⊈ Y, Y ↛ X)</td><td><b>“中间商赚差价！”</b><br/><code>学号 → 学院 → 院长</code>：学号先推出非码中间商“学院”，学院再推出“院长”（且学院推不回学号），这就是院长<b>传递依赖</b>于学号！</td></tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <div class="card-title">1. 一张「选课大烂表」打怪升级全实录：亲眼看懂 1NF → 2NF → 3NF → BCNF！</div>
        <div class="svg-box">${SVG_NF_LAYERS}</div>

        <div class="step-card">
          <div class="step-title">🔴 第 1 关：非 1NF → 1NF（消除“套娃单元格”，每格只能放 1 个原子值）</div>
          <p>如果一张表的“所选课程”格子里同时填着 <code>数据库, 算法</code>（还能再拆），那它连 1NF 都不满足。把每门课拆成独立一行，保证<strong>每个属性不可再分</strong>，就达到了 <strong>1NF</strong>：</p>
          <div class="mini-rel-wrap">
            <div class="mini-rel-box" style="flex:1;"><div class="mini-rel-cap">当前处于【1NF】的选课大烂表（候选码 = (学号, 课号)）</div>
              <table class="mini-rel" style="width:100%;">
                <thead><tr><th><u>学号</u></th><th><u>课号</u></th><th>成绩</th><th>姓名</th><th>学院</th><th>院长</th></tr></thead>
                <tbody>
                  <tr><td>S1</td><td>C1</td><td>90</td><td>张三</td><td>计科</td><td>王教授</td></tr>
                  <tr><td>S1</td><td>C2</td><td>85</td><td>张三</td><td>计科</td><td>王教授</td></tr>
                  <tr><td>S2</td><td>C1</td><td>78</td><td>李四</td><td>计科</td><td>王教授</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="pitfall-box"><strong>🔍 为什么它卡死在 1NF（进不了 2NF）？</strong><br/>
          它的候选码是 <code>(学号, 课号)</code>，非主属性是 <code>{成绩, 姓名, 学院, 院长}</code>。看出来了吗？<code>姓名、学院、院长</code> 根本不需要“课号”，光凭 <strong><code>学号</code></strong> 就能唯一确定！这就是<strong>非主属性对复合码的【部分函数依赖】</strong>，导致张三选几门课，他的姓名和学院就要重复存几遍！</div>
        </div>

        <div class="step-card">
          <div class="step-title">🟠 第 2 关：1NF → 2NF（踢掉“部分依赖”！把只靠部分码就能确定的列拎出去单建一表）</div>
          <p>把依赖完整码的 <code>(学号, 课号, 成绩)</code> 留在一张表，把只依赖 <code>学号</code> 的列拆成另一张表 ⇒ <strong>升级到 2NF！</strong></p>
          <div class="mini-rel-wrap">
            <div class="mini-rel-box"><div class="mini-rel-cap">表1：选课(<u>学号</u>, <u>课号</u>, 成绩) → 已达 BCNF！</div>
              <table class="mini-rel"><thead><tr><th><u>学号</u></th><th><u>课号</u></th><th>成绩</th></tr></thead><tbody><tr><td>S1</td><td>C1</td><td>90</td></tr><tr><td>S1</td><td>C2</td><td>85</td></tr><tr><td>S2</td><td>C1</td><td>78</td></tr></tbody></table>
            </div>
            <div class="mini-rel-box"><div class="mini-rel-cap">表2：学生学院表(<u>学号</u>, 姓名, 学院, 院长) → 卡在 2NF！</div>
              <table class="mini-rel"><thead><tr><th><u>学号</u></th><th>姓名</th><th>学院</th><th>院长</th></tr></thead><tbody><tr><td>S1</td><td>张三</td><td>计科</td><td>王教授</td></tr><tr><td>S2</td><td>李四</td><td>计科</td><td>王教授</td></tr></tbody></table>
            </div>
          </div>
          <div class="pitfall-box"><strong>🔍 为什么“表 2”已经没有部分依赖了，却还卡在 2NF（进不了 3NF）？</strong><br/>
          表 2 候选码是单属性 <code>学号</code>（单属性不可能再拆一半，所以必过 2NF！）。但你看最后两列：张三和李四都在计科，“王教授”还是重复存着！因为存在中间商链条：<strong><code>学号 → 学院 → 院长</code></strong>（<code>学院</code> 不是码却决定了非主属性 <code>院长</code>），这就是<strong>非主属性对码的【传递函数依赖】</strong>！</div>
        </div>

        <div class="step-card">
          <div class="step-title">🔵 第 3 关：2NF → 3NF（干掉“中间商”传递依赖！把 <code>学院 → 院长</code> 拆成独立表）</div>
          <p>把表 2 拆成 <strong><code>学生(<u>学号</u>, 姓名, 学院)</code></strong> 和 <strong><code>学院(<u>学院</u>, 院长)</code></strong>，所有非主属性都直接、完全依赖主码，不绕弯路 ⇒ <strong>全部升级到 3NF！</strong>（日常 90% 的工程建表到 3NF 就很舒服了！）</p>
        </div>

        <div class="step-card">
          <div class="step-title">🟢 第 4 关（终极 Boss！）：3NF → BCNF（为什么“没有非主属性、已是 3NF”还可能不合格？）</div>
          <p><strong>零基础最困惑的问题来了：</strong>既然 2NF 和 3NF 都是盯着“非主属性”查的，那如果一张表<strong>压根没有非主属性（全都是主属性）</strong>，它不就已经是 3NF 了吗？怎么还会有毛病？看下面这张经典神表 <strong><code>STC(学号S, 老师T, 课号C)</code></strong>：</p>
          <ul>
            <li>业务规则：① <strong>每个老师只教一门课</strong> ⇒ <code>T → C</code>；② <strong>每个学生选某门课只跟一位老师</strong> ⇒ <code>(S, C) → T</code>。</li>
            <li>找候选码：<code>(S, C)⁺ = STC</code>，<code>(S, T)⁺ = STC</code> ⇒ 有两个候选码 <strong><code>SC</code> 和 <code>ST</code></strong>！</li>
            <li>看主属性：<code>S, T, C</code> <strong>全都是主属性</strong>（非主属性 = ∅ 空集！），所以它<strong>自动满足 2NF 和 3NF</strong>！</li>
          </ul>
          <div class="mini-rel-wrap">
            <div class="mini-rel-box"><div class="mini-rel-cap">表 STC(S, T, C) —— 已是 3NF，但仍不是 BCNF！</div>
              <table class="mini-rel"><thead><tr><th>学号 S</th><th>老师 T</th><th>课号 C</th></tr></thead><tbody><tr><td>S1</td><td>潘老师</td><td>数据库</td></tr><tr><td>S2</td><td>潘老师</td><td>数据库</td></tr><tr><td>S3</td><td>潘老师</td><td>数据库</td></tr></tbody></table>
            </div>
          </div>
          <div class="pitfall-box"><strong>💥 亲眼看见 3NF 的残留毛病：</strong><br/>
          “潘老师教数据库”这条事实仍然随着选课人数重复存了 N 遍！新来一位李老师教“算法”但还没学生选课 → <code>S</code> 不能为空，<strong>插不进去</strong>；最后一名学生退课 → “潘老师教数据库”<strong>被删丢了</strong>！<br/>
          <strong>病根在哪？</strong>看函数依赖 <code>T → C</code>：虽然右部 <code>C</code> 是主属性（所以 3NF 放过它了），但左部 <strong><code>T</code> 不是超码</strong>（光靠“潘老师”决定不了整个学生选课行），也就是<strong>主属性对非超码产生了依赖</strong>！</div>
          <div class="tip-box"><strong>🏆 BCNF 的终极铁律（就一句话，比 2NF/3NF 还好背！）：</strong><br/>
          <strong>表中每一条非平凡函数依赖 <code>X → Y</code>，它的决定因素（左部 <code>X</code>）都必须包含某个候选码（即 <code>X</code> 必须是超码）！</strong><br/>
          把 <code>T → C</code> 拆成 <strong><code>R1(<u>老师T</u>, 课号C)</code></strong> 和 <strong><code>R2(<u>学号S</u>, <u>老师T</u>)</code></strong>，两张表就都满足 BCNF 了！<br/>
          （⚡ 顺便记住一道超级考点：拆完后 <code>(S, C) → T</code> 在两张小表里都找不到了——这就是课本说<strong>“分解到 BCNF 可以无损连接，但不一定保持函数依赖”</strong>的活生生证据！）</div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">2. 零基础考场“四步傻瓜式判范式流程图” ＋ 4 条秒杀定律</div>
        <div class="svg-box">${SVG_NF_DECISION}</div>
        <div class="grid-2">
          <div class="mini-box">
            <div class="mini-head">🧭 L / R / LR / N 找全候选码（绝不漏码！）</div>
            <p>把每条非平凡依赖的左右两边扫一遍，把所有属性分进 4 个筐：<br/>
            • <b>L 类</b>（只在箭头左边）：谁也推不出它 ⇒ <b>每个候选码必含！</b><br/>
            • <b>N 类</b>（左右都没出现）：谁也推不出它 ⇒ <b>每个候选码必含！</b><br/>
            • <b>R 类</b>（只在箭头右边）：只能被推不能推人 ⇒ <b>绝不在任何候选码里！</b><br/>
            • <b>LR 类</b>（左右都有）：看情况轮流补进 <code>X₀ = L ∪ N</code> 里试闭包！<br/>
            <b>步骤：</b>先算 <code>(L∪N)⁺</code>，如果等于全集 U ⇒ 它就是唯一候选码！若不够 U，先逐个补 <b>1 个</b> LR 试，再补 2 个……（一旦某组合已是候选码，包含它的更大组合就不用再试！）。</p>
          </div>
          <div class="mini-box">
            <div class="mini-head">⚡ 考场 4 条保命秒杀定律（做选择判断快人一步）</div>
            <p>1. <b>全单属性码必 ≥ 2NF</b>：如果每个候选码都只有 1 个字母（如码为 <code>A</code> 或 <code>A, B</code>），根本不存在“码的一部分”，直接跳过 2NF！<br/>
            2. <b>全主属性必 ≥ 3NF</b>：如果非主属性为空（所有字母都在某个候选码里），直接跳过 2NF 和 3NF，答案只在 <b>3NF / BCNF</b> 二选一！<br/>
            3. <b>二元表必是 BCNF</b>：只有 2 个属性且满足 1NF 的表 <code>R(A,B)</code>，100% 一定是 BCNF！<br/>
            4. <b>3NF 万能等价判法</b>：扫每条非平凡 <code>X→A</code>，只要满足 <b>「X 是超码」或「A 是主属性」</b> 之一，就是 3NF！BCNF 则是把后半句砍掉，只留 <b>「X 是超码」</b>！</p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">3. 6 道覆盖全部考试套路的「1NF–BCNF 逐题保姆级拆解」（点按钮一键进演算器！）</div>
        <p class="muted">把下面这 6 种题型全看懂，期末考不管怎么换字母，你都能 30 秒精准出答案！</p>

        <details class="fold" open>
          <summary>📌 题型 1（止步 1NF · 隐身 N 类属性坑）：R(A,B,C,D), F = { A→C, A→D }</summary>
          <p><strong>Step 1 找候选码：</strong>扫 F 的左右部：<code>L = {A}</code>，<code>R = {C,D}</code>，<code>LR = ∅</code>，注意 <strong><code>B</code> 根本没出现在 F 里，所以 <code>N = {B}</code>！</strong><br/>
          必选集 <code>X₀ = L ∪ N = AB</code>。算闭包 <code>(AB)⁺ = ABCD = U</code> ⇒ <strong>唯一候选码 = <code>AB</code></strong>！（千万别忘掉隐身的 B 而错把 A 当成码！）<br/>
          <strong>Step 2 分主/非主属性：</strong>主属性 <code>{A, B}</code>，非主属性 <code>{C, D}</code>。<br/>
          <strong>Step 3 逐关判定：</strong>查 2NF —— 候选码是复合码 <code>AB</code>，但非主属性 <code>C, D</code> 只靠 <code>AB</code> 的一半（真子集 <code>A</code>）就能推出（<code>A→C, A→D</code>），存在<strong>部分函数依赖</strong> ⇒ <strong>直接止步 1NF！</strong><br/>
          <strong>拆到 2NF/BCNF：</strong>把部分依赖单独建表 ⇒ <code>R1(<u>A</u>, C, D)</code> + <code>R2(<u>A, B</u>)</code>。
          <button class="btn small soft" style="margin-left:8px;" onclick='sendToLab({u:"ABCD",f:"A->C, A->D",x:"AB"})'>🧮 送入演算器验证</button></p>
        </details>

        <details class="fold">
          <summary>📌 题型 2（止步 2NF · 经典 5 属性排课表）：A(C,T,H,R,S), F = { C→T, HR→C, HT→R, HS→R }</summary>
          <p><strong>Step 1 找候选码：</strong>扫 F：只在左部 <code>L = {H, S}</code>；只在右部 <code>R = ∅</code>；左右都有 <code>LR = {C, T, R}</code>。<br/>
          算必选集闭包 <code>(HS)⁺</code>：初始 <code>HS</code> → 用 <code>HS→R</code> 得 <code>HSR</code> → 用 <code>HR→C</code> 得 <code>HSRC</code> → 用 <code>C→T</code> 得 <code>HSRCT = U</code>！<br/>
          ⇒ <strong>唯一候选码 = <code>HS</code></strong>！<br/>
          <strong>Step 2 分主/非主属性：</strong>主属性 <code>{H, S}</code>，非主属性 <code>{C, T, R}</code>。<br/>
          <strong>Step 3 逐关判定：</strong><br/>
          • 查 2NF：检查 <code>HS</code> 的真子集 <code>H⁺ = {H}</code>、<code>S⁺ = {S}</code>，谁也推不出任何非主属性 ⇒ <strong>无部分依赖，通过 2NF！</strong><br/>
          • 查 3NF：看 <code>C → T</code> —— 左部 <code>C</code> 不是超码（不含 HS），且右部 <code>T</code> 是非主属性（存在传递链 <code>HS → C → T</code>）⇒ <strong>不满足 3NF，最高止步 2NF！</strong>
          <button class="btn small soft" style="margin-left:8px;" onclick='sendToLab({u:"CTHRS",f:"C->T, HR->C, HT->R, HS->R",x:"HS"})'>🧮 送入演算器验证</button></p>
        </details>

        <details class="fold">
          <summary>📌 题型 3（止步 3NF · 最高频“全主属性”陷阱！）：R(A,B,C), F = { AB→C, B→C, AC→B }</summary>
          <p><strong>⚠️ 零基础 90% 会踩的坑：</strong>一眼看到 <code>AB→C</code> 和 <code>B→C</code>，以为“C 部分依赖于 AB”直接秒选 1NF——<strong>大错特错！</strong><br/>
          <strong>Step 1 找全候选码：</strong><code>L={A}</code>, <code>LR={B,C}</code>, <code>R=∅</code>。算 <code>A⁺=A</code> 不够；补 1 个 LR：<code>(AB)⁺ = ABC = U</code> ✅，<strong><code>(AC)⁺ = ABC = U</code> ✅</strong>！所以候选码有 <strong>2 个：<code>AB</code> 和 <code>AC</code></strong>！<br/>
          <strong>Step 2 分主/非主属性：</strong>主属性 <code>{A, B, C}</code>，<strong>非主属性 = ∅（全是主属性！）</strong><br/>
          <strong>Step 3 逐关判定：</strong><br/>
          • 查 2NF &amp; 3NF：因为<strong>压根没有非主属性</strong>（C 是主属性不是非主属性！2NF 只禁止“非主属性”部分依赖！），所以<strong>直接跳过 2NF 和 3NF，必是 3NF！</strong><br/>
          • 查 BCNF：看 <code>B → C</code>，左部 <code>B</code> 的闭包 <code>B⁺ = BC ≠ ABC</code>（不含任何候选码，不是超码！）⇒ <strong>不满足 BCNF，最高为 3NF！</strong>
          <button class="btn small soft" style="margin-left:8px;" onclick='sendToLab({u:"ABC",f:"AB->C, B->C, AC->B",x:"AC"})'>🧮 送入演算器验证</button></p>
        </details>

        <details class="fold">
          <summary>📌 题型 4（止步 3NF · 双候选码防漏坑）：R(A,B,C,D), F = { AB→CD, C→A }</summary>
          <p><strong>⚠️ 旧题库都曾漏解的经典题！</strong>很多人只算出 <code>AB</code> 就停了，误把 <code>C</code> 当非主属性！<br/>
          <strong>Step 1 找全候选码：</strong><code>L={B}</code>, <code>R={D}</code>, <code>LR={A,C}</code>。算 <code>B⁺=B</code>；补 1 个 LR：<br/>
          • <code>(AB)⁺ = ABCD = U</code> ⇒ 候选码 1：<strong><code>AB</code></strong>；<br/>
          • <code>(BC)⁺</code>：用 <code>C→A</code> 得 <code>ABC</code> → 用 <code>AB→CD</code> 得 <code>ABCD = U</code> ⇒ 候选码 2：<strong><code>BC</code></strong>！<br/>
          <strong>Step 2 分主/非主属性：</strong>主属性 <code>{A, B, C}</code>，非主属性只有 <strong><code>{D}</code></strong>！<br/>
          <strong>Step 3 逐关判定：</strong><br/>
          • 查 2NF：非主属性 <code>D</code> 只能由 <code>AB</code> 或 <code>BC</code> 整体推出，单独 <code>A⁺=A, B⁺=B, C⁺=CA</code> 都推不出 <code>D</code> ⇒ <strong>无部分依赖，通过 2NF！</strong><br/>
          • 查 3NF：看两条非平凡依赖：① <code>AB→CD</code> 左部 <code>AB</code> 是超码 ✅；② <code>C→A</code> 右部 <code>A</code> 是主属性 ✅ ⇒ <strong>通过 3NF！</strong><br/>
          • 查 BCNF：<code>C→A</code> 左部 <code>C</code> 不是超码 ⇒ <strong>不满足 BCNF，最高为 3NF！</strong>
          <button class="btn small soft" style="margin-left:8px;" onclick='sendToLab({u:"ABCD",f:"AB->CD, C->A",x:"BC"})'>🧮 送入演算器验证</button></p>
        </details>

        <details class="fold">
          <summary>📌 题型 5（通关 BCNF · 双码全超码）：R(A,B,C), F = { AB→C, BC→A }</summary>
          <p><strong>Step 1 找全候选码：</strong><code>L={B}</code>, <code>LR={A,C}</code>。<code>B⁺=B</code>；补 1 个 LR：<code>(AB)⁺=ABC</code>、<code>(BC)⁺=ABC</code> ⇒ 候选码为 <strong><code>AB</code> 和 <code>BC</code></strong>。<br/>
          <strong>Step 2 查 2NF/3NF：</strong>全为主属性 ⇒ 自动通过 3NF。<br/>
          <strong>Step 3 查 BCNF：</strong>检查 F 中每一条非平凡依赖的左部：① <code>AB→C</code> 左部 <code>AB</code> 是候选码（超码）✅；② <code>BC→A</code> 左部 <code>BC</code> 是候选码（超码）✅ ⇒ <strong>全部通过，最高为 🏆 BCNF！</strong>
          <button class="btn small soft" style="margin-left:8px;" onclick='sendToLab({u:"ABC",f:"AB->C, BC->A",x:"BC"})'>🧮 送入演算器验证</button></p>
        </details>

        <details class="fold">
          <summary>📌 题型 6（高频必考 · 模式分解、无损连接与保持依赖怎么手算？）</summary>
          <p><strong>① 二分解（拆成 U1、U2 两表）无损连接 10 秒秒杀公式：</strong><br/>
          求交集 <code>U1 ∩ U2</code>，看它能不能推出“仅在 U1 的列 <code>U1 − U2</code>”或者“仅在 U2 的列 <code>U2 − U1</code>”！<br/>
          <em>例：</em><code>R(ABCD), F={B→D, AD→C}</code>，拆成 <code>U1=ABC, U2=BCD</code>。交集 = <code>BC</code>；<code>U2 − U1 = D</code>。因为 <code>B→D</code> 所以 <code>BC→D</code> 成立 ⇒ <strong>立即判定为无损连接！</strong></p>
          <p><strong>② 多分解（拆成 3 张及以上）用 Chase 追赶法（画表改字母）：</strong><br/>
          • 画表：行＝每个子模式 <code>R1, R2...</code>，列＝全部属性 <code>A, B, C...</code>；<br/>
          • 填初始值：若 <code>Ri</code> 包含第 j 个属性，填 <strong><code>a<sub>j</sub></code></strong>；否则填 <strong><code>b<sub>ij</sub></code></strong>；<br/>
          • 追赶规则：挑 F 中一条 <code>X → Y</code>，如果表里有两行在 <code>X</code> 列上<strong>值完全相同</strong>，就把它们在 <code>Y</code> 列上的值改成一样（规则：<strong>有 a 就全改成 a</strong>；全都是 b 就全改成下标最小的那个 b）；<br/>
          • 结束判据：只要任意一整行<strong>全都变成 <code>a</code></strong> ⇒ <strong>无损连接！</strong>反复改到改不动还没全 a 行 ⇒ 有损！</p>
          <p><strong>③ 怎么查“是否保持函数依赖”？（零基础 2 步法）：</strong><br/>
          把每个子模式内部能成立的函数依赖投影出来合在一起记作 <code>G</code>，再逐条检查原 <code>F</code> 里的 <code>X → Y</code>：在 <code>G</code> 下算 <code>X<sub>G</sub>⁺</code> 看包不包含 <code>Y</code>。全包含⇒保持依赖；只要有一条推不出（比如 <code>R(ABC), F={A→B, C→B}</code> 拆成 <code>{AB, AC}</code> 时 <code>C→B</code> 丢失了）⇒ 不保持！</p>
          <p><strong>④ 两条必背理论结论：</strong><br/>
          • 任何关系模式总能分解成<strong>既无损连接、又保持函数依赖的 3NF</strong>（做法：求 <code>Fmin</code>，每条依赖合并同左部建一表；若没有哪张表包含候选码，再额外补一张放候选码的表）；<br/>
          • 分解到 <strong>BCNF</strong> 一定能做到<strong>无损连接</strong>，但<strong>不一定</strong>能保持函数依赖！</p>
        </details>
      </div>

      <div class="card">
        <div class="card-title">4. Armstrong 公理系统与三大数据依赖（选择/多选必考！）</div>
        <ul>
          <li><strong>三种数据依赖</strong>：<strong>函数依赖、多值依赖、连接依赖</strong>（别写成“链接”！）。</li>
          <li><strong>Armstrong 公理系统</strong>：
            <ul>
              <li><strong>3 条基本公理</strong>：<strong>自反律</strong>（Y⊆X ⇒ X→Y）、<strong>增广律</strong>（X→Y ⇒ XZ→YZ）、<strong>传递律</strong>（X→Y 且 Y→Z ⇒ X→Z）。</li>
              <li><strong>4 条推论（作业 5-1 Q49 全选！）</strong>：<strong>合并律</strong>、<strong>分解律</strong>、<strong>伪传递律</strong>、<strong>复合律</strong>（X→Y, W→Z ⇒ XW→YZ）。</li>
            </ul>
          </li>
          <li><strong>最小函数依赖集 Fmin 三步法</strong>：① 右部拆成单属性（去平凡）；② 逐条试删冗余依赖（删掉它后用剩下的还能推出它就真删）；③ 逐条试删多属性左部的冗余属性（删掉左部某字母后闭包仍含右部就真删）。<em>注意：条件不含“数量最少”！</em></li>
        </ul>
        <div class="tip-box">👉 光看不过瘾？立刻打开内置的<strong>规范化算法交互演算器</strong>，点任意一道预置原题或输入自己的 <code>U</code> 和 <code>F</code>，像老师板书一样逐行看懂每一步！<button class="btn small primary" onclick="goView('lab')" style="margin-left:8px;">打开规范化步步演算器 →</button></div>
      </div>`
  },
  {
    id: "ch6", short: "第6章 安全与恢复", title: "第六章：数据库安全保护（第 8/9 课 ＋ 第 10 课前半）",
    keywords: "安全性 完整性 并发控制 备份与恢复 身份鉴别 存取控制 DAC MAC 自主存取控制 强制存取控制 GRANT REVOKE 视图 审计 加密 静态列级 静态元组级 静态关系级 动态列级 动态元组级 事务 ACID BEGIN COMMIT ROLLBACK 丢失修改 脏数据 不可重复读 排他锁 X锁 共享锁 S锁 封锁粒度 三级封锁协议 活锁 死锁 两段锁 事务故障 系统故障 介质故障 日志 先写原则 WAL UNDO REDO 海量转储 增量转储 静态转储 动态转储",
    body: `
      <div class="analogy-box"><strong>💡 零基础记住本章四大支柱（第 8 课 P4 多选 ACDF）：</strong><br/>
      • <strong>安全性</strong>＝防坏人偷看和破坏；<br/>
      • <strong>完整性</strong>＝防填进乱七八糟不合语义的脏数据（比如年龄填 -5 岁）；<br/>
      • <strong>并发控制</strong>＝防止两个人同时抢着改同一行把数据改乱（像两人同时买最后一张高铁票）；<br/>
      • <strong>数据库恢复</strong>＝万一死机、断电、硬盘坏了，能靠<strong>备份 + 日志</strong>时光倒流救回数据！</div>

      <div class="card">
        <div class="card-title">1. 安全性 5 大技术 ＋ 完整性 6 宫格分类</div>
        <ul>
          <li><strong>5 大安全技术</strong>：① <strong>用户标识和鉴别</strong>（最外层防线）；② <strong>存取权限控制</strong>（<strong>DAC 自主存取控制</strong> / <strong>MAC 强制存取控制</strong>；<code>GRANT 权限 ON 对象 TO 用户</code>、<code>REVOKE 权限 ON 对象 FROM 用户</code>）；③ <strong>视图机制</strong>（隐藏保密数据）；④ <strong>跟踪审查/审计</strong>（事后日志，<strong>不记录用户口令</strong>）；⑤ <strong>数据加密</strong>（防绕过 DBMS 从磁盘/网络窃取）。</li>
          <li><strong>完整性 5 大经典判断（第 8 课 P30 必背！）</strong>：
            <table class="nice-table">
              <thead><tr><th>约束规则例子</th><th>静 / 动</th><th>列 / 行 / 表</th><th>速判理由</th></tr></thead>
              <tbody>
                <tr><td>性别只能是男/女且非空</td><td>静态</td><td><b>列级</b></td><td>单列定义规则</td></tr>
                <tr><td>MA 系的学生必须是女生</td><td>静态</td><td><b>元组(行)级</b></td><td>同一行里“系”与“性别”两列互相制约</td></tr>
                <tr><td>平均年龄不能大于 25</td><td>静态</td><td><b>关系(表)级</b></td><td>跨多行统计约束（实体/参照也属表级）</td></tr>
                <tr><td>年龄值不能减小（新值&gt;原值）</td><td><b>动态</b></td><td><b>列级</b></td><td>同一列修改前后新旧值对比</td></tr>
                <tr><td>98 级 IS 学生不能转入 CS 系</td><td><b>动态</b></td><td><b>元组(行)级</b></td><td>修改前后涉及多列（年级+原系+新系）</td></tr>
              </tbody>
            </table>
          </li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">2. 事务 ACID、并发三异常与三级封锁协议（简答大题高频！）</div>
        <ul>
          <li><strong>事务</strong>：并发控制和数据恢复的<strong>最小/基本单位</strong>。三条显式命令：<code>BEGIN/START TRANSACTION</code>、<code>COMMIT</code>、<code>ROLLBACK</code>。</li>
          <li><strong>ACID 四性</strong>：<strong>原子性</strong>（全做或全不做）、<strong>一致性</strong>（一致态→一致态）、<strong>隔离性</strong>（并发互不干扰）、<strong>持久性</strong>（提交永久生效）。</li>
          <li><strong>封锁</strong>：<strong>X 锁(排他/写锁)</strong>＝别人什么锁都不能加；<strong>S 锁(共享/读锁)</strong>＝别人可加 S 锁不能加 X 锁。封锁粒度<strong>越大→并发度越小、开销越小</strong>。</li>
          <li><strong>三类不一致（因破坏隔离性）与三级封锁协议</strong>：
            <table class="nice-table">
              <thead><tr><th>不一致问题</th><th>解决协议</th><th>加锁与释放规则</th></tr></thead>
              <tbody>
                <tr><td><b>丢失修改</b>（后写覆盖前写）</td><td><b>1 级封锁协议</b></td><td>修改前加 <b>X 锁</b>，直到<b>事务结束</b>释放</td></tr>
                <tr><td><b>读“脏”数据</b>（读走回滚数据）</td><td><b>2 级封锁协议</b></td><td>1 级 ＋ 读前加 <b>S 锁</b>，<b>读完即释放</b></td></tr>
                <tr><td><b>不可重复读</b>（两次读结果不同）</td><td><b>3 级封锁协议</b></td><td>1 级 ＋ 读前加 <b>S 锁</b>，直到<b>事务结束</b>释放</td></tr>
              </tbody>
            </table>
          </li>
          <li><strong>活锁 vs 死锁</strong>：<strong>活锁</strong>（永远饥饿等待）→ <strong>先来先服务</strong>；<strong>死锁</strong>（互相循环等待）→ 预防(一次/顺序封锁)或诊断解除(超时/等待图)。遵守<strong>两段锁协议 (2PL)</strong> 可保证可串行化调度（但不防死锁）。</li>
        </ul>
        <details class="fold">
          <summary>🎯 零基础一眼分清：三类并发异常（丢失修改 / 脏读 / 不可重复读）实景对照</summary>
          <table class="nice-table">
            <thead><tr><th>异常类型</th><th>生活化场景（假设原余额 A = 100）</th><th>一句话抓关键词</th></tr></thead>
            <tbody>
              <tr><td><b>丢失修改</b></td><td>T1 读 100 减 10 写回 90；几乎同时 T2 也读 100 减 20 写回 80 → <b>T1 扣的 10 块被覆盖不见了！</b></td><td>两人都改，<b>后写盖掉前写</b>（1级协议防）</td></tr>
              <tr><td><b>读“脏”数据</b></td><td>T1 把 100 改成 200 还没提交 → T2 读走了 200 → 随后 T1 报错 <b>ROLLBACK 回滚回 100</b> → T2 拿到的 200 是假数据！</td><td>读到<b>未提交随后又撤销</b>的数据（2级协议防）</td></tr>
              <tr><td><b>不可重复读</b></td><td>T1 第一次读 A=100 → 期间 T2 把 A 改成 200 并<b>已提交</b>（或插/删了满足条件的新行＝幻读）→ T1 第二次再读变 200 了！</td><td>同一事务<b>前后两次读结果不一致</b>（3级协议防）</td></tr>
            </tbody>
          </table>
        </details>
      </div>

      <div class="card">
        <div class="card-title">3. 三类故障、日志两原则与恢复策略（《考前展望》原题！）</div>
        <ul>
          <li><strong>恢复基本原理</strong>：<strong>冗余</strong>（数据转储副本 ＋ 日志文件）。海量转储=转储全部，增量转储=仅上次以后更新；静态转储=禁事务，动态转储=并发需配日志。</li>
          <li><strong>日志两条原则</strong>：① 严格按并行事务执行的<strong>时间次序</strong>登记；② <strong>必须先写日志文件，后更新数据库（WAL 先写原则）</strong>。</li>
          <li><strong>三类故障恢复速记</strong>：
            <ol>
              <li><strong>事务故障</strong>（单事务溢出/死锁非正常终止）→ 系统自动反向扫日志 <strong>UNDO</strong>（插变删、删变插、改以旧换新）。</li>
              <li><strong>系统故障</strong>（断电/OS错停机）→ 重启自动正向扫日志，未提交 <strong>UNDO</strong> ＋ 已提交 <strong>REDO</strong>。</li>
              <li><strong>介质故障</strong>（硬盘损坏）→ <strong>DBA</strong> 重装最新后备副本 ＋ 日志正向 <strong>REDO</strong> 全部已提交事务。</li>
            </ol>
          </li>
        </ul>
      </div>`
  },
  {
    id: "ch7", short: "第7章 数据库设计", title: "第七章（教材第 10 章）：数据库系统设计（第 13 课后半 ＋ 第 14 课）",
    keywords: "生存期 6阶段 新奥尔良法 4阶段 需求分析 DFD 数据流图 ERD 数据字典 DD 概念结构设计 E-R图 合并冲突 结构冲突 命名冲突 属性冲突 逻辑结构设计 转换规则 1:1 1:n m:n 水平分解 垂直分解 物理设计 索引 聚簇 数据库实施 试运行 运行维护 DBA 重组 重构",
    body: `
      <div class="analogy-box"><strong>💡 零基础秒记数据库设计 6 阶段（就像盖一栋教学楼）：</strong><br/>
      ① <strong>需求分析</strong>（问清楚老师学生要几间教室）→ ② <strong>概念设计</strong>（画草图 = 全局 E-R 图）→ ③ <strong>逻辑设计</strong>（出结构施工图 = 关系模式表结构）→ ④ <strong>物理设计</strong>（定建材与水电管线 = 索引/聚簇/分区）→ ⑤ <strong>数据库实施</strong>（正式施工建表、灌数据、写程序试运行）→ ⑥ <strong>运行维护</strong>（物业 DBA 日常维修、备份、调优）。<br/>
      ★ 前 4 个设计阶段，就是鼎鼎大名的 <strong>新奥尔良法（严格 4 个阶段）</strong>！</div>

      <div class="card">
        <div class="card-title">1. 全 6 阶段高频考点与易混辨析</div>
        <table class="nice-table">
          <thead><tr><th>阶段</th><th>核心任务与产出</th><th>必背考试防坑点</th></tr></thead>
          <tbody>
            <tr><td><b>1. 需求分析</b>（基础起点）</td><td>调研机构/业务/需求/边界；产出需求规格说明</td><td><b>功能建模 = DFD(数据流图)</b>；<b>数据建模 = ERD</b>；文档 = DD(数据字典)</td></tr>
            <tr><td><b>2. 概念结构设计</b>（关键）</td><td>独立于 DBMS；画局部 E-R 图 → 集成全局 E-R 图</td><td>合并三大冲突：<b>结构冲突、命名冲突、属性冲突</b>（<b>无“联系冲突”</b>！）</td></tr>
            <tr><td><b>3. 逻辑结构设计</b></td><td>E-R 图按规则转关系模式 + 规范化与优化</td><td><b>并非范式越高越好！</b>逻辑优化手段：冗余派生列、<b>水平分解、垂直分解</b>、视图</td></tr>
            <tr><td><b>4. 物理结构设计</b></td><td>确定存储结构与存取方法，评价时空效率</td><td>提高查询效率技术：<b>建立索引、聚簇</b>、分区、分表（不含水平/垂直分解！）</td></tr>
            <tr><td><b>5. 数据库实施</b></td><td>DDL 建表 → 数据整理装入 + 编调应用程序 → 试运行</td><td>判断原题：“主要工作是装入数据和编写应用程序” → <b>正确</b>！</td></tr>
            <tr><td><b>6. 运行和维护</b></td><td>DBA 负责 4 大职责：<b>转储恢复、安全完整、性能监控、重组重构</b></td><td><b>重组</b>=只调物理不改逻辑；<b>重构</b>=调整逻辑结构适应新需求！</td></tr>
          </tbody>
        </table>
        <div class="tip-box">👉 E-R 图转关系模式 4 大铁律 ＋ 4 套完整高清 SVG 真题示范，请移步：<button class="btn small primary" onclick="goView('er')" style="margin-left:8px;">打开 E-R 读图与设计专题 →</button></div>
      </div>`
  },
  {
    id: "ch9", short: "附：第9章 Hadoop", title: "附录（第 9 章 大数据概念）：Hadoop 5 点极简速记",
    keywords: "Hadoop Common HDFS YARN HBase 磁盘IO DataNode NameNode 单机 伪分布式 分布式 BS模式",
    body: `
      <div class="card">
        <div class="card-title">🐘 第 9 章作业《Hadoop 概述》全部 5 道真题考点（1 分钟看完）</div>
        <ol>
          <li><strong>Hadoop 核心模块</strong>：<code>Common</code>、<code>HDFS</code>、<code>YARN</code>（<strong>HBase 不属于</strong> Hadoop 核心模块）。</li>
          <li><strong>Hadoop 集群最主要瓶颈</strong>：<strong>磁盘 IO</strong>（不是 CPU/内存/网络）。</li>
          <li><strong>HDFS 数据存储节点</strong>：<strong>DataNode</strong> 负责实际数据存储。</li>
          <li><strong>NameNode 存储的元数据</strong>：<strong>文件块位置、文件大小、文件拥有者信息</strong>（以上都是）。</li>
          <li><strong>Hadoop 部署模式</strong>：单机模式、伪分布式模式、分布式模式（<strong>BS 模式不属于</strong>）。</li>
        </ol>
      </div>`
  }
];

// ========== 4 FULL E-R SETS WITH CRISP SVG ==========
const ER_SETS = [
  {
    id: "er1",
    title: "①《考前展望-2026》原题 · 教学管理系统",
    badge: "考前展望原图必背",
    svg: `<svg viewBox="0 0 820 340" width="800" xmlns="http://www.w3.org/2000/svg">
      <!-- Entities -->
      <rect x="360" y="55" width="90" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="405" y="78" text-anchor="middle" font-size="14" font-weight="800" fill="#1e3a8a">班级</text>
      <rect x="360" y="180" width="90" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="405" y="203" text-anchor="middle" font-size="14" font-weight="800" fill="#1e3a8a">学生</text>
      <rect x="110" y="180" width="90" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="155" y="203" text-anchor="middle" font-size="14" font-weight="800" fill="#1e3a8a">课程</text>
      <rect x="25" y="285" width="90" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="70" y="308" text-anchor="middle" font-size="14" font-weight="800" fill="#1e3a8a">教师</text>
      <rect x="235" y="285" width="95" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="282" y="308" text-anchor="middle" font-size="14" font-weight="800" fill="#1e3a8a">参考书</text>

      <!-- Relationships (Diamonds) -->
      <polygon points="405,112 442,135 405,158 368,135" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="405" y="140" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">组成</text>
      <polygon points="280,175 318,198 280,221 242,198" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="280" y="203" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">选修</text>
      <polygon points="155,250 195,274 155,298 115,274" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="155" y="279" text-anchor="middle" font-size="13" font-weight="700" fill="#92400e">讲授</text>

      <!-- Relation edges + Cardinality -->
      <line x1="405" y1="91" x2="405" y2="112" stroke="#475569" stroke-width="1.6"/><text x="414" y="106" font-size="12" font-weight="800" fill="#dc2626">1</text>
      <line x1="405" y1="158" x2="405" y2="180" stroke="#475569" stroke-width="1.6"/><text x="414" y="173" font-size="12" font-weight="800" fill="#dc2626">n</text>
      <line x1="200" y1="198" x2="242" y2="198" stroke="#475569" stroke-width="1.6"/><text x="218" y="191" font-size="12" font-weight="800" fill="#dc2626">m</text>
      <line x1="318" y1="198" x2="360" y2="198" stroke="#475569" stroke-width="1.6"/><text x="336" y="191" font-size="12" font-weight="800" fill="#dc2626">n</text>
      <line x1="155" y1="216" x2="155" y2="250" stroke="#475569" stroke-width="1.6"/><text x="164" y="238" font-size="12" font-weight="800" fill="#dc2626">m</text>
      <line x1="115" y1="274" x2="90" y2="285" stroke="#475569" stroke-width="1.6"/><text x="92" y="273" font-size="12" font-weight="800" fill="#dc2626">n</text>
      <line x1="195" y1="274" x2="235" y2="295" stroke="#475569" stroke-width="1.6"/><text x="216" y="276" font-size="12" font-weight="800" fill="#dc2626">p</text>

      <!-- Attributes -->
      <ellipse cx="360" cy="22" rx="34" ry="14" fill="#f0fdf4" stroke="#16a34a"/><text x="360" y="26" text-anchor="middle" font-size="11.5" text-decoration="underline" fill="#14532d">班号</text><line x1="375" y1="35" x2="395" y2="55" stroke="#94a3b8"/>
      <ellipse cx="450" cy="22" rx="34" ry="14" fill="#f0fdf4" stroke="#16a34a"/><text x="450" y="26" text-anchor="middle" font-size="11.5" fill="#14532d">班名</text><line x1="435" y1="35" x2="418" y2="55" stroke="#94a3b8"/>
      <ellipse cx="280" cy="138" rx="34" ry="14" fill="#f0fdf4" stroke="#16a34a"/><text x="280" y="142" text-anchor="middle" font-size="11.5" fill="#14532d">成绩</text><line x1="280" y1="152" x2="280" y2="175" stroke="#94a3b8"/>

      <ellipse cx="535" cy="152" rx="34" ry="14" fill="#f0fdf4" stroke="#16a34a"/><text x="535" y="156" text-anchor="middle" font-size="11.5" text-decoration="underline" fill="#14532d">学号</text><line x1="450" y1="190" x2="504" y2="158" stroke="#94a3b8"/>
      <ellipse cx="535" cy="186" rx="34" ry="14" fill="#f0fdf4" stroke="#16a34a"/><text x="535" y="190" text-anchor="middle" font-size="11.5" fill="#14532d">姓名</text><line x1="450" y1="195" x2="501" y2="188" stroke="#94a3b8"/>
      <ellipse cx="535" cy="220" rx="34" ry="14" fill="#f0fdf4" stroke="#16a34a"/><text x="535" y="224" text-anchor="middle" font-size="11.5" fill="#14532d">年龄</text><line x1="450" y1="202" x2="502" y2="216" stroke="#94a3b8"/>
      <ellipse cx="535" cy="254" rx="34" ry="14" fill="#f0fdf4" stroke="#16a34a"/><text x="535" y="258" text-anchor="middle" font-size="11.5" fill="#14532d">性别</text><line x1="450" y1="208" x2="506" y2="246" stroke="#94a3b8"/>

      <!-- Legend / Attribute Summary Box on right -->
      <rect x="605" y="30" width="200" height="275" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="618" y="55" font-size="12.5" font-weight="800" fill="#1e293b">各实体完整属性清单：</text>
      <text x="618" y="82" font-size="12" fill="#334155">• 班级：班号(主)、班名</text>
      <text x="618" y="108" font-size="12" fill="#334155">• 学生：学号(主)、姓名、</text>
      <text x="628" y="126" font-size="12" fill="#334155">年龄、性别</text>
      <text x="618" y="154" font-size="12" fill="#334155">• 课程：课程号(主)、</text>
      <text x="628" y="172" font-size="12" fill="#334155">课程名、学分</text>
      <text x="618" y="200" font-size="12" fill="#334155">• 教师：教工号(主)、</text>
      <text x="628" y="218" font-size="12" fill="#334155">姓名、性别、职称</text>
      <text x="618" y="246" font-size="12" fill="#334155">• 参考书：书号(主)、</text>
      <text x="628" y="264" font-size="12" fill="#334155">书名、出版社、主编</text>
      <text x="618" y="292" font-size="11.5" font-weight="700" fill="#dc2626">★ 选修含属性：成绩</text>
    </svg>`,
    qas: [
      { q: "1) 该图中描述了哪些信息？（7–8 分）", a: "【5个实体】班级(班号,班名)；学生(学号,姓名,年龄,性别)；课程(课程号,课程名,学分)；教师(教工号,姓名,性别,职称)；参考书(书号,书名,出版社,主编)。\n【3个联系】① 组成(1:n)：一个班由多名学生组成，每个学生只属一个班；② 选修(m:n)：一名学生可选多门课，一门课可被多名学生选，每选一门课得到一个“成绩”；③ 讲授(n:m:p三元联系)：多名教师讲授多门课程并使用多本参考书。" },
      { q: "2) 系统能得出每一个老师曾经教过的学生名单表吗？写理由。（2–3 分）", a: "能。因为教师通过“讲授”联系关联到课程，课程又通过“选修”联系关联到选修了该课程的学生，存在“教师 → 课程 → 学生”的完整信息连接通道，因此可以查询出每位老师教过的学生名单。" },
      { q: "3) 要查询“某学生什么时间学过哪些课程”，如何修改 E-R 图？（2–3 分）", a: "方案：在学生与课程之间的“选修”联系（菱形框）上添加一个“选修时间”属性。\n理由：原图未记录选课时间，该时间属于“某学生选修某课程”这一行为本身，应附加在“选修”联系上。" },
      { q: "4) 转换成关系模式集，标明主码和外码（4–5 分，共 7 张表！）", a: "• 班级(<u>班号</u>, 班名) — 主码：班号\n• 学生(<u>学号</u>, 姓名, 年龄, 性别, 班号) — 主码：学号；外码：班号(参照班级)\n• 课程(<u>课程号</u>, 课程名, 学分) — 主码：课程号\n• 教师(<u>教工号</u>, 姓名, 性别, 职称) — 主码：教工号\n• 参考书(<u>书号</u>, 书名, 出版社, 主编) — 主码：书号\n• 选修(<u>学号, 课程号</u>, 成绩) — 主码：(学号, 课程号)；外码：学号、课程号\n• 讲授(<u>教工号, 课程号, 书号</u>) — 主码：(教工号, 课程号, 书号)；外码：教工号、课程号、书号（★三元联系千万别漏！）" }
    ]
  },
  {
    id: "er2",
    title: "② 作业 7-2 原题 · 医院信息管理系统",
    badge: "课后主观大题",
    svg: `<svg viewBox="0 0 820 270" width="800" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="30" width="90" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="65" y="53" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">科室</text>
      <polygon points="185,26 232,48 185,70 138,48" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="185" y="52" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">属于/主任</text>
      <rect x="265" y="30" width="90" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="310" y="53" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">职员</text>
      <line x1="110" y1="48" x2="138" y2="48" stroke="#475569" stroke-width="1.6"/><text x="120" y="42" font-size="11" font-weight="800" fill="#dc2626">1</text>
      <line x1="232" y1="48" x2="265" y2="48" stroke="#475569" stroke-width="1.6"/><text x="242" y="42" font-size="11" font-weight="800" fill="#dc2626">n / 1</text>

      <polygon points="445,26 495,48 445,70 395,48" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="445" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">开方/收费/发药</text>
      <rect x="530" y="30" width="90" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="575" y="53" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">处方</text>
      <line x1="355" y1="48" x2="395" y2="48" stroke="#475569" stroke-width="1.6"/><text x="370" y="42" font-size="11" font-weight="800" fill="#dc2626">1</text>
      <line x1="495" y1="48" x2="530" y2="48" stroke="#475569" stroke-width="1.6"/><text x="508" y="42" font-size="11" font-weight="800" fill="#dc2626">n</text>

      <rect x="700" y="30" width="90" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="745" y="53" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">病人</text>
      <polygon points="660,115 696,136 660,157 624,136" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="660" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">就诊</text>
      <line x1="745" y1="66" x2="682" y2="122" stroke="#475569" stroke-width="1.6"/><text x="720" y="102" font-size="11" font-weight="800" fill="#dc2626">1</text>
      <line x1="595" y1="66" x2="642" y2="122" stroke="#475569" stroke-width="1.6"/><text x="604" y="102" font-size="11" font-weight="800" fill="#dc2626">n</text>

      <polygon points="575,160 618,184 575,208 532,184" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="575" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">包含药品</text>
      <line x1="575" y1="66" x2="575" y2="160" stroke="#475569" stroke-width="1.6"/><text x="556" y="120" font-size="11" font-weight="800" fill="#dc2626">m</text>

      <rect x="330" y="166" width="95" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="377" y="189" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">药品</text>
      <line x1="425" y1="184" x2="532" y2="184" stroke="#475569" stroke-width="1.6"/><text x="476" y="177" font-size="11" font-weight="800" fill="#dc2626">n</text>
      <text x="575" y="232" text-anchor="middle" font-size="11.5" fill="#166534">联系属性：数量、服用方法</text>

      <polygon points="225,160 265,184 225,208 185,184" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="225" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">归类</text>
      <rect x="20" y="166" width="95" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="67" y="189" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">药品分类</text>
      <line x1="115" y1="184" x2="185" y2="184" stroke="#475569" stroke-width="1.6"/><text x="148" y="177" font-size="11" font-weight="800" fill="#dc2626">1</text>
      <line x1="265" y1="184" x2="330" y2="184" stroke="#475569" stroke-width="1.6"/><text x="295" y="177" font-size="11" font-weight="800" fill="#dc2626">n</text>
    </svg>`,
    qas: [
      { q: "1) 为什么职员和病人必须新增“编号/工号”作主键？", a: "题干明确提示“职员可能重名”，病人同理也可能重名，因此姓名不能唯一标识元组，必须引入【职员工号】、【病人编号】、【科室编号】、【处方编号】作为实体主码。" },
      { q: "2) 完整高范式（3NF/BCNF）中文关系模式集（共 7 张表）", a: "1. 科室(<u>科室编号</u>, 科室名称, 地址, 主任工号) — 主码：科室编号；外码：主任工号(参照职员)\n2. 职员(<u>职员工号</u>, 姓名, 性别, 职务, 职称, 电话, 科室编号) — 主码：职员工号；外码：科室编号(参照科室)\n3. 药品分类(<u>类别编号</u>, 类别名称) — 主码：类别编号\n4. 药品(<u>药品代码</u>, 药品名称, 规格, 总量, 单位价格, 类别编号) — 主码：药品代码；外码：类别编号(参照药品分类)\n5. 病人(<u>病人编号</u>, 姓名, 性别, 年龄) — 主码：病人编号\n6. 处方(<u>处方编号</u>, 处方日期, 病人编号, 医生工号, 收费员工号, 收费日期, 药师工号, 发药日期) — 主码：处方编号；外码：病人编号(参照病人)，医生/收费员/药师工号(均参照职员)\n7. 处方明细(<u>处方编号, 药品代码</u>, 数量, 服用方法) — 主码：(处方编号, 药品代码)；外码：处方编号、药品代码" }
    ]
  },
  {
    id: "er3",
    title: "③ 高仿真模拟 · 电商订单系统",
    badge: "4问全真演练",
    svg: `<svg viewBox="0 0 820 245" width="800" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="95" width="90" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="65" y="118" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">会员</text>
      <polygon points="170,91 206,113 170,135 134,113" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="170" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">下单</text>
      <rect x="240" y="95" width="90" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="285" y="118" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">订单</text>
      <polygon points="405,91 445,113 405,135 365,113" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="405" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">包含</text>
      <rect x="480" y="95" width="90" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="525" y="118" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">商品</text>
      <polygon points="635,91 671,113 635,135 599,113" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="635" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">所属</text>
      <rect x="705" y="95" width="90" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="750" y="118" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">类别</text>

      <polygon points="285,165 322,185 285,205 248,185" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="285" y="190" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">配送</text>
      <rect x="405" y="168" width="95" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="452" y="191" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">快递员</text>

      <line x1="110" y1="113" x2="134" y2="113" stroke="#475569"/><text x="118" y="106" font-size="12" font-weight="800" fill="#dc2626">1</text>
      <line x1="206" y1="113" x2="240" y2="113" stroke="#475569"/><text x="220" y="106" font-size="12" font-weight="800" fill="#dc2626">n</text>
      <line x1="330" y1="113" x2="365" y2="113" stroke="#475569"/><text x="342" y="106" font-size="12" font-weight="800" fill="#dc2626">m</text>
      <line x1="445" y1="113" x2="480" y2="113" stroke="#475569"/><text x="460" y="106" font-size="12" font-weight="800" fill="#dc2626">n</text>
      <line x1="570" y1="113" x2="599" y2="113" stroke="#475569"/><text x="580" y="106" font-size="12" font-weight="800" fill="#dc2626">n</text>
      <line x1="671" y1="113" x2="705" y2="113" stroke="#475569"/><text x="684" y="106" font-size="12" font-weight="800" fill="#dc2626">1</text>
      <line x1="285" y1="131" x2="285" y2="165" stroke="#475569"/><text x="293" y="154" font-size="12" font-weight="800" fill="#dc2626">n</text>
      <line x1="322" y1="185" x2="405" y2="185" stroke="#475569"/><text x="360" y="178" font-size="12" font-weight="800" fill="#dc2626">1</text>

      <text x="405" y="45" text-anchor="middle" font-size="12" fill="#166534">「包含」联系属性：购买数量、成交单价 ｜ 「配送」联系属性：派送时间</text>
      <text x="405" y="232" text-anchor="middle" font-size="11.5" fill="#475569">属性：会员(会员号,姓名,手机号,注册日期)｜订单(订单号,下单时间,总金额,状态)｜商品(商品号,商品名,标价,库存)｜类别(类别号,类别名)｜快递员(工号,姓名,电话)</text>
    </svg>`,
    qas: [
      { q: "1) 能否查出某快递员配送过哪些类别的商品？", a: "能！存在完整连通路径：快递员 —(配送)→ 订单 —(包含)→ 商品 —(所属)→ 类别。" },
      { q: "2) 若要支持“会员可对购买过的商品写评价(评分、评语)”，如何改图？", a: "在「订单」与「商品」的“包含”联系上增加【评分】、【评语】属性（或在会员与商品间新增 m:n 联系“评价”并附评分、评语、评价时间）。" },
      { q: "3) 完整关系模式集（共 6 张表）", a: "• 会员(<u>会员号</u>, 姓名, 手机号, 注册日期)\n• 类别(<u>类别号</u>, 类别名)\n• 快递员(<u>工号</u>, 姓名, 电话)\n• 商品(<u>商品号</u>, 商品名, 标价, 库存, 类别号) — 外码：类别号\n• 订单(<u>订单号</u>, 下单时间, 总金额, 订单状态, 会员号, 快递员工号, 派送时间) — 外码：会员号、快递员工号\n• 订单明细(<u>订单号, 商品号</u>, 购买数量, 成交单价) — 主码：(订单号, 商品号)；外码：订单号、商品号" }
    ]
  },
  {
    id: "er4",
    title: "④ 模拟卷原题 · 高校科研项目管理系统",
    badge: "90分钟模考同款",
    svg: `<svg viewBox="0 0 820 260" width="800" xmlns="http://www.w3.org/2000/svg">
      <rect x="25" y="35" width="90" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="70" y="58" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">学院</text>
      <polygon points="185,31 222,53 185,75 148,53" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="185" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">隶属</text>
      <rect x="275" y="35" width="90" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="320" y="58" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">教师</text>
      <polygon points="455,31 492,53 455,75 418,53" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="455" y="58" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">主持</text>
      <rect x="550" y="35" width="100" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="600" y="58" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">科研项目</text>

      <polygon points="320,108 357,130 320,152 283,130" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="320" y="135" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">指导</text>
      <rect x="275" y="185" width="90" height="36" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/><text x="320" y="208" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">研究生</text>
      <polygon points="465,181 505,203 465,225 425,203" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/><text x="465" y="208" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">参与</text>

      <line x1="115" y1="53" x2="148" y2="53" stroke="#475569"/><text x="128" y="46" font-size="12" font-weight="800" fill="#dc2626">1</text>
      <line x1="222" y1="53" x2="275" y2="53" stroke="#475569"/><text x="246" y="46" font-size="12" font-weight="800" fill="#dc2626">n</text>
      <line x1="365" y1="53" x2="418" y2="53" stroke="#475569"/><text x="388" y="46" font-size="12" font-weight="800" fill="#dc2626">1</text>
      <line x1="492" y1="53" x2="550" y2="53" stroke="#475569"/><text x="518" y="46" font-size="12" font-weight="800" fill="#dc2626">n</text>
      <line x1="320" y1="71" x2="320" y2="108" stroke="#475569"/><text x="328" y="95" font-size="12" font-weight="800" fill="#dc2626">1</text>
      <line x1="320" y1="152" x2="320" y2="185" stroke="#475569"/><text x="328" y="173" font-size="12" font-weight="800" fill="#dc2626">n</text>
      <line x1="365" y1="203" x2="425" y2="203" stroke="#475569"/><text x="392" y="196" font-size="12" font-weight="800" fill="#dc2626">m</text>
      <line x1="505" y1="203" x2="600" y2="71" stroke="#475569"/><text x="565" y="145" font-size="12" font-weight="800" fill="#dc2626">n</text>
      <text x="660" y="198" font-size="12" font-weight="700" fill="#166534">「参与」联系属性：分工角色</text>
      <text x="410" y="248" text-anchor="middle" font-size="11.5" fill="#475569">属性：学院(学院号,学院名,办公楼)｜教师(教工号,姓名,职称,研究方向)｜科研项目(项目号,项目名称,经费,立项年份)｜研究生(学号,姓名,年级)</text>
    </svg>`,
    qas: [
      { q: "1) 能否统计出每个学院所主持科研项目的总经费？", a: "能。路径：学院 —(隶属)→ 教师 —(主持)→ 科研项目（含经费），按学院分组求和即可统计。" },
      { q: "2) 若需记录研究生参与项目的“月度津贴”和“加入日期”，如何改图？", a: "在「研究生」与「科研项目」的“参与”联系上新增【月度津贴】和【加入日期】属性。" },
      { q: "3) 关系模式集（共 5 张表）", a: "• 学院(<u>学院号</u>, 学院名, 办公楼)\n• 教师(<u>教工号</u>, 姓名, 职称, 研究方向, 学院号) — 外码：学院号\n• 科研项目(<u>项目号</u>, 项目名称, 经费, 立项年份, 主持教工号) — 外码：主持教工号\n• 研究生(<u>学号</u>, 姓名, 年级, 指导教工号) — 外码：指导教工号\n• 参与(<u>学号, 项目号</u>, 分工角色) — 主码：(学号, 项目号)；外码：学号、项目号" }
    ]
  }
];

// ========== 55 SQL PRACTICE PROBLEMS (25 作业3-2 + 30 五大场景) ==========
const SQL_BANK = [
  // --- 图书管理 (作业3-2 全部25题) ---
  { id: 1, scene: "图书管理(作业3-2)", kind: "DDL/DCL", schema: "读者(借书证号,姓名,联系电话,身份证号,注销标记)", q: "创建基本表“读者”，含主键定义及合理完整性约束（如姓名非空、身份证唯一、注销标记默认'否'）。", must: ["CREATE TABLE", "PRIMARY KEY", "NOT NULL"], sql: "CREATE TABLE 读者 (\n  借书证号 VARCHAR(20) PRIMARY KEY,\n  姓名 VARCHAR(20) NOT NULL,\n  联系电话 VARCHAR(20),\n  身份证号 CHAR(18) NOT NULL UNIQUE,\n  注销标记 CHAR(2) NOT NULL DEFAULT '否'\n);" },
  { id: 2, scene: "图书管理(作业3-2)", kind: "单表查询", schema: "读者", q: "查询所有读者的姓名和联系电话。", must: ["SELECT", "FROM"], sql: "SELECT 姓名, 联系电话 FROM 读者;" },
  { id: 3, scene: "图书管理(作业3-2)", kind: "单表查询", schema: "采购图书", q: "查询采购图书中所有不同的出版社名称。", must: ["SELECT", "DISTINCT", "FROM"], sql: "SELECT DISTINCT 出版社名称 FROM 采购图书;" },
  { id: 4, scene: "图书管理(作业3-2)", kind: "单表查询", schema: "上架图书", q: "查询上架图书中借阅状态为“已借出”的前 10 条记录的内部编码和 ISBN。", must: ["SELECT", "WHERE", "LIMIT"], sql: "SELECT 内部编码, ISBN FROM 上架图书 WHERE 借阅状态 = '已借出' LIMIT 10;" },
  { id: 5, scene: "图书管理(作业3-2)", kind: "单表查询", schema: "读者", q: "查询读者表中姓名为“王磊”且注销标记为“否”的读者身份证号。", must: ["SELECT", "WHERE", "AND"], sql: "SELECT 身份证号 FROM 读者 WHERE 姓名 = '王磊' AND 注销标记 = '否';" },
  { id: 6, scene: "图书管理(作业3-2)", kind: "统计分组", schema: "借阅", q: "统计借阅表中未归还图书（归还时间为空）的总数量。", must: ["COUNT", "IS NULL"], sql: "SELECT COUNT(*) AS 未归还数量 FROM 借阅 WHERE 归还时间 IS NULL;" },
  { id: 7, scene: "图书管理(作业3-2)", kind: "统计分组", schema: "采购图书", q: "统计每本采购图书的馆藏数量总和，显示 ISBN 和总馆藏数量。", must: ["SUM", "GROUP BY"], sql: "SELECT ISBN, SUM(馆藏数量) AS 总馆藏数量 FROM 采购图书 GROUP BY ISBN;" },
  { id: 8, scene: "图书管理(作业3-2)", kind: "单表查询", schema: "出版社", q: "查询出版社表中地址在“上海”且联系电话以“021-”开头的出版社名称。", must: ["LIKE", "AND"], sql: "SELECT 出版社名称 FROM 出版社 WHERE 地址 LIKE '%上海%' AND 联系电话 LIKE '021-%';" },
  { id: 9, scene: "图书管理(作业3-2)", kind: "连接与嵌套", schema: "采购图书", q: "查询采购图书中单价最高的图书书名和单价。", must: ["SELECT", "MAX"], sql: "SELECT 书名, 单价 FROM 采购图书 WHERE 单价 = (SELECT MAX(单价) FROM 采购图书);" },
  { id: 10, scene: "图书管理(作业3-2)", kind: "统计分组", schema: "采购图书", q: "分组统计各出版社出版图书的平均单价，仅显示平均单价大于 70 元的出版社名称和平均单价。", must: ["AVG", "GROUP BY", "HAVING"], sql: "SELECT 出版社名称, AVG(单价) AS 平均单价\nFROM 采购图书\nGROUP BY 出版社名称\nHAVING AVG(单价) > 70;" },
  { id: 11, scene: "图书管理(作业3-2)", kind: "连接与嵌套", schema: "读者, 借阅", q: "关联读者表和借阅表，查询 2024 年 6 月借阅图书的读者姓名和借阅时间。", must: ["JOIN", "ON", "WHERE"], sql: "SELECT 读者.姓名, 借阅.借阅时间\nFROM 读者 JOIN 借阅 ON 读者.借书证号 = 借阅.借书证号\nWHERE 借阅.借阅时间 BETWEEN '2024-06-01' AND '2024-06-30';" },
  { id: 12, scene: "图书管理(作业3-2)", kind: "增删改", schema: "出版社(出版社名称,联系电话,地址)", q: "向出版社表插入完整记录：电子工业出版社、010-88254678、北京市海淀区万寿路。", must: ["INSERT INTO", "VALUES"], sql: "INSERT INTO 出版社 VALUES ('电子工业出版社', '010-88254678', '北京市海淀区万寿路');" },
  { id: 13, scene: "图书管理(作业3-2)", kind: "增删改", schema: "采购图书", q: "向采购图书表插入指定列记录：ISBN='9787121456789'、书名='数据结构与算法'、作者='严蔚敏'、出版社名称='清华大学出版社'。", must: ["INSERT INTO", "VALUES"], sql: "INSERT INTO 采购图书(ISBN, 书名, 作者, 出版社名称)\nVALUES ('9787121456789', '数据结构与算法', '严蔚敏', '清华大学出版社');" },
  { id: 14, scene: "图书管理(作业3-2)", kind: "连接与嵌套", schema: "上架图书, 采购图书", q: "查询上架时间在 2022 年且对应图书作者为“余华”的内部编码。", must: ["JOIN", "WHERE"], sql: "SELECT 上架图书.内部编码\nFROM 上架图书 JOIN 采购图书 ON 上架图书.ISBN = 采购图书.ISBN\nWHERE 上架图书.上架时间 BETWEEN '2022-01-01' AND '2022-12-31' AND 采购图书.作者 = '余华';" },
  { id: 15, scene: "图书管理(作业3-2)", kind: "连接与嵌套", schema: "采购图书, 上架图书", q: "关联两表，查询每本图书的书名及对应的上架数量。", must: ["JOIN", "COUNT", "GROUP BY"], sql: "SELECT 采购图书.书名, COUNT(上架图书.内部编码) AS 上架数量\nFROM 采购图书 LEFT JOIN 上架图书 ON 采购图书.ISBN = 上架图书.ISBN\nGROUP BY 采购图书.ISBN, 采购图书.书名;" },
  { id: 16, scene: "图书管理(作业3-2)", kind: "连接与嵌套", schema: "读者, 借阅", q: "查询未借阅过任何图书的读者姓名和借书证号。", must: ["NOT", "SELECT"], sql: "SELECT 姓名, 借书证号 FROM 读者\nWHERE 借书证号 NOT IN (SELECT DISTINCT 借书证号 FROM 借阅 WHERE 借书证号 IS NOT NULL);" },
  { id: 17, scene: "图书管理(作业3-2)", kind: "增删改", schema: "读者", q: "更新借书证号为“S2022034”的读者联系电话为“13798765432”。", must: ["UPDATE", "SET", "WHERE"], sql: "UPDATE 读者 SET 联系电话 = '13798765432' WHERE 借书证号 = 'S2022034';" },
  { id: 18, scene: "图书管理(作业3-2)", kind: "单表查询", schema: "采购图书", q: "查询单价在 60–90 元之间且出版时间为 2021 年后的图书 ISBN 和书名。", must: ["BETWEEN", "AND"], sql: "SELECT ISBN, 书名 FROM 采购图书 WHERE 单价 BETWEEN 60 AND 90 AND 出版时间 > '2021-12-31';" },
  { id: 19, scene: "图书管理(作业3-2)", kind: "连接与嵌套", schema: "借阅, 上架图书, 采购图书", q: "三表连接查询 2024 年 3 月借出且至今未还的图书书名和借阅编号。", must: ["JOIN", "IS NULL"], sql: "SELECT 采购图书.书名, 借阅.借阅编号\nFROM 借阅\nJOIN 上架图书 ON 借阅.图书内部编码 = 上架图书.内部编码\nJOIN 采购图书 ON 上架图书.ISBN = 采购图书.ISBN\nWHERE 借阅.借阅时间 BETWEEN '2024-03-01' AND '2024-03-31' AND 借阅.归还时间 IS NULL;" },
  { id: 20, scene: "图书管理(作业3-2)", kind: "增删改", schema: "借阅", q: "删除借阅时间在 2023 年 1 月且已归还（归还时间不为空）的借阅记录。", must: ["DELETE", "IS NOT NULL"], sql: "DELETE FROM 借阅 WHERE 借阅时间 BETWEEN '2023-01-01' AND '2023-01-31' AND 归还时间 IS NOT NULL;" },
  { id: 21, scene: "图书管理(作业3-2)", kind: "增删改", schema: "上架图书, 采购图书", q: "通过嵌套查询更新：将书名为“活着”的上架图书借阅状态全部改为“可借阅”。", must: ["UPDATE", "SET", "IN", "SELECT"], sql: "UPDATE 上架图书 SET 借阅状态 = '可借阅'\nWHERE ISBN IN (SELECT ISBN FROM 采购图书 WHERE 书名 = '活着');" },
  { id: 22, scene: "图书管理(作业3-2)", kind: "增删改", schema: "借阅, 上架图书", q: "通过连接查询删除借阅表中对应上架图书状态为“已下架”的记录。", must: ["DELETE", "JOIN", "ON"], sql: "DELETE 借阅 FROM 借阅\nJOIN 上架图书 ON 借阅.图书内部编码 = 上架图书.内部编码\nWHERE 上架图书.借阅状态 = '已下架';" },
  { id: 23, scene: "图书管理(作业3-2)", kind: "统计分组", schema: "采购图书", q: "查询采购图书中平均单价最高的出版社名称。", must: ["GROUP BY", "ORDER BY", "AVG", "LIMIT"], sql: "SELECT 出版社名称 FROM 采购图书 GROUP BY 出版社名称 ORDER BY AVG(单价) DESC LIMIT 1;" },
  { id: 24, scene: "图书管理(作业3-2)", kind: "连接与嵌套", schema: "上架图书, 采购图书", q: "查询内部编码为“N20221098”对应的图书书名和出版社名称。", must: ["JOIN", "WHERE"], sql: "SELECT 采购图书.书名, 采购图书.出版社名称\nFROM 上架图书 JOIN 采购图书 ON 上架图书.ISBN = 采购图书.ISBN\nWHERE 上架图书.内部编码 = 'N20221098';" },
  { id: 25, scene: "图书管理(作业3-2)", kind: "增删改", schema: "读者, 借阅", q: "通过嵌套查询删除从未借阅过图书的读者记录。", must: ["DELETE", "NOT", "SELECT"], sql: "DELETE FROM 读者 WHERE 借书证号 NOT IN (SELECT DISTINCT 借书证号 FROM 借阅 WHERE 借书证号 IS NOT NULL);" },
  // --- 人事管理 (10题) ---
  { id: 26, scene: "人事管理", kind: "DDL/DCL", schema: "部门(部门号,部门名,地点)、员工(工号,姓名,性别,职务,工资,入职日期,部门号)", q: "创建“员工”表（含主码、姓名非空、性别默认'男'、部门号外码参照部门表）。", must: ["CREATE TABLE", "PRIMARY KEY", "FOREIGN KEY", "REFERENCES"], sql: "CREATE TABLE 员工 (\n  工号 CHAR(6) PRIMARY KEY,\n  姓名 VARCHAR(20) NOT NULL,\n  性别 CHAR(2) DEFAULT '男',\n  职务 VARCHAR(20),\n  工资 DECIMAL(10,2),\n  入职日期 DATE,\n  部门号 CHAR(4),\n  FOREIGN KEY (部门号) REFERENCES 部门(部门号)\n);" },
  { id: 27, scene: "人事管理", kind: "单表查询", schema: "员工", q: "查所有女经理的工号、姓名、工资，按工资降序、工号升序排列。", must: ["WHERE", "ORDER BY", "DESC"], sql: "SELECT 工号, 姓名, 工资 FROM 员工 WHERE 性别 = '女' AND 职务 = '经理' ORDER BY 工资 DESC, 工号 ASC;" },
  { id: 28, scene: "人事管理", kind: "单表查询", schema: "员工", q: "查工资最高的前 5 名员工姓名与工资。", must: ["ORDER BY", "DESC", "LIMIT"], sql: "SELECT 姓名, 工资 FROM 员工 ORDER BY 工资 DESC LIMIT 5;" },
  { id: 29, scene: "人事管理", kind: "统计分组", schema: "员工", q: "统计每部门员工人数和平均工资，仅显示平均工资 > 8000 且人数 ≥ 3 的部门。", must: ["COUNT", "AVG", "GROUP BY", "HAVING"], sql: "SELECT 部门号, COUNT(*) AS 人数, AVG(工资) AS 平均工资\nFROM 员工 GROUP BY 部门号\nHAVING AVG(工资) > 8000 AND COUNT(*) >= 3;" },
  { id: 30, scene: "人事管理", kind: "连接与嵌套", schema: "员工", q: "用相关子查询找出工资高于本部门平均工资的员工姓名和工资。", must: ["SELECT", "AVG", "WHERE"], sql: "SELECT e1.姓名, e1.工资 FROM 员工 e1\nWHERE e1.工资 > (SELECT AVG(e2.工资) FROM 员工 e2 WHERE e2.部门号 = e1.部门号);" },
  { id: 31, scene: "人事管理", kind: "增删改", schema: "员工, 部门", q: "给“研发部”所有员工工资上调 10%（嵌套更新）。", must: ["UPDATE", "SET", "IN", "SELECT"], sql: "UPDATE 员工 SET 工资 = 工资 * 1.1\nWHERE 部门号 IN (SELECT 部门号 FROM 部门 WHERE 部门名 = '研发部');" },
  { id: 32, scene: "人事管理", kind: "DDL/DCL", schema: "员工, 部门", q: "为“技术部”员工创建视图 V_TechEmp（含工号、姓名、职务、工资）。", must: ["CREATE VIEW", "AS", "SELECT"], sql: "CREATE VIEW V_TechEmp AS\nSELECT e.工号, e.姓名, e.职务, e.工资\nFROM 员工 e JOIN 部门 d ON e.部门号 = d.部门号 WHERE d.部门名 = '技术部';" },
  { id: 33, scene: "人事管理", kind: "DDL/DCL", schema: "员工", q: "在员工表的姓名列上创建降序普通索引 idx_emp_name。", must: ["CREATE INDEX", "ON", "DESC"], sql: "CREATE INDEX idx_emp_name ON 员工(姓名 DESC);" },
  { id: 34, scene: "人事管理", kind: "DDL/DCL", schema: "员工", q: "授予用户 user1 对员工表的查询和修改工资权限。", must: ["GRANT", "ON", "TO"], sql: "GRANT SELECT, UPDATE(工资) ON 员工 TO user1;" },
  { id: 35, scene: "人事管理", kind: "DDL/DCL", schema: "员工", q: "收回用户 user1 对员工表的修改工资权限。", must: ["REVOKE", "ON", "FROM"], sql: "REVOKE UPDATE(工资) ON 员工 FROM user1;" },
  // --- 销售管理 (6题) ---
  { id: 36, scene: "销售管理", kind: "单表查询", schema: "商品(商品号,商品名,类别,单价)", q: "查类别为“家电”或“数码”且单价在 500–3000 元之间的商品。", must: ["IN", "BETWEEN"], sql: "SELECT * FROM 商品 WHERE 类别 IN ('家电', '数码') AND 单价 BETWEEN 500 AND 3000;" },
  { id: 37, scene: "销售管理", kind: "单表查询", schema: "客户(客户号,客户名,城市)", q: "查客户名包含“科技”二字的上海客户。", must: ["LIKE", "AND"], sql: "SELECT 客户号, 客户名 FROM 客户 WHERE 城市 = '上海' AND 客户名 LIKE '%科技%';" },
  { id: 38, scene: "销售管理", kind: "连接与嵌套", schema: "订单, 客户, 商品", q: "三表连接查询“北京”客户的订单号、客户名、商品名及总金额（数量*单价）。", must: ["JOIN", "ON", "WHERE"], sql: "SELECT o.订单号, c.客户名, p.商品名, o.数量 * p.单价 AS 总金额\nFROM 订单 o JOIN 客户 c ON o.客户号 = c.客户号 JOIN 商品 p ON o.商品号 = p.商品号\nWHERE c.城市 = '北京';" },
  { id: 39, scene: "销售管理", kind: "连接与嵌套", schema: "客户, 订单", q: "统计每位客户的下单总次数及总购买数量（含从未下单的客户）。", must: ["LEFT JOIN", "COUNT", "SUM", "GROUP BY"], sql: "SELECT c.客户号, c.客户名, COUNT(o.订单号) AS 下单次数, SUM(o.数量) AS 总数量\nFROM 客户 c LEFT JOIN 订单 o ON c.客户号 = o.客户号 GROUP BY c.客户号, c.客户名;" },
  { id: 40, scene: "销售管理", kind: "连接与嵌套", schema: "客户, 订单, 商品", q: "用 EXISTS 查询购买过“智能手机”的客户姓名。", must: ["EXISTS", "SELECT"], sql: "SELECT c.客户名 FROM 客户 c WHERE EXISTS (\n  SELECT * FROM 订单 o JOIN 商品 p ON o.商品号 = p.商品号\n  WHERE o.客户号 = c.客户号 AND p.商品名 = '智能手机'\n);" },
  { id: 41, scene: "销售管理", kind: "增删改", schema: "订单", q: "删除 2022 年以前且数量小于 2 的订单记录。", must: ["DELETE FROM", "WHERE"], sql: "DELETE FROM 订单 WHERE 下单日期 < '2022-01-01' AND 数量 < 2;" },
  // --- 学生管理 (6题) ---
  { id: 42, scene: "学生管理", kind: "增删改", schema: "S(学号,姓名,性别,年龄,系)", q: "向学生表 S 插入指定列记录：学号 '2024001'、姓名 '李明'、系 'CS'。", must: ["INSERT INTO", "VALUES"], sql: "INSERT INTO S(学号, 姓名, 系) VALUES ('2024001', '李明', 'CS');" },
  { id: 43, scene: "学生管理", kind: "连接与嵌套", schema: "S, C, SC", q: "查选修“数据库”且成绩 ≥ 80 的学生学号、姓名和成绩。", must: ["JOIN", "WHERE"], sql: "SELECT S.学号, S.姓名, SC.成绩 FROM S JOIN SC ON S.学号=SC.学号 JOIN C ON SC.课号=C.课号 WHERE C.课名='数据库' AND SC.成绩>=80;" },
  { id: 44, scene: "学生管理", kind: "单表查询", schema: "SC", q: "查缺考（成绩为空）的选课记录。", must: ["IS NULL"], sql: "SELECT 学号, 课号 FROM SC WHERE 成绩 IS NULL;" },
  { id: 45, scene: "学生管理", kind: "连接与嵌套", schema: "S", q: "查与“刘安邦”同系的其他同学姓名。", must: ["SELECT", "WHERE"], sql: "SELECT 姓名 FROM S WHERE 系 = (SELECT 系 FROM S WHERE 姓名 = '刘安邦') AND 姓名 <> '刘安邦';" },
  { id: 46, scene: "学生管理", kind: "统计分组", schema: "SC", q: "查至少选修了 3 门课程的学生学号及其平均成绩。", must: ["AVG", "GROUP BY", "HAVING", "COUNT"], sql: "SELECT 学号, AVG(成绩) AS 平均成绩 FROM SC GROUP BY 学号 HAVING COUNT(课号) >= 3;" },
  { id: 47, scene: "学生管理", kind: "DDL/DCL", schema: "V_CS, idx_s_name(S), TempS", q: "依次写出删除视图 V_CS、删除 S 表索引 idx_s_name、删除基本表 TempS 的命令。", must: ["DROP VIEW", "DROP INDEX", "DROP TABLE"], sql: "DROP VIEW V_CS;\nDROP INDEX idx_s_name ON S;\nDROP TABLE TempS;" },
  // --- 教材与材料管理 (8题) ---
  { id: 48, scene: "教材与材料管理", kind: "DDL/DCL", schema: "教材(书号,书名,出版社,定价)", q: "修改教材表：增加整型列“出版年份”，并将“书名”改为 VARCHAR(60)。", must: ["ALTER TABLE", "ADD", "MODIFY"], sql: "ALTER TABLE 教材 ADD 出版年份 INT;\nALTER TABLE 教材 MODIFY COLUMN 书名 VARCHAR(60);" },
  { id: 49, scene: "教材与材料管理", kind: "单表查询", schema: "教材", q: "查询人民邮电出版社出版的所有不重复的教材书名。", must: ["DISTINCT", "WHERE"], sql: "SELECT DISTINCT 书名 FROM 教材 WHERE 出版社 = '人民邮电出版社';" },
  { id: 50, scene: "教材与材料管理", kind: "统计分组", schema: "征订(院系,书号,数量,学期)、教材", q: "统计各院系在“2026秋”学期征订教材的总册数和总费用，按总费用降序排列。", must: ["JOIN", "SUM", "GROUP BY", "ORDER BY"], sql: "SELECT z.院系, SUM(z.数量) AS 总册数, SUM(z.数量 * j.定价) AS 总费用\nFROM 征订 z JOIN 教材 j ON z.书号 = j.书号\nWHERE z.学期 = '2026秋' GROUP BY z.院系 ORDER BY 总费用 DESC;" },
  { id: 51, scene: "教材与材料管理", kind: "连接与嵌套", schema: "教材, 征订", q: "查询没有被任何院系征订过的教材书号和书名。", must: ["NOT", "SELECT"], sql: "SELECT 书号, 书名 FROM 教材 WHERE 书号 NOT IN (SELECT DISTINCT 书号 FROM 征订);" },
  { id: 52, scene: "教材与材料管理", kind: "连接与嵌套", schema: "材料(材料号,材料名,颜色,单价)", q: "查询单价高于所有“红”色材料的其他材料名称和单价（> ALL）。", must: ["ALL", "SELECT"], sql: "SELECT 材料名, 单价 FROM 材料 WHERE 单价 > ALL (SELECT 单价 FROM 材料 WHERE 颜色 = '红');" },
  { id: 53, scene: "教材与材料管理", kind: "统计分组", schema: "供应(供应商号,材料号,供应量)", q: "查询每家供应商供应材料的最高供应量与最低供应量。", must: ["MAX", "MIN", "GROUP BY"], sql: "SELECT 供应商号, MAX(供应量) AS 最高量, MIN(供应量) AS 最低量 FROM 供应 GROUP BY 供应商号;" },
  { id: 54, scene: "教材与材料管理", kind: "增删改", schema: "供应, 供应商", q: "删除来自“成都”供应商的所有供应记录（嵌套删除）。", must: ["DELETE FROM", "IN", "SELECT"], sql: "DELETE FROM 供应 WHERE 供应商号 IN (SELECT 供应商号 FROM 供应商 WHERE 城市 = '成都');" },
  { id: 55, scene: "教材与材料管理", kind: "DDL/DCL", schema: "教材", q: "授予用户 dba_sub 对教材表全部权限并允许转授，再回收其 DELETE 权限。", must: ["GRANT", "WITH GRANT OPTION", "REVOKE"], sql: "GRANT ALL PRIVILEGES ON 教材 TO dba_sub WITH GRANT OPTION;\nREVOKE DELETE ON 教材 FROM dba_sub;" }
];

// ========== 24 FLASHCARDS (20 ESSAYS + 4 CHEAT CARDS) ==========
const FLASHCARDS = [
  { id: "fc1", cat: "15分问答题 · 考前展望原题", q: "1. 规范化的数据库设计的完整过程（6阶段）及每阶段任务？", kw: "6阶段（新奥尔良4阶段＋实施＋运维）：需求→概念→逻辑→物理→实施→运维", a: "1) 需求分析（基础起点）：调研机构与业务，明确数据/功能/非功能全部需求，产出 DFD、DD 与需求规格说明。\n2) 概念结构设计（关键，独立于DBMS）：画局部E-R图，消除命名/属性/结构冲突和冗余，集成全局E-R图。\n3) 逻辑结构设计：E-R转关系模式，结合规范化理论和水平/垂直分解、视图优化（非范式越高越好）。\n4) 数据库物理设计：确定存储结构、索引、聚簇、分区并评价时空效率。\n5) 数据库实施：DDL建库、数据整理校验装入、编调应用程序、试运行。\n6) 数据库运行和维护：DBA负责转储恢复、安全完整、性能监控改进、重组重构。" },
  { id: "fc2", cat: "15分问答题 · 考前展望原题", q: "2. 数据库系统有哪三类故障？定义是什么？如何恢复？", kw: "事务故障(反向UNDO,自动) ｜ 系统故障(未提交UNDO+已提交REDO,自动) ｜ 介质故障(DBA重装副本+日志REDO)", a: "1) 事务故障：运算溢出、I/O错、死锁致单事务非正常终止 → 系统自动反向扫描日志，逐条执行逆操作(UNDO：插变删/删变插/改换旧值)直至事务开始标记。\n2) 系统故障：CPU/OS/DBMS错或断电致停机、内存丢 → 重启自动正向扫日志，未提交事务反向UNDO，已提交事务正向REDO。\n3) 介质故障：磁盘等外存损坏致数据丢失 → DBA重装最新后备副本，装入日志正向REDO全部已提交事务。" },
  { id: "fc3", cat: "15分问答题 · 考前展望原题", q: "3. 什么是数据库日志？作用是什么？登记日志遵循哪两条原则及原因？", kw: "记录每条更新操作(ID/类型/对象/旧值/新值/起止) ｜ 原则①按并行时间次序 ②先写日志后写库(WAL)", a: "定义：按时间顺序记录每事务对数据库更新操作的文件。\n作用：用于事务故障UNDO、系统故障恢复、配合动态转储/介质故障REDO。\n两条原则及原因：\n① 登记次序严格按并行事务执行的时间次序 —— 保证恢复顺序与真实逻辑一致。\n② 必须先写日志文件，后更新数据库（先写原则WAL） —— 防止写库后、写日志前崩溃致无法撤销或重做；若先写日志未写库崩溃，多做一次逆操作无害。" },
  { id: "fc4", cat: "15分问答题 · 考前展望原题", q: "4. 什么是事务？请详细描述事务的 ACID 性质。", kw: "一组操作序列，恢复与并发基本单位 ｜ A原子性 C一致性 I隔离性 D持久性 ｜ BEGIN/COMMIT/ROLLBACK", a: "定义：用户定义的一组操作序列集合，是数据恢复和并发控制的基本(最小)单位。\n• 原子性(Atomicity)：操作整体不可分割，要么全做要么全不做。\n• 一致性(Consistency)：执行结果使数据库从一致状态变到另一一致状态。\n• 隔离性(Isolation)：各并发事务间相互隔离、不能相互干扰。\n• 持久性(Durability)：事务提交后的结果是永久性的，即使后续故障也不丢失。" },
  { id: "fc5", cat: "15分问答题 · 作业6-2", q: "5. 并发操作三类不一致问题是什么？如何用三级封锁针对性解决？", kw: "破坏隔离性 → 丢失修改(1级:写前X锁至结束) ｜ 读脏数据(2级:+读前S锁读完放) ｜ 不可重复读(3级:+读前S锁至结束)", a: "• 丢失修改：两事务同时读写覆盖前者 → 1级封锁协议（改前加X锁，事务结束释放）。\n• 读“脏”数据：T1改后回滚，T2提前读走无效值 → 2级封锁协议（1级+读前加S锁，读完即释放）。\n• 不可重复读：T1两次读间T2改数据致结果不同 → 3级封锁协议（1级+读前加S锁，事务结束释放）。" },
  { id: "fc6", cat: "15分问答题 · 作业6-2", q: "6. 什么是数据库安全性？数据库系统提供哪 5 种安全控制技术？", kw: "防非法入侵/操作致泄露篡改破坏 ｜ ①身份鉴别 ②存取控制(DAC/MAC) ③视图 ④审计 ⑤加密", a: "1) 用户标识和鉴别（最外层：口令/动态码/三方验证/生物识别）。\n2) 存取权限控制（DAC自主存取控制、MAC强制存取控制，GRANT/REVOKE）。\n3) 视图机制（隐藏无权存取的保密数据）。\n4) 跟踪审查/事后审计（记时间/用户/对象/操作/前像/后像，不记口令）。\n5) 数据加密（明文变密文，防绕过DBMS从磁盘或网络窃取）。" },
  { id: "fc7", cat: "15分问答题 · 作业1-2", q: "7. 数据库系统(DBS)有哪些组成？核心是谁？DBMS 有哪五大功能？", kw: "硬件+OS+DB+DBMS+开发工具+用户(含DBA) ｜ 核心DBMS ｜ 5功能：定义/操作/运行管理/组织维护/通信转换", a: "广义组成：硬件、OS、DB、DBMS、应用系统/开发工具、用户（含DBA）。核心是 DBMS（位于用户与OS之间，统筹全局）。\nDBMS 五大功能：① 数据定义(DDL/DD)；② 数据操作(DML增删改查)；③ 运行管理(安全/完整/并发/恢复)；④ 组织存储与维护(装入/重组重构/性能监控)；⑤ 通信与数据转换。" },
  { id: "fc8", cat: "15分问答题 · 作业1-2", q: "8. 什么是数据模型？三要素是什么？为什么采用三级模式+两级映像？", kw: "数据结构(最重要)/数据操作/完整性约束 ｜ 外多模一内一 ｜ 外/模→逻辑独立性 ｜ 模/内→物理独立性", a: "数据模型三要素：数据结构（静态，决定模型类型，最重要）、数据操作（动态）、数据的完整性约束。\n三级模式+两级映像的根本目的：实现数据独立性（改数据无需改程序）——外模式/模式映像保证逻辑独立性；模式/内模式映像保证物理独立性。" },
  { id: "fc9", cat: "15分问答题 · 作业2-2", q: "9. 关系模型有哪三类完整性约束？定义与应用场景？", kw: "实体完整性(必须有,主码非空唯一) ｜ 参照完整性(应该有,外码为空或取主码值) ｜ 用户自定义(可以有,业务规则)", a: "1) 实体完整性（必须有）：主码属性值不能为空且唯一（如学生表学号唯一非空）。\n2) 参照完整性（应该有）：外码值要么为空，要么取被参照关系中某主码值（如选课表课程号须存在于课程表）。\n3) 用户自定义完整性（可以有）：按实际业务需求自定义规则（如性别仅男/女、成绩0-100）。" },
  { id: "fc10", cat: "15分问答题 · 第4章", q: "10. 什么是视图？有何作用？什么是索引？建立索引的原则？", kw: "视图=虚表(4作用:简化/多角度/安全/逻辑独立性) ｜ 索引=目录(高频离散列建,小表低离散不建,多列最左前缀)", a: "视图：被命名的SELECT虚表，不存数据；4大作用：屏蔽复杂查询、多角度看数据、结合授权保安全、重组数据提高逻辑独立性。\n索引：有序快速定位结构(B-Tree)；原则：高频查/排/分组/连接列建、取值离散列建、小表和性别等重复率高列不建、不过多建(拖慢增删改)、多列索引遵循最左前缀。" },
  { id: "fc11", cat: "15分问答题 · 第3章", q: "11. SQL 中 WHERE 子句与 HAVING 子句有哪 4 点区别？", kw: "源行 vs 分组结果 ｜ 一行定 vs 多行聚合定 ｜ GROUP BY 前 vs 后 ｜ 先WHERE过滤效率更高", a: "1) 筛选对象：WHERE 筛源表行；HAVING 筛 GROUP BY 分组后的统计结果。\n2) 判断粒度：一行能定用 WHERE；多行聚合统计才能定用 HAVING（WHERE 后不能用聚合函数）。\n3) 书写位置：WHERE 在 GROUP BY 前，HAVING 在后（可同时用）。\n4) 执行效率：先用 WHERE 过滤无关行再分组效率更高。" },
  { id: "fc12", cat: "15分问答题 · 作业7-2", q: "12. 什么是 DBA？全面阐述 DBA 的核心职责。", kw: "数据库管理员 ｜ 前期建库定义授权 ＋ 运维四大职责：转储恢复、安全完整、性能监控改进、重组重构", a: "DBA(Database Administrator，数据库管理员)是负责建立、使用和维护数据库系统的专职人员。\n前期：定义模式与存储结构、制定安全与完整性规则及授权。\n运行维护四大职责：① 转储与恢复；② 安全性与完整性控制；③ 性能的监督、分析与改进；④ 数据库的重组织（调物理）与重构造（调逻辑）。" },
  { id: "fc13", cat: "算法口诀 · 规范化", q: "13. 候选码 L/R/LR/N 求解四步口诀？", kw: "L与N必选，R绝不选，先算(L∪N)⁺，不够再逐个加LR并剪枝！", a: "1) 标出只出左(L)、只出右(R)、左右都出(LR)、都不出(N)。\n2) X = L ∪ N，求 X⁺；若等于 U，则 X 是唯一候选码！\n3) 否则从 LR 依次挑 1 个、2 个…并入 X 求闭包。\n4) 凡闭包等于 U 且不包含已有候选码的组合即候选码。" },
  { id: "fc14", cat: "算法口诀 · 规范化", q: "14. 1NF–BCNF 范式判定“三连问”口诀？", kw: "先求全候选码分主/非主 → 查2NF(无非主部分) → 查3NF(无非主传递/全主属性即3NF) → 查BCNF(每条非平凡左部皆超码)", a: "1) 2NF：无非主属性部分依赖候选码（单属性码或无非主属性必过）。\n2) 3NF：无非主属性传递依赖候选码（无非主属性必过！或每条非平凡 X→A 满足 X 超码或 A 主属性）。\n3) BCNF：每条非平凡 X→A，左部 X 必须包含候选码（是超码）。" },
  { id: "fc15", cat: "大题口诀 · E-R转换", q: "15. E-R 图转关系模式四大铁律？", kw: "实体→1表 ｜ 1:1→并任意端 ｜ 1:n→并n端(加1端主码作外码) ｜ m:n及三元→独立建表(组合主码)", a: "1) 实体：每个实体独立成表，实体主码作主码（加下划线）。\n2) 1:1：并入任意一端，加另一端主码（外码）及联系属性。\n3) 1:n：并入 n 端实体，加 1 端主码（外码）及联系属性。\n4) m:n 及多元联系：独立成表，组合各端主码为主码，各端主码分别为外码，附联系属性。\n★ 考试务必逐表标出【主码】和【外码】！" },
  { id: "fc16", cat: "速记卡 · 易混对比", q: "16. 5 组考场高频“一字之差”易混对比？", kw: "重组(物理) vs 重构(逻辑) ｜ 关系代数(集合) vs 演算(谓词) ｜ 实体(主键) vs 参照(外键) ｜ DFD(功能) vs ERD(数据) ｜ 活锁(先来先服务) vs 死锁(循环等待)", a: "• 数据库重组：只调物理存储，不改逻辑；数据库重构：改逻辑结构。\n• 关系代数以集合运算为基础；关系演算以谓词演算为基础。\n• 实体完整性约束主键非空唯一；参照完整性约束外键为空或取被参照主键值。\n• 需求分析功能建模=DFD；数据建模=ERD。\n• 活锁用先来先服务解决；死锁用一次/顺序封锁预防或超时/等待图撤消解除。" },
  // --- 新增 8 张高频简答与知识导图记忆卡 (fc17..fc24) ---
  { id: "fc17", cat: "15分问答题 · 第1章对比", q: "17. 数据库系统与文件系统有哪些核心区别？（数据管理三阶段演变）", kw: "本质区别＝整体结构化 ｜ 高共享低冗余 ｜ 两级数据独立性(物理+逻辑) ｜ DBMS统一四控(安全/完整/并发/恢复)", a: "1) 数据结构化程度：文件系统仅记录内有结构、整体无结构；数据库系统实现了【整体数据的结构化】（最本质区别），既存数据也存数据间联系。\n2) 共享性与冗余度：文件面向特定应用，冗余大易不一致；数据库面向全系统多用户共享，冗余度低、易扩充。\n3) 数据独立性：文件结构一改就要改程序；数据库通过三级模式与两级映像实现高度的【物理独立性】与【逻辑独立性】。\n4) 统一数据控制：DBMS 统一提供安全性、完整性、并发控制和故障恢复四大保护功能。" },
  { id: "fc18", cat: "15分问答题 · 第3章SQL", q: "18. SQL 嵌套查询中，不相关子查询与相关子查询有什么区别？EXISTS 怎么工作？", kw: "不相关(独立一次执行→IN/ANY/ALL) ｜ 相关(引用父表列,执行次数=父表元组数→EXISTS测非空返回真假)", a: "1) 不相关子查询（普通子查询）：子查询条件【不依赖】父查询，由里向外只执行一次，算出结果集（单值或集合）后供父查询用 <code>= / IN / ANY / ALL</code> 匹配。\n2) 相关子查询：子查询条件【引用了父查询表的属性】，不能独立执行——父查询每取出 1 条元组，就代入子查询执行一次，故子查询执行次数由【父查询表的元组数】决定。\n3) EXISTS 谓词：典型相关子查询，不返回具体数据列，只检测子查询结果集是否【非空】（非空返回 TRUE，空返回 FALSE），常用于“存在/不存在/全称”查询。" },
  { id: "fc19", cat: "15分问答题 · 第4章视图", q: "19. 视图的本质、四大作用及视图更新的限制条件是什么？", kw: "虚表(外模式,只存SELECT定义不存数据) ｜ 4作用(简化编写/多角度/安全/逻辑独立性) ｜ 不提速！｜ 聚合/GROUP BY/DISTINCT/多表连不可更新", a: "本质：由基本表或其他视图导出的【虚表】，对应外模式，数据库中只存 SELECT 定义，不存实质数据。\n四大作用：① 简化用户查询编写；② 让不同用户以多角度观察同一数据；③ 配合授权隐藏保密列/行提供安全保护；④ 重组数据提高逻辑独立性。（★易错：视图【不能】加快查询执行速度！）\n更新限制：视图查询不受限，但以下视图通常不可直接 UPDATE/INSERT/DELETE：① 含聚合函数（SUM/AVG/COUNT 等）；② 含 <code>GROUP BY</code> 或 <code>HAVING</code>；③ 含 <code>DISTINCT</code>；④ 含计算派生列或复杂多表连接。带 <code>WITH CHECK OPTION</code> 时，更新结果必须仍满足视图 WHERE 条件。" },
  { id: "fc20", cat: "15分问答题 · 第2章关系模型", q: "20. 关系数据模型中，一个规范的“关系”必须具备哪 6 条基本性质？", kw: "①分量不可再分(原子性) ②列同质(同列同域) ③属性名唯一 ④无列序 ⑤无行序 ⑥无重复元组", a: "1) 属性值不可再分（原子性）：表里不能再套小表（1NF 基本前提）。\n2) 列是同质的：同一列的数据必须来自同一个域，数据类型与含义相同。\n3) 属性名唯一：不同列可出自同一个域，但同一关系中不能出现重名属性。\n4) 理论上无列序：列的左右顺序任意交换不影响关系本身。\n5) 无行序：元组的上下顺序任意交换不影响关系本身。\n6) 任意两个元组不能完全相同：关系是集合，靠主码（实体完整性）保证元组互异。" },
  { id: "fc21", cat: "15分问答题 · 第7章E-R合并", q: "21. 概念设计中将局部 E-R 图合并为全局 E-R 图时，可能出现哪三大冲突？如何消除？", kw: "口诀「结、名、属」(无联系冲突！) ｜ 命名冲突(同名异义/异名同义) ｜ 属性冲突(类型/单位) ｜ 结构冲突(实体vs属性, 联系度不同)", a: "合并各部门局部 E-R 图时必须消除三大冲突（切记没有“联系冲突”或“语法冲突”）：\n1) 命名冲突：包括“同名异义”（不同对象起了同一名字）和“异名同义”（同一对象在不同部门叫法不同，如学号 vs 编号）→ 统一命名。\n2) 属性冲突：同一属性在不同局部图中数据类型、取值范围或计量单位不一致（如成绩用百分制 vs 五级制，重量用 kg vs g）→ 协商统一类型与单位。\n3) 结构冲突：① 同一对象在某图中作实体、在另一图中作属性（如“职称”）；② 同一实体在不同图中属性个数/顺序不同；③ 同一联系在不同局部图中联系类型（1:n vs m:n）不同 → 统一抽象层级并调整结构，同时消除冗余属性与冗余联系。" },
  { id: "fc22", cat: "15分问答题 · 第5章分解准则", q: "22. 模式分解必须遵循哪两大准则？3NF 分解与 BCNF 分解有何区别？", kw: "①无损连接性(不丢信息,二分解公式/Chase全a行) ②保持函数依赖(减轻异常,F⁺=G⁺) ｜ 3NF可兼得，BCNF保无损但未必保依赖", a: "1) 无损连接性：分解后的各子关系经自然连接能准确还原出原关系（不产生虚假元组、不丢失信息）。二分解可用 <code>(U1∩U2)→(U1-U2)</code> 或 <code>(U1∩U2)→(U2-U1)</code> 速判；多分解用 Chase 追赶法看是否出现全 a 行。\n2) 保持函数依赖性：原依赖集 F 与各子模式上投影依赖并集 G 等价（F<sup>+</sup> = G<sup>+</sup>），保证更新时不必跨表连接就能检验全部业务约束。\n3) 重要结论：无损连接与保持依赖互不蕴涵；分解到【3NF】总能【同时】做到无损连接且保持函数依赖；分解到【BCNF】一定能做到无损连接，但【不一定】能保持函数依赖。" },
  { id: "fc23", cat: "15分问答题 · 第6章并发与锁", q: "23. 什么是可串行化调度？两段锁协议(2PL)的作用是什么？活锁与死锁怎么区别与解决？", kw: "可串行化＝并发正确性准则 ｜ 2PL(先全加锁再解锁→保可串行化,不防死锁) ｜ 活锁(饥饿→先来先服务) ｜ 死锁(循环等待→一次/顺序封锁 或 超时/等待图撤消)", a: "1) 可串行化调度：多个事务并发执行的结果与按某一次序串行执行的结果完全等价，它是评判并发调度正确性的唯一标准。\n2) 封锁粒度与 2PL：封锁对象越大，并发度越低、开销越小。遵守【两段锁协议（2PL）】——事务分“扩展阶段（只加锁不解锁）”和“收缩阶段（只解锁不加锁）”——是调度可串行化的充分条件，但【不能避免死锁】。\n3) 活锁 vs 死锁：\n• 活锁：某事务因别人不断插队而永远得不到锁（饥饿）→ 用【先来先服务】策略解决。\n• 死锁：多个事务互相等待对方持有的锁形成循环（等待图有环）→ 预防用【一次封锁法 / 顺序封锁法】；诊断解除用【超时法 / 等待图法】，选撤销代价最小的事务回滚解套。" },
  { id: "fc24", cat: "15分问答题 · 第6章备份与完整", q: "24. 数据转储（备份）有哪 4 种组合？完整性约束 6 宫格（静/动 × 列/行/表）怎么秒判？", kw: "范围(海量/增量) × 并发(静态/动态+日志) ｜ 静态看当前状态,动态看新旧变化 ｜ 列(单列)/元组(同行多列)/关系(跨行聚合)", a: "一、数据转储 4 种方式：\n• 海量转储（全库备份，恢复快） vs 增量转储（只备上次以来变化，备份快）。\n• 静态转储（禁事务，一致但降可用性） vs 动态转储（允许并发事务，恢复时必须配合日志文件）。\n二、完整性约束秒判法：\n• 看是否对比“修改前旧值与修改后新值”：不对比＝【静态】，对比＝【动态】（如工资只增不减、某系不能转入另一系）。\n• 看涉及范围：单列取值＝【列级】（性别男/女）；同一行多列制约＝【元组/行级】（MA系必须是女生）；跨多行统计或主外码＝【关系/表级】（平均年龄≤25）。" }
];
