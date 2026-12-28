// ============================================================
// data-chapters.js — 计算机组成原理与系统结构 · 零基础全7章精讲
// 含 6 大考前防坑、5天/2天打卡计划、6 幅手绘高清 SVG 图解
// 100% 离线，零 LaTeX 原始语法
// ============================================================

const EXAM_TRAPS = [
  {
    title: "坑① 存储容量 K/M/G vs 频率速率 k/M/G（录音1开篇强调）",
    desc: "本课存储容量用 2 的幂：1 KB = 2<sup>10</sup> B = 1024 B，1 MB = 2<sup>20</sup> B，1 GB = 2<sup>30</sup> B；而主频、时钟速率、MIPS 用 10 的幂：1 GHz = 10<sup>9</sup> Hz = 1000 MHz，1 MIPS = 10<sup>6</sup> 条/秒。千万别把 1 GHz 算成 1024 MHz！"
  },
  {
    title: "坑② 优化删减快指令后，CPI 为何反而上升？（参考3核心坑）",
    desc: "把 A 类指令减半后，总指令数分母变小了！绝不能把 43% 改成 21.5% 后直接沿用原来 21%、12%、24%（加起来只有 78.5%）。正确做法：先设原总数为 200 条 → 算新总条数 157 条与新总周期 271 拍 → 新 CPI = 271/157 ≈ 1.7261（上升），但总时间变短（加速比 314/271 ≈ 1.16）！"
  },
  {
    title: "坑③ 虚存页表转换“双连坑”：存在位 + H 后缀（录音2压轴原话）",
    desc: "拿到虚实地址转换题，第一眼先查页表【存在位】：若存在位 = 0，哪怕后面写了物理页框号，也必须直接判「缺页异常」，绝不能拼地址！第二眼看页号有无 H 后缀：无 H 是十进制（如 10 = AH），有 H 是十六进制；且只有 4 KB 页（12 位偏移）才刚好切掉最后 3 位十六进制！"
  },
  {
    title: "坑④ 目的操作数在左还是在右？（参考5 vs 参考8）",
    desc: "参考 5 的 <code>add (R4), (R5)+</code> 题目明确写“逗号前为源，逗号后为目的”（结果写回 M[5678H] 且 R5 自增）；而参考 8 的 <code>sub R3, (R1), R2</code> 题图写“目的、源1、源2”，逗号左边是目的！上考场一定先看清题干与功能表达式箭头方向。"
  },
  {
    title: "坑⑤ Cache 总容量漏算管理位 & 首地址未对齐跨块（参考9/10）",
    desc: "问“Cache 总容量（不考虑一致性与替换位）”时，必须算上【数据区 + 标记 Tag + 1 位有效位 Valid】（如参考 9：8×(512+19+1) = 4256 位 = 532 B）！参考 10 中首址 C0H 低 6 位全 0 正好对齐占 64 块；录音 2 老师特意改成 C1H/C4H，未对齐跨块后占 ⌈(偏移+4096)/64⌉ = 65 块！"
  },
  {
    title: "坑⑥ 陈老师旧笔记第5页 DMA 笔误勘误 + 有效地址 vs 操作数",
    desc: "旧笔记第 5 页把 DMA 写成“外设直接访问 CPU”属口误/笔误，正确原理是【外设与主存之间直接成批传送数据，数据不经过 CPU】！另外，寄存器间接寻址若问“有效地址 EA”，答案是寄存器里的地址（如 1200H）；问“操作数”，才是 M[1200H] 的内容！"
  }
];

const STUDY_PLANS = {
  plan5: [
    {
      day: "Day 1（12/29）· 打通地基：第 1 章性能计算 + 第 2 章数据编码",
      goal: "验收：手算参考 1–3 零失误；-13.625 秒转 C15A0000H",
      tasks: [
        { id: "p5_1_1", text: "精读「白话课堂」第 1 章（五大部件、编址、CPI/MIPS）＋ 第 2 章（原反补移、大小端、IEEE 754）", view: "chapters", param: 0 },
        { id: "p5_1_2", text: "用「4合1 演算实验室」跑通 Tab①（-27、-128、双符号位溢出）与 Tab②（-13.625、-6.5、41480000H）", view: "lab" },
        { id: "p5_1_3", text: "在「16道大题通关营」独立手算官方参考 1、2、3 题，并刷第 1–2 章客观题", view: "problems" }
      ]
    },
    {
      day: "Day 2（12/30）· 攻克运算器与指令系统（第 3 章 + 第 5 章）",
      goal: "验收：搞定参考 4、5、6、8 机器码拼接与扩展操作码",
      tasks: [
        { id: "p5_2_1", text: "精读「白话课堂」第 3 章（移位、Booth 乘、标志位）＋ 第 5 章（六大寻址、扩展操作码）", view: "chapters", param: 2 },
        { id: "p5_2_2", text: "在大题通关营逐一吃透官方参考 4、5、6、8 四道指令/反汇编大题，分清目的操作数左右", view: "problems" },
        { id: "p5_2_3", text: "在「刷题中心」刷完第 3 章 ALU 与第 6 章指令寻址客观题，错题自动收集", view: "practice" }
      ]
    },
    {
      day: "Day 3（12/31）· 吃透 CPU 单总线通路与五段流水线（第 6 章）",
      goal: "验收：闭眼画出参考 7 ①~⑨ 连线，流利口述三种冒险",
      tasks: [
        { id: "p5_3_1", text: "精读「白话课堂」第 6 章，结合单总线 CPU SVG 原图把参考 7 的 6 小问背熟吃透", view: "chapters", param: 5 },
        { id: "p5_3_2", text: "手画 3 条指令的五段流水线时空表，练熟结构/数据/控制三大冒险的“原因+例子+方案”", view: "problems" },
        { id: "p5_3_3", text: "刷完「翻牌记忆卡」中官方点名简答前 15 张（Ch1–Ch6），按关键词骨架自测", view: "flash" }
      ]
    },
    {
      day: "Day 4（01/02）· 拿下录音 2 压轴重头戏：芯片扩展 + Cache + 虚存",
      goal: "验收：独立算出 532 B、93.75% vs 0%、64 vs 65 块、页表缺页判定",
      tasks: [
        { id: "p5_4_1", text: "精读「白话课堂」第 4 章存储系统，重点看三种 Cache 映射对比 SVG 与页表存在位防坑", view: "chapters", param: 3 },
        { id: "p5_4_2", text: "在「4合1 演算实验室」玩熟 Tab③ Cache 拆分（载入参考 9/10 预设）与 Tab④ 芯片扩展计算器", view: "lab" },
        { id: "p5_4_3", text: "在大题通关营闭卷重做官方参考 9、10（含 C1H 变式）及芯片扩展、页表转换拓展题", view: "problems" }
      ]
    },
    {
      day: "Day 5（01/04–01/05）· 补齐总线 I/O + 120 分钟全真模考冲刺",
      goal: "验收：120 分钟全真模拟 ≥ 85 分；专属错题本清零",
      tasks: [
        { id: "p5_5_1", text: "速通「白话课堂」第 7 章总线仲裁与程序查询/中断/DMA，刷完剩余全部 28 张翻牌卡", view: "chapters", param: 6 },
        { id: "p5_5_2", text: "模拟 19:00–21:00 晚场状态，进入「120 分钟全真模拟考场」闭卷计时完成并自评", view: "mock" },
        { id: "p5_5_3", text: "考前晚（01/06 白天）清空「刷题中心 → 专属错题本」，回首页过一遍 6 大防坑速查", view: "practice" }
      ]
    }
  ],
  plan2: [
    {
      day: "极速 Day 1（考前 48h）· 保底 65 分：性能 + 指令通路 + 存储全套大题",
      goal: "把占分最高、套路最死的 10 道官方参考题全部变成送分题",
      tasks: [
        { id: "p2_1_1", text: "直接打开「16道大题通关营」，按顺序手算官方参考 1–3（性能）、4–8（指令与单总线）", view: "problems" },
        { id: "p2_1_2", text: "重点攻克录音 2 压轴：芯片扩展 + 官方参考 9（532B/命中率）+ 参考 10（64/65块）+ 页表转换", view: "problems" },
        { id: "p2_1_3", text: "用「4合1 演算实验室」每个 Tab 跑 2 个预设，强化公式与二进制肌肉记忆", view: "lab" }
      ]
    },
    {
      day: "极速 Day 2（考前 24h）· 冲刺 85 分：28 简答卡 + 120 客观题 + 1 套模考",
      goal: "背熟关键词骨架，刷熟高频选择，适应晚场上机 120 分钟节奏",
      tasks: [
        { id: "p2_2_1", text: "速刷「28张简答与名词翻牌卡」，每张只背橙色关键词骨架，标为已掌握", view: "flash" },
        { id: "p2_2_2", text: "在「刷题中心」集中速刷第 2/3/4/5/8 章高频选择题，随后只刷错题本清零", view: "practice" },
        { id: "p2_2_3", text: "完整做一遍「120 分钟全真模拟考场」，对照评分标准查漏补缺，准备赴雅安 10-B303 座位 37", view: "mock" }
      ]
    }
  ]
};

// ============================================================
// HAND-CRAFTED INLINE SVG DIAGRAMS (6 HIGH-CLARITY DIAGRAMS)
// ============================================================

const SVG_VON_NEUMANN = `
<svg viewBox="0 0 800 310" width="770" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="vn-arr-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
    </marker>
    <marker id="vn-arr-i" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
    <marker id="vn-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488"/>
    </marker>
  </defs>
  <!-- CPU Outer Box -->
  <rect x="220" y="16" width="350" height="278" rx="14" fill="#fff7ed" stroke="#ea580c" stroke-width="2" stroke-dasharray="6,4"/>
  <text x="395" y="38" text-anchor="middle" font-size="14" font-weight="800" fill="#c2410c">中央处理器 CPU（运算器 + 控制器 + 寄存器）</text>

  <!-- Controller -->
  <rect x="242" y="54" width="148" height="114" rx="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
  <text x="316" y="75" text-anchor="middle" font-size="13" font-weight="800" fill="#3730a3">控制器 CU</text>
  <rect x="256" y="86" width="54" height="28" rx="5" fill="#ffffff" stroke="#4f46e5" stroke-width="1.2"/>
  <text x="283" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">PC</text>
  <rect x="320" y="86" width="56" height="28" rx="5" fill="#ffffff" stroke="#4f46e5" stroke-width="1.2"/>
  <text x="348" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">IR</text>
  <text x="316" y="138" text-anchor="middle" font-size="11" fill="#4338ca">译码 → 发控制信号</text>
  <text x="316" y="156" text-anchor="middle" font-size="10.5" fill="#64748b">（大脑指挥官）</text>

  <!-- ALU -->
  <rect x="408" y="54" width="144" height="114" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
  <text x="480" y="75" text-anchor="middle" font-size="13" font-weight="800" fill="#9a3412">运算器 ALU</text>
  <rect x="422" y="86" width="116" height="28" rx="5" fill="#ffffff" stroke="#ea580c" stroke-width="1.2"/>
  <text x="480" y="105" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">通用寄存器 R0~Rn</text>
  <text x="480" y="138" text-anchor="middle" font-size="11" fill="#9a3412">算术逻辑 + 标志 PSW</text>
  <text x="480" y="156" text-anchor="middle" font-size="10.5" fill="#64748b">（高速计算车间）</text>

  <!-- MAR & MDR -->
  <rect x="242" y="200" width="148" height="44" rx="8" fill="#ffffff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="316" y="219" text-anchor="middle" font-size="12.5" font-weight="800" fill="#3730a3">MAR（地址寄存器）</text>
  <text x="316" y="236" text-anchor="middle" font-size="10.5" fill="#64748b">决定访存地址位数</text>

  <rect x="408" y="200" width="144" height="44" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/>
  <text x="480" y="219" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f766e">MDR（数据寄存器）</text>
  <text x="480" y="236" text-anchor="middle" font-size="10.5" fill="#64748b">决定存储字长宽度</text>

  <text x="395" y="276" text-anchor="middle" font-size="11.5" font-weight="700" fill="#c2410c">取指口诀：PC → MAR → 主存读 → MDR → IR</text>

  <!-- Main Memory -->
  <rect x="615" y="64" width="166" height="184" rx="12" fill="#f0fdfa" stroke="#0d9488" stroke-width="2"/>
  <text x="698" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="#0f766e">主存储器</text>
  <text x="698" y="114" text-anchor="middle" font-size="11.5" fill="#115e59">存储程序核心特征：</text>
  <rect x="633" y="128" width="130" height="44" rx="6" fill="#ccfbf1" stroke="#0d9488"/>
  <text x="698" y="148" text-anchor="middle" font-size="12" font-weight="700" fill="#134e4a">指令（二进制代码）</text>
  <text x="698" y="164" text-anchor="middle" font-size="10.5" fill="#0f766e">按地址顺序存放</text>
  <rect x="633" y="182" width="130" height="44" rx="6" fill="#fef3c7" stroke="#d97706"/>
  <text x="698" y="202" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">数据（二进制数值）</text>
  <text x="698" y="218" text-anchor="middle" font-size="10.5" fill="#b45309">指令与数据同存！</text>

  <!-- Input / Output -->
  <rect x="18" y="64" width="150" height="72" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="1.8"/>
  <text x="93" y="96" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e293b">输入设备 (I)</text>
  <text x="93" y="118" text-anchor="middle" font-size="11" fill="#64748b">键盘 / 鼠标 / 磁盘读</text>

  <rect x="18" y="176" width="150" height="72" rx="10" fill="#f1f5f9" stroke="#475569" stroke-width="1.8"/>
  <text x="93" y="208" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e293b">输出设备 (O)</text>
  <text x="93" y="230" text-anchor="middle" font-size="11" fill="#64748b">显示器 / 打印机</text>

  <!-- Arrows -->
  <line x1="168" y1="100" x2="220" y2="100" stroke="#ea580c" stroke-width="2" marker-end="url(#vn-arr-o)"/>
  <line x1="220" y1="212" x2="168" y2="212" stroke="#ea580c" stroke-width="2" marker-end="url(#vn-arr-o)"/>
  <line x1="390" y1="108" x2="408" y2="108" stroke="#4f46e5" stroke-width="2" marker-end="url(#vn-arr-i)"/>
  <line x1="283" y1="114" x2="283" y2="200" stroke="#4f46e5" stroke-width="1.8" marker-end="url(#vn-arr-i)"/>
  <line x1="480" y1="200" x2="365" y2="114" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="4,3" marker-end="url(#vn-arr-g)"/>
  <line x1="552" y1="222" x2="615" y2="222" stroke="#0d9488" stroke-width="2.2" marker-start="url(#vn-arr-g)" marker-end="url(#vn-arr-g)"/>
  <line x1="390" y1="230" x2="615" y2="152" stroke="#4f46e5" stroke-width="1.6" stroke-dasharray="5,3" marker-end="url(#vn-arr-i)"/>
</svg>`;

const SVG_IEEE754 = `
<svg viewBox="0 0 800 220" width="770" xmlns="http://www.w3.org/2000/svg">
  <text x="400" y="24" text-anchor="middle" font-size="14.5" font-weight="800" fill="#1e293b">IEEE 754 单精度（32位 float）比特切分图 —— 实例：−13.625 → C15A0000H</text>

  <!-- Bit header indices -->
  <text x="42" y="50" text-anchor="middle" font-size="11" fill="#64748b">bit 31</text>
  <text x="195" y="50" text-anchor="middle" font-size="11" fill="#64748b">bit 30 ~ 23（共 8 位）</text>
  <text x="545" y="50" text-anchor="middle" font-size="11" fill="#64748b">bit 22 ~ 0（共 23 位）</text>

  <!-- S box -->
  <rect x="16" y="58" width="52" height="54" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
  <text x="42" y="81" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">S (1位)</text>
  <text x="42" y="102" text-anchor="middle" font-size="17" font-weight="900" font-family="Consolas,monospace" fill="#dc2626">1</text>

  <!-- E box -->
  <rect x="76" y="58" width="238" height="54" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="2"/>
  <text x="195" y="81" text-anchor="middle" font-size="12" font-weight="800" fill="#3730a3">移码阶码 E = e + 127（8位）</text>
  <text x="195" y="102" text-anchor="middle" font-size="17" font-weight="900" font-family="Consolas,monospace" fill="#4f46e5">1 0 0 0 0 0 1 0</text>

  <!-- M box -->
  <rect x="322" y="58" width="462" height="54" rx="8" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
  <text x="553" y="81" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">尾数小数部分 M（23位，隐含前导 “1.”）</text>
  <text x="553" y="102" text-anchor="middle" font-size="15.5" font-weight="900" font-family="Consolas,monospace" fill="#c2410c">101 1010 0000 0000 0000 0000</text>

  <!-- Callouts below -->
  <rect x="16" y="128" width="180" height="76" rx="8" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="106" y="149" text-anchor="middle" font-size="12" font-weight="800" fill="#991b1b">① 符号位 S = 1</text>
  <text x="106" y="170" text-anchor="middle" font-size="11.5" fill="#1e293b">0 代表正数 (+)</text>
  <text x="106" y="189" text-anchor="middle" font-size="11.5" fill="#1e293b">1 代表负数 (−)</text>

  <rect x="208" y="128" width="256" height="76" rx="8" fill="#eef2ff" stroke="#a5b4fc"/>
  <text x="336" y="149" text-anchor="middle" font-size="12" font-weight="800" fill="#3730a3">② 阶码 E = 130 (偏置 127)</text>
  <text x="336" y="170" text-anchor="middle" font-size="11.5" fill="#1e293b">13.625 = 1101.101₂ = 1.101101₂ × 2³</text>
  <text x="336" y="189" text-anchor="middle" font-size="11.5" fill="#3730a3">E = 3 + 127 = 130 = 1000 0010₂</text>

  <rect x="476" y="128" width="308" height="76" rx="8" fill="#fff7ed" stroke="#fdba74"/>
  <text x="630" y="149" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">③ 4 位一组拼出十六进制</text>
  <text x="630" y="170" text-anchor="middle" font-size="12" font-family="Consolas,monospace" fill="#1e293b">1100 0001 0101 1010 0000 0000 0000 0000</text>
  <text x="630" y="190" text-anchor="middle" font-size="13" font-weight="900" fill="#ea580c">→ C 1 5 A 0 0 0 0 H</text>
</svg>`;

const SVG_CACHE_MAP = `
<svg viewBox="0 0 800 300" width="770" xmlns="http://www.w3.org/2000/svg">
  <text x="400" y="22" text-anchor="middle" font-size="14.5" font-weight="800" fill="#1e293b">Cache 三种地址映射对比图（假设 Cache 共 4 行：Line 0 ~ Line 3）</text>

  <!-- Panel 1: Direct Mapping -->
  <rect x="14" y="38" width="246" height="248" rx="12" fill="#fff7ed" stroke="#ea580c" stroke-width="1.8"/>
  <text x="137" y="60" text-anchor="middle" font-size="13.5" font-weight="800" fill="#c2410c">① 直接映射（1路 / 固定工位）</text>
  <text x="137" y="79" text-anchor="middle" font-size="11" fill="#64748b">行号 = 主存块号 mod 4</text>
  <rect x="30" y="92" width="66" height="28" rx="5" fill="#fed7aa" stroke="#ea580c"/>
  <text x="63" y="110" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c2d12">块 0, 4, 8</text>
  <rect x="30" y="128" width="66" height="28" rx="5" fill="#fed7aa" stroke="#ea580c"/>
  <text x="63" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c2d12">块 1, 5, 9</text>
  <rect x="164" y="92" width="80" height="28" rx="5" fill="#ffffff" stroke="#ea580c"/>
  <text x="204" y="110" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Line 0</text>
  <rect x="164" y="128" width="80" height="28" rx="5" fill="#ffffff" stroke="#ea580c"/>
  <text x="204" y="146" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Line 1</text>
  <rect x="164" y="164" width="80" height="24" rx="5" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="204" y="180" text-anchor="middle" font-size="11" fill="#64748b">Line 2 / 3</text>
  <line x1="96" y1="106" x2="162" y2="106" stroke="#ea580c" stroke-width="2"/>
  <line x1="96" y1="142" x2="162" y2="142" stroke="#ea580c" stroke-width="2"/>
  <rect x="26" y="202" width="222" height="26" rx="6" fill="#4f46e5"/>
  <text x="137" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Tag | 行号(s位) | 块内偏移(b位)</text>
  <text x="137" y="248" text-anchor="middle" font-size="11" fill="#9a3412">优点：硬件最简、查得最快、无需替换算法</text>
  <text x="137" y="268" text-anchor="middle" font-size="11" fill="#9a3412">缺点：冲突率最高（如块0和块4互挤）</text>

  <!-- Panel 2: Set Associative -->
  <rect x="277" y="38" width="246" height="248" rx="12" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
  <text x="400" y="60" text-anchor="middle" font-size="13.5" font-weight="800" fill="#3730a3">② 2路组相联（折中王者）</text>
  <text x="400" y="79" text-anchor="middle" font-size="11" fill="#64748b">组间直接(mod 2)，组内全相联(2行任选)</text>
  <rect x="293" y="96" width="66" height="32" rx="5" fill="#c7d2fe" stroke="#4f46e5"/>
  <text x="326" y="116" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">偶数块</text>
  <rect x="293" y="144" width="66" height="32" rx="5" fill="#c7d2fe" stroke="#4f46e5"/>
  <text x="326" y="164" text-anchor="middle" font-size="11.5" font-weight="700" fill="#312e81">奇数块</text>
  <rect x="415" y="90" width="94" height="44" rx="6" fill="#ffffff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="462" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="#3730a3">Set 0 (2路)</text>
  <text x="462" y="125" text-anchor="middle" font-size="10.5" fill="#64748b">Line 0 | Line 1</text>
  <rect x="415" y="142" width="94" height="44" rx="6" fill="#ffffff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="462" y="160" text-anchor="middle" font-size="11" font-weight="800" fill="#3730a3">Set 1 (2路)</text>
  <text x="462" y="177" text-anchor="middle" font-size="10.5" fill="#64748b">Line 2 | Line 3</text>
  <line x1="359" y1="112" x2="413" y2="112" stroke="#4f46e5" stroke-width="2"/>
  <line x1="359" y1="160" x2="413" y2="160" stroke="#4f46e5" stroke-width="2"/>
  <rect x="289" y="202" width="222" height="26" rx="6" fill="#ea580c"/>
  <text x="400" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">Tag | 组号(s位) | 块内偏移(b位)</text>
  <text x="400" y="248" text-anchor="middle" font-size="11" fill="#3730a3">优点：大幅降低冲突缺失，现代CPU主流</text>
  <text x="400" y="268" text-anchor="middle" font-size="11" fill="#3730a3">组数 S = 总行数 ÷ 路数 E（需替换策略）</text>

  <!-- Panel 3: Full Associative -->
  <rect x="540" y="38" width="246" height="248" rx="12" fill="#f0fdfa" stroke="#0d9488" stroke-width="1.8"/>
  <text x="663" y="60" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f766e">③ 全相联（随便坐 / 1大组）</text>
  <text x="663" y="79" text-anchor="middle" font-size="11" fill="#64748b">任意主存块可放 Cache 任意空行</text>
  <rect x="556" y="114" width="66" height="44" rx="5" fill="#99f6e4" stroke="#0d9488"/>
  <text x="589" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#134e4a">任意块</text>
  <rect x="682" y="92" width="90" height="92" rx="6" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/>
  <text x="727" y="112" text-anchor="middle" font-size="11" fill="#1e293b">Line 0</text>
  <text x="727" y="132" text-anchor="middle" font-size="11" fill="#1e293b">Line 1</text>
  <text x="727" y="152" text-anchor="middle" font-size="11" fill="#1e293b">Line 2</text>
  <text x="727" y="172" text-anchor="middle" font-size="11" fill="#1e293b">Line 3</text>
  <line x1="622" y1="136" x2="680" y2="108" stroke="#0d9488" stroke-width="1.6"/>
  <line x1="622" y1="136" x2="680" y2="128" stroke="#0d9488" stroke-width="1.6"/>
  <line x1="622" y1="136" x2="680" y2="148" stroke="#0d9488" stroke-width="1.6"/>
  <line x1="622" y1="136" x2="680" y2="168" stroke="#0d9488" stroke-width="1.6"/>
  <rect x="552" y="202" width="222" height="26" rx="6" fill="#0d9488"/>
  <text x="663" y="219" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">标记 Tag (无组号 s=0) | 块内偏移 b</text>
  <text x="663" y="248" text-anchor="middle" font-size="11" fill="#0f766e">优点：空间利用率最高、冲突最少</text>
  <text x="663" y="268" text-anchor="middle" font-size="11" fill="#0f766e">缺点：需并行比较全部 Tag，成本最高</text>
</svg>`;

const SVG_SINGLE_BUS = `
<svg viewBox="0 0 800 390" width="760" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="sb-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
    <marker id="sb-arr-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
    </marker>
    <marker id="sb-arr-i" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <text x="400" y="22" text-anchor="middle" font-size="14" font-weight="800" fill="#1e293b">官方参考第 7 题：16位单总线 CPU 数据通路图（含 ①~⑨ 端点与橙色补全连线）</text>

  <!-- Left ALU/SR/T/MUX Box -->
  <rect x="18" y="38" width="320" height="332" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/>

  <!-- Tri-state gate / SRout -->
  <polygon points="104,58 104,82 126,70" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
  <line x1="126" y1="70" x2="438" y2="70" stroke="#1e293b" stroke-width="2" marker-end="url(#sb-arr)"/>
  <line x1="115" y1="82" x2="115" y2="96" stroke="#1e293b" stroke-width="1.8"/>
  <line x1="115" y1="58" x2="115" y2="48" stroke="#4f46e5" stroke-width="1.5" stroke-dasharray="3,2"/>
  <line x1="115" y1="48" x2="184" y2="48" stroke="#4f46e5" stroke-width="1.5" stroke-dasharray="3,2"/>
  <circle cx="190" cy="48" r="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="190" y="52" text-anchor="middle" font-size="11" font-weight="800" fill="#3730a3">①</text>
  <text x="242" y="52" font-size="11" font-weight="700" fill="#4f46e5">SRout（三态门）</text>

  <!-- SR Register -->
  <rect x="46" y="96" width="136" height="40" rx="7" fill="#ffffff" stroke="#1e293b" stroke-width="1.8"/>
  <text x="114" y="114" text-anchor="middle" font-size="12" font-weight="800" fill="#1e293b">移位寄存器 SR</text>
  <text x="114" y="129" text-anchor="middle" font-size="10" fill="#64748b">mov / left / right</text>
  <line x1="182" y1="116" x2="218" y2="116" stroke="#4f46e5" stroke-width="1.5" stroke-dasharray="3,2"/>
  <circle cx="228" cy="116" r="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="228" y="120" text-anchor="middle" font-size="11" font-weight="800" fill="#3730a3">②</text>
  <text x="266" y="120" font-size="11" font-weight="700" fill="#4f46e5">SRop(2位)</text>

  <!-- ALU Trapezoid -->
  <polygon points="48,204 86,204 100,192 128,192 142,204 180,204 162,154 66,154" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
  <text x="114" y="176" text-anchor="middle" font-size="13" font-weight="900" fill="#9a3412">ALU</text>
  <text x="72" y="198" text-anchor="middle" font-size="11" font-weight="800" fill="#1e293b">A</text>
  <text x="156" y="198" text-anchor="middle" font-size="11" font-weight="800" fill="#1e293b">B</text>
  <line x1="114" y1="154" x2="114" y2="138" stroke="#1e293b" stroke-width="1.8" marker-end="url(#sb-arr)"/>
  <line x1="170" y1="174" x2="206" y2="174" stroke="#4f46e5" stroke-width="1.5" stroke-dasharray="3,2"/>
  <circle cx="216" cy="174" r="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="216" y="178" text-anchor="middle" font-size="11" font-weight="800" fill="#3730a3">③</text>
  <text x="262" y="178" font-size="11" font-weight="700" fill="#4f46e5">ALUop(3位)</text>

  <!-- Endpoint 4 (ALU B input) -->
  <line x1="156" y1="204" x2="156" y2="222" stroke="#1e293b" stroke-width="1.8"/>
  <circle cx="156" cy="230" r="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.8"/>
  <text x="156" y="234" text-anchor="middle" font-size="11" font-weight="800" fill="#c2410c">④</text>

  <!-- Temp Register T -->
  <rect x="48" y="236" width="48" height="36" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1.8"/>
  <text x="72" y="259" text-anchor="middle" font-size="13" font-weight="800" fill="#1e293b">T</text>
  <line x1="72" y1="236" x2="72" y2="206" stroke="#1e293b" stroke-width="1.8" marker-end="url(#sb-arr)"/>
  <line x1="96" y1="254" x2="122" y2="254" stroke="#4f46e5" stroke-width="1.5" stroke-dasharray="3,2"/>
  <circle cx="132" cy="254" r="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="132" y="258" text-anchor="middle" font-size="11" font-weight="800" fill="#3730a3">⑤</text>
  <text x="114" y="274" font-size="10.5" font-weight="700" fill="#4f46e5">Tin</text>

  <!-- MUX -->
  <polygon points="224,254 298,254 310,296 212,296" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.8"/>
  <text x="261" y="275" text-anchor="middle" font-size="12" font-weight="800" fill="#3730a3">MUX</text>
  <text x="236" y="291" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">0</text>
  <text x="286" y="291" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e293b">1</text>

  <!-- Endpoint 7 (MUX output) -->
  <line x1="261" y1="254" x2="261" y2="238" stroke="#1e293b" stroke-width="1.8"/>
  <circle cx="261" cy="230" r="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.8"/>
  <text x="261" y="234" text-anchor="middle" font-size="11" font-weight="800" fill="#c2410c">⑦</text>

  <!-- Endpoint 8 (MUXop) -->
  <line x1="218" y1="275" x2="194" y2="275" stroke="#4f46e5" stroke-width="1.5" stroke-dasharray="3,2"/>
  <circle cx="184" cy="275" r="10" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="184" y="279" text-anchor="middle" font-size="11" font-weight="800" fill="#3730a3">⑧</text>
  <text x="174" y="298" font-size="10.5" font-weight="700" fill="#4f46e5">MUXop</text>

  <!-- Constant 2 into MUX 0 -->
  <line x1="236" y1="322" x2="236" y2="298" stroke="#1e293b" stroke-width="1.8" marker-end="url(#sb-arr)"/>
  <text x="236" y="338" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">常数 2</text>

  <!-- Endpoint 9 (MUX 1 input) -->
  <circle cx="286" cy="318" r="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.8"/>
  <text x="286" y="322" text-anchor="middle" font-size="11" font-weight="800" fill="#c2410c">⑨</text>
  <line x1="286" y1="308" x2="286" y2="296" stroke="#1e293b" stroke-width="1.8"/>

  <!-- Bottom bus connection to T & Endpoint 6 -->
  <line x1="72" y1="354" x2="72" y2="274" stroke="#1e293b" stroke-width="1.8" marker-end="url(#sb-arr)"/>
  <line x1="72" y1="354" x2="444" y2="354" stroke="#1e293b" stroke-width="2.2"/>
  <circle cx="286" cy="354" r="10" fill="#fff7ed" stroke="#ea580c" stroke-width="1.8"/>
  <text x="286" y="358" text-anchor="middle" font-size="11" font-weight="800" fill="#c2410c">⑥</text>

  <!-- Added Answer Data Lines (Orange Thick Arrows!) -->
  <line x1="286" y1="344" x2="286" y2="328" stroke="#ea580c" stroke-width="3" marker-end="url(#sb-arr-o)"/>
  <line x1="251" y1="230" x2="168" y2="230" stroke="#ea580c" stroke-width="3" marker-end="url(#sb-arr-o)"/>
  <text x="210" y="222" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ea580c">补线 ⑦→④</text>
  <text x="315" y="341" font-size="10.5" font-weight="800" fill="#ea580c">补线 ⑥→⑨</text>

  <!-- CPU Internal Single Bus -->
  <rect x="440" y="54" width="16" height="310" rx="4" fill="#ea580c"/>
  <text x="448" y="382" text-anchor="middle" font-size="12" font-weight="800" fill="#c2410c">CPU 内总线（单总线）</text>

  <!-- R0 ~ R3 -->
  <rect x="358" y="88" width="54" height="32" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
  <text x="385" y="109" text-anchor="middle" font-size="12.5" font-weight="800" fill="#9a3412">R0</text>
  <rect x="358" y="138" width="54" height="32" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
  <text x="385" y="159" text-anchor="middle" font-size="12.5" font-weight="800" fill="#9a3412">R1</text>
  <rect x="358" y="188" width="54" height="32" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
  <text x="385" y="209" text-anchor="middle" font-size="12.5" font-weight="800" fill="#9a3412">R2</text>
  <rect x="358" y="238" width="54" height="32" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
  <text x="385" y="259" text-anchor="middle" font-size="12.5" font-weight="800" fill="#9a3412">R3</text>
  <line x1="412" y1="104" x2="440" y2="104" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="412" y1="154" x2="440" y2="154" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="412" y1="204" x2="440" y2="204" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="412" y1="254" x2="440" y2="254" stroke="#1e293b" stroke-width="1.6"/>

  <!-- Right side: MAR, MDR, PC, IR, CU, Memory -->
  <rect x="492" y="72" width="76" height="34" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
  <text x="530" y="94" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">MAR</text>
  <rect x="492" y="124" width="76" height="34" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
  <text x="530" y="146" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">MDR</text>
  <rect x="492" y="176" width="76" height="34" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.8"/>
  <text x="530" y="198" text-anchor="middle" font-size="12.5" font-weight="800" fill="#9a3412">PC</text>
  <rect x="492" y="228" width="76" height="34" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>
  <text x="530" y="250" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e293b">IR</text>
  <rect x="492" y="284" width="114" height="58" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.8"/>
  <text x="549" y="310" text-anchor="middle" font-size="12.5" font-weight="800" fill="#3730a3">控制部件 CU</text>
  <text x="549" y="329" text-anchor="middle" font-size="10.5" fill="#4338ca">接 ①②③⑤⑧</text>

  <line x1="456" y1="89" x2="492" y2="89" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="456" y1="141" x2="492" y2="141" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="456" y1="193" x2="492" y2="193" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="456" y1="245" x2="492" y2="245" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="530" y1="262" x2="530" y2="284" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#sb-arr-i)"/>

  <!-- Memory Bus & Main Memory -->
  <rect x="640" y="64" width="14" height="278" rx="4" fill="#0d9488"/>
  <text x="647" y="362" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f766e">主存总线</text>
  <line x1="568" y1="89" x2="640" y2="89" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="568" y1="141" x2="640" y2="141" stroke="#1e293b" stroke-width="1.6"/>
  <line x1="606" y1="313" x2="640" y2="313" stroke="#4f46e5" stroke-width="1.6"/>
  <rect x="688" y="96" width="90" height="120" rx="10" fill="#f0fdfa" stroke="#0d9488" stroke-width="2"/>
  <text x="733" y="150" text-anchor="middle" font-size="14" font-weight="800" fill="#0f766e">主 存</text>
  <text x="733" y="172" text-anchor="middle" font-size="10.5" fill="#115e59">按字节编址</text>
  <text x="733" y="190" text-anchor="middle" font-size="10.5" fill="#115e59">每次取16位</text>
  <line x1="654" y1="156" x2="688" y2="156" stroke="#0d9488" stroke-width="2.2"/>
</svg>`;

const SVG_PIPELINE = `
<svg viewBox="0 0 800 265" width="770" xmlns="http://www.w3.org/2000/svg">
  <text x="400" y="22" text-anchor="middle" font-size="14.5" font-weight="800" fill="#1e293b">经典五段流水线时空甘特图（含 Load-Use 数据冒险气泡停顿示意）</text>

  <!-- Clock Cycle Header -->
  <text x="62" y="52" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">指令 \ 时钟拍</text>
  <g font-size="12" font-weight="800" fill="#475569" text-anchor="middle">
    <text x="155" y="52">T1</text><text x="230" y="52">T2</text><text x="305" y="52">T3</text><text x="380" y="52">T4</text>
    <text x="455" y="52">T5</text><text x="530" y="52">T6</text><text x="605" y="52">T7</text><text x="680" y="52">T8</text><text x="750" y="52">T9</text>
  </g>
  <line x1="16" y1="60" x2="784" y2="60" stroke="#cbd5e1" stroke-width="1.5"/>

  <!-- I1: LOAD R1, 0(R2) -->
  <text x="64" y="92" text-anchor="middle" font-size="12" font-weight="800" fill="#1e293b">I1: LW R1</text>
  <rect x="124" y="72" width="62" height="32" rx="6" fill="#dbeafe" stroke="#2563eb"/><text x="155" y="93" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">IF</text>
  <rect x="199" y="72" width="62" height="32" rx="6" fill="#e0e7ff" stroke="#4f46e5"/><text x="230" y="93" text-anchor="middle" font-size="12" font-weight="800" fill="#3730a3">ID</text>
  <rect x="274" y="72" width="62" height="32" rx="6" fill="#ffedd5" stroke="#ea580c"/><text x="305" y="93" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">EX</text>
  <rect x="349" y="72" width="62" height="32" rx="6" fill="#ccfbf1" stroke="#0d9488"/><text x="380" y="93" text-anchor="middle" font-size="12" font-weight="800" fill="#115e59">MEM</text>
  <rect x="424" y="72" width="62" height="32" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="455" y="93" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">WB</text>

  <!-- I2: ADD R3, R1, R4 (Load-use stall 1 cycle + forwarding) -->
  <text x="64" y="140" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">I2: ADD R1</text>
  <rect x="199" y="120" width="62" height="32" rx="6" fill="#dbeafe" stroke="#2563eb"/><text x="230" y="141" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">IF</text>
  <rect x="274" y="120" width="62" height="32" rx="6" fill="#e0e7ff" stroke="#4f46e5"/><text x="305" y="141" text-anchor="middle" font-size="12" font-weight="800" fill="#3730a3">ID</text>
  <rect x="349" y="120" width="62" height="32" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-dasharray="4,2"/><text x="380" y="141" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b91c1c">停顿气泡</text>
  <rect x="424" y="120" width="62" height="32" rx="6" fill="#ffedd5" stroke="#ea580c"/><text x="455" y="141" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">EX</text>
  <rect x="499" y="120" width="62" height="32" rx="6" fill="#ccfbf1" stroke="#0d9488"/><text x="530" y="141" text-anchor="middle" font-size="12" font-weight="800" fill="#115e59">MEM</text>
  <rect x="574" y="120" width="62" height="32" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="605" y="141" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">WB</text>

  <!-- Forwarding arrow from I1 MEM end to I2 EX start -->
  <path d="M 411 104 Q 422 112 424 126" fill="none" stroke="#ea580c" stroke-width="2.4"/>
  <text x="526" y="106" font-size="11" font-weight="800" fill="#ea580c">← 旁路转发（MEM完立即送EX）</text>

  <!-- I3: SUB R5, R6, R7 -->
  <text x="64" y="188" text-anchor="middle" font-size="12" font-weight="800" fill="#1e293b">I3: SUB</text>
  <rect x="274" y="168" width="62" height="32" rx="6" fill="#dbeafe" stroke="#2563eb"/><text x="305" y="189" text-anchor="middle" font-size="12" font-weight="800" fill="#1e40af">IF</text>
  <rect x="349" y="168" width="62" height="32" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-dasharray="4,2"/><text x="380" y="189" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">等待</text>
  <rect x="424" y="168" width="62" height="32" rx="6" fill="#e0e7ff" stroke="#4f46e5"/><text x="455" y="189" text-anchor="middle" font-size="12" font-weight="800" fill="#3730a3">ID</text>
  <rect x="499" y="168" width="62" height="32" rx="6" fill="#ffedd5" stroke="#ea580c"/><text x="530" y="189" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">EX</text>
  <rect x="574" y="168" width="62" height="32" rx="6" fill="#ccfbf1" stroke="#0d9488"/><text x="605" y="189" text-anchor="middle" font-size="12" font-weight="800" fill="#115e59">MEM</text>
  <rect x="649" y="168" width="62" height="32" rx="6" fill="#dcfce7" stroke="#16a34a"/><text x="680" y="189" text-anchor="middle" font-size="12" font-weight="800" fill="#166534">WB</text>

  <!-- Formula Strip -->
  <rect x="18" y="216" width="764" height="38" rx="8" fill="#fff7ed" stroke="#fdba74"/>
  <text x="400" y="240" text-anchor="middle" font-size="12.5" font-weight="800" fill="#9a3412">总拍数 = k + n − 1 + 停顿拍数（本例 5 + 3 − 1 + 1 = 8 拍） ｜ 时钟周期 = max(各段耗时) + 流水级寄存器开销</text>
</svg>`;

const SVG_IO_COMPARE = `
<svg viewBox="0 0 800 250" width="770" xmlns="http://www.w3.org/2000/svg">
  <text x="400" y="22" text-anchor="middle" font-size="14.5" font-weight="800" fill="#1e293b">三种 I/O 传送方式对比（CPU 解放程度与数据流路径）</text>

  <!-- 1. Programmed I/O -->
  <rect x="14" y="38" width="246" height="198" rx="12" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="137" y="62" text-anchor="middle" font-size="13.5" font-weight="800" fill="#991b1b">① 程序查询方式（死等）</text>
  <rect x="34" y="78" width="206" height="34" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="137" y="99" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">CPU 反复原地问：好了没？</text>
  <text x="137" y="132" text-anchor="middle" font-size="12" font-weight="800" fill="#1e293b">数据路径：外设 ⇄ CPU ⇄ 主存</text>
  <text x="137" y="160" text-anchor="middle" font-size="11.5" fill="#64748b">• CPU 与外设完全串行工作</text>
  <text x="137" y="182" text-anchor="middle" font-size="11.5" fill="#64748b">• 硬件最简单，CPU 效率最低</text>
  <text x="137" y="204" text-anchor="middle" font-size="11.5" fill="#991b1b">比喻：站在水壶旁一直盯着烧开</text>

  <!-- 2. Interrupt I/O -->
  <rect x="277" y="38" width="246" height="198" rx="12" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="400" y="62" text-anchor="middle" font-size="13.5" font-weight="800" fill="#3730a3">② 中断 I/O 方式（响铃叫我）</text>
  <rect x="297" y="78" width="206" height="34" rx="6" fill="#e0e7ff" stroke="#4f46e5"/>
  <text x="400" y="99" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3730a3">就绪后发中断 → 保护现场 → 传送</text>
  <text x="400" y="132" text-anchor="middle" font-size="12" font-weight="800" fill="#1e293b">数据路径：外设 ⇄ CPU ⇄ 主存</text>
  <text x="400" y="160" text-anchor="middle" font-size="11.5" fill="#64748b">• 响应时机：每条指令执行完毕时</text>
  <text x="400" y="182" text-anchor="middle" font-size="11.5" fill="#64748b">• 适合中低速/随机设备（键盘）</text>
  <text x="400" y="204" text-anchor="middle" font-size="11.5" fill="#3730a3">比喻：水壶烧开响哨，再过来倒水</text>

  <!-- 3. DMA -->
  <rect x="540" y="38" width="246" height="198" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.8"/>
  <text x="663" y="62" text-anchor="middle" font-size="13.5" font-weight="800" fill="#166534">③ DMA 方式（专属快递员）</text>
  <rect x="560" y="78" width="206" height="34" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="663" y="99" text-anchor="middle" font-size="11.5" font-weight="800" fill="#166534">硬件直传整块数据，结束后发中断</text>
  <text x="663" y="132" text-anchor="middle" font-size="12" font-weight="900" fill="#16a34a">数据路径：外设 ⇄ 主存（不经CPU！）</text>
  <text x="663" y="160" text-anchor="middle" font-size="11.5" fill="#64748b">• 响应时机：每个存取/机器周期末</text>
  <text x="663" y="182" text-anchor="middle" font-size="11.5" fill="#64748b">• 优先级高于中断（防高速丢数）</text>
  <text x="663" y="204" text-anchor="middle" font-size="11.5" fill="#166534">比喻：请专人整箱搬货，搬完报平安</text>
</svg>`;

// ============================================================
// 7 ZERO-BASIS CHAPTERS
// ============================================================
const CHAPTERS = [
  {
    id: "ch1",
    short: "第1章 概述与性能",
    title: "第 1 章 · 计算机系统概述、编址单位与性能指标（CPI / MIPS / 加速比）",
    keywords: "冯诺依曼 五大部件 存储程序 主频 时钟周期 CPI MIPS IPC MFLOPS 加速比 按字编址 按字节编址 机器字长 参考1 参考2 参考3",
    body: `
      <div class="card">
        <div class="card-title">1.1 冯·诺依曼体系与五大部件：把电脑想象成一家餐厅</div>
        <div class="analogy-box">
          <strong>🍜 零基础大白话比喻：</strong>把计算机想象成一家快餐厨房——<strong>主存储器</strong>是放着“菜谱（指令）”和“食材（数据）”的储物架；<strong>控制器</strong>是厨师长，盯着便签纸（<strong>PC</strong>）一条条读菜谱（放进 <strong>IR</strong>）并喊口令；<strong>运算器 ALU</strong> 是切菜炒菜的灶台；<strong>输入/输出设备</strong>就是点单窗口和出餐口！
        </div>
        <div class="svg-box">${SVG_VON_NEUMANN}</div>
        <div class="tip-box">
          <b>冯·诺依曼机两大灵魂特点（简答必背）：</b><br/>
          1. <b>存储程序</b>：程序（指令）和数据都以<b>二进制</b>同等存放在主存中，没有物理区分（按周期区分：取指期取出的是指令，执行期取出的是数据）。<br/>
          2. <b>按地址访问并顺序执行</b>：由 PC 自动递增指向下一条指令，遇转移指令才改写 PC。
        </div>
      </div>

      <div class="card">
        <div class="card-title">1.2 看见容量与频率，第一秒先分清“二进制 K”还是“十进制 k”</div>
        <table class="nice-table">
          <tr><th>符号/术语</th><th>本课换算标准</th><th>速算例子</th><th>高频坑点</th></tr>
          <tr><td><b>位 b / 字节 B</b></td><td>1 B = 8 bit（位）；32 位字 = 4 B；16 位字 = 2 B</td><td>64 KB = 64 × 1024 B = 2<sup>16</sup> B</td><td>地址线根数取决于“地址单元个数”，不是总比特数！</td></tr>
          <tr><td><b>存储容量 K/M/G</b></td><td>1 K = 2<sup>10</sup>，1 M = 2<sup>20</sup>，1 G = 2<sup>30</sup></td><td>256 MB = 2<sup>8</sup> × 2<sup>20</sup> = 2<sup>28</sup> B → 28 位地址</td><td>必须用 2 的幂！</td></tr>
          <tr><td><b>主频/速率 k/M/G</b></td><td>1 kHz = 10<sup>3</sup>，1 MHz = 10<sup>6</sup>，1 GHz = 10<sup>9</sup> Hz</td><td>1 GHz 时钟周期 T = 1/10<sup>9</sup> s = 1 ns</td><td>必须用 10 的幂！绝不能乘 1024！</td></tr>
          <tr><td><b>按字/半字编址</b></td><td>可寻址单元数 = 总字节数 ÷ 每单元字节数</td><td>32 位机，1 MB 按字编址 → 1 MB ÷ 4 B = 256 K 个字</td><td>单位写 <b>256K</b>（不是 256KB）！</td></tr>
        </table>
        <details class="fold">
          <summary>📝 随堂自测：32 位字长机器，主存容量 16 MB，按“半字”编址时寻址范围是多少？</summary>
          <div>字长 32 位 = 4 B，所以“半字”= 16 位 = 2 B。可寻址单元数 = 16 MB ÷ 2 B = 2<sup>24</sup> ÷ 2 = <b>2<sup>23</sup></b>（即 8M 个半字），需要 23 根地址线。（题库 #234 原题）</div>
        </details>
      </div>

      <div class="card">
        <div class="card-title">1.3 四大性能铁公式 &amp; “删指令后 CPI 反升”绝杀技（官方参考 1–3）</div>
        <div class="formula-box">
          ① <b>时钟周期</b> T = 1 / 主频 f（例：f = 400 MHz → T = 2.5 ns）<br/>
          ② <b>平均 CPI</b> = Σ(第 i 类指令占比 × 第 i 类 CPI) = 总时钟周期数 ÷ 总指令数 IC<br/>
          ③ <b>CPU 执行时间</b> = IC × CPI × T = (IC × CPI) ÷ f<br/>
          ④ <b>MIPS（百万条指令/秒）</b> = f(单位 MHz) ÷ 平均 CPI = IC ÷ (执行时间 × 10<sup>6</sup>)<br/>
          ⑤ <b>加速比 Speedup</b> = 优化前执行时间 ÷ 优化后执行时间
        </div>
        <div class="pitfall-box">
          <strong>⚠️ 官方参考第 3 题超级防坑（录音 1 重点讲）：</strong><br/>
          题目说“A、B、C、D 占比 43%、21%、12%、24%，CPI 分别为 1、2、2、2，优化后把 A 类条数减少 50%”。<br/>
          • <b>稳拿满分四步法：</b>设原总指令数为 <b>200 条</b>（避开小数！）→ A=86、B=42、C=24、D=48 → 原总拍数 = 86×1 + (42+24+48)×2 = 314 拍 → <b>旧 CPI = 314/200 = 1.57</b>。<br/>
          • 优化后 A 减半为 43 条，其余不变 → 新总条数 = <b>157 条</b>，新总拍数 = 43×1 + 114×2 = <b>271 拍</b> → <b>新 CPI = 271/157 ≈ 1.7261</b>！<br/>
          • <b>为什么 CPI 变大、MIPS 变小，程序反而更快？</b>因为被删掉的是跑得最快的 A 类（CPI=1），剩下的慢指令占比变高了，所以“平均每条”变慢，但“总活儿（总周期 314→271）”实打实变少了，加速比 = 314/271 ≈ 1.159！
        </div>
        <div style="margin-top:10px;">
          <button class="btn soft small" onclick="goView('lab');switchLabTab('perf');">🧮 去演算实验室亲自试算参考 2 / 参考 3 →</button>
          <button class="btn soft small" onclick="goView('problems');">✏️ 查看官方参考 1–3 完整答题步骤 →</button>
        </div>
      </div>
    `
  },
  {
    id: "ch2",
    short: "第2章 数据表示与校验",
    title: "第 2 章 · 进制转换、原反补移码、大小端、IEEE 754 与数据校验",
    keywords: "二进制 八进制 十六进制 原码 反码 补码 移码 -128 大小端 大端 小端 规格化 IEEE754 单精度 双精度 奇偶校验 海明码 CRC 多项式",
    body: `
      <div class="card">
        <div class="card-title">2.1 同一串 0 和 1，四种编码怎么转换？（以 8 位 −27 为例）</div>
        <div class="analogy-box">
          <strong>⏱️ 零基础大白话比喻：</strong>为什么计算机爱用“补码”？就像老式机械手表：现在 5 点，想倒退 3 小时到 2 点（做减法 5−3），除了往回拨 3 格，还可以<b>往前拨 9 格</b>（5+9=14，表盘满 12 自动丢掉，正好指在 2 点）！补码就是用“顺时针加法”完美替代“逆时针减法”，省掉一整套减法器电路！
        </div>
        <table class="nice-table">
          <tr><th>编码方式</th><th>正数规则</th><th>负数规则（以 8 位 −27 为例）</th><th>8 位整数范围</th><th>零的表示</th><th>典型用途</th></tr>
          <tr><td><b>原码</b></td><td>最高位 0 + 绝对值</td><td>最高位 1 + 绝对值 → <code>1001 1011</code> (9BH)</td><td>−127 ~ +127</td><td>两种 (+0/−0)</td><td>传统浮点尾数</td></tr>
          <tr><td><b>反码</b></td><td>同原码</td><td>符号位 1 不动，其余逐位取反 → <code>1110 0100</code></td><td>−127 ~ +127</td><td>两种 (+0/−0)</td><td>原码→补码过渡</td></tr>
          <tr><td><b>补码</b></td><td>同原码</td><td>反码末位 +1 → <code>1110 0101</code> (<b>E5H</b>)</td><td><b>−128</b> ~ +127</td><td><b>唯一</b> (全0)</td><td><b>带符号整数</b></td></tr>
          <tr><td><b>移码</b></td><td>真值 + 2<sup>n-1</sup></td><td>补码符号位取反（−27+128=101）→ <code>0110 0101</code></td><td>−128 ~ +127</td><td><b>唯一</b> (10000000)</td><td><b>浮点阶码</b></td></tr>
        </table>
        <div class="tip-box">
          <b>⚡ 考场 3 秒逆向读补码神技：</b>拿到一个 8 位补码如 <code>9BH</code>（最高位是 1，必为负）：先当无符号数算出 9×16+11 = 155，再直接减去 256 → <code>155 − 256 = −101</code>！（题库 #232 秒杀！）<br/>
          <b>符号扩展口诀：</b>补码从 8 位扩到 16 位，高位全部<b>复制符号位</b>（正数补 0，负数补 1，如 <code>F6H → FFF6H</code>）。
        </div>
      </div>

      <div class="card">
        <div class="card-title">2.2 大端（Big-Endian）vs 小端（Little-Endian）存储</div>
        <p>以 32 位数 <code>12345678H</code> 从地址 <code>100H</code> 开始存放为例（注意：只换字节顺序，每个字节内部的 8 个比特位绝不颠倒！）：</p>
        <table class="nice-table">
          <tr><th>内存字节地址</th><th>100H（低地址）</th><th>101H</th><th>102H</th><th>103H（高地址）</th><th>记忆口诀</th></tr>
          <tr><td><b>大端模式（网络/人类习惯）</b></td><td><code>12H</code>（最高有效字节 MSB）</td><td><code>34H</code></td><td><code>56H</code></td><td><code>78H</code>（最低有效字节 LSB）</td><td>“大头（高位）放低址”</td></tr>
          <tr><td><b>小端模式（x86 PC 主流）</b></td><td><code>78H</code>（最低有效字节 LSB）</td><td><code>56H</code></td><td><code>34H</code></td><td><code>12H</code>（最高有效字节 MSB）</td><td>“小头（低位）放低址”</td></tr>
        </table>
      </div>

      <div class="card">
        <div class="card-title">2.3 IEEE 754 单精度（32位 float）与规格化</div>
        <div class="svg-box">${SVG_IEEE754}</div>
        <div class="formula-box">
          • <b>单精度（32位 float）</b>：S(1) + E(8，偏置 <b>127</b>) + M(23)，规格化真值 = (−1)<sup>S</sup> × (1.M)<sub>2</sub> × 2<sup>E−127</sup>（1 ≤ E ≤ 254）<br/>
          • <b>双精度（64位 double）</b>：S(1) + E(11，偏置 <b>1023</b>) + M(52)<br/>
          • <b>特殊值速查</b>：E=0 且 M=0 → <b>±0</b>；E=0 且 M≠0 → 非规格化数；E=255 且 M=0 → <b>±∞</b>；E=255 且 M≠0 → <b>NaN</b><br/>
          • <b>传统定点小数规格化判据</b>：原码尾数看小数点后第一位为 1（<code>0.1...</code> 或 <code>1.1...</code>）；补码尾数看<b>符号位与第一数值位相反</b>（<code>0.1...</code> 或 <code>1.0...</code>）！
        </div>
        <div style="margin-top:8px;">
          <button class="btn soft small" onclick="goView('lab');switchLabTab('ieee');">🧮 打开 IEEE 754 双向拆解实验室，输入任意数字看 32 位彩色条 →</button>
        </div>
      </div>

      <div class="card">
        <div class="card-title">2.4 三大校验码：奇偶校验 / 海明码 / CRC 循环冗余校验</div>
        <table class="nice-table">
          <tr><th>校验码</th><th>核心原理</th><th>检错/纠错能力</th><th>高频考题要点</th></tr>
          <tr><td><b>奇偶校验</b></td><td>加 1 位校验位，使整个码字中 “1” 的总数为奇数（奇校验）或偶数（偶校验）</td><td>能检奇数位错，<b>不能纠错</b>，漏检偶数位错</td><td>开销最小，用于内存/串口简单检错</td></tr>
          <tr><td><b>海明码</b></td><td>校验位放在 2<sup>i-1</sup> 位置（第 1、2、4、8... 位），满足 2<sup>k</sup> ≥ n + k + 1</td><td><b>检 2 位错、纠 1 位错</b>（码距 d=3 时单纠双检需分清）</td><td>校验位位置为 1、2、4、8...，异或求指错字定位错位</td></tr>
          <tr><td><b>CRC 校验</b></td><td>信息位左移 r 位（r 为生成多项式 G(x) 最高次幂），模 2 除（异或不借位）取 r 位余数拼到末尾</td><td>极强突发错误检错能力（网络/磁盘必用）</td><td><b>题库#668：</b>G(x)=x<sup>4</sup>+x+1 → 除数代码为 <code>10011</code>（5位）；<b>题库#61：</b>1010 配 G(x)=x<sup>3</sup>+x+1(1011) → <code>1010011</code></td></tr>
        </table>
      </div>
    `
  },
  {
    id: "ch3",
    short: "第3章 运算方法与ALU",
    title: "第 3 章 · 补码加减溢出、标志位、移位、乘除与浮点加减",
    keywords: "双符号位 变形补码 溢出 OF CF ZF SF 先行进位 CLA 74181 逻辑右移 算术右移 原码一位乘 Booth 布斯 恢复余数 不恢复余数 浮点加减 对阶",
    body: `
      <div class="card">
        <div class="card-title">3.1 补码加减与三大溢出判定法（选择题超级高频！）</div>
        <div class="analogy-box">
          <strong>🚗 零基础大白话比喻：</strong>8 位有符号整数就像一条标着 −128 到 +127 的跑道。两个正数相加跑出了 +127 的右边尽头，结果绕了一圈变成负数，这就是<strong>正溢出（上溢）</strong>；两个负数相加冲出了 −128 的左边尽头变成正数，就是<strong>负溢出（下溢）</strong>。异号两数相加永远不可能溢出！
        </div>
        <div class="formula-box">
          <b>三大等价溢出判据（必背）：</b><br/>
          ① <b>看操作数与结果符号：</b>同号相加得异号（正+正=负，或负+负=正）；或异号相减得结果与被减数异号。<br/>
          ② <b>单符号位进位法（硬件用 1 个异或门实现）：</b><code>OF = C<sub>符号位进出</sub> ⊕ C<sub>最高数值位进符号位</sub></code>（两者不同即溢出！）。<br/>
          ③ <b>双符号位法（变形补码 00表正 / 11表负）：</b><code>00</code> 正常正、<code>11</code> 正常负、<b><code>01</code> 正溢出</b>、<b><code>10</code> 负溢出</b>（第一符号位永远是正确符号！）。
        </div>
        <table class="nice-table">
          <tr><th>标志位</th><th>全称</th><th>判定对象</th><th>含义与经典反例</th></tr>
          <tr><td><b>OF</b></td><td>溢出标志 Overflow</td><td><b>带符号数</b></td><td><code>7FH + 01H = 80H</code>（+127+1 = −128）→ <b>OF = 1, CF = 0</b></td></tr>
          <tr><td><b>CF</b></td><td>进位/借位标志 Carry</td><td><b>无符号数</b></td><td><code>FFH + 01H = 00H</code>（255+1 进位）→ <b>CF = 1, OF = 0</b>；减法借位时 CF = 1</td></tr>
          <tr><td><b>ZF</b></td><td>零标志 Zero</td><td>通用</td><td>结果全 0 时 ZF = 1，否则 ZF = 0</td></tr>
          <tr><td><b>SF</b></td><td>符号标志 Sign</td><td>带符号数</td><td>直接等于结果最高位（1 为负，0 为正）</td></tr>
        </table>
      </div>

      <div class="card">
        <div class="card-title">3.2 先行进位加法器（CLA）与移位运算</div>
        <p>• <b>行波（串行）进位</b>：高位必须苦等低位进位一级级传上来，速度慢；<b>先行进位（CLA，如 74182 配 4 片 4 位 74181 组成 16 位 ALU）</b>根据输入并行生成各位进位，<b>直接目的是缩短进位延迟、加快加法速度</b>。</p>
        <table class="nice-table">
          <tr><th>移位类型</th><th>左移 1 位规则</th><th>右移 1 位规则</th><th>高频实例（以双符号位补码为例）</th></tr>
          <tr><td><b>逻辑移位（无符号）</b></td><td>低位补 0</td><td><b>高位补 0</b></td><td><code>1111 0110</code> 逻辑右移 1 位 → <code>0111 1011</code></td></tr>
          <tr><td><b>补码算术移位（有符号）</b></td><td>低位补 0（无溢出约等于 ×2）</td><td><b>高位补符号位</b>（向下取整 ÷2）</td><td><code>00.1010</code> 右移→<code>00.0101</code>；<code>11.1010</code> 右移→<code>11.1101</code>（题库#25,#27）</td></tr>
        </table>
        <div class="pitfall-box">
          <strong>⚠️ 易错细节：</strong>负数补码算术右移 1 位相当于“除以 2 后<b>向下取整（向 −∞）</b>”！例如 <code>−5</code>（1111 1011）算术右移 1 位是 <code>1111 1101 = −3</code>，而 C 语言向零取整 <code>-5/2 = -2</code>！另外 <b>float 浮点数绝不能用左移 shl 代替乘 2</b>（参考 6 第 4 问）。
        </div>
      </div>

      <div class="card">
        <div class="card-title">3.3 定点乘除 &amp; 浮点加减 5 步（录音 1 提醒：优先以选择题考）</div>
        <div class="grid-2">
          <div class="mini-box">
            <div class="mini-head">原码一位乘 vs 补码 Booth 一位乘</div>
            <p><b>原码一位乘：</b>符号位单独异或；数值取绝对值相乘，乘数末位为 1 加被乘数、为 0 加 0，随后部分积与乘数<b>逻辑右移</b>。<br/>
            <b>补码 Booth 乘：</b>符号位直接参与运算，被乘数用<b>双符号位</b>，乘数末位加初始附加位 <b>0</b>。比较相邻两位 <code>Y<sub>i</sub>Y<sub>i+1</sub></code>：<br/>
            • <code>00 / 11</code>：不加，直接算术右移<br/>
            • <code>01</code>：部分积 + [X]<sub>补</sub>，算术右移<br/>
            • <code>10</code>：部分积 + [−X]<sub>补</sub>，算术右移（最后一步不移位！）</p>
          </div>
          <div class="mini-box">
            <div class="mini-head">恢复余数法 vs 不恢复余数法（加减交替法）</div>
            <p><b>恢复余数法：</b>用余数减除数，若余数 &lt; 0 则上商 0 并<b>加回除数</b>恢复原余数，再左移继续。<br/>
            <b>不恢复余数法：</b>余数为负时<b>不加回</b>，直接左移后在下一轮<b>加除数</b>；余数为正时左移后减除数。<b>注意：最后一次余数为负时必须加回一次除数恢复余数！</b>（题库#269）</p>
          </div>
        </div>
        <div class="formula-box" style="margin-top:12px;">
          <b>浮点加减法标准 5 步口诀（必背顺序）：</b><br/>
          ① <b>对阶</b>（小阶向大阶看齐，小阶尾数右移，防止有效高位丢失） → ② <b>尾数求和/差</b> → ③ <b>规格化</b>（左规：尾数左移、阶码减1；右规：尾数右移、阶码加1） → ④ <b>舍入</b>（若舍入导致溢位需再次右规） → ⑤ <b>溢出判断</b>（看阶码是否上溢/下溢：上溢报错中断，下溢按机器零处理）。
        </div>
      </div>
    `
  },
  {
    id: "ch4",
    short: "第4章 存储系统与Cache",
    title: "第 4 章 · 主存扩展、Cache 三种映射与命中率、虚拟存储器与页表",
    keywords: "SRAM DRAM 刷新 字扩展 位扩展 片选 地址范围 Cache 直接映射 组相联 全相联 Tag 标记 有效位 脏位 写直达 写回 LRU 命中率 参考9 参考10 虚拟存储器 页表 TLB 快表 存在位 缺页",
    body: `
      <div class="card">
        <div class="card-title">4.1 存储金字塔 + SRAM vs DRAM + 芯片字/位扩展</div>
        <div class="analogy-box">
          <strong>📚 零基础大白话比喻：</strong>把 CPU 当成正在写作业的你——<strong>寄存器</strong>是你手里的笔，<strong>Cache（SRAM）</strong>是桌面上摊开的 2 页草稿纸（极快但面积小），<strong>主存（DRAM）</strong>是旁边的书包，<strong>辅存（硬盘）</strong>是远处的图书馆。利用“<strong>程序局部性原理</strong>”（刚看过的书马上还会再看、相邻页也会接着看），95% 时候瞄一眼桌面草稿纸就行！
        </div>
        <table class="nice-table">
          <tr><th>对比项</th><th>SRAM（静态 RAM）</th><th>DRAM（动态 RAM）</th></tr>
          <tr><td>存储原理</td><td>双稳态触发器（6管）</td><td>利用电容电荷存 0/1</td></tr>
          <tr><td>是否需要刷新</td><td><b>通电即保存，无需刷新</b></td><td>电容会漏电，<b>必须周期性按“行”刷新</b></td></tr>
          <tr><td>速度/集成度/价格</td><td>极快、集成度低、功耗大、昂贵</td><td>较慢、集成度高、功耗小、便宜</td></tr>
          <tr><td>典型用途</td><td><b>Cache（高速缓存）</b></td><td><b>主存储器（内存条）</b></td></tr>
        </table>
        <div class="formula-box">
          <b>芯片扩展两步法（录音 2 重点）：</b>用 <code>单片字数 × 单片位宽</code> 组成 <code>目标字数 × 目标位宽</code>：<br/>
          • <b>位扩展（每组并联片数）</b> = 目标位宽 ÷ 单片位宽（同组各片地址线/片选共用，数据线拼宽）<br/>
          • <b>字扩展（串联组数）</b> = 目标字数 ÷ 单片字数（高位地址经译码器产生片选信号选组）<br/>
          • <b>总芯片数</b> = 位扩展 × 字扩展；第 i 组地址范围 = <code>[基址 + i×每组单元数, 基址 + (i+1)×每组单元数 − 1]</code>（组号从 0 开始）。
        </div>
        <div style="margin-top:8px;">
          <button class="btn soft small" onclick="goView('lab');switchLabTab('perf');">🧮 打开芯片扩展与地址范围自动生成器 →</button>
        </div>
      </div>

      <div class="card">
        <div class="card-title">4.2 Cache 三种映射统一算法、写策略与替换策略</div>
        <div class="svg-box">${SVG_CACHE_MAP}</div>
        <div class="formula-box">
          <b>从低位向高位拆主存地址（按字节编址，m 位主存地址，Cache 数据区 C 字节，块长 B 字节，E 路组相联）：</b><br/>
          1. <b>块内偏移 b</b> = log<sub>2</sub>(B)（先拆最低位，三种映射都一样！）<br/>
          2. <b>总行数 L</b> = C ÷ B；<b>组数 S</b> = L ÷ E（直接映射 E=1，全相联 E=L→S=1）<br/>
          3. <b>组索引 s</b> = log<sub>2</sub>(S)（直接映射叫行号，全相联 s=0）<br/>
          4. <b>标记 Tag 位数 t</b> = m − s − b<br/>
          5. <b>具体地址定位（万能除法）</b>：主存块号 = ⌊地址 ÷ B⌋；块内偏移 = 地址 mod B；组号 = 块号 mod S；Tag = ⌊块号 ÷ S⌋
        </div>
        <table class="nice-table">
          <tr><th>策略类别</th><th>选项与机制</th><th>关键考点</th></tr>
          <tr><td><b>写命中策略</b></td><td><b>写直达（Write-Through）</b>：同时写 Cache 和主存<br/><b>写回（Write-Back）</b>：只写 Cache 并置<b>脏位 Dirty=1</b>，替换时再写回</td><td>写回法每行多 1 位脏位，减少主存写次数；写直达无脏位但总线流量大</td></tr>
          <tr><td><b>替换算法</b></td><td><b>随机（RAND）</b>、<b>先进先出（FIFO）</b>、<b>近期最少使用（LRU）</b></td><td><b>LRU</b> 最符合局部性原理；<b>直接映射只有唯一行，无需替换算法！</b></td></tr>
          <tr><td><b>Cache 总容量</b></td><td>每行位数 = <code>块数据位(B×8) + Tag(t) + 有效位(1) [+ 脏位 + LRU位]</code></td><td>参考 9 不含一致性与替换位：8×(512+19+1) = 4256 位 = <b>532 B</b>！</td></tr>
        </table>
        <div class="pitfall-box">
          <strong>🔥 录音 2 压轴必会（参考 9 &amp; 参考 10）：</strong><br/>
          • <b>数组按行 vs 按列遍历（参考 9）：</b>C 语言二维数组按行连续存。按行访问相邻差 4 B，一块装 16 个 int，首访 miss 后 15 次全 hit → 命中率 <b>15/16 = 93.75%</b>！按列访问相邻差 256×4 = 1024 B（跨 16 块），16 mod 8 = 0 全部撞在同一个 Cache 行里互相挤掉 → 命中率 <b>0%</b>！<br/>
          • <b>首地址跨块公式（参考 10 + 录音 C1H 变式）：</b>占主存块数 = <b>⌈(起始地址 mod 块长 + 数组总字节数) ÷ 块长⌉</b>。首址 <code>C0H</code> 对齐（偏移 0）→ ⌈4096/64⌉ = <b>64 块</b>（64 次缺失）；首址改成 <code>C1H</code>（偏移 1）或 <code>C4H</code>（偏移 4）→ <b>65 块</b>（65 次缺失）！
        </div>
        <button class="btn soft small" onclick="goView('lab');switchLabTab('cache');">🧮 打开 Cache 映射与参考 9/10 交互演算器 →</button>
      </div>

      <div class="card">
        <div class="card-title">4.3 虚拟存储器、页表转换与 TLB 快表（录音 2 收官重点）</div>
        <p>虚拟存储器由<b>主存—辅存</b>两级构成（硬件 + 操作系统共同管理），让程序仿佛拥有超大连续内存。虚拟地址一刀切为两段：<b>高段 = 虚页号 VPN</b>，<b>低段 = 页内偏移（位数 = log<sub>2</sub>页大小）</b>。</p>
        <div class="formula-box">
          <b>虚实地址翻译 3 步铁律：</b><br/>
          ① 算出页内偏移位数 p = log<sub>2</sub>(页大小)，切出 <b>虚页号 VPN</b> 与 <b>页内偏移 Offset</b>（若页大小不是 4KB=1000H，直接做除法：VPN = ⌊虚地址 ÷ 页大小⌋）。<br/>
          ② 用 VPN 查页表：<b>第一眼先看【存在位】！存在位 = 0 直接报告“缺页异常”并终止翻译！</b><br/>
          ③ 存在位 = 1 时，取对应物理页框号 PFN（留心有无 H 后缀区分十/十六进制），<b>页内偏移原封不动</b> → <code>物理地址 = PFN × 页大小 + Offset</code>。
        </div>
        <div class="tip-box">
          <b>TLB（快表）高频概念：</b>TLB 是放在 CPU 里的相联高速缓存，用来缓存最近常用的页表项。<b>TLB 未命中 ≠ 缺页！</b>TLB 没命中只是快表里没这条记录，转去查主存里的慢表（页表），只要存在位 = 1 依然能正常翻译，不触发缺页！
        </div>
      </div>
    `
  },
  {
    id: "ch5",
    short: "第5章 指令与寻址方式",
    title: "第 5 章 · 指令格式、扩展操作码、六大寻址方式与 RISC / CISC",
    keywords: "操作码 扩展操作码 立即寻址 直接寻址 间接寻址 寄存器寻址 寄存器间接 基址寻址 变址寻址 相对寻址 有效地址 EA RISC CISC 参考4 参考5 参考6 参考8",
    body: `
      <div class="card">
        <div class="card-title">5.1 一条指令的四大信息 &amp; 六大寻址方式一张表秒懂</div>
        <div class="analogy-box">
          <strong>📦 零基础大白话比喻（快递找包裹）：</strong>假设形式地址 A=100，寄存器 R2=100，内存 100 号格子里放着纸条写着 300，内存 300 号格子里放着宝贝 7——<br/>
          • <b>立即寻址</b>：宝贝 100 直接攥在指令手里（0 次跑腿）；<br/>
          • <b>寄存器直接</b>：去抽屉 R2 里直接拿 100（0 次跑内存）；<br/>
          • <b>直接寻址</b>：按地址 100 去仓库拿，拿到 300（跑 1 次内存）；<br/>
          • <b>寄存器间接</b>：先看抽屉 R2 得知地址 100，再去仓库 100 号拿 300（跑 1 次内存）；<br/>
          • <b>一次间接寻址</b>：去仓库 100 号拿到纸条“300”，再跑去 300 号拿到 7（跑 2 次内存）！
        </div>
        <table class="nice-table">
          <tr><th>寻址方式</th><th>有效地址 EA / 取数规则</th><th>操作数在哪</th><th>取源额外访存</th><th>主要用途</th></tr>
          <tr><td><b>立即寻址</b></td><td>操作数就是形式地址 A 本身</td><td>指令字中</td><td><b>0 次</b></td><td>给变量赋初值/常数</td></tr>
          <tr><td><b>寄存器直接</b></td><td>操作数 = (R<sub>i</sub>)</td><td>通用寄存器</td><td><b>0 次</b></td><td>速度极快、缩短指令字长</td></tr>
          <tr><td><b>直接寻址</b></td><td>EA = A，操作数 = M[A]</td><td>主存</td><td><b>1 次</b></td><td>简单直接，寻址范围受 A 位数限</td></tr>
          <tr><td><b>寄存器间接</b></td><td>EA = (R<sub>i</sub>)，操作数 = M[(R<sub>i</sub>)]</td><td>主存</td><td><b>1 次</b></td><td>指针访问、大幅扩大寻址范围</td></tr>
          <tr><td><b>一次间接寻址</b></td><td>EA = M[A]，操作数 = M[M[A]]</td><td>主存</td><td><b>2 次</b></td><td>扩大寻址范围，速度最慢</td></tr>
          <tr><td><b>相对寻址</b></td><td>EA = (PC) + A（A 为补码偏移）</td><td>主存/跳转目标</td><td>取数1/跳转0</td><td><b>转移指令、程序浮动（重定位）</b></td></tr>
          <tr><td><b>基址寻址</b></td><td>EA = (BR 基址寄存器) + A</td><td>主存</td><td>1 次</td><td><b>多道程序重定位/内存管理</b>（BR 由 OS 定、执行中不变）</td></tr>
          <tr><td><b>变址寻址</b></td><td>EA = (IX 变址寄存器) + A</td><td>主存</td><td>1 次</td><td><b>数组遍历/循环</b>（IX 由用户定、执行中可变，A 给数组首址）</td></tr>
        </table>
      </div>

      <div class="card">
        <div class="card-title">5.2 扩展操作码怎么数？（永不翻车公式）</div>
        <div class="formula-box">
          <b>核心规则：</b>每少一个 k 位地址字段，<b>剩下的每一个未用前缀</b>就可以向后扩展出 <code>2<sup>k</sup></code> 条下一级指令！已用过的前缀绝不能再扩展。<br/>
          <b>例（题库 #540）：</b>8 位指令，每个地址码 3 位。二地址指令 OP 占 <code>8 − 2×3 = 2</code> 位（共 4 个前缀）。若已有 2 条二地址指令和 10 条零地址指令，一地址指令最多几条？<br/>
          • 二地址用掉 2 个前缀 → 剩 <code>4 − 2 = 2</code> 个前缀 → 扩展出 <code>2 × 2<sup>3</sup> = 16</code> 个一地址编码。<br/>
          • 零地址需 10 条，每个一地址前缀能扩 2<sup>3</sup> = 8 条零地址 → 至少预留 <code>⌈10 / 8⌉ = 2</code> 个一地址前缀 → 一地址最多 <b>16 − 2 = 14 条</b>！
        </div>
      </div>

      <div class="card">
        <div class="card-title">5.3 RISC vs CISC 对比 &amp; 官方参考 4/5/6/8 核心要领</div>
        <table class="nice-table">
          <tr><th>特征维度</th><th>RISC（精简指令集，如 MIPS/ARM）</th><th>CISC（复杂指令集，如 x86）</th></tr>
          <tr><td>指令长度与格式</td><td><b>定长指令</b>，格式极少且规整</td><td><b>变长指令</b>（参考 6 中 push 1B、cmp 3B、shl 2B）</td></tr>
          <tr><td>访存方式</td><td>仅 <b>Load/Store</b> 访问主存，运算以 RR 方式</td><td>算术/比较指令可直接访问内存（如 <code>cmp [ebp-0Ch], ecx</code>）</td></tr>
          <tr><td>通用寄存器数量</td><td><b>大量</b>通用寄存器，减少访存</td><td>较少</td></tr>
          <tr><td>控制器实现</td><td>以<b>硬连线（组合逻辑）</b>为主，利于流水线</td><td>以<b>微程序控制</b>为主，便于实现复杂时序</td></tr>
        </table>
        <div class="tip-box">
          <b>指令拼接 4 字诀（搞定参考 5 &amp; 参考 8）：</b>① 画出总位数格子 → ② 标清谁是源、谁是目的 → ③ 逐字段填二进制（寄存器号转 2/3 位、寻址方式填 0/1 或 3 位，缺省末位补 0）→ ④ 整体从右往左每 4 位一刀切出十六进制！
        </div>
      </div>
    `
  },
  {
    id: "ch6",
    short: "第6章 CPU与流水线",
    title: "第 6 章 · CPU 寄存器、参考 7 单总线通路、控制方式与五段流水线",
    keywords: "PC MAR MDR IR PSW 程序员可见 暂存器T 三态门 单总线 参考7 单周期 多周期 硬连线 微程序 控存 水平型 垂直型 流水线 结构冒险 数据冒险 控制冒险 转发 旁路 气泡",
    body: `
      <div class="card">
        <div class="card-title">6.1 CPU 内部核心寄存器：哪些对程序员可见，哪些透明？</div>
        <table class="nice-table">
          <tr><th>寄存器</th><th>中文名</th><th>存放内容</th><th>位数决定因素</th><th>程序员是否可见</th></tr>
          <tr><td><b>R0~Rn</b></td><td>通用寄存器</td><td>操作数、中间结果、指针</td><td>机器字长</td><td><b>可见</b></td></tr>
          <tr><td><b>PC</b></td><td>程序计数器</td><td>下一条待取指令的地址</td><td>同 MAR（主存地址位数）</td><td><b>可见</b>（转移指令可改）</td></tr>
          <tr><td><b>PSW</b></td><td>状态/标志寄存器</td><td>CF/OF/ZF/SF 与工作模式</td><td>视体系结构</td><td><b>可见</b></td></tr>
          <tr><td><b>IR</b></td><td>指令寄存器</td><td>当前正在译码执行的机器指令</td><td><b>指令字长</b></td><td><b>完全透明（不可见）</b></td></tr>
          <tr><td><b>MAR / MDR</b></td><td>地址/数据寄存器</td><td>当前访存地址 / 读写数据</td><td>主存地址位 / 存储字长</td><td><b>透明（不可见）</b></td></tr>
          <tr><td><b>T / SR</b></td><td>暂存器 / 移位器</td><td>单总线运算临时缓冲</td><td>数据通路宽度</td><td><b>透明（不可见）</b></td></tr>
        </table>
      </div>

      <div class="card">
        <div class="card-title">6.2 官方参考第 7 题：单总线 CPU 原图全解析（6 问必拿满分！）</div>
        <div class="svg-box">${SVG_SINGLE_BUS}</div>
        <div class="tip-box">
          <b>6 小问考场标准答案速记：</b><br/>
          （1）程序员可见：<b>R0~R3、PC</b>。设暂存器 T 的原因：<b>单总线同一时刻只能传送一个数据</b>，而 ALU 是双输入部件，先将第一个操作数经总线锁存入 T，再把第二个操作数经总线与 MUX 送入 ALU 的 B 端，两个数才能同时运算！<br/>
          （2）ALU 7 种操作 → ⌈log<sub>2</sub>7⌉ = <b>3 位</b>（ALUop）；SR 3 种操作 → ⌈log<sub>2</sub>3⌉ = <b>2 位</b>（SRop）。<br/>
          （3）SRout 控制的是<b>三态门</b>，用于控制移位寄存器 SR 的输出是否送上 CPU 内总线（避免多源同时驱动总线发生冲突）。<br/>
          （4）接控制器输出端的控制信号端点：<b>①、②、③、⑤、⑧</b>。<br/>
          （5）需补充的两条数据连线（注意箭头方向！）：<b>⑥ → ⑨</b>（内总线连到 MUX 输入 1）、<b>⑦ → ④</b>（MUX 输出连到 ALU 的 B 输入端）。<br/>
          （6）MUX 输入端 0 接常数 <b>2</b> 的原因：该机<b>按字节编址</b>且指令定长 <b>16 位（占 2 字节）</b>，顺序取指时需执行 <code>(PC) + 2 → PC</code>！
        </div>
      </div>

      <div class="card">
        <div class="card-title">6.3 单周期 vs 多周期 &amp; 硬连线 vs 微程序 &amp; 控存 vs 主存</div>
        <div class="grid-2">
          <div class="mini-box">
            <div class="mini-head">单周期 vs 多周期处理器</div>
            <p>• <b>单周期：</b>所有指令 1 拍做完（CPI = 1），时钟周期被迫按<b>最慢指令（如 Load）</b>的关键路径定，短指令严重浪费时间，部件无法复用。<br/>
            • <b>多周期：</b>拆成取指/译码/执行/访存/写回多拍，时钟周期按最慢步骤定，不同指令拍数不同，硬件可分时复用。</p>
          </div>
          <div class="mini-box">
            <div class="mini-head">硬连线 vs 微程序 &amp; 控存 vs 主存</div>
            <p>• <b>硬连线（组合逻辑）：</b>速度快，改指令集难 → 适合 <b>RISC</b>。<br/>
            • <b>微程序（读控存）：</b>规整、易维护修改，但读控存有延迟 → 适合 <b>CISC</b>。<br/>
            • <b>控存（CM） vs 主存：</b>控存在控制器内部，存<b>微程序/微指令</b>（1 条机器指令对应一段微程序），由控制器按微地址读；主存在 CPU 外，存用户机器程序和数据。<br/>
            • <b>水平型 vs 垂直型微指令：</b>水平型位数<b>较长</b>、并行性强、微程序<b>较短</b>；垂直型类似机器指令，位数短但微程序长。</p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">6.4 五段指令流水线与三大冒险（官方简答 + 录音必考！）</div>
        <div class="analogy-box">
          <strong>🧺 零基础大白话比喻（洗衣房流水线）：</strong>洗衣服分 4 步（洗→烘→叠→收）。只洗 1 筐衣服时，分步反而因为每步交接多花一点时间（<strong>流水线延长了单条指令的执行时间！</strong>）；但洗 100 筐衣服时，第 1 筐烘干时第 2 筐已在洗，总时间缩减近 4 倍（<strong>大幅缩短程序总时间、提高吞吐率！</strong>）。
        </div>
        <div class="svg-box">${SVG_PIPELINE}</div>
        <table class="nice-table">
          <tr><th>冒险类型</th><th>本质原因</th><th>典型例子</th><th>核心解决方案（简答必写全！）</th></tr>
          <tr><td><b>结构冒险</b></td><td>多条指令在同一拍争抢同一个硬件部件</td><td>IF 取指与 MEM 访存争抢同一个单端口存储器；或寄存器读写口冲突</td><td>① <b>指令 Cache 与数据 Cache 分离</b>（哈佛结构）；② 寄存器堆读写口独立（前半拍写、后半拍读）；③ 停顿等待</td></tr>
          <tr><td><b>数据冒险</b></td><td>后续指令要用的数据，前面指令还没算完写回（主要是 RAW 先写后读）</td><td><code>ADD R1, R2, R3</code> 紧跟 <code>SUB R4, R1, R5</code>；或 <code>LW R1</code> 紧跟 <code>ADD R3, R1</code></td><td>① <b>旁路转发（Forwarding）</b>直接把 ALU/MEM 输出抄近道送回 EX；② <b>Load-Use</b> 必须插 1 个停顿气泡；③ 编译器<b>指令调度</b>插无关指令</td></tr>
          <tr><td><b>控制冒险</b></td><td>转移/分支指令结果尚未确定，不知道下一条该取哪条指令</td><td>条件跳转 <code>BEQ</code>、无条件跳转、异常和中断</td><td>① <b>分支预测</b>（猜错则冲刷流水线 Flush）；② 将分支判断提前到 ID 阶段；③ 延迟分支（编译填延迟槽）或停顿</td></tr>
        </table>
      </div>
    `
  },
  {
    id: "ch7",
    short: "第7章 总线与I/O系统",
    title: "第 7 章 · 系统总线仲裁、I/O 编址、程序查询 / 中断 / DMA 与磁盘",
    keywords: "系统总线 地址线 数据线 控制线 同步通信 异步通信 握手 链式查询 计数器定时查询 独立请求 独立编址 统一编址 程序查询 中断 中断向量 关中断 DMA 周期挪用 磁盘 传输率",
    body: `
      <div class="card">
        <div class="card-title">7.1 系统总线分类、通信方式与三大集中式仲裁</div>
        <p>• <b>三类总线：</b><b>数据总线</b>（双向，宽度决定一次传多少位）、<b>地址总线</b>（单向，CPU→主存/I/O，宽度决定寻址空间）、<b>控制总线</b>（控制信号 + 响应信号，既有发又有收）。总线上同一时刻<b>只允许一个主设备发送，但可多个从设备同时接收</b>！</p>
        <p>• <b>同步通信</b>：靠统一公共时钟定时；<b>异步通信</b>：无公共时钟，全靠<b>握手（应答）信号</b>协调；<b>总线复用</b>：减少引脚/信号线数量。</p>
        <table class="nice-table">
          <tr><th>集中式仲裁方式</th><th>核心机制</th><th>控制线数量</th><th>优点</th><th>缺点（高频选择题！）</th></tr>
          <tr><td><b>链式查询</b></td><td>总线同意线 BG 像糖葫芦串过每个设备，离控制器越近优先级越高</td><td>最少（仅 3 根：BR/BG/BS）</td><td>增删设备极易、硬件最简</td><td><b>对电路故障最敏感</b>；优先级固定，远端设备可能饿死</td></tr>
          <tr><td><b>计数器定时查询</b></td><td>控制器发设备地址计数，计到谁且谁有请求就给谁</td><td>约 log<sub>2</sub>n + 2 根</td><td><b>可通过改计数初值灵活改变优先级</b>，故障不敏感</td><td>增加了设备地址线，速度中等</td></tr>
          <tr><td><b>独立请求</b></td><td>每个设备都有专属的 BR<sub>i</sub> 和 BG<sub>i</sub> 直连仲裁器</td><td>最多（2n 根）</td><td><b>响应速度最快</b>，优先级控制极灵活</td><td>控制线过多，仲裁硬件最复杂</td></tr>
        </table>
      </div>

      <div class="card">
        <div class="card-title">7.2 I/O 接口功能、端口编址与三种 I/O 控制方式</div>
        <div class="svg-box">${SVG_IO_COMPARE}</div>
        <div class="grid-2">
          <div class="mini-box">
            <div class="mini-head">I/O 接口 4 大功能 &amp; 2 种编址</div>
            <p>• <b>四大功能：</b>数据缓冲（实现 CPU 与外设并行的基础！）、状态/错误监测、控制与定时、数据格式转换（串/并转换）。<br/>
            • <b>独立编址：</b>I/O 端口单独编号，需<b>专门 I/O 指令</b>（如 IN/OUT）。<br/>
            • <b>统一编址（存储器映射）：</b>借用主存地址空间一部分，<b>无需专门 I/O 指令</b>，访存指令直接操作 I/O。</p>
          </div>
          <div class="mini-box">
            <div class="mini-head">中断与 DMA 必背核心考点</div>
            <p>• <b>中断向量</b> = 中断服务程序入口地址；中断隐指令由<b>硬件</b>完成关中断、保存断点和转入入口；服务程序最后一条是<b>中断返回指令</b>。<br/>
            • <b>为何保护/恢复现场必须关中断？</b>防止新中断嵌套破坏断点、PSW 和现场！<br/>
            • <b>DMA 为何优先级高于中断？</b>① 中断在<b>每条指令结束</b>时响应，DMA 在<b>每个存取/机器周期结束</b>时响应；② DMA 服务高速外设成批传数，不及时响应会<b>丢失数据</b>！<br/>
            • <b>DMA 三种方式：</b>停止 CPU 访存、<b>周期挪用（窃取）</b>、DMA 与 CPU 交替访存（CPU 周期远大于主存周期时效率最高）。</p>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">7.3 磁盘三大速算公式（选择题送分点）</div>
        <div class="formula-box">
          ① <b>每面磁道数</b> = 道密度 × (外径 − 内径) ÷ 2（注意直径转半径要除以 2！例题库#51：80 × (33−22)/2 = 440 道）<br/>
          ② <b>每道容量</b> = <b>内磁道周长</b> × 最大位密度 = π × d<sub>内</sub> × 位密度（各磁道容量相同，受限于最密的内圈！题库#50、#52）<br/>
          ③ <b>磁盘数据传输率</b> = 转速(转/秒) × 每道字节数（例题库#53：3000 转/分 = 50 转/秒，50 × 12288 B = 614400 B/s）
        </div>
      </div>
    `
  }
];
