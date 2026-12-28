// ============================================================
// data-chapters.js — 并行分布式计算 · 6大防坑、5天/2天打卡计划、
//                    5幅手绘SVG架构图、11大零基础白话专题(覆盖全18份PPT)
// ============================================================

const EXAM_TRAPS = [
  {
    title: "坑① 同名缩写「两个 UPS」千万别混！",
    desc: "GFS（官题62）里的 UPS 是「不间断电源」，Google 用蓄电池替代传统 UPS 节能；OceanBase（官题58）里的 UPS 是「UpdateServer（更新服务器）」，ChunkServer 扫描基准数据时必须合并 UPS 的修改增量！"
  },
  {
    title: "坑② GFS 的 Block vs TFS 的 Block 完全不同！",
    desc: "GFS 默认大块叫 <code>Chunk (64 MB)</code>，其内部 <code>64 KB Block</code> 仅用于算 32 bit 校验和；而淘宝 TFS 把海量小文件合并成一个大文件叫 <code>Block</code>（类似 GFS 的 Chunk），文件名内置一级/二级索引！"
  },
  {
    title: "坑③ Dynamo 的 R + W > N ≠ 必然强一致！",
    desc: "<code>R + W &gt; N</code> 推出读写集合必重合，前提是【固定同一套 N 副本集合】；而 Dynamo 用的是<strong>弱 Quorum（Sloppy Quorum）</strong>，故障时会启用候补节点代存，因此整体仍是<strong>最终一致性</strong>！（模拟卷题 13 高频坑）"
  },
  {
    title: "坑④ Chubby 代理 (Proxy) vs 分区 (Partition)",
    desc: "<strong>代理 (Proxy)</strong> 减少 KeepAlive 和读请求，但<strong>不能减少写请求</strong>；<strong>分区 (Partition)</strong> 减少读和写，但<strong>不能减少 KeepAlive</strong>！（官题 43 必考）"
  },
  {
    title: "坑⑤ Bigtable 局部性群组 & 行级原子性",
    desc: "Bigtable 保证<strong>单行读写原子性</strong>，但<strong>不支持跨表事务</strong>（官题 41）；局部性群组（Locality Group）是按<strong>列族</strong>组织的，不能直接把同列族里的单个限定符说成独立列族！"
  },
  {
    title: "坑⑥ Dremel 的 r、d 与 FSM 前瞻值 t",
    desc: "计算定义深度 <code>d</code> 时，<code>required</code> 字段<strong>不增加 d</strong>，只数实际存在的 <code>repeated</code> 和 <code>optional</code> 层；FSM 决定下一跳看的不是当前项的 r，而是<strong>同一列下一项的 r（前瞻值 t，列末按 0）</strong>！"
  }
];

const STUDY_PLANS = {
  plan5: [
    {
      day: "Day 1（12月28–29日）· 入门＋云计算＋分布式文件系统 GFS & TFS",
      goal: "验收：能脱口讲清 IaaS/PaaS/SaaS、画出 GFS 两条流、说出 TFS 三层容错",
      tasks: [
        { id: "p5_d1_1", text: "精读「白话课堂」第 1 专题（大数据与云计算）＋ 第 2 专题（GFS 与 TFS）", view: "chapters", param: 0 },
        { id: "p5_d1_2", text: "去「互动实验室 → 系统横评」对比一遍 GFS vs TFS、GFS vs S3", view: "lab", param: "compare" },
        { id: "p5_d1_3", text: "在「刷题中心」刷完 云计算 / GFS / TFS 客观题，并浏览官题 81、88、91、92、97、98", view: "practice" }
      ]
    },
    {
      day: "Day 2（12月30日）· MapReduce 并行计算＋Chubby / Paxos 共识",
      goal: "验收：手算 4 行词频零漏词；默写 Paxos 两阶段与 Proxy/Partition 对比",
      tasks: [
        { id: "p5_d2_1", text: "精读「白话课堂」第 3 专题（MapReduce）＋ 第 4 专题（Chubby 与 Paxos）", view: "chapters", param: 2 },
        { id: "p5_d2_2", text: "在「互动实验室」跑通 MapReduce 题 93 流水线 ＋ Paxos 3/4/5 节点容错计算器", view: "lab", param: "mr" },
        { id: "p5_d2_3", text: "刷完 MapReduce 与 Chubby 客观题，用「翻牌卡」背熟官题 84、85、93、94", view: "flash" }
      ]
    },
    {
      day: "Day 3（12月31日–1月1日）· 三大存储巨擘：Bigtable / Megastore / OceanBase",
      goal: "验收：会画物联网传感器表（题 95），分清 Megastore 3 读 3 副本与 OceanBase 5 角色",
      tasks: [
        { id: "p5_d3_1", text: "精读「白话课堂」第 5 专题（Bigtable）＋ 第 6 专题（Megastore & OceanBase）", view: "chapters", param: 4 },
        { id: "p5_d3_2", text: "在「互动实验室 → 系统横评」对比 Bigtable vs Megastore 与 Megastore vs OceanBase", view: "lab", param: "compare" },
        { id: "p5_d3_3", text: "刷完 Bigtable / Megastore / OceanBase 客观题，背熟官题 83、95", view: "practice" }
      ]
    },
    {
      day: "Day 4（1月2–3日）· 监控分析与高可用：Dapper / Dremel / PowerDrill / Dynamo",
      goal: "验收：吃透题 96 NWR 与向量时钟、题 99 长尾定位、题 100 Dremel 14 步 FSM！",
      tasks: [
        { id: "p5_d4_1", text: "精读第 7 专题（Dapper）、第 8 专题（Dremel & PowerDrill）、第 9 专题（GAE & Dynamo）", view: "chapters", param: 6 },
        { id: "p5_d4_2", text: "在「互动实验室」实操 Dynamo NWR 滑块、哈希环与向量时钟合并器（题 87 & 96）", view: "lab", param: "dynamo" },
        { id: "p5_d4_3", text: "刷完 Dapper / Dremel / PowerDrill / Dynamo / GAE 客观题，背熟官题 82、86、87、89、96、99、100", view: "flash" }
      ]
    },
    {
      day: "Day 5（1月4–5日，抢在 1月6日 三连考之前！）· AWS 生态＋虚拟化＋闭卷模拟",
      goal: "验收：全真模拟 ≥ 85 分；错题本彻底清零，1月6日晚只需轻松翻卡复盘！",
      tasks: [
        { id: "p5_d5_1", text: "精读第 10 专题（AWS 全景服务）＋ 第 11 专题（虚拟化 / OpenStack / 超融合 HCI）", view: "chapters", param: 9 },
        { id: "p5_d5_2", text: "刷完 EC2/S3 ＋ 25 道课件补充客观题，进入「错题本」把所有错题清零", view: "practice" },
        { id: "p5_d5_3", text: "进入「120 分钟模拟考场」闭卷完成整套 100 分试卷并对照评分参考逐项自评", view: "mock" }
      ]
    }
  ],
  plan2: [
    {
      day: "考前夜（1月6日晚，考完三科后 2.5 小时）· 保底 75 分黄金主线",
      goal: "只打最高频大题与 100 官题，不做无用功",
      tasks: [
        { id: "p2_d1_1", text: "在「翻牌记忆卡」把 24 张卡的橙色关键词骨架全部过 2 遍（重点 92–100 压轴 9 题）", view: "flash" },
        { id: "p2_d1_2", text: "在「互动实验室」用 15 分钟快速演练 NWR(3,2,2)、向量时钟、Paxos(5节点) 与 MR 流水线", view: "lab", param: "dynamo" },
        { id: "p2_d1_3", text: "在「刷题中心」速刷 79 道官方客观题（单选30 + 判断28 + 填空21），错题自动入本", view: "practice" }
      ]
    },
    {
      day: "考试当天上午（1月7日 09:00–13:30，15:00开考）· 冲刺 88+ 终极收口",
      goal: "模拟验枪 + 错题清零 + 扫 6 大防坑",
      tasks: [
        { id: "p2_d2_1", text: "切换为 60 分钟极速模式，闭卷做完「模拟考场」100 分试卷，重点核对题 24–26 计算细节", view: "mock" },
        { id: "p2_d2_2", text: "把「错题本」里的每一道题重做一遍直到 0 错题，再速览第 10、11 专题 AWS 与虚拟化表格", view: "chapters", param: 10 },
        { id: "p2_d2_3", text: "进 10-A304（座位 125）前 10 分钟：回首页再扫一眼「6 大高频易混坑」带单位检查清单", view: "home" }
      ]
    }
  ]
};

// ============================================================
// 5 HAND-CRAFTED INLINE SVG ARCHITECTURE DIAGRAMS
// ============================================================

const SVG_GFS_ARCH = `
<svg viewBox="0 0 780 300" width="760" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="gfs-arr-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0891b2"/>
    </marker>
    <marker id="gfs-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
    <marker id="gfs-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="18" y="22" width="170" height="72" rx="10" fill="#ecfeff" stroke="#0891b2" stroke-width="2"/>
  <text x="103" y="48" text-anchor="middle" font-size="14" font-weight="800" fill="#0e7490">GFS Client (专用库)</text>
  <text x="103" y="68" text-anchor="middle" font-size="11.5" fill="#334155">计算块索引 = offset / 64MB</text>
  <text x="103" y="84" text-anchor="middle" font-size="11" fill="#64748b">仅缓存元数据，不缓存文件数据</text>

  <rect x="495" y="16" width="262" height="84" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
  <text x="626" y="40" text-anchor="middle" font-size="14" font-weight="800" fill="#5b21b6">GFS Master (单中心元数据)</text>
  <text x="626" y="60" text-anchor="middle" font-size="11.5" fill="#334155">内存存：目录命名空间 + 文件→Chunk映射</text>
  <text x="626" y="77" text-anchor="middle" font-size="11.5" fill="#7c3aed">操作日志 + 远程实时备份｜心跳重建位置表</text>
  <text x="626" y="93" text-anchor="middle" font-size="11" fill="#dc2626">★ Master 绝不经手大文件数据流！</text>

  <!-- Control Flow -->
  <line x1="188" y1="45" x2="490" y2="45" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6,3" marker-end="url(#gfs-arr-p)"/>
  <text x="340" y="37" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">① 控制流：发(文件名, 块索引)</text>
  <line x1="490" y1="70" x2="192" y2="70" stroke="#7c3aed" stroke-width="2" stroke-dasharray="6,3" marker-end="url(#gfs-arr-p)"/>
  <text x="340" y="86" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">② 返回：Chunk句柄 + 3个副本地址</text>

  <!-- ChunkServers -->
  <rect x="26" y="185" width="215" height="92" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
  <text x="133" y="208" text-anchor="middle" font-size="13.5" font-weight="800" fill="#166534">Chunk Server 1 (主副本)</text>
  <text x="133" y="228" text-anchor="middle" font-size="11.5" fill="#334155">Chunk = 64 MB (Linux 本地文件)</text>
  <text x="133" y="246" text-anchor="middle" font-size="11.5" fill="#334155">内含 1024 × 64 KB Block</text>
  <text x="133" y="264" text-anchor="middle" font-size="11" fill="#15803d">每 Block 配 32 bit 校验和 (共4KB)</text>

  <rect x="282" y="185" width="215" height="92" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
  <text x="389" y="208" text-anchor="middle" font-size="13.5" font-weight="800" fill="#166534">Chunk Server 2 (副本 2)</text>
  <text x="389" y="228" text-anchor="middle" font-size="11.5" fill="#334155">廉价商用机 · 故障视为常态</text>
  <text x="389" y="246" text-anchor="middle" font-size="11.5" fill="#334155">流水线推送数据副本</text>
  <text x="389" y="264" text-anchor="middle" font-size="11" fill="#0e7490">写入须 3 副本全成功才确认！</text>

  <rect x="538" y="185" width="215" height="92" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
  <text x="645" y="208" text-anchor="middle" font-size="13.5" font-weight="800" fill="#166534">Chunk Server 3 (副本 3)</text>
  <text x="645" y="228" text-anchor="middle" font-size="11.5" fill="#334155">裸机接入自动注册 Master</text>
  <text x="645" y="246" text-anchor="middle" font-size="11.5" fill="#334155">若某副本永坏 → Master 自动补齐</text>
  <text x="645" y="264" text-anchor="middle" font-size="11" fill="#64748b">定时心跳上报自身持有块列表</text>

  <!-- Data Flow -->
  <line x1="103" y1="94" x2="103" y2="180" stroke="#0891b2" stroke-width="2.6" marker-end="url(#gfs-arr-b)"/>
  <text x="195" y="142" text-anchor="middle" font-size="12" font-weight="800" fill="#0891b2">③ 数据流：Client 直连读写/追加</text>
  <line x1="241" y1="230" x2="278" y2="230" stroke="#16a34a" stroke-width="2.2" marker-end="url(#gfs-arr-g)"/>
  <line x1="497" y1="230" x2="534" y2="230" stroke="#16a34a" stroke-width="2.2" marker-end="url(#gfs-arr-g)"/>

  <!-- Heartbeat -->
  <line x1="645" y1="184" x2="645" y2="105" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4,3" marker-end="url(#gfs-arr-p)"/>
  <text x="706" y="146" text-anchor="middle" font-size="11" fill="#64748b">心跳汇报状态</text>
</svg>`;

const SVG_MR_FLOW = `
<svg viewBox="0 0 780 250" width="760" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="mr-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0891b2"/>
    </marker>
  </defs>
  <!-- Master top bar -->
  <rect x="235" y="8" width="310" height="36" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.8"/>
  <text x="390" y="31" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5b21b6">Master：分派 M 个 Map / R 个 Reduce，转告中间文件位置</text>

  <!-- Step 1: Splits -->
  <rect x="12" y="76" width="112" height="44" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.6"/>
  <text x="68" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#0e7490">Split 0</text>
  <text x="68" y="112" text-anchor="middle" font-size="10.5" fill="#475569">16–64 MB</text>
  <rect x="12" y="138" width="112" height="44" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.6"/>
  <text x="68" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="#0e7490">Split 1</text>
  <text x="68" y="174" text-anchor="middle" font-size="10.5" fill="#475569">16–64 MB</text>
  <text x="68" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">① 输入切分 M 片</text>

  <!-- Step 2: Map -->
  <rect x="156" y="76" width="128" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="220" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Map Worker 0</text>
  <text x="220" y="112" text-anchor="middle" font-size="10.5" fill="#334155">输出 &lt;k, 1&gt; 缓冲</text>
  <rect x="156" y="138" width="128" height="44" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="220" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">Map Worker 1</text>
  <text x="220" y="174" text-anchor="middle" font-size="10.5" fill="#334155">输出 &lt;k, 1&gt; 缓冲</text>
  <text x="220" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">② Map 映射计算</text>

  <!-- Step 3: Partition & Spill -->
  <rect x="316" y="76" width="124" height="106" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <text x="378" y="102" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">本地磁盘 R 分区</text>
  <text x="378" y="124" text-anchor="middle" font-size="11" fill="#78350f">hash(key) % R</text>
  <text x="378" y="144" text-anchor="middle" font-size="11" fill="#78350f">定时写入本地盘</text>
  <text x="378" y="164" text-anchor="middle" font-size="10.5" fill="#b45309">同 key 必入同区!</text>
  <text x="378" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">③ 分区落盘</text>

  <!-- Step 4: Shuffle + Sort + Reduce -->
  <rect x="476" y="76" width="146" height="44" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
  <text x="549" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">Reduce Worker 0</text>
  <text x="549" y="112" text-anchor="middle" font-size="10.5" fill="#334155">RPC拉取→排序→归并</text>
  <rect x="476" y="138" width="146" height="44" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
  <text x="549" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">Reduce Worker 1</text>
  <text x="549" y="174" text-anchor="middle" font-size="10.5" fill="#334155">RPC拉取→排序→归并</text>
  <text x="549" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">④ Shuffle排序 &amp; 归并</text>

  <!-- Step 5: Output -->
  <rect x="654" y="76" width="112" height="44" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="710" y="96" text-anchor="middle" font-size="12" font-weight="800" fill="#5b21b6">Output 0</text>
  <text x="710" y="112" text-anchor="middle" font-size="10.5" fill="#475569">最终结果文件</text>
  <rect x="654" y="138" width="112" height="44" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="710" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="#5b21b6">Output 1</text>
  <text x="710" y="174" text-anchor="middle" font-size="10.5" fill="#475569">最终结果文件</text>
  <text x="710" y="212" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">⑤ R 份输出 (GFS)</text>

  <!-- Arrows -->
  <line x1="124" y1="98" x2="152" y2="98" stroke="#0891b2" stroke-width="2" marker-end="url(#mr-arr)"/>
  <line x1="124" y1="160" x2="152" y2="160" stroke="#0891b2" stroke-width="2" marker-end="url(#mr-arr)"/>
  <line x1="284" y1="98" x2="312" y2="112" stroke="#0891b2" stroke-width="2" marker-end="url(#mr-arr)"/>
  <line x1="284" y1="160" x2="312" y2="148" stroke="#0891b2" stroke-width="2" marker-end="url(#mr-arr)"/>
  <line x1="440" y1="112" x2="472" y2="98" stroke="#0891b2" stroke-width="2" marker-end="url(#mr-arr)"/>
  <line x1="440" y1="148" x2="472" y2="160" stroke="#0891b2" stroke-width="2" marker-end="url(#mr-arr)"/>
  <line x1="622" y1="98" x2="650" y2="98" stroke="#0891b2" stroke-width="2" marker-end="url(#mr-arr)"/>
  <line x1="622" y1="160" x2="650" y2="160" stroke="#0891b2" stroke-width="2" marker-end="url(#mr-arr)"/>

  <!-- Master dashed lines -->
  <line x1="310" y1="44" x2="220" y2="74" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,3"/>
  <line x1="470" y1="44" x2="549" y2="74" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,3"/>

  <text x="390" y="238" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">★ 数据过大时 Reduce 端使用外排序；Master 负责调度与失败重试，用户只需写 Map 和 Reduce！</text>
</svg>`;

const SVG_BIGTABLE_ARCH = `
<svg viewBox="0 0 780 285" width="760" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="bt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0891b2"/>
    </marker>
    <marker id="bt-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>

  <!-- Left: 3-level B+ tree addressing -->
  <text x="390" y="22" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0e7490">上半部：类 B+ 树三层子表定位链路（客户端缓存地址，不经过 Master 读数据）</text>

  <rect x="18" y="38" width="150" height="58" rx="9" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
  <text x="93" y="61" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5b21b6">① Chubby 文件</text>
  <text x="93" y="80" text-anchor="middle" font-size="11" fill="#475569">存放根子表位置 + 选主</text>

  <line x1="168" y1="67" x2="206" y2="67" stroke="#0891b2" stroke-width="2" marker-end="url(#bt-arr)"/>

  <rect x="210" y="38" width="160" height="58" rx="9" fill="#ecfeff" stroke="#0891b2" stroke-width="2"/>
  <text x="290" y="61" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0e7490">② 根子表 (Root)</text>
  <text x="290" y="80" text-anchor="middle" font-size="11" fill="#475569">永不分裂 · 指向元数据表</text>

  <line x1="370" y1="67" x2="408" y2="67" stroke="#0891b2" stroke-width="2" marker-end="url(#bt-arr)"/>

  <rect x="412" y="38" width="168" height="58" rx="9" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
  <text x="496" y="61" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e3a8a">③ METADATA 子表</text>
  <text x="496" y="80" text-anchor="middle" font-size="11" fill="#475569">记录各用户 Tablet 位置</text>

  <line x1="580" y1="67" x2="618" y2="67" stroke="#0891b2" stroke-width="2" marker-end="url(#bt-arr)"/>

  <rect x="622" y="38" width="142" height="58" rx="9" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
  <text x="693" y="61" text-anchor="middle" font-size="12.5" font-weight="800" fill="#166534">④ 目标 Tablet</text>
  <text x="693" y="80" text-anchor="middle" font-size="11" fill="#475569">按行键字典序连续区间</text>

  <!-- Divider -->
  <line x1="18" y1="122" x2="762" y2="122" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="5,4"/>

  <!-- Bottom: Write & Read Architecture -->
  <text x="390" y="146" text-anchor="middle" font-size="13.5" font-weight="800" fill="#166534">下半部：Tablet Server 写入与持久化链路（先写日志 → 再写内存 → 刷盘 SSTable 存 GFS）</text>

  <rect x="18" y="166" width="132" height="72" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <text x="84" y="192" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">写入请求</text>
  <text x="84" y="212" text-anchor="middle" font-size="11" fill="#78350f">(行键, 列族:限定符,</text>
  <text x="84" y="227" text-anchor="middle" font-size="11" fill="#78350f">时间戳) → 值</text>

  <line x1="150" y1="188" x2="196" y2="188" stroke="#16a34a" stroke-width="2" marker-end="url(#bt-arr-g)"/>
  <line x1="150" y1="222" x2="196" y2="222" stroke="#16a34a" stroke-width="2" marker-end="url(#bt-arr-g)"/>

  <rect x="200" y="160" width="196" height="42" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="298" y="179" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">① 共享提交日志 (Commit Log)</text>
  <text x="298" y="195" text-anchor="middle" font-size="10.5" fill="#7f1d1d">每台子表服务器共享 1 份日志防丢</text>

  <rect x="200" y="210" width="196" height="46" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.8"/>
  <text x="298" y="230" text-anchor="middle" font-size="12" font-weight="800" fill="#0e7490">② 内存有序表 (Memtable)</text>
  <text x="298" y="247" text-anchor="middle" font-size="10.5" fill="#334155">存放【较新】数据 · 读写极快</text>

  <line x1="396" y1="233" x2="452" y2="233" stroke="#16a34a" stroke-width="2" marker-end="url(#bt-arr-g)"/>
  <text x="424" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d">满阈值压缩</text>

  <rect x="456" y="164" width="308" height="92" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
  <text x="610" y="188" text-anchor="middle" font-size="13" font-weight="800" fill="#166534">③ GFS 中的不可变有序文件 (SSTable)</text>
  <text x="610" y="208" text-anchor="middle" font-size="11.5" fill="#334155">存放【较早】数据 · 多个子表可共享 SSTable</text>
  <text x="610" y="227" text-anchor="middle" font-size="11" fill="#0e7490">加速优化：局部性群组 + 布隆过滤器 + 缓存 + 主压缩</text>
  <text x="610" y="245" text-anchor="middle" font-size="11" fill="#7c3aed">★ 读数据 = 合并 Memtable + 多个 SSTable 视图</text>
</svg>`;

const SVG_DYNAMO_RING = `
<svg viewBox="0 0 780 280" width="760" xmlns="http://www.w3.org/2000/svg">
  <!-- Ring on left -->
  <circle cx="170" cy="142" r="96" fill="none" stroke="#0891b2" stroke-width="4"/>
  <!-- Clockwise arrow indicator -->
  <text x="170" y="135" text-anchor="middle" font-size="13" font-weight="800" fill="#0e7490">无中心一致性哈希环</text>
  <text x="170" y="154" text-anchor="middle" font-size="11.5" fill="#64748b">顺时针查找归属节点 ↻</text>
  <text x="170" y="172" text-anchor="middle" font-size="11" fill="#7c3aed">虚拟节点防数据倾斜</text>

  <!-- Nodes on ring: top(170,46), right-top(253,94), right-bot(253,190), bot(170,238), left-bot(87,190), left-top(87,94) -->
  <!-- Key K between left-top and top -->
  <rect x="98" y="34" width="44" height="22" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <text x="120" y="49" text-anchor="middle" font-size="11" font-weight="800" fill="#92400e">Key K</text>

  <circle cx="170" cy="46" r="18" fill="#0891b2" stroke="#fff" stroke-width="2"/>
  <text x="170" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">A</text>
  <text x="170" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#0e7490">副本1 (协调者)</text>

  <circle cx="253" cy="94" r="18" fill="#16a34a" stroke="#fff" stroke-width="2"/>
  <text x="253" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">B</text>
  <text x="292" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">副本 2</text>

  <circle cx="253" cy="190" r="18" fill="#dc2626" stroke="#fff" stroke-width="2"/>
  <text x="253" y="194" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">C✕</text>
  <text x="303" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">副本3(暂宕)</text>

  <circle cx="170" cy="238" r="18" fill="#d97706" stroke="#fff" stroke-width="2"/>
  <text x="170" y="242" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">D</text>
  <text x="170" y="270" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">第N+1台：Hinted Handoff 代存!</text>

  <circle cx="87" cy="190" r="16" fill="#94a3b8" stroke="#fff" stroke-width="2"/>
  <text x="87" y="194" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">E</text>

  <circle cx="87" cy="94" r="16" fill="#94a3b8" stroke="#fff" stroke-width="2"/>
  <text x="87" y="98" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">F</text>

  <!-- Right side summary cards -->
  <rect x="372" y="20" width="388" height="74" rx="10" fill="#ecfeff" stroke="#0891b2" stroke-width="1.6"/>
  <text x="388" y="42" font-size="13" font-weight="800" fill="#0e7490">① 优先列表 (Preference List) &amp; 弱 Quorum</text>
  <text x="388" y="62" font-size="11.5" fill="#334155">• Key K 顺时针遇 A → A 为 Coordinator，优先列表 [A, B, C, D...]</text>
  <text x="388" y="80" font-size="11.5" fill="#334155">• N=3 时默认存 A、B、C；调 W/R 权衡一致性与延迟</text>

  <rect x="372" y="106" width="388" height="74" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
  <text x="388" y="128" font-size="13" font-weight="800" fill="#b45309">② 临时失联 vs 永久损坏 (高频对比!)</text>
  <text x="388" y="148" font-size="11.5" fill="#334155">• C 临时宕机 → Hinted Handoff 由 D 临时存储→监听→恢复回传</text>
  <text x="388" y="166" font-size="11.5" fill="#334155">• 磁盘永久损坏 → 比对 Merkle 哈希树根→逐层定位差异叶同步</text>

  <rect x="372" y="192" width="388" height="74" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.6"/>
  <text x="388" y="214" font-size="13" font-weight="800" fill="#5b21b6">③ 并发冲突 &amp; 成员发现</text>
  <text x="388" y="234" font-size="11.5" fill="#334155">• 向量时钟：[节点, 计数] 识别并发分支，交应用合并或按时间取舍</text>
  <text x="388" y="252" font-size="11.5" fill="#334155">• Gossip 协议：去中心传播成员状态，理想收敛轮数 O(log₂ n)</text>
</svg>`;

const SVG_VIRT_TYPE = `
<svg viewBox="0 0 780 265" width="760" xmlns="http://www.w3.org/2000/svg">
  <!-- Left: Type 1 Bare-Metal -->
  <text x="190" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#0e7490">Type-1 裸机式虚拟化（性能高 · 数据中心主流）</text>
  <rect x="28" y="38" width="102" height="58" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.6"/>
  <text x="79" y="62" text-anchor="middle" font-size="12" font-weight="800" fill="#0e7490">客户机 VM1</text>
  <text x="79" y="80" text-anchor="middle" font-size="10.5" fill="#475569">App + Guest OS</text>
  <rect x="139" y="38" width="102" height="58" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.6"/>
  <text x="190" y="62" text-anchor="middle" font-size="12" font-weight="800" fill="#0e7490">客户机 VM2</text>
  <text x="190" y="80" text-anchor="middle" font-size="10.5" fill="#475569">App + Guest OS</text>
  <rect x="250" y="38" width="102" height="58" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.6"/>
  <text x="301" y="62" text-anchor="middle" font-size="12" font-weight="800" fill="#0e7490">客户机 VM3</text>
  <text x="301" y="80" text-anchor="middle" font-size="10.5" fill="#475569">App + Guest OS</text>

  <rect x="28" y="108" width="324" height="54" rx="9" fill="#7c3aed"/>
  <text x="190" y="132" text-anchor="middle" font-size="13.5" font-weight="800" fill="#fff">Hypervisor / VMM（直接跑在硬件上）</text>
  <text x="190" y="150" text-anchor="middle" font-size="11" fill="#ede9fe">例：Xen、VMware ESXi、KVM（直接调度硬件）</text>

  <rect x="28" y="174" width="324" height="44" rx="9" fill="#1e293b"/>
  <text x="190" y="201" text-anchor="middle" font-size="13" font-weight="800" fill="#f8fafc">物理机底层硬件（CPU / 内存 / 网卡 / 磁盘）</text>
  <text x="190" y="242" text-anchor="middle" font-size="11.5" font-weight="700" fill="#16a34a">✅ 无宿主机 OS 损耗，隔离强、效率高</text>

  <!-- Right: Type 2 Hosted -->
  <text x="585" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#d97706">Type-2 寄居式虚拟化（依赖宿主机 OS · 易上手）</text>
  <rect x="424" y="38" width="102" height="46" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
  <text x="475" y="65" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">客户机 VM1</text>
  <rect x="535" y="38" width="102" height="46" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
  <text x="586" y="65" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">客户机 VM2</text>
  <rect x="646" y="38" width="102" height="46" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
  <text x="697" y="65" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">客户机 VM3</text>

  <rect x="424" y="92" width="324" height="36" rx="8" fill="#f59e0b"/>
  <text x="586" y="115" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fff">虚拟机管理器 VMM（如 VMware Workstation / VirtualBox）</text>

  <rect x="424" y="136" width="324" height="34" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="586" y="158" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e3a8a">主机操作系统 Host OS（Windows / Linux / macOS）</text>

  <rect x="424" y="178" width="324" height="40" rx="9" fill="#1e293b"/>
  <text x="586" y="203" text-anchor="middle" font-size="13" font-weight="800" fill="#f8fafc">物理机底层硬件（CPU / 内存 / 网卡 / 磁盘）</text>
  <text x="586" y="242" text-anchor="middle" font-size="11.5" font-weight="700" fill="#d97706">⚠️ 多了一层 Host OS 调度开销，依赖宿主机稳定</text>
</svg>`;

// ============================================================
// 11 ZERO-BASIS CHAPTERS COVERING ALL 18 PPTX DECKS
// ============================================================

const CHAPTERS = [
  {
    id: "ch1",
    short: "01 大数据与云计算",
    title: "第 1 专题：大数据与云计算基础（PPT 1 · 官题 20、21、47、48、72、88、97、98）",
    keywords: "并行计算 分布式计算 云计算 新摩尔定律 4V 1C IaaS PaaS SaaS 超大规模 虚拟化 高可靠性 通用性 高可伸缩性 按需服务 极其廉价 规模效应 选址 能耗 密集波分复用 资源利用率 超级计算机 四层架构 负载均衡 Google三大法宝 AWS收费",
    body: `
      <div class="analogy-box"><strong>💡 零基础大白话入门：</strong>把<strong>开一家学校选课网站</strong>想象成做大餐：<br/>
      • <strong>并行计算</strong>＝请 4 个厨师<strong>同时切菜</strong>（把一个大任务拆成多份同步算，一台多核电脑也能并行）；<br/>
      • <strong>分布式计算</strong>＝把厨房拆成<strong>多间独立灶房（多台机器）</strong>，靠传菜员（网络消息）协作，还得防某间停电；<br/>
      • <strong>云计算</strong>＝别自己盖厨房了！直接向专业中央厨房<strong>按需租用</strong>炉灶（IaaS）、配菜台（PaaS）或直接订成品盒饭（SaaS），用完即还！</div>

      <div class="card">
        <div class="card-title">1. 大数据时代：新摩尔定律 &amp; 4V + 1C</div>
        <ul>
          <li><strong>传统摩尔定律</strong>（Gordon Moore）：芯片集成电路数目每 <strong>18 个月</strong>翻一番；微处理器性能每 18 个月翻倍、价格减半。</li>
          <li><strong>新摩尔定律</strong>（Jim Gray）：每 <strong>18 个月</strong>，全球新增信息量等于计算机有史以来<strong>全部信息量的总和</strong>。</li>
          <li><strong>大数据特征（4V + 1C）</strong>：
            <strong>Volume</strong>（数据量大，PB 级常态）、<strong>Variety</strong>（类型多样：结构化/半结构化/非结构化）、<strong>Velocity</strong>（产生与处理速度快）、<strong>Value</strong>（<strong>价值密度低</strong>，大浪淘沙）＋ <strong>Complexity</strong>（复杂度高）。</li>
          <li><strong>三大核心名词关系（官题 47）</strong>：云计算基于分布式系统，本质上可看作分布式计算的一种商业实现方式，天然适配 MapReduce 等并行计算模型，为并行计算提供弹性基础设施。</li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">2. 云计算定义、7 大特点与三类服务模式（官题 20、88、98 必背！）</div>
        <ul>
          <li><strong>云计算短定义（官题 20）</strong>：通过互联网<strong>按需提供可动态伸缩的廉价计算服务</strong>。</li>
          <li><strong>云计算 7 大特点（官题 88，至少答 5 项）</strong>：<strong>超大规模、虚拟化、高可靠性、通用性、高可伸缩性、按需服务、极其廉价</strong>。</li>
          <li><strong>三种云服务模式对比（官题 98 核心得分表）</strong>：
            <table class="nice-table">
              <thead><tr><th>服务模式</th><th>英文全称</th><th>云厂商管什么</th><th>用户自己管什么</th><th>课程经典例子</th></tr></thead>
              <tbody>
                <tr><td><b>IaaS</b><br/>基础设施即服务</td><td>Infrastructure as a Service</td><td>物理硬件、存储、网络、虚拟化层</td><td>操作系统、运行环境/中间件、应用代码、数据</td><td>AWS <b>EC2、S3</b></td></tr>
                <tr><td><b>PaaS</b><br/>平台即服务</td><td>Platform as a Service</td><td>硬件 + 虚拟化 + OS + 应用运行部署平台（自动扩展/容错）</td><td>只需写<b>应用代码</b>与管理业务数据（自主权降低，须遵特定编程模型）</td><td>Google <b>GAE</b>、Microsoft Azure</td></tr>
                <tr><td><b>SaaS</b><br/>软件即服务</td><td>Software as a Service</td><td>从底层硬件到上层应用软件全部托管</td><td>直接通过浏览器使用、配账号与权限</td><td>Salesforce 在线 CRM、在线办公</td></tr>
              </tbody>
            </table>
          </li>
          <li><strong>三者联系</strong>：都基于资源池化、虚拟化和按需服务；从 IaaS → PaaS → SaaS 抽象层次递进，用户自行管理的技术层次依次减少。</li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">3. 成本压倒性优势 3 角度 &amp; 云计算 vs 超算（官题 48、97 压轴大题！）</div>
        <div class="grid-3">
          <div class="mini-box">
            <div class="mini-head">① 规模效应</div>
            <p>特大型数据中心集中采购、自动化运维。课件案例对比中型机房：<b>网络成本低约 7.3 倍</b>、<b>存储低约 5.7 倍</b>、<b>人均管理服务器数高约 7.1 倍</b>。</p>
          </div>
          <div class="mini-box">
            <div class="mini-head">② 选址与能耗</div>
            <p>建在<b>水电便宜、气候寒冷（省空调散热）、地价与人力低</b>的地区，靠<b>密集波分复用</b>实现低成本远距大容量传输。</p>
          </div>
          <div class="mini-box">
            <div class="mini-head">③ 资源利用率</div>
            <p>传统自建机房按各业务峰值预留，利用率仅 <b>10%–15%</b>；云资源池错峰复用＋动态负载均衡，利用率提升至约 <b>80%</b>（5–7 倍）。</p>
          </div>
        </div>
        <div class="pitfall-box"><strong>⚠️ 官题 48 &amp; 97 收尾必写（云计算 vs 超级计算机）：</strong>云并不在所有场景都优于超算！<strong>超级计算机</strong>追求极致浮点性能与低延迟互联，解决特定大规模科学/工程计算，由特定机构拥有；<strong>云计算</strong>提供通用、弹性、多租户商业服务，由云服务商运营，用户群体广泛。</div>
      </div>

      <div class="card">
        <div class="card-title">4. 云计算 4 层技术体系、IaaS 核心与必背零散填空（官题 21、72）</div>
        <ul>
          <li><strong>4 层技术体系（自底向上）</strong>：<code>物理资源层 → 资源池层 → 管理中间件层 → SOA 构建层</code>（管理中间件管用户、任务、资源、安全）。</li>
          <li><strong>简化 IaaS 实现机制（官题 21）</strong>：系统管理模块负责管理与分配所有可用资源，其<strong>核心是「负载均衡」</strong>。</li>
          <li><strong>必背填空（官题 72）</strong>：
            <ul>
              <li>AWS 收费服务 4 项：<strong>存储空间、带宽、CPU 资源、月租费</strong>。</li>
              <li>Google 论文公开的云计算<strong>三大法宝</strong>：<strong>GFS、MapReduce、Bigtable</strong>。</li>
            </ul>
          </li>
        </ul>
      </div>`
  },
  {
    id: "ch2",
    short: "02 GFS 与 TFS",
    title: "第 2 专题：分布式文件系统 GFS 与淘宝 TFS（PPT 2.1-1 & 2.1-2 · 官题 3–5, 29, 33–35, 56–57, 61–62, 77, 81, 91, 92）",
    keywords: "GFS Master Chunk 64MB 64KB Block 32bit 校验和 句柄 3副本 控制流 数据流 操作日志 远程实时备份 心跳 用户态 专用接口 POSIX 蓄电池 UPS HDFS TFS 小文件 两级索引 NameServer DataServer 主辅集群 CRC",
    body: `
      <div class="analogy-box"><strong>💡 零基础大白话入门：</strong><br/>
      • <strong>GFS（存超大文件）</strong>像一座<strong>集装箱物流总仓</strong>：不管货物多大，一律切成 <strong>64 MB</strong> 标准集装箱（Chunk），每箱印 <strong>3 份</strong>放不同仓库（ChunkServer）。前台调度员（<strong>Master</strong>）只告诉你“货在几号仓”，绝不亲自搬货！<br/>
      • <strong>TFS（存淘宝海量小图）</strong>像<strong>快递集包袋</strong>：如果十亿张 10 KB 的商品图每张单独登记目录，前台早爆了！TFS 把大量小图塞进大袋子（<strong>Block</strong>），并把“几号袋+袋里第几格”（一/二级索引）直接编进<strong>文件名</strong>里！</div>

      <div class="card">
        <div class="card-title">1. GFS 架构与读写/追加流程（官题 3、92 压轴必画！）</div>
        <div class="svg-box">${SVG_GFS_ARCH}</div>
        <ul>
          <li><strong>核心数字（带单位背死！）</strong>：默认 <strong>Chunk = 64 MB</strong>（每块有唯一句柄与索引号），默认 <strong>3 副本</strong>；Chunk 内按 <strong>64 KB 划 Block</strong>，每 Block 配 <strong>32 bit（4 字节）校验和</strong>（1 个满 64 MB Chunk = 1024 个 Block → 校验和共 4 KB）。</li>
          <li><strong>设计哲学（官题 33、34、62）</strong>：基于<strong>廉价商用机</strong>，把故障视为常态、容错交给软件；新 ChunkServer <strong>裸机接入注册 Master</strong> 即可自动安装运行；节能上用<strong>蓄电池替代传统 UPS（不间断电源）</strong>。</li>
          <li><strong>写入成功标准（官题 92）</strong>：控制流向 Master 拿句柄与副本位置 → 数据流直连 ChunkServer 写入 → <strong>所有相关副本均写入成功</strong>才算成功！</li>
          <li><strong>Master 元数据保护（官题 35、61）</strong>：命名空间和“文件→块映射”靠<strong>操作日志 + 远程实时备份</strong>保护；但各块副本精确位置<strong>不需要持久化</strong>，Master 重启后由 ChunkServer <strong>心跳上报</strong>重建！</li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">2. GFS 四大特点 &amp; 为何采用「用户态 + 专用接口」（官题 4、5、81）</div>
        <ul>
          <li><strong>课件总结的 GFS 四个特点</strong>：① 采用<strong>中心服务器模式</strong>（单 Master）；② <strong>不缓存大块文件数据</strong>（流式顺序读复用低，但 Master 把常用<strong>元数据缓存在内存并压缩</strong>）；③ 在<strong>用户态</strong>下实现；④ 只提供<strong>专用接口</strong>（库文件形式，<strong>不完全兼容 POSIX</strong>）。</li>
          <li><strong>为什么用户态 + 专用接口？（官题 81 满分要点）</strong>：
            <ul>
              <li><strong>用户态</strong>：可复用底层 POSIX 文件接口、调试工具丰富、进程隔离好、与 OS 耦合低、便于独立升级。</li>
              <li><strong>专用接口（库编译进应用）</strong>：无需在内核实现复杂 POSIX 兼容，降低实现难度；可针对业务支持<strong>多客户端并发追加</strong>等特性；减少 OS 上下文切换、提升效率。</li>
            </ul>
          </li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">3. 淘宝 TFS 小文件架构与三层容错（官题 29、56、57、77、91）</div>
        <ul>
          <li><strong>核心思想</strong>：将大量小文件合并成大 <strong>Block</strong>；客户端写前向 NameServer 申请<strong>文件名</strong>，文件名内编码了<strong>一级索引（定位 Block）</strong>和<strong>二级索引（定位 Block 内文件）</strong>。</li>
          <li><strong>物理存储细节</strong>：预分配物理块减少磁盘碎片；主块放主体、扩展块适应文件大小变化；扁平命名省元数据但命名灵活性略降。写入同样要求<strong>所有 Block 副本全写成功</strong>才确认（官题 56）。</li>
          <li><strong>TFS 三层容错机制（官题 91 简答必背！）</strong>：
            <table class="nice-table">
              <thead><tr><th>容错层次</th><th>部署方式</th><th>故障恢复手段</th></tr></thead>
              <tbody>
                <tr><td><b>① 集群容错</b></td><td>不同机房部署<b>主辅集群</b>（主全功能，辅一般只读）</td><td>主集群操作重放到辅集群，主机房故障时不中断服务、不丢数据</td></tr>
                <tr><td><b>② NameServer 容错</b></td><td>一主一备 HA 架构</td><td>主操作重放到备，故障实时切换；DataServer <b>心跳上报</b>所持 Block 重建映射表</td></tr>
                <tr><td><b>③ DataServer 容错</b></td><td>跨网段默认 <b>3 副本</b>，全写成功才确认</td><td>节点/磁盘坏自动复制补齐最小副本数；<b>CRC 校验</b>发现损坏后改读完好副本并自动修复</td></tr>
              </tbody>
            </table>
          </li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">4. 高频横评：GFS vs TFS（附 HDFS 区分）</div>
        <table class="nice-table">
          <thead><tr><th>对比维度</th><th>Google GFS</th><th>淘宝 TFS</th></tr></thead>
          <tbody>
            <tr><td><b>典型文件大小</b></td><td>超大文件（GB/TB 级），顺序流式读写与追加</td><td>海量小文件（KB 级图片/缩略图），高并发随机读</td></tr>
            <tr><td><b>核心存储单元</b></td><td>Chunk（默认 64 MB）；64 KB Block 仅用于 32 bit 校验</td><td>Block（合并大量小文件而成）</td></tr>
            <tr><td><b>元数据与寻址</b></td><td>单 Master 内存维护目录树 + 文件到 Chunk 映射</td><td>NameServer 管 Block 位置；<b>文件名内置一/二级索引</b></td></tr>
            <tr><td><b>数据完整性校验</b></td><td>每 64 KB Block 维护 32 bit 校验和</td><td>CRC 校验 + 自动修复</td></tr>
            <tr><td><b>高可用演进</b></td><td>Master 操作日志 + 远程实时备份</td><td>主辅跨机房集群 + NameServer 主备 HA + 跨网段 3 副本</td></tr>
          </tbody>
        </table>
        <div class="tip-box"><strong>💡 课件思考题加餐：</strong>① <strong>HDFS vs GFS</strong>：HDFS 是 Hadoop 开源实现，设计思想源自 GFS，但在块大小配置（如常见 128 MB）、多客户端并发追加与复制策略上有所差异；② <strong>Global File System</strong> 是红帽商业集群文件系统，与 Google File System 仅缩写撞车！</div>
      </div>`
  },
  {
    id: "ch3",
    short: "03 MapReduce",
    title: "第 3 专题：并行计算框架 MapReduce（PPT 2.2 · 官题 11–13, 39–40, 67, 84, 93, 94）",
    keywords: "MapReduce Map Reduce Split 16MB 64MB Master Worker 本地磁盘 分区 Partition RPC Shuffle 排序 外排序 WordCount 26字母 桶排序 倒排索引 批处理",
    body: `
      <div class="analogy-box"><strong>💡 零基础大白话入门：</strong>全校 1 万张选票要计票，一个人一天数不完！<br/>
      1. <strong>Split</strong>：把 1 万张票撕成 4 摞；<br/>
      2. <strong>Map</strong>：4 位同学各自翻看自己那摞，每见一个名字就写一张小纸条 <code>&lt;张三, 1&gt;</code>；<br/>
      3. <strong>Shuffle &amp; Sort</strong>：把全班所有写着“张三”的小纸条全部集中装进 1 号桶，所有“李四”装进 2 号桶，且桶内按名字排好队；<br/>
      4. <strong>Reduce</strong>：1 号统计员数清自己桶里有多少张“张三”的纸条，报出总数！</div>

      <div class="card">
        <div class="card-title">1. 编程模型与 7 步执行流程（官题 11–13、39–40、84、94 必背！）</div>
        <div class="svg-box">${SVG_MR_FLOW}</div>
        <ul>
          <li><strong>两大函数接口（官题 11）</strong>：
            <ul>
              <li><code>Map(in_key, in_value) → list(inter_key, inter_value)</code>：读取原始分片，产出若干中间键值对。</li>
              <li><code>Reduce(inter_key, list(inter_value)) → output</code>：对<strong>同一个 key</strong> 的全部 value 列表进行归并汇总。</li>
            </ul>
          </li>
          <li><strong>框架封装的 4 大底层脏活（官题 39）</strong>：<strong>并行处理、容错处理、本地化计算、负载均衡</strong>。</li>
          <li><strong>7 步执行标准答法（官题 84 / 94 满分骨架）</strong>：
            <ol>
              <li><strong>切分</strong>：将输入文件分成 <strong>M 个 Split（约 16 MB ~ 64 MB，可配置）</strong>（官题 12）；</li>
              <li><strong>调度</strong>：Master 将 M 个 Map 和 R 个 Reduce 任务分派给空闲 Worker（尽量贴近数据本地化）；</li>
              <li><strong>Map 映射</strong>：Map Worker 读取分片调用用户 Map 函数，中间 <code>&lt;key, value&gt;</code> 先缓存在内存；</li>
              <li><strong>分区落盘</strong>：定时刷写到<strong>本地磁盘</strong>，并由分区函数分成 <strong>R 个区</strong>，位置经 Master 转告 Reduce；</li>
              <li><strong>RPC 拉取与排序（Shuffle 核心，官题 13、40）</strong>：Reduce Worker 通过 <strong>RPC 远程读取</strong>各 Map 上属于自己的分区数据，并<strong>按 key 排序</strong>（数据过大用<strong>外排序</strong>），使相同 key 的 value 聚集在一起；</li>
              <li><strong>Reduce 归并</strong>：对每个相同 key 调用 Reduce 函数汇总，写入最终输出文件（通常存 GFS）；</li>
              <li><strong>唤醒返回</strong>：全部任务完成后 Master 唤醒用户程序返回。</li>
            </ol>
          </li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">2. 必考手算题精讲（官题 93 ＋ 课件 P34 数字频次 ＋ 官题 67 26字母排序）</div>
        <p><strong>【官方题 93】</strong>4 行文本分成 2 个分片：<br/>
        • 分片 1：<code>hadoop is very good</code> / <code>mapreduce is very good</code><br/>
        • 分片 2：<code>hadoop is easy to learn</code> / <code>mapreduce is easy to learn</code></p>
        <table class="nice-table">
          <thead><tr><th>单词 Key</th><th>分片 1 Map 产出</th><th>分片 2 Map 产出</th><th>Shuffle 聚集后 Value 列表</th><th>Reduce 最终输出</th></tr></thead>
          <tbody>
            <tr><td><code>is</code></td><td>&lt;is,1&gt; ×2</td><td>&lt;is,1&gt; ×2</td><td><code>[1, 1, 1, 1]</code></td><td><b>&lt;is, 4&gt;</b></td></tr>
            <tr><td><code>hadoop</code> / <code>mapreduce</code></td><td>各 1 次</td><td>各 1 次</td><td>各自 <code>[1, 1]</code></td><td><b>各 2</b></td></tr>
            <tr><td><code>very</code> / <code>good</code></td><td>各 2 次</td><td>各 0 次</td><td>各自 <code>[1, 1]</code></td><td><b>各 2</b></td></tr>
            <tr><td><code>easy</code> / <code>to</code> / <code>learn</code></td><td>各 0 次</td><td>各 2 次</td><td>各自 <code>[1, 1]</code></td><td><b>各 2</b></td></tr>
          </tbody>
        </table>
        <div class="tip-box"><strong>✅ 考场防丢分双必写：</strong><br/>
        1. <strong>验算总数</strong>：输入总词数 = 4 + 4 + 5 + 5 = <strong>18</strong>；输出求和 = 4 + 7×2 = <strong>18</strong>，确保零漏词！<br/>
        2. <strong>为什么相同单词必须汇聚到同一 Reduce？</strong>因为只有分区+排序把同一 key 的全部 value 送进同一个 Reduce，才能得到该 key 的完整计数；不同 Reduce 处理的 key 互不重叠，最终结果可直接拼接！（若拆到两个 Reduce 又直接拼接，就会出现两条残缺小计！）<br/>
        3. <strong>官题 67（26 字母排序）</strong>：Map 按首字母把字符串分进 <strong>26 个桶</strong>，随后启动 <strong>26 个 Reduce</strong> 分别排序对应桶，最后按字母表拼接即可。</div>
        <p><button class="btn soft small" onclick="goView('lab');setTimeout(()=>switchLabTab('mr'),50)">⚙️ 去互动实验室亲手跑一遍 MapReduce 步步流水线 →</button></p>
      </div>`
  },
  {
    id: "ch4",
    short: "04 Chubby 与 Paxos",
    title: "第 4 专题：分布式锁服务 Chubby 与 Paxos 共识（PPT 2.3 · 官题 17, 43, 44, 69, 70, 85）",
    keywords: "Chubby Paxos 共识 一致性 Proposer Acceptor Learner Prepare Promise Accept 多数派 活锁 Leader President 粗粒度锁 建议性锁 名字服务 KeepAlive 租约 代理 Proxy 分区 Partition ACL",
    body: `
      <div class="analogy-box"><strong>💡 零基础大白话入门：</strong>宿舍 5 个人（Chubby 单元默认 5 副本）要选 1 个寝室长（Master）管空调遥控器，绝不能同时选出两个寝室长打架（脑裂）！<br/>
      • <strong>Paxos</strong> 就是一套不怕有人睡觉/掉线的<strong>两轮举手投票规矩</strong>：只要每次拿到<strong>严格过半数（多数派，5人拿3票）</strong>同意，任意两个多数派必有重叠成员，就不可能出现两套冲突决议！<br/>
      • <strong>Chubby</strong> 就是 Google 把复杂的投票规矩打包成一个<strong>公共“黑板+门锁”服务</strong>，GFS 和 Bigtable 不用自己写 Paxos，去 Chubby 抢锁、看公告就行！</div>

      <div class="card">
        <div class="card-title">1. Paxos 共识算法：三角色、两阶段与防活锁（官题 17、69、70）</div>
        <ul>
          <li><strong>三类角色</strong>：<strong>Proposer（提议者）</strong>发起提案；<strong>Acceptor（接受者）</strong>承诺并投票；<strong>Learner（学习者）</strong>获知最终选定值。</li>
          <li><strong>多数派规则</strong>：集群共 <code>N</code> 台接受者，需严格超过一半即 <code>⌊N/2⌋ + 1</code> 票（3 台要 2 票、5 台要 3 票）。<code>2f + 1</code> 台最多容忍 <code>f</code> 台宕机。</li>
          <li><strong>Paxos 决议两阶段（官题 69 填空必背！）</strong>：
            <table class="nice-table">
              <thead><tr><th>阶段</th><th>Proposer（提议者）做什么</th><th>Acceptor（接受者）如何响应</th></tr></thead>
              <tbody>
                <tr><td><b>① 准备阶段</b><br/>Prepare / Promise</td><td>选一个全局唯一且更大的编号 <code>n</code>，向多数派发送 Prepare(n)</td><td>若 <code>n</code> 大于已承诺的编号，则 <b>Promise 承诺</b>不再接受编号 &lt; n 的提案，并返回自己<b>已接受过的最大编号提案</b></td></tr>
                <tr><td><b>② 提出/接受阶段</b><br/>Accept</td><td>收齐多数承诺后：若返回中已有接受过的提案，<b>必须沿用其中编号最大者的值</b>；否则可自由选值，发 Accept(n, v)</td><td>若没有承诺过比 <code>n</code> 更大的编号，则接受该提案；同一提案被多数接受，决议即确定！</td></tr>
              </tbody>
            </table>
          </li>
          <li><strong>活锁与 Leader 选举（官题 70）</strong>：若多个 Proposer 轮番用更大编号打断对方，谁都过不了第二阶段，陷入<strong>活锁（Livelock）</strong>；解决办法是选举唯一的 <strong>President / Leader（主提议者）</strong>统一发提案。</li>
        </ul>
        <p><button class="btn soft small" onclick="goView('lab');setTimeout(()=>switchLabTab('paxos'),50)">🔐 去互动实验室演练 Paxos / Chubby 多数派与容错计算器 →</button></p>
      </div>

      <div class="card">
        <div class="card-title">2. 为什么做成独立锁服务而非 Paxos 库？（官题 85 简答必背！）</div>
        <ol>
          <li><strong>保持原有架构不变</strong>：独立锁服务不侵入现有业务代码，而嵌入 Paxos 库需大改原系统架构；</li>
          <li><strong>事件通知与小数据共享</strong>：把主节点变动等写入文件节点，其他组件通过订阅事件获知，避免大量组件两两直接通信拖垮性能；</li>
          <li><strong>开发者更熟悉接口</strong>：类似“文件 + 锁”的 API 比直接调共识原语更直观易用。</li>
        </ol>
        <p><strong>Chubby 三大核心职责</strong>：<strong>粗粒度建议性锁</strong>（选主/互斥）、<strong>小数据存储</strong>（如 Bigtable 根子表位置）、<strong>名字服务</strong>。安全控制采用 <strong>ACL（读/写/变更三种 ACL，子节点默认继承父节点）</strong>。</p>
      </div>

      <div class="card">
        <div class="card-title">3. KeepAlive 机制 &amp; 性能优化对比（官题 43、44 必考陷阱！）</div>
        <ul>
          <li><strong>KeepAlive 租约机制（官题 44）</strong>：由<strong>客户端发起</strong>；主服务器把请求阻塞到<strong>租约快到期时才回复</strong>，一次交互同时完成<strong>续租 + 捎带事件通知</strong>，大幅节省交互次数。</li>
        </ul>
        <table class="nice-table">
          <thead><tr><th>优化手段</th><th>KeepAlive 通信量</th><th>读请求负载</th><th>写请求负载</th><th>说明</th></tr></thead>
          <tbody>
            <tr><td><b>代理 (Proxy)</b></td><td><span class="tag good">✅ 可减少</span></td><td><span class="tag good">✅ 可减少</span></td><td><span class="tag bad">❌ 不能减少</span></td><td>实际业务中写请求占比极小，代理收益很大</td></tr>
            <tr><td><b>分区 (Partition)</b></td><td><span class="tag bad">❌ 不能减少</span></td><td><span class="tag good">✅ 可减少</span></td><td><span class="tag good">✅ 可减少</span></td><td>将命名空间切给不同 Chubby 单元分摊读写</td></tr>
          </tbody>
        </table>
      </div>`
  },
  {
    id: "ch5",
    short: "05 Bigtable",
    title: "第 5 专题：分布式结构化数据表 Bigtable（PPT 2.4 · 官题 14–16, 41–42, 68, 95）",
    keywords: "Bigtable 稀疏 分布式 持久化 多维排序映射 行键 64KB 单行原子 列族 限定符 时间戳 网址倒排 Tablet Chubby 根子表 元数据子表 Memtable SSTable GFS 共享日志 局部性群组 布隆过滤器 压缩 物联网",
    body: `
      <div class="analogy-box"><strong>💡 零基础大白话入门：</strong>把 Bigtable 想象成一本<strong>超级立体账本</strong>：每一页是一台设备（<strong>行键</strong>，按字典序排），每列是一类指标（<strong>列族:限定符</strong>），而每个格子里还叠着一摞<strong>带日期时间标签的便签（时间戳版本）</strong>！查数据必须报齐三坐标：<code>(行键, 列名, 时间戳) → 值</code>。</div>

      <div class="card">
        <div class="card-title">1. 数据模型：三维映射、行键设计与原子性（官题 14、15、41）</div>
        <ul>
          <li><strong>本质</strong>：稀疏、分布式、持久化的多维排序映射：<code>(row:string, column:string, time:int64) → string</code>。</li>
          <li><strong>行键（Row Key，官题 14）</strong>：任意字符串，上限 <strong>64 KB</strong>，按<strong>词典序</strong>排列；连续行区间构成子表 <strong>Tablet</strong>。</li>
          <li><strong>事务与原子性（官题 14、41）</strong>：<strong>支持单行读写的原子性</strong>，<strong>不支持一般意义的跨表事务</strong>！</li>
          <li><strong>经典行键设计——网址倒排（官题 15）</strong>：把 <code>www.cnn.com</code> 倒排存为 <code>com.cnn.www</code>，使同一域名下的网页在词典序下<strong>连续存放</strong>，既方便范围分析，又因前缀高度相似而<strong>大幅提高压缩率</strong>。</li>
          <li><strong>列族（Column Family）</strong>：格式为 <code>列族:限定符</code>；列族是<strong>访问控制、压缩、版本保留与局部性群组</strong>的基本单元（同类高频字段放同族，静态信息与时序数据分族）。</li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">2. 系统架构：三层 B+ 树寻址与读写持久化链路（官题 16、42、68）</div>
        <div class="svg-box">${SVG_BIGTABLE_ARCH}</div>
        <ul>
          <li><strong>三大底座依赖（官题 68）</strong>：底层文件用 <strong>SSTable</strong> 存于 <strong>GFS</strong>；选主、保存根子表位置和元数据管理依赖 <strong>Chubby</strong>。</li>
          <li><strong>新旧数据位置（官题 16）</strong>：<strong>较新</strong>数据先写提交日志再存内存有序表 <strong>Memtable</strong>；达到阈值压缩成不可变有序文件 <strong>SSTable</strong> 存入 GFS（存<strong>较早</strong>数据）。</li>
          <li><strong>共享机制防坑（官题 42）</strong>：每台子表服务器通常<strong>只共享 1 个提交日志文件</strong>（非每子表独立多日志）；不同子表的 <strong>SSTable 也可以共享</strong>！</li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">3. 压轴实战：物联网设备数据建模与温度高频查询优化（官题 95 / 模拟卷 23）</div>
        <table class="nice-table">
          <thead><tr><th>行键 (Row Key)</th><th>列族 : 限定符</th><th>时间戳 (64位ms)</th><th>值 (Value)</th></tr></thead>
          <tbody>
            <tr><td><code>device_id_123</code></td><td><code>device_info:name</code></td><td>t₀</td><td>Robot1</td></tr>
            <tr><td><code>device_id_123</code></td><td><code>sensor_data:temperature</code></td><td>t₁ / t₂</td><td>22.5 ℃ / 23.0 ℃</td></tr>
            <tr><td><code>device_id_123</code></td><td><code>sensor_data:humidity</code></td><td>t₂</td><td>58%</td></tr>
            <tr><td><code>device_id_123</code></td><td><code>sensor_data:location</code></td><td>t₂</td><td>A 区</td></tr>
          </tbody>
        </table>
        <div class="tip-box"><strong>🏆 官题 95 满分解题套路：</strong><br/>
        • <strong>为何用设备 ID 作行键、传感器放同一列族？</strong>同一设备数据按字典序连续存放，便于按设备+时间扫描；静态信息（<code>device_info</code>）与高频时序数据（<code>sensor_data</code>）分族，便于分别设压缩/权限/版本保留。<br/>
        • <strong>温度查询突增怎么优化？</strong>① <strong>局部性群组</strong>：若温度长期单独高频查，可将其拆成独立列族并单独分组（垂直分区），避免读湿度/位置无关列，小而热的群组可常驻内存；② <strong>布隆过滤器</strong>：快速排除一定不含目标行/列的 SSTable；③ <strong>缓存 + 合理版本保留 + 主压缩</strong>清理过期数据；④ 客户端缓存/预取地址 + 子表分裂负载均衡。</div>
      </div>`
  },
  {
    id: "ch6",
    short: "06 Megastore 与 OceanBase",
    title: "第 6 专题：跨地域存储 Megastore 与国产 OceanBase（PPT 2.5 · 官题 8–10, 30, 37–38, 58, 65–66, 78–79, 83）",
    keywords: "Megastore 实体组 根表 子表 外键 Bigtable 改进Paxos 必需 可选 可重复 局部索引 全局索引 current snapshot inconsistent 完整副本 见证者 只读副本 协调者 快速读 失效 快速写 Chubby锁 OceanBase MySQL RootServer MergeServer ChunkServer UpdateServer UPS tablet 合并 分裂 增量合并",
    body: `
      <div class="analogy-box"><strong>💡 零基础大白话入门：</strong><br/>
      • <strong>Megastore</strong>＝给 Bigtable 装上“跨城市实时同步 + 局部强事务”外挂！把一个用户和他的全部照片打包成一个<strong>实体组</strong>（组内支持 ACID 事务），北京、上海多机房靠<strong>改进 Paxos</strong> 同步，本地派一个“记账协调者”担保能不能直接就近读！<br/>
      • <strong>OceanBase</strong>＝阿里国产分布式关系数据库！像银行<strong>“昨日账本 + 今日流水”</strong>：昨天的大块历史基准数据放 <strong>ChunkServer</strong>，今天的新增修改全写进高速的 <strong>UpdateServer (UPS)</strong>，查账时把两份一合并就是最新余额！</div>

      <div class="card">
        <div class="card-title">1. Megastore 核心模型：实体组、3 种读与 3 种副本（官题 8–10、65、66）</div>
        <ul>
          <li><strong>存储与复制底座（官题 65）</strong>：底层数据和日志都存在 <strong>Bigtable</strong> 中，采用<strong>改进的 Paxos</strong> 做远距离同步复制。</li>
          <li><strong>实体组与 Schema（官题 8、66）</strong>：所有表要么是<strong>实体组根表</strong>，要么是<strong>子表</strong>；<strong>子表必须声明参照根表的外键</strong>。组内提供强事务，跨组协调成本高。属性约束分 <strong>必需、可选、可重复</strong>；索引分 <strong>局部索引</strong>（组内强一致）和 <strong>全局索引</strong>（跨组、弱一致）。</li>
        </ul>
        <div class="grid-2">
          <div>
            <table class="nice-table">
              <thead><tr><th>三种读法（官题 9）</th><th>日志处理与适用场景</th></tr></thead>
              <tbody>
                <tr><td><b>current 读</b></td><td>确保所有已提交写生效（最新一致）</td></tr>
                <tr><td><b>snapshot 读</b></td><td>读最后一个完整提交点（一致截面）</td></tr>
                <tr><td><b>inconsistent 读</b></td><td><b>忽略日志状态</b>直接读本地值，低延迟容忍过期</td></tr>
              </tbody>
            </table>
          </div>
          <div>
            <table class="nice-table">
              <thead><tr><th>三种副本（官题 10）</th><th>存放内容与能否投票</th></tr></thead>
              <tbody>
                <tr><td><b>完整副本</b></td><td>存数据 + 日志；参与投票、提供正常读写</td></tr>
                <tr><td><b>见证者副本</b></td><td><b>只存 Paxos 日志</b>不存数据；无法决议时参与投票</td></tr>
                <tr><td><b>只读副本</b></td><td>存过去时间点数据；<b>不投票</b>，供容忍过期读</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">2. Megastore 协调者「快速读」、失效竞争与「快速写」（官题 37、38、83）</div>
        <ul>
          <li><strong>快速读与跟踪（官题 83）</strong>：每个数据中心运行一个<strong>协调者（Coordinator）</strong>，维护一份集合记录“本机房已观察到全部 Paxos 写的实体组”。实体组在集合内时直接本地读取（快速读）；不在则需验证或追赶日志。</li>
          <li><strong>失效与竞争处理（官题 38）</strong>：若某次写未被某副本接受，则将该副本的该实体组从协调者中<strong>失效</strong>；失效信息总是安全的，但恢复生效时必须核对<strong>日志序号/时间戳</strong>，防止旧的生效通知覆盖新的失效状态！</li>
          <li><strong>协调者故障保守策略（官题 83）</strong>：协调者须持有多数数据中心的 <strong>Chubby 锁</strong>；一旦失去多数锁，立即进入默认保守状态，<strong>认为所有实体组均已失效</strong>！协调者突然不可用时，写者需等 Chubby 锁过期（可能产生几十秒写停顿）。</li>
          <li><strong>快速写（官题 37）</strong>：一次写成功后已知下一个日志位置，下一次写可<strong>跳过 Paxos 准备阶段（Prepare）</strong>直接进入接受阶段（Accept），由 Leader 裁决 0 号提议。</li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">3. 国产 OceanBase 五大组件与读写增量合并（官题 30、58、78、79）</div>
        <ul>
          <li><strong>高度兼容（官题 30）</strong>：兼容 <strong>MySQL</strong> 协议、JDBC、C 客户端，原 MySQL 应用可平滑迁移。</li>
          <li><strong>五大组成部分（官题 78）</strong>：<strong>客户端、RootServer、UpdateServer (UPS)、ChunkServer、MergeServer</strong>。
            <table class="nice-table">
              <thead><tr><th>组件</th><th>核心职责</th></tr></thead>
              <tbody>
                <tr><td><b>RootServer</b></td><td>管理集群所有服务器、维护数据分布与元数据</td></tr>
                <tr><td><b>MergeServer</b></td><td>接收客户端 SQL、词法/语法解析、生成执行计划并汇总结果</td></tr>
                <tr><td><b>ChunkServer</b></td><td>存储按主键划分的<b>基准数据 tablet（3 副本）</b>：过小<b>合并</b>、过大<b>分裂</b>（官题 79）</td></tr>
                <tr><td><b>UpdateServer (UPS)</b></td><td>处理所有<b>写事务与修改增量</b>（内存+日志高速更新）</td></tr>
              </tbody>
            </table>
          </li>
        </ul>
        <div class="pitfall-box"><strong>⚠️ 官题 58 必避坑：</strong>ChunkServer 执行表格扫描时，<strong>绝不能只读本地基准数据</strong>！必须向 <strong>UpdateServer (UPS)</strong> 读取修改增量并与本地基准数据按版本合并，才能返回最新结果！</div>
      </div>`
  },
  {
    id: "ch7",
    short: "07 Dapper 追踪",
    title: "第 7 专题：大规模分布式追踪系统 Dapper（PPT 2.6 · 官题 22–23, 49–50, 73–74, 89, 99）",
    keywords: "Dapper 广泛可部署性 不间断监控 Trace id Span id parent id 监控树 调用树 关键路径 Client Send Server Recv Server Send Client Recv 轻量级核心功能库 二次抽样 异步汇总 Bigtable RPC方法名 负载 长尾延迟",
    body: `
      <div class="analogy-box"><strong>💡 零基础大白话入门：</strong>你在网上下了一笔订单（1 次搜索请求），系统内部调用了前端、搜索、推荐、广告十几台服务器，最后卡了 120 ms，到底怪谁？<br/>
      <strong>Dapper</strong> 就像给这笔订单贴一张全链路<strong>快递总单号（Trace id）</strong>，每个中转站盖一个自己的<strong>站点章（Span id）</strong>并写上“上一站是谁（<strong>parent id</strong>）”以及收发货时间！事后一串，整个调用树和最慢的瓶颈站一目了然！</div>

      <div class="card">
        <div class="card-title">1. 设计要求、Span 模型与关键路径计算（官题 22、23、50、99）</div>
        <ul>
          <li><strong>两大基本设计要求（官题 22）</strong>：<strong>广泛可部署性</strong>（对应用透明、覆盖尽量多服务）＋ <strong>不间断监控</strong>（全天候运行以捕获难复现的长尾故障）。</li>
          <li><strong>监控树（Span）三标识（官题 23、99）</strong>：
            <ul>
              <li><strong>Trace id（监控 id）</strong>：同一次请求的整棵树<strong>共享同一个全局唯一、随机分配的 Trace id</strong>；</li>
              <li><strong>Span id（区间 id）</strong>：区分树内不同的调用区间；</li>
              <li><strong>parent id</strong>：指向直接父区间，据此把跨服务、跨机器的大量 RPC 还原为调用树。</li>
            </ul>
          </li>
          <li><strong>区分「服务内部慢」vs「网络慢」（官题 99 核心计算）</strong>：记录 4 个时间注释——<code>Client Send → Server Recv → Server Send → Client Recv</code>：
            <ul>
              <li>客户端总往返耗时 ＝ <code>Client Recv − Client Send</code>；</li>
              <li>服务端处理耗时 ＝ <code>Server Send − Server Recv</code>；</li>
              <li>网络及其他开销 ＝ 两者之差！注意<strong>并行子调用时间重叠，不能把父子区间直接相加</strong>！</li>
            </ul>
          </li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">2. 两项关键技术、异步汇总与安全隐私（官题 49、73、74、89、99）</div>
        <ul>
          <li><strong>两项关键技术（官题 73）</strong>：<strong>轻量级核心功能库</strong> ＋ <strong>二次抽样</strong>。
            <ul>
              <li><strong>轻量级核心库（官题 49）</strong>：植入通用线程、控制流和 RPC 库，完成区间创建、抽样与本地写日志，对应用程序员基本透明。</li>
              <li><strong>二次抽样（官题 89 简答必背！）</strong>：每天监控数据超 1 TB，全量不可承受——
                <br/>① <strong>第一次抽样（请求入口）</strong>：决定是否监控该请求，降低<strong>运行时开销</strong>（低流量服务用适应性抽样防漏关键事件）；
                <br/>② <strong>第二次抽样（写入 Bigtable 前）</strong>：将 <code>Trace id</code> 散列为 <code>z</code> 与阈值比较，整棵树统一取舍，控制<strong>写入与存储规模</strong>，调阈值即可控全局写入量。</li>
            </ul>
          </li>
          <li><strong>为何异步写本地日志再汇总到 Bigtable，而不随 RPC 应答带回？（官题 99 必背！）</strong>
            <ol>
              <li>区间数据量远大于通常 &lt; 10 KB 的正常 RPC 应答，随应答头返回会改变网络流量结构、“矮化”正常应答；</li>
              <li>内置汇总要求 RPC 严格嵌套，但许多中间件会在后台全部返回前提前回复调用者，造成后台区间丢失；</li>
              <li>Bigtable 的稀疏表结构天然适合存储数量多、长度不一的 Span。</li>
            </ol>
          </li>
          <li><strong>安全与隐私（官题 74）</strong>：只存储 RPC <strong>方法名称</strong>，绝不存储 RPC <strong>负载（payload）</strong>数据；如需业务信息可通过应用层注释（Opt-in）选择性开放。</li>
        </ul>
      </div>`
  },
  {
    id: "ch8",
    short: "08 Dremel 与 PowerDrill",
    title: "第 8 专题：海量数据交互分析 Dremel 与 PowerDrill（PPT 2.7 & 2.8 · 官题 6–7, 26–28, 36, 53–55, 63–64, 76, 82, 100）",
    keywords: "Dremel 嵌套列存储 GFS Schema Protocol Buffers required optional repeated 重复深度 r 定义深度 d FSM 有限状态机 reader 前瞻 t 87TB 0.5TB MapReduce互补 PowerDrill ad hoc 即席查询 两个假设 双层字典 全局字典 块字典 块元素 HyperLogLog 基数 汉明距离 TSP 行重排 RLE 游程编码 92.41% 5.02% 2.66%",
    body: `
      <div class="analogy-box"><strong>💡 零基础大白话入门：</strong>用 MapReduce 查 PB 级日志要等几小时，数据分析师急疯了！<br/>
      • <strong>Dremel</strong> 靠<strong>“嵌套列存储 + 多层查询树”</strong>把小时变<strong>秒级</strong>：只读查询用到的那几列（87 TB 缩到 0.5 TB！），但拆成列后要靠每格附带的 <code>(r, d)</code> 密码条和 <strong>FSM 拼图机</strong>才能装回原记录！<br/>
      • <strong>PowerDrill</strong> 针对“边查边改”的<strong>即席查询（ad hoc）</strong>：先靠<strong>双层字典</strong>把无关数据块直接跳过 92%，再把长得像的行挨着排（TSP 行重排），让 <strong>RLE 游程压缩</strong>把数据塞进内存飞速扫完！</div>

      <div class="card">
        <div class="card-title">1. Dremel 嵌套列存储：r、d 规则与压轴题 100（14 步 FSM 重组！）</div>
        <ul>
          <li><strong>底层与定位（官题 26、28、53、55、76）</strong>：底层用 <strong>GFS</strong>；用 <strong>Schema（Protocol Buffers）</strong>定义嵌套结构（<code>required</code> 必需 / <code>optional</code> 可选 / <code>repeated</code> 可重复）；<strong>与 MapReduce 相互补充而非替代</strong>！3000 节点实验：记录存读 87 TB（小时级）→ 列存 MR 读 0.5 TB（分钟级）→ Dremel 秒级！</li>
          <li><strong>无损表示 <code>(值, r, d)</code> 核心算法（必会手算！）</strong>：
            <ul>
              <li><strong>重复深度 <code>r</code></strong>：只给路径上的 <code>repeated</code> 层从外向内编号（1, 2, …）。本列在新记录首次出现取 <strong>0</strong>（官题 76）；在同一 Name 换新 Identity 取 <strong>2</strong>；换新 Name 取 <strong>1</strong>。</li>
              <li><strong>定义深度 <code>d</code></strong>：沿路径数<strong>实际存在</strong>的 <code>repeated</code> 和 <code>optional</code> 层数，<strong><code>required</code> 字段不增加 d</strong>！遇到缺失即停，若 <code>d &lt; max_d</code> 则填 <code>NULL</code> 占位。</li>
            </ul>
          </li>
          <li><strong>有限状态机 FSM 重组（官题 27、54、100）</strong>：每个状态对应一个叶字段的 <strong>reader</strong>；一次状态变化从始至终就是一条记录装配全过程。写完当前项后，看<strong>本列下一项的 r 作为前瞻值 t（列末按 0）</strong>，按转移 <code>(f, t) → n</code> 跳转！</li>
        </ul>
        <details class="fold" open>
          <summary>🔥 官题 100 完整 14 步 FSM 重组全解析（补全原题缺失数据，直接对标课件 P78–83！）</summary>
          <p><strong>模式树</strong>：<code>D = DocId(req)</code>；<code>B = Links(opt).Backward(rep)</code>；<code>R = Name(rep).Identity(rep).Role(req)</code>；<code>J = Name(rep).Identity(rep).Jender(opt)</code>；<code>N = Name(rep).Number(opt)</code>。<br/>
          <strong>转移规则</strong>：<code>D → B</code>；<code>B 遇 t=1 自环，t=0 → R</code>；<code>R → J</code>；<code>J 遇 t=2 → R，t=0或1 → N</code>；<code>N 遇 t=1 → R，t=0 → 结束</code>。</p>
          <table class="nice-table">
            <thead><tr><th>步</th><th>读取</th><th>前瞻 t</th><th>下一状态</th><th>步</th><th>读取</th><th>前瞻 t</th><th>下一状态</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>D = 11</td><td>0</td><td>→ B</td><td>8</td><td>N = 2023112009</td><td>1</td><td>→ R (新Name2)</td></tr>
              <tr><td>2</td><td>B = 10</td><td>1</td><td>→ B (自环)</td><td>9</td><td>R = NULL (d=1)</td><td>1</td><td>→ J</td></tr>
              <tr><td>3</td><td>B = 30</td><td>0</td><td>→ R</td><td>10</td><td>J = NULL (d=1)</td><td>1</td><td>→ N</td></tr>
              <tr><td>4</td><td>R = teacher</td><td>2</td><td>→ J</td><td>11</td><td>N = 2021225883</td><td>1</td><td>→ R (新Name3)</td></tr>
              <tr><td>5</td><td>J = female</td><td>2</td><td>→ R (同Name新ID)</td><td>12</td><td>R = student</td><td>0</td><td>→ J</td></tr>
              <tr><td>6</td><td>R = student</td><td>1</td><td>→ J</td><td>13</td><td>J = male</td><td>0</td><td>→ N</td></tr>
              <tr><td>7</td><td>J = NULL (d=2)</td><td>1</td><td>→ N</td><td>14</td><td>N = NULL (d=1)</td><td>0</td><td>→ <b>结束</b></td></tr>
            </tbody>
          </table>
          <p><strong>还原结果</strong>：<code>DocId=11</code>，<code>Links.Backward=[10, 30]</code>；含 3 个 Name：① 2个身份 <code>(teacher, female)</code> 与 <code>(student, 缺Jender)</code> + <code>Number=2023112009</code>；② 无身份 + <code>Number=2021225883</code>；③ 1个身份 <code>(student, male)</code> + 缺 Number。</p>
        </details>
      </div>

      <div class="card">
        <div class="card-title">2. PowerDrill 内存分析：双层字典、HyperLogLog 与 TSP 行重排（官题 6–7, 36, 63–64, 82）</div>
        <ul>
          <li><strong>定位与两假设（官题 6、36、63）</strong>：面向<strong>数据探索与 ad hoc 即席查询</strong>（无法预建索引，靠分块裁剪）。两大基本假设：① 绝大多数查询是<strong>类似和一致的</strong>；② 表中只有<strong>一小部分</strong>数据经常被使用。</li>
          <li><strong>双层数据字典（官题 64、模拟卷 9）</strong>：<code>块元素(存块内局部编号) → 块字典(局部编号↔global-id) → 全局字典(global-id↔真实值)</code>。查询时先查全局 id，若某块字典不含该 id，直接跳过整个块！</li>
          <li><strong>基数估计与变长位宽（官题 7）</strong>：用 <strong>HyperLogLog 变种</strong>估计块内不同值个数（基数），据此决定局部编号所需最少比特位（如 8 个值只需 3 bit，9 个值需 4 bit）。</li>
          <li><strong>为何行重排等效于 TSP？（官题 82 简答必背！）</strong>：将每行看作汉明空间中的点，两行不同位数为<strong>汉明距离</strong>；重排即找一条遍历所有行仅一次的路径，使相邻行汉明距离和最小——与<strong>旅行商问题（TSP，NP-Hard）</strong>同构！实际按选定域字典序排序启发式求解，使相邻行高度相似、<strong>RLE 游程编码</strong>游程更长、压缩率极高。</li>
          <li><strong>课件实测效果（官题 82 必背数字）</strong>：查询平均约 <strong>92.41%</strong> 数据被略去、<strong>5.02%</strong> 缓存命中、仅需扫描约 <strong>2.66%</strong>；超 <strong>70%</strong> 查询无需访问磁盘，<strong>96.5%</strong> 访问磁盘不超过 1 GB。</li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">3. 三大分析引擎横评：MapReduce vs Dremel vs PowerDrill</div>
        <table class="nice-table">
          <thead><tr><th>维度</th><th>MapReduce</th><th>Dremel</th><th>PowerDrill</th></tr></thead>
          <tbody>
            <tr><td><b>核心场景</b></td><td>离线通用批处理（小时/分钟级）</td><td>海量嵌套数据交互式聚合（秒级）</td><td>数据探索 / ad hoc 即席查询（亚秒/秒级）</td></tr>
            <tr><td><b>存储形式</b></td><td>面向记录为主（可配合列存）</td><td>GFS 上的嵌套列存储 (r, d)</td><td>内存+磁盘列存，双层字典 + 分块裁剪 + RLE</td></tr>
            <tr><td><b>提速秘诀</b></td><td>分治并行 + 本地化计算</td><td>只读目标列 + 多层查询树并行聚合</td><td>跳过 92.41% 无关块 + 变长编码 + 行重排压缩</td></tr>
            <tr><td><b>互相定位</b></td><td colspan="3">三者<b>相互补充而非替代</b>：复杂 ETL/通用计算找 MapReduce，海量嵌套秒查找 Dremel，交互探索多维钻取找 PowerDrill！</td></tr>
          </tbody>
        </table>
      </div>`
  },
  {
    id: "ch9",
    short: "09 GAE 与 Dynamo",
    title: "第 9 专题：平台云 GAE 与 AWS 核心存储 Dynamo（PPT 2.9 & 3.1 · 官题 1–2, 18–19, 31–32, 45–46, 59–60, 71, 80, 86–87, 96）",
    keywords: "GAE PaaS 前端和静态文件 应用服务器 应用管理节点 服务器群 沙盒 Data Store Bigtable GFS Memcache Images URLfetch E-mail Dynamo 无中心 环形 一致性哈希 虚拟节点 弱Quorum Sloppy Quorum N W R 优先列表 coordinator 向量时钟 Gossip Hinted Handoff Merkle树",
    body: `
      <div class="analogy-box"><strong>💡 零基础大白话入门：</strong><br/>
      • <strong>GAE</strong> 像<strong>拎包入住的精装公寓（PaaS）</strong>：水电物业全包（自动扩缩），但规定严（<strong>沙盒</strong>）：不准私拉电线（禁写本地硬盘，持久存 <strong>Data Store</strong>）、出大门只许走正门（URLfetch/Mail API）。<br/>
      • <strong>Dynamo</strong> 像<strong>永不打烊的亚马逊购物车</strong>：绝不因为某台收银机死机就让顾客买不了单！所有节点排成<strong>无中心圆环</strong>，哪台临时坏了找隔壁候补代收（<strong>Hinted Handoff</strong>），手机电脑同时加购撞车就先都留着（<strong>向量时钟</strong>）让应用合并！</div>

      <div class="card">
        <div class="card-title">1. Google App Engine (GAE) 架构、6 大特性与沙盒（官题 1–2, 31–32, 59–60, 80）</div>
        <ul>
          <li><strong>核心底座（官题 59）</strong>：Python 应用服务器群 ＋ <strong>Bigtable</strong> 数据库 ＋ <strong>GFS</strong> 数据存储服务。</li>
          <li><strong>整体架构 4 部分（官题 1）</strong>：<strong>前端和静态文件</strong>（转发/负载均衡/静态资源）、<strong>应用服务器</strong>（多运行时）、<strong>应用管理节点</strong>（启停/计费）、<strong>服务器群</strong>（提供 Memcache、Images、<strong>URLfetch</strong>、E-mail、<strong>Data Store</strong>，官题 60）。</li>
          <li><strong>沙盒核心限制（官题 2、31、32）</strong>：程序员无需管运行环境；禁止写本地磁盘，持久化必须存 <strong>Data Store</strong>；访问外网只能通过 <strong>URL 抓取 API 和邮件 API</strong>，外部访问仅限 HTTP/HTTPS；不能派生子进程。</li>
          <li><strong>应用环境 6 大主要特性（官题 80 简答必背！）</strong>：① 完整支持常用 Web 技术的动态网络服务；② 支持查询、分类与事务的持久存储；③ 自主网络/系统负载均衡与自动扩展；④ 用户身份验证及 Google 账户发邮件；⑤ 可在本地模拟的完整开发环境；⑥ 定时/周期触发的计划任务。</li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">2. AWS Dynamo：无中心哈希环与六大问题-技术精准配对（官题 18–19, 45–46, 71, 86）</div>
        <div class="svg-box">${SVG_DYNAMO_RING}</div>
        <table class="nice-table">
          <thead><tr><th>面临问题（官题 86 六对必背！）</th><th>Dynamo 采用技术</th><th>核心原理一句话</th></tr></thead>
          <tbody>
            <tr><td>① 数据均衡分布</td><td><b>改进的一致性哈希</b></td><td>物理节点映射为多个虚拟节点 + 数据分区，增删节点只影响相邻区间</td></tr>
            <tr><td>② 数据备份与读写权衡</td><td><b>参数可调的弱 Quorum</b></td><td>用 N（副本数）、W（写确认）、R（读响应）在可用性/延迟/一致性间调节</td></tr>
            <tr><td>③ 并发数据冲突</td><td><b>向量时钟 (Vector Clock)</b></td><td>用 <code>[节点, 计数器]</code> 记录因果历史，识别并发分支交应用合并或按时间取舍</td></tr>
            <tr><td>④ 成员资格与错误检测</td><td><b>Gossip 协议</b></td><td>去中心化随机闲聊传播状态，理想收敛 <code>O(log₂ n)</code> 轮（10 节点约 4 轮）</td></tr>
            <tr><td>⑤ 临时故障处理</td><td><b>Hinted Handoff</b></td><td>优先列表第 N+1 台候补节点代存并监听，原节点恢复后回传并清理</td></tr>
            <tr><td>⑥ 永久故障副本同步</td><td><b>Merkle 哈希树</b></td><td>从根向下逐层比对子树哈希，只同步存在差异的叶子数据</td></tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <div class="card-title">3. 压轴手算：NWR 权衡、向量时钟分叉与哈希环迁移（官题 87、96、模拟卷 25）</div>
        <ul>
          <li><strong>NWR 配置（官题 96）</strong>：<code>N = 3</code> 时推荐 <strong>W = 2, R = 2</strong>（固定三副本时 <code>R + W = 4 &gt; 3</code>，读写至少重叠 1 份且单节点故障仍可读写，读写均衡）；写优先 <code>W=1, R=3</code>；读优先 <code>R=1, W=3</code>；极致低延迟弱一致 <code>W=1, R=1</code>。<em>注意说明：弱 Quorum 启用候补节点后不保证严格强一致，整体采用最终一致性！</em></li>
          <li><strong>向量时钟口诀（官题 87）</strong>：固定次序 <code>(Sx, Sy, Sz)</code>，每次写先继承父向量再给自己分量 +1。甲每一项 ≤ 乙且至少一项更小 → 乙更新（覆盖）；若各有一项更大（如 <code>(2,1,0)</code> 与 <code>(2,0,1)</code>）→ <strong>并发冲突</strong>！合并时<strong>逐项取最大值</strong>得 <code>(2,1,1)</code>，再由写入者 Sx 加 1 得 <code>(3,1,1)</code>！局限：节点物理时钟难完全同步，且裁剪过长条目可能丢失历史。</li>
        </ul>
        <p><button class="btn primary small" onclick="goView('lab');setTimeout(()=>switchLabTab('dynamo'),50)">⚡ 打开 Dynamo NWR 滑块、哈希环与向量时钟互动演算器 →</button></p>
      </div>`
  },
  {
    id: "ch10",
    short: "10 AWS 全景生态",
    title: "第 10 专题：AWS 云服务生态全景（PPT 3.2、3.4、3.5、3.8 · 官题 24–25, 51–52, 75, 90 ＋ 补充重点）",
    keywords: "EC2 AMI 实例 Instance Store EBS Region 可用区 AZ 私有IP 公有IP 弹性IP 安全组 SSH密钥对 S3 桶 对象 键 元数据 ETag 版本控制 最终一致性 HMAC-SHA1 ACL SimpleDB 域 条目 属性 多值 1KB DynamoDB RDS MySQL Sharding 主从 Share-Nothing SQS 可见性超时 加权随机取样 CloudFront CDN 边缘节点 Route53 VPC Elastic Beanstalk CloudFormation SNS SES Redshift Kinesis AppStream 土耳其机器人 SmugMug Animoto Alexa",
    body: `
      <div class="analogy-box"><strong>💡 零基础大白话入门：</strong>把 <strong>AWS 全家桶</strong>想象成搭建一个“校园相册网站”需要买的全套装备：<br/>
      租电脑跑后端 ＝ <strong>EC2</strong>；给电脑挂移动硬盘 ＝ <strong>EBS</strong>；建云盘存原图 ＝ <strong>S3</strong>；记订单用关系库 ＝ <strong>RDS</strong>；小目录存标签 ＝ <strong>SimpleDB</strong>；海量键值表 ＝ <strong>DynamoDB</strong>；异步排队压缩略图 ＝ <strong>SQS</strong>；全球加速看图 ＝ <strong>CloudFront (CDN)</strong>！</div>

      <div class="card">
        <div class="card-title">1. 弹性计算云 EC2 核心概念（官题 24–25, 51–52, 75）</div>
        <table class="nice-table">
          <thead><tr><th>核心概念</th><th>一句话精解</th><th>考场易错点</th></tr></thead>
          <tbody>
            <tr><td><b>AMI 与实例</b>（官题 24、51）</td><td>AMI 是含 OS、软件与配置的<b>启动模板</b>；实例是运行中的虚拟机</td><td>同一 AMI 可启动<b>多种不同规格</b>的实例，并可按需变更</td></tr>
            <tr><td><b>Instance Store vs EBS</b>（官题 25）</td><td>Instance Store 是随实例的<b>临时存储</b>；EBS 是可挂载的<b>持久块存储</b></td><td>实例终止/故障时 Instance Store 数据<b>会丢失</b>！持久数据用 EBS 或 S3</td></tr>
            <tr><td><b>Region 与可用区 AZ</b>（官题 52）</td><td>一个地理区域含多个独立供电/冷却的故障隔离可用区</td><td>为提高容灾能力，应跨不同可用区甚至跨区域分散部署实例</td></tr>
            <tr><td><b>IP 与安全组</b>（官题 75）</td><td>私有 IP 内部用、公有 IP 对外、<b>弹性 IP</b> 可跨实例重绑；SSH 用<b>密钥对</b></td><td>未指定时分入<b>默认安全组</b>，默认只允许<b>组内成员</b>入站通信</td></tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <div class="card-title">2. 简单存储服务 S3（官题 90 简答必背！）</div>
        <ul>
          <li><strong>桶（Bucket）</strong>：存放对象的容器，<strong>不能嵌套</strong>，桶名在整个 S3 中<strong>全局唯一</strong>（建议符合 DNS 规范）；每用户桶数受限，桶内对象数量不限。</li>
          <li><strong>对象（Object）与键（Key）</strong>：基本存储单元 = 数据 + 元数据（<code>last-modified</code>、<code>ETag(MD5)</code>、<code>Content-Type</code>、<code>Content-Length</code>）；桶内由唯一键标识，键创建后<strong>不可修改</strong>（重命名需复制后删旧）。</li>
          <li><strong>5 种基本操作</strong>：<code>Get、Put、List、Delete、Head</code>（对桶无 Head）。</li>
          <li><strong>版本控制（官题 90、模拟卷 19）</strong>：默认不启用，<strong>只能对整个桶启用</strong>；启用后以<strong>「桶名 + 键 + 版本号 (Version ID)」</strong>唯一标识，可归档历史与防误删。</li>
          <li><strong>一致性与安全（课件重点）</strong>：底层基于 Dynamo，采用<strong>最终一致性</strong>（刚写立刻读可能报不存在，更新后立刻读可能见旧值）；身份认证用 <strong>HMAC-SHA1 数字签名</strong>（Access Key ID + Secret Access Key）；<strong>ACL 不具有继承性</strong>！</li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">3. AWS 数据库选型：SimpleDB vs DynamoDB vs RDS（PPT 3.4 &amp; 3.5）</div>
        <table class="nice-table">
          <thead><tr><th>服务</th><th>定位与模型</th><th>特点与局限</th><th>适用场景</th></tr></thead>
          <tbody>
            <tr><td><b>SimpleDB</b></td><td>非关系型（CAP 偏 AP）<br/>层次：<code>域 → 条目 → 属性 → 多值</code></td><td>自动对所有属性建索引、查询灵活；但<b>单属性值 ≤ 1 KB</b>，表大小受限（大文件放 S3，SimpleDB 存指针）</td><td>小规模、属性多变的元数据/目录</td></tr>
            <tr><td><b>DynamoDB</b></td><td>非关系型托管键值表</td><td><b>取消表大小限制</b>，自动分布数据与负载；<b>允许用户自选弱一致或强一致读</b>（区别于 3.1 底层 Dynamo！）</td><td>大规模、按键高并发访问</td></tr>
            <tr><td><b>RDS</b></td><td>托管关系型数据库（课件以 MySQL 集群为例）</td><td>DB Instance 形式管理；靠 <b>Sharding（水平分表）+ 主从备份（读写分离）</b>与 <b>Share-Nothing</b> 架构提升扩展性</td><td>订单/选课等需 SQL 与强关系的业务</td></tr>
          </tbody>
        </table>
      </div>

      <div class="card">
        <div class="card-title">4. SQS、CloudFront 与 AWS 其他高频服务速记表（PPT 3.5 &amp; 3.8）</div>
        <table class="nice-table">
          <thead><tr><th>AWS 服务</th><th>核心作用与课件关键词（选型题秒杀！）</th></tr></thead>
          <tbody>
            <tr><td><b>SQS</b>（简单队列服务）</td><td>异步解耦组件通信（模型：组件 / 队列 / 消息）；消息含 <b>ID、接收句柄、消息体、MD5</b>；采用<b>加权随机分布取样</b>；处理中处于<b>可见性超时</b>隐藏，未删除超时重现（最长 4 天），不保证严格 FIFO</td></tr>
            <tr><td><b>CloudFront</b>（CDN）</td><td>全球<b>边缘节点</b>缓存加速分发（类似智能 DNS 负载均衡）；概念：对象、源服务器 Origin、分发 Distribution、CNAME</td></tr>
            <tr><td><b>Elastic Beanstalk / CloudFormation</b></td><td><b>Elastic Beanstalk</b>：快速部署应用（免配底层）；<b>CloudFormation</b>：按<b>模板</b>重复创建整套基础设施环境</td></tr>
            <tr><td><b>Route 53 / VPC / SNS / SES</b></td><td><b>Route 53</b>：DNS 解析；<b>VPC</b>：隔离虚拟私有云网络；<b>SNS</b>：通知推送；<b>SES</b>：邮件发送</td></tr>
            <tr><td><b>Redshift / Kinesis / AppStream</b></td><td><b>Redshift</b>：PB 级<b>列式存储</b>数据仓库；<b>Kinesis</b>：<b>实时数据流</b>处理；<b>AppStream</b>：应用以流形式传到终端</td></tr>
            <tr><td><b>土耳其机器人 (MTurk)</b></td><td><b>众包 / “人计算”</b>（Requester / HIT / Worker / Assignment / Reward），处理写作、翻译等非程序化任务</td></tr>
          </tbody>
        </table>
        <div class="tip-box"><strong>📌 课件 3 大实战案例（PPT 3.9）：</strong>照片站 <strong>SmugMug</strong>（S3 存图 + EC2 处理 + SQS 队列）；视频合成 <strong>Animoto</strong>（S3 + SQS + EC2 弹性伸缩）；网站排名 <strong>Alexa</strong>（EC2 + S3 存缩略图 + SimpleDB + SQS）。</div>
      </div>`
  },
  {
    id: "ch11",
    short: "11 虚拟化与 OpenStack",
    title: "第 11 专题：虚拟化技术、OpenStack 与超融合 HCI（PPT 7 · 模拟卷 20 ＋ 课件核心压轴）",
    keywords: "虚拟化 Type-1 裸机式 Hypervisor Type-2 寄居式 VMM 完全虚拟化 半虚拟化 CPU 内存三层地址映射 I/O 虚拟机实时迁移 6步骤 Push Stop-and-Copy Pull ARP重定向 NAS 内存隔离 MMU 网络隔离 存储虚拟化 网络虚拟化 桌面虚拟化 OpenStack Nova Libvirt RabbitMQ Swift Ring Glance 超融合 HCI 最小3节点 软件派 软硬结合派",
    body: `
      <div class="analogy-box"><strong>💡 零基础大白话入门：</strong>把一台昂贵的物理服务器想象成一栋<strong>毛坯写字楼</strong>：<br/>
      • <strong>虚拟化（Hypervisor）</strong>＝把整栋楼隔成 10 间互不干扰的独立办公室（虚拟机），水电网络各自计量，还能趁租户不停工把整间办公室瞬间“平移”到隔壁大楼（<strong>实时迁移</strong>）！<br/>
      • <strong>OpenStack</strong>＝开源物业总控台：<strong>Nova</strong> 管分配办公室（计算），<strong>Glance</strong> 管装修图纸库（镜像），<strong>Swift</strong> 管公共档案储藏室（对象存储）！<br/>
      • <strong>超融合 HCI</strong>＝告别“计算/存储/网络三套孤立设备”，买 3 台以上标准服务器装软件就能融成一池！</div>

      <div class="card">
        <div class="card-title">1. 服务器虚拟化架构：Type-1 裸机式 vs Type-2 寄居式</div>
        <div class="svg-box">${SVG_VIRT_TYPE}</div>
        <ul>
          <li><strong>按客户机 OS 是否改造分类</strong>：
            <ul>
              <li><strong>完全虚拟化</strong>：通过动态指令转换模拟物理硬件，<strong>无需修改客户机 OS</strong>，兼容性好、应用广；</li>
              <li><strong>半虚拟化（准虚拟化）</strong>：<strong>修改客户机 OS 内核代码</strong>，配合虚拟化层直接访问硬件，降低虚拟化性能损耗（如 Xen）。</li>
            </ul>
          </li>
          <li><strong>三大底层虚拟化</strong>：<strong>CPU 虚拟化</strong>（模拟执行/监控执行 + vCPU 调度）、<strong>内存虚拟化</strong>（三层映射：<code>虚拟地址 → 客户机伪物理地址/中间地址 → 真实机器物理地址</code>，配合 MMU 实现内存隔离）、<strong>I/O 设备虚拟化</strong>（由 VMM 统一映射共享物理设备）。</li>
        </ul>
      </div>

      <div class="card">
        <div class="card-title">2. 虚拟机实时迁移（Live Migration）：6 步骤 ＋ 3 阶段对比</div>
        <p><strong>实时迁移 6 步骤</strong>：<code>① 预迁移（选目标宿主）→ ② 预订资源 → ③ 预复制（拷贝内存页）→ ④ 停机复制（停机+拷剩余状态+发 ARP 重定向网络）→ ⑤ 提交确认 → ⑥ 启动目标 VM</code>。（存储通常用 <strong>NAS 共享存储</strong>避免海量磁盘跨网搬运！）</p>
        <table class="nice-table">
          <thead><tr><th>迁移组合策略</th><th>核心动作</th><th>优缺点权衡</th></tr></thead>
          <tbody>
            <tr><td><b>纯 Stop-and-Copy</b></td><td>直接停机 → 全量复制内存 → 目标启动</td><td>实现简单、总迁移时间最短，但<b>停机时间过长</b>无法接受</td></tr>
            <tr><td><b>Push + Stop-and-Copy（预复制主流）</b></td><td>运行中迭代预拷贝内存页 → 短暂停机拷脏页</td><td><b>停机时间极短</b>，但若某内存页反复被写可能多次重传</td></tr>
            <tr><td><b>Stop-and-Copy + Pull（后复制）</b></td><td>短停机只拷最小状态 → 目标先启动，缺页按需回拉</td><td>停机时间短，但<b>总迁移时间长</b>且依赖源机存活</td></tr>
          </tbody>
        </table>
        <p><strong>其他虚拟化分类速记</strong>：<strong>存储虚拟化 3 方式</strong>（基于主机 LVM / 基于存储设备控制器 / 基于网络互连或路由器）；<strong>网络虚拟化</strong>（核心层虚拟机箱、接入层、主机内<strong>虚拟网卡 + 虚拟交换机</strong>）；<strong>桌面虚拟化</strong>（远端桌面镜像 + 虚拟显示协议）。</p>
      </div>

      <div class="card">
        <div class="card-title">3. OpenStack 开源云平台三大核心组件（模拟卷 20 必考！）</div>
        <div class="grid-3">
          <div class="mini-box">
            <div class="mini-head">① Nova（计算服务）</div>
            <p>管理实例全生命周期（API / Compute / Network / Volume / Scheduler）。自身不虚拟化，靠 <b>Libvirt</b> 统一对接 Xen/KVM/QEMU，模块间通过 <b>RabbitMQ</b>（交换器/队列/绑定）以 RPC 松耦合通信。</p>
          </div>
          <div class="mini-box">
            <div class="mini-head">② Glance（镜像服务）</div>
            <p>提供虚拟磁盘镜像的目录仓库与 REST API（含 <b>API Server + Registry Server</b>），把 Nova 与 Swift 链接成整体：为 Nova 查镜像，镜像实体可存于 Swift！</p>
          </div>
          <div class="mini-box">
            <div class="mini-head">③ Swift（对象存储）</div>
            <p>可扩展/冗余/持久的对象存储。核心组件：<b>Ring</b>（记录对象到物理位置映射）、<b>Proxy Server</b>（API 入口）、<b>Auditor</b>（扫坏移隔离区）、<b>Replicator</b>（补缺失副本）。</p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">4. 超融合基础架构 HCI（PPT 7.7 课尾对比大题！）</div>
        <ul>
          <li><strong>概念</strong>：Hyper-Converged Infrastructure（Hyper 即 Hypervisor），通过<strong>软件定义</strong>把计算、存储、网络融进标准服务器节点，形成统一虚拟资源池。</li>
          <li><strong>最小单元与多数派</strong>：最小超融合单元至少 <strong>3 台服务器节点</strong>，分布式存储采用<strong>投票算法（半数以上存活并支持才可更新）</strong>保证数据冗余与最终一致性。</li>
          <li><strong>两大实现流派</strong>：<strong>软件派</strong>（纯软件，适合利旧企业已有服务器，如 VMware/微软）vs <strong>软硬结合派</strong>（一体机，从头构建两派皆可选，如 Nutanix/华为/深信服/SmartX）。</li>
        </ul>
        <table class="nice-table">
          <thead><tr><th>对比项</th><th>传统分离架构（计算/存储/网络独立）</th><th>超融合架构 HCI</th></tr></thead>
          <tbody>
            <tr><td><b>硬件成本与部署</b></td><td>成本高，多厂商联调至少一周</td><td>硬件成本约降 40%，30 分钟部署、1 分钟上线</td></tr>
            <tr><td><b>资源利用率与运维</b></td><td>计算高但存储/网络易成瓶颈，运维复杂</td><td>统一软件池化利用率高、按节点横向扩展简单</td></tr>
            <tr><td><b>局限/代价</b></td><td>可单独按需选型与独立扩容某一维度</td><td>计算/存储绑定按节点扩容比例受限，须做好节点冗余与故障隔离</td></tr>
          </tbody>
        </table>
      </div>`
  }
];
