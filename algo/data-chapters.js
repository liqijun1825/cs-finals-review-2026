// ============================================================
// data-chapters.js — 算法分析与设计零基础白话课堂 (8大专题 + 4张SVG + 打卡计划)
// ============================================================

const EXAM_TRAPS = [
  {
    title: "坑 1：0-1 背包 ≠ 可拆分背包（选 348 vs 349）",
    desc: "同一组物品 C=50, w=[10,15,30], v=[60,100,120]：可拆分背包按性价比贪心取 (1, 1, 5/6) 得 260；但 0-1 背包不可切开，贪心只拿 160，真正 DP 最优解是 (0, 1, 1) 得 220！贪心不能解 0-1 背包！"
  },
  {
    title: "坑 2：Horspool 失配时查「窗口最右端 T[i]」，不查失配位！",
    desc: "制表时只看模式前 m−1 位（忽略末位），重复字符取最靠右那次的距离 m−1−j。匹配从右往左比，不管哪一位失配，移动量永远查当前对齐窗口最右侧的文本字符 T[i]！"
  },
  {
    title: "坑 3：Warshall 与 Floyd 的三重循环，k 必须在最外层！",
    desc: "外层必须是中转点 k，里层是起点 i 和终点 j。Warshall 用布尔运算 OR / AND，Floyd 用 min(D[i][j], D[i][k]+D[k][j])，无直接边初值为 ∞（不是 0！），对角线为 0。"
  },
  {
    title: "坑 4：四大概率算法别搞混（题库最高频！）",
    desc: "数值概率=求近似解（投点法）；舍伍德=消除好坏实例差异，必得正确解；拉斯维加斯=要么找不到解，找到必正确；蒙特卡罗=必给准确解，但未必正确且难判定真假！"
  },
  {
    title: "坑 5：原题库高频勘误与机考口径提醒",
    desc: "①500单选总库红字勘误：#37(实D)、#147(实C舍伍德)、#148(实B NP难)、#347(实A装2箱)、#481(实D)、#11/#318(两库口径并列)；②612判断总库纠错：#203(快排趟数有关√)、#410(五大特性缺一不可√)、#427(NPC非必须穷举×)、#434(递归可转迭代√)、#527(DFS无交叉边×)、#566/#567(lcm可由欧几里得间接算√/×)、#597(TSP最近邻精度不高×)、#603(连续背包贪心最优√)及判518/样题15/20——本站对应题解析中均已逐一标明！"
  },
  {
    title: "坑 6：上机写代码/手算前必查 3 个边界",
    desc: "①数组下标从 0 还是 1（A[0..n−1] 末下标是 n−1）；②霍纳法则缺项系数必须补 0；③n位反射格雷码必有 2ⁿ 项（指导书正文漏写了最后一个 100，别抄漏！）。"
  }
];

const STUDY_PLANS = {
  plan5: [
    {
      day: "Day 1（12/28–12/29）：打牢算法地基 + 复杂度 + 主定理",
      goal: "拿下所有循环数数与渐近符号送分题",
      tasks: [
        { id: "p5_1", text: "精读专题 1：伪代码读法、五大特性、渐近符号 O/Ω/Θ 与主定理", view: "chapters", param: 0 },
        { id: "p5_2", text: "在「主定理演算器」跑完全部 9 个预设（含原题 247、264）", view: "lab", param: "master" },
        { id: "p5_3", text: "刷完题库「基础与复杂度」类单选 + 判断", view: "practice", param: "mcq" }
      ]
    },
    {
      day: "Day 2（12/30–12/31）：吃透指导书 8 大编程题 + 分治法",
      goal: "攻克上机最易考的追踪手算与核心程序",
      tasks: [
        { id: "p5_4", text: "精读专题 2 & 专题 3：霍纳/二进制幂/Horspool/格雷码/求根 + 分治排序查找", view: "chapters", param: 1 },
        { id: "p5_5", text: "在大题工坊逐题演练「任务指导书 8 大编程题」", view: "big", param: "指导书编程" },
        { id: "p5_6", text: "在大题工坊对照学习「分布计数 vs 比较计数」与快排/折半", view: "big", param: "基础与排序查找" }
      ]
    },
    {
      day: "Day 3（01/01–01/02）：动态规划 + 贪心 + 图论核心",
      goal: "彻底搞懂二维填表与 Prim/Dijkstra/Floyd/Warshall",
      tasks: [
        { id: "p5_7", text: "精读专题 4 & 专题 5：DP 三性质、背包/LCS/矩阵连乘 + 贪心/哈夫曼/MST/最短路", view: "chapters", param: 3 },
        { id: "p5_8", text: "在交互实验室亲手跑通「0-1背包」「LCS」「哈夫曼」三大填表器", view: "lab", param: "knapsack" },
        { id: "p5_9", text: "在大题工坊掌握 0-1背包记忆化、Warshall、Floyd、Prim、Dijkstra 代码", view: "big", param: "动态规划与图论" }
      ]
    },
    {
      day: "Day 4（01/03–01/04）：回溯法 + 分支限界 + 概率算法与 NP",
      goal: "清空客观题最高频失分区",
      tasks: [
        { id: "p5_10", text: "精读专题 6、7、8：子集树/排列树、N皇后、两船装载、Bound上界、概率算法与 P/NP/NPC", view: "chapters", param: 5 },
        { id: "p5_11", text: "速刷全部 594 道判断题（含最新补充 446 道：样题 18 + 612判断总库 428）+ 标记易混题", view: "practice", param: "tf" },
        { id: "p5_12", text: "背完 24 张核心概念与复杂度翻牌记忆卡", view: "flash" }
      ]
    },
    {
      day: "Day 5（01/05–01/06 上午）：全真模拟 + 错题清零",
      goal: "15:00 进 10-B307 座位 26 前保持最佳手感",
      tasks: [
        { id: "p5_13", text: "限时完成「120 分钟全真上机模拟考场」并逐项核分", view: "mock" },
        { id: "p5_14", text: "打开「我的错题本」把全部错题重做到 0 错误", view: "practice", param: "wrong" },
        { id: "p5_15", text: "考前 30 分钟速览专题 8 末尾「全课程复杂度速查终极总表」", view: "chapters", param: 7 }
      ]
    }
  ],
  plan2: [
    {
      day: "冲刺 Day 1（保底 70 分）：客观原题 + 指导书 8 大编程",
      goal: "用最短时间拿下分值最稳的两大块",
      tasks: [
        { id: "p2_1", text: "速通专题 1、2、4、5 的核心表格与 SVG 决策树", view: "chapters", param: 0 },
        { id: "p2_2", text: "在实验室 15 分钟玩懂主定理、0-1背包、LCS、哈夫曼 WPL", view: "lab", param: "master" },
        { id: "p2_3", text: "刷完原题单选题库 497 题（可先勾选「✨ 仅刷最新补充题库」查漏补缺）", view: "practice", param: "mcq" },
        { id: "p2_4", text: "默写指导书 & 2022复习题 8 大编程题核心代码（霍纳/二进制幂/Horspool/Warshall/格雷码）", view: "big", param: "指导书编程" }
      ]
    },
    {
      day: "冲刺 Day 2（稳冲 85+）：594 判断 + 大题模板 + 模拟",
      goal: "消灭原题盲区与边界扣分",
      tasks: [
        { id: "p2_5", text: "一鼓作气刷完 594 道原题判断题（可筛选「✨ 仅刷最新补充题库」446 题），并清零「我的错题本」", view: "practice", param: "tf" },
        { id: "p2_6", text: "在大题工坊速览折半/快排/N皇后/两船装载/Bound上界/Prim/Dijkstra", view: "big", param: "回溯与分支限界" },
        { id: "p2_7", text: "过一遍 24 张翻牌记忆卡 + 刷一套全真模拟卷", view: "mock" }
      ]
    }
  ]
};

const CHAPTERS = [
  // ==================== 专题 1 ====================
  {
    id: "ch1",
    short: "1. 基础与复杂度",
    title: "专题 1：算法基础、渐近复杂度 (O/Ω/Θ) 与递归主定理",
    keywords: "伪代码 五大特性 有穷性 确定性 可行性 三要素 质量指标 渐近符号 O Ω Θ 紧确界 数循环 汉诺塔 斐波那契 主定理 RAM RASP TM 决策树",
    body: `
    <div class="card">
      <div class="card-title">🧠 零基础 1 分钟建立直觉：什么是算法？</div>
      <div class="analogy-box">
        <strong>🍳 生活大白话类比：</strong>把算法想成一张<strong>绝对严谨的菜谱</strong>。输入是食材（可以没有食材，比如打印九九乘法表，所以<strong>输入 ≥ 0 个</strong>），输出是做好的菜（没做出菜的菜谱毫无意义，所以<strong>输出 ≥ 1 个</strong>）；步骤必须有限步停下来（<strong>有穷性</strong>），每步不能写“放适量盐”（<strong>确定性</strong>），且纸笔能算出来（<strong>可行性</strong>）。操作系统是死循环，所以严格说<strong>不是算法</strong>！
      </div>
      <div class="grid-3">
        <div class="mini-box"><div class="mini-head">五大特性（必背！）</div><p><b>输入(≥0)、输出(≥1)、有穷性、确定性、可行性</b>。<br/>❌ 易读性/稳定性/安全性不是五大特性！</p></div>
        <div class="mini-box"><div class="mini-head">算法三要素</div><p><b>操作、控制结构、数据结构</b>。<br/>❌ “程序 / 代码”不是三要素！</p></div>
        <div class="mini-box"><div class="mini-head">设计质量指标</div><p><b>正确性、可读性、健壮性</b>（+高效率低存储）。<br/>❌ “有穷性”是基本特性，不属于质量指标（指导244）！</p></div>
      </div>
      <div class="tip-box">
        <b>基本计算模型（选203）：</b>三大计算模型是 <code>RAM</code>（随机存取机）、<code>RASP</code>（随机存取存储程序机）、<code>TM</code>（图灵机）。<code>ROM</code> 只是只读存储器，<b>不是</b>计算模型！<br/>
        <b>算法分析两大方面（指导54）：</b>时间复杂度与空间复杂度（注意：递归调用栈占用也要算空间！）。
      </div>
    </div>

    <div class="card">
      <div class="card-title">🗺️ 手绘 SVG 图解 1：考场 10 秒选对「五大算法策略」决策树</div>
      <p class="muted">拿到一道陌生算法题，按从上到下的顺序问自己 4 个问题，瞬间锁定策略！</p>
      <div class="svg-box">
        <svg viewBox="0 0 860 365" width="860" height="365" xmlns="http://www.w3.org/2000/svg" font-family="Microsoft YaHei, sans-serif">
          <defs>
            <marker id="arr1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
            </marker>
          </defs>
          <!-- Root -->
          <rect x="295" y="10" width="270" height="44" rx="10" fill="#059669" />
          <text x="430" y="37" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold">拿到新题：能否拆成同性质子问题？</text>
          <!-- Branch Left / Right -->
          <line x1="360" y1="54" x2="225" y2="96" stroke="#475569" stroke-width="2" marker-end="url(#arr1)"/>
          <line x1="500" y1="54" x2="660" y2="96" stroke="#475569" stroke-width="2" marker-end="url(#arr1)"/>
          <text x="270" y="74" font-size="12" font-weight="bold" fill="#059669">能拆解</text>
          <text x="595" y="74" font-size="12" font-weight="bold" fill="#d97706">需要系统搜索解空间树</text>

          <!-- Q2 Left -->
          <rect x="90" y="98" width="270" height="42" rx="10" fill="#2563eb" />
          <text x="225" y="124" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="bold">子问题是否相互独立（无重叠）？</text>
          <line x1="160" y1="140" x2="95" y2="195" stroke="#475569" stroke-width="2" marker-end="url(#arr1)"/>
          <line x1="285" y1="140" x2="345" y2="195" stroke="#475569" stroke-width="2" marker-end="url(#arr1)"/>
          <text x="95" y="172" font-size="12" font-weight="bold" fill="#059669">独立 + 可合并</text>
          <text x="325" y="172" font-size="12" font-weight="bold" fill="#2563eb">重叠 + 最优子结构</text>

          <!-- Divide & Conquer Box -->
          <rect x="12" y="198" width="170" height="148" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
          <text x="97" y="222" text-anchor="middle" fill="#047857" font-size="14.5" font-weight="bold">① 分治法</text>
          <text x="97" y="244" text-anchor="middle" fill="#334155" font-size="12">折半查找 / 归并排序</text>
          <text x="97" y="264" text-anchor="middle" fill="#334155" font-size="12">快速排序 / 棋盘覆盖</text>
          <text x="97" y="284" text-anchor="middle" fill="#334155" font-size="12">循环赛 / Strassen</text>
          <text x="97" y="304" text-anchor="middle" fill="#334155" font-size="12">大整数乘 / 最近点对</text>
          <text x="97" y="328" text-anchor="middle" fill="#059669" font-size="11.5" font-weight="bold">工具：主定理求解</text>

          <!-- Q3 Middle (DP vs Greedy) -->
          <rect x="215" y="198" width="265" height="40" rx="10" fill="#0891b2" />
          <text x="347" y="223" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">是否满足「贪心选择性质」不反悔？</text>
          <line x1="285" y1="238" x2="265" y2="266" stroke="#475569" stroke-width="2" marker-end="url(#arr1)"/>
          <line x1="415" y1="238" x2="435" y2="266" stroke="#475569" stroke-width="2" marker-end="url(#arr1)"/>
          <text x="242" y="258" font-size="11.5" font-weight="bold" fill="#2563eb">不满足</text>
          <text x="435" y="258" font-size="11.5" font-weight="bold" fill="#059669">满足！</text>

          <!-- DP Box -->
          <rect x="195" y="268" width="150" height="86" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <text x="270" y="290" text-anchor="middle" fill="#1d4ed8" font-size="14" font-weight="bold">② 动态规划</text>
          <text x="270" y="310" text-anchor="middle" fill="#334155" font-size="11.5">0-1背包 / LCS / 矩阵连乘</text>
          <text x="270" y="327" text-anchor="middle" fill="#334155" font-size="11.5">最大子段和 / Floyd / Warshall</text>
          <text x="270" y="344" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="bold">自底向上填表(备忘录顶向下)</text>

          <!-- Greedy Box -->
          <rect x="358" y="268" width="152" height="86" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
          <text x="434" y="290" text-anchor="middle" fill="#15803d" font-size="14" font-weight="bold">③ 贪心算法</text>
          <text x="434" y="310" text-anchor="middle" fill="#334155" font-size="11.5">活动安排 / 可拆分背包</text>
          <text x="434" y="327" text-anchor="middle" fill="#334155" font-size="11.5">哈夫曼 / Prim / Kruskal / Dijkstra</text>
          <text x="434" y="344" text-anchor="middle" fill="#16a34a" font-size="11" font-weight="bold">自顶向下 · 局部推全局</text>

          <!-- Q2 Right (Backtrack vs B&B) -->
          <rect x="530" y="98" width="290" height="42" rx="10" fill="#d97706" />
          <text x="675" y="124" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="bold">求全部解(深搜) 还是 尽快求最优解(广搜)？</text>
          <line x1="610" y1="140" x2="600" y2="195" stroke="#475569" stroke-width="2" marker-end="url(#arr1)"/>
          <line x1="740" y1="140" x2="765" y2="195" stroke="#475569" stroke-width="2" marker-end="url(#arr1)"/>
          <text x="546" y="172" font-size="12" font-weight="bold" fill="#d97706">DFS · 栈/递归</text>
          <text x="760" y="172" font-size="12" font-weight="bold" fill="#7c3aed">BFS / 优先堆</text>

          <!-- Backtracking Box -->
          <rect x="524" y="198" width="152" height="148" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
          <text x="600" y="222" text-anchor="middle" fill="#b45309" font-size="14.5" font-weight="bold">④ 回溯法</text>
          <text x="600" y="244" text-anchor="middle" fill="#334155" font-size="12">N 皇后 / 图 m 着色</text>
          <text x="600" y="264" text-anchor="middle" fill="#334155" font-size="12">两船装载 / 0-1 背包</text>
          <text x="600" y="284" text-anchor="middle" fill="#334155" font-size="12">子集和 / 批处理 / TSP</text>
          <text x="600" y="308" text-anchor="middle" fill="#b45309" font-size="11.5">空间 O(h(n))</text>
          <text x="600" y="328" text-anchor="middle" fill="#b45309" font-size="11.5" font-weight="bold">约束 + 限界剪枝</text>

          <!-- Branch & Bound Box -->
          <rect x="690" y="198" width="158" height="148" rx="12" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
          <text x="769" y="222" text-anchor="middle" fill="#6d28d9" font-size="14.5" font-weight="bold">⑤ 分支限界法</text>
          <text x="769" y="244" text-anchor="middle" fill="#334155" font-size="12">FIFO 队列式 (布线)</text>
          <text x="769" y="264" text-anchor="middle" fill="#334155" font-size="12">最大堆 (背包/最大团)</text>
          <text x="769" y="284" text-anchor="middle" fill="#334155" font-size="12">最小堆 (最短路/TSP)</text>
          <text x="769" y="308" text-anchor="middle" fill="#6d28d9" font-size="11.5">一次生所有儿子</text>
          <text x="769" y="328" text-anchor="middle" fill="#6d28d9" font-size="11.5" font-weight="bold">每活结点仅扩展一次</text>
        </svg>
      </div>
    </div>

    <div class="card">
      <div class="card-title">📈 渐近符号 O / Ω / Θ 与「数循环次数」必会模板</div>
      <div class="eq-bar">增长阶从慢到快：1 &lt; log n &lt; √n &lt; n &lt; n log n &lt; n² &lt; n³ &lt; 2ⁿ &lt; n!</div>
      <table class="nice-table">
        <thead><tr><th>符号</th><th>严格数学定义（选191、226、227）</th><th>大白话含义</th><th>举例 (3n² + 2n)</th></tr></thead>
        <tbody>
          <tr><td><strong>O(g(n))</strong></td><td>∃ 正常数 c, n₀，对 ∀ n ≥ n₀，有 0 ≤ f(n) ≤ c·g(n)</td><td><strong>渐近上界</strong>（最多这么慢，类似 ≤）</td><td>O(n²)、O(n³) 皆成立</td></tr>
          <tr><td><strong>Ω(g(n))</strong></td><td>∃ 正常数 c, n₀，对 ∀ n ≥ n₀，有 0 ≤ c·g(n) ≤ f(n)</td><td><strong>渐近下界</strong>（至少这么慢，类似 ≥）</td><td>Ω(n²)、Ω(n) 皆成立</td></tr>
          <tr><td><strong>Θ(g(n))</strong></td><td>同时满足 f(n)=O(g(n)) 且 f(n)=Ω(g(n))</td><td><strong>紧确界 / 同阶</strong>（上下界相等，类似 =）</td><td>Θ(n²)</td></tr>
        </tbody>
      </table>
      <p><b>核心运算规则：</b><code>O(P·f(n)) = O(f(n))</code>（P 为正的常数，选189）；<code>O(f(n)) + O(g(n)) = O(max{f(n), g(n)})</code>（选225）；<code>log(nᵏ) = k·log n = Θ(log n)</code>（选235、281、282）！</p>

      <div class="card-title" style="font-size:15.5px;margin-top:14px;">🔢 原题库 6 道高频数循环真题一眼秒杀表</div>
      <table class="nice-table">
        <thead><tr><th>原题号</th><th>循环核心写法</th><th>第 t 轮变量规律</th><th>精确次数 / 复杂度</th></tr></thead>
        <tbody>
          <tr><td>选 279</td><td><code>for(i=1..n) for(j=1..i) S;</code></td><td>1 + 2 + … + n</td><td><strong>n(n+1)/2</strong> → Θ(n²)</td></tr>
          <tr><td>选 376</td><td><code>for(i=0..n) for(j=0..i) for(k=0..j) s++;</code></td><td>三重三角求和</td><td>(n+1)(n+2)(n+3)/6 → <strong>O(n³)</strong></td></tr>
          <tr><td>选 377</td><td><code>while(s&lt;n){ i++; s+=i; }</code></td><td>t(t+1)/2 ≥ n</td><td><strong>O(√n)</strong> 即 O(n<sup>1/2</sup>)</td></tr>
          <tr><td>选 393</td><td><code>while(y*y&lt;=n) y++;</code></td><td>y² ≤ n</td><td>⌊√n⌋+1 → <strong>O(√n)</strong></td></tr>
          <tr><td>选 466</td><td><code>x=2; while(x&lt;n/2) x=2*x;</code></td><td>第 t 轮后 x = 2·2ᵗ</td><td><strong>O(log₂ n)</strong></td></tr>
          <tr><td>选 378</td><td>递归 <code>fun(a,n,k+1)</code>，每层循环 n−k 次</td><td>n+(n−1)+…+2+n</td><td><strong>O(n²)</strong></td></tr>
        </tbody>
      </table>
    </div>

    <div class="card">
      <div class="card-title">📐 递归方程与主定理 (Master Theorem) 三情形速记</div>
      <p>递归由系统<strong>栈 (Stack)</strong> 实现（保存局部变量和返回地址），必须有<strong>递归出口（初始值）</strong>。如汉诺塔 <code>H(n) = 2H(n−1) + 1, H(1) = 1</code> → 非递归闭式为 <strong>2ⁿ − 1</strong>（选232）；斐波那契直接递归因重叠子问题达 <code>Θ(φⁿ)</code>，迭代循环仅需 <code>Θ(n)</code> 时间、<code>Θ(1)</code> 空间。</p>
      <div class="eq-bar">对 T(n) = a·T(n/b) + Θ(nᵈ·logᵏ n)（a ≥ 1, b &gt; 1），算出临界指数 p = log<sub>b</sub> a，与 d 比较：</div>
      <div class="grid-3">
        <div class="mini-box"><div class="mini-head">Case 1：p &gt; d（叶层主导）</div><p>结论：<strong>Θ(n<sup>log<sub>b</sub>a</sup>)</strong><br/>例：Strassen <code>7T(n/2)+n²</code> → Θ(n<sup>log₂7</sup>)≈Θ(n<sup>2.81</sup>)；原题264 <code>3T(n/2)+2n<sup>1.5</sup></code> 因 log₂3≈1.585 &gt; 1.5 → <b>Θ(n<sup>log₂3</sup>)</b>！</p></div>
        <div class="mini-box"><div class="mini-head">Case 2：p = d（各层同量）</div><p>结论（k &gt; −1）：<strong>Θ(nᵈ·log<sup>k+1</sup> n)</strong><br/>例：二分 <code>T(n/2)+1</code> → Θ(log n)；归并 <code>2T(n/2)+n</code> → Θ(n log n)！</p></div>
        <div class="mini-box"><div class="mini-head">Case 3：p &lt; d（根部主导）</div><p>结论：<strong>Θ(nᵈ·logᵏ n)</strong><br/>例：<code>2T(n/2)+n²</code> 因 log₂2=1 &lt; 2 → Θ(n²)！</p></div>
      </div>
      <div style="margin-top:12px;"><button class="btn primary small" onclick="goView('lab');switchLabTab('master')">🧮 立即去「主定理步步演算器」实操原题 247 &amp; 264 →</button></div>
    </div>`
  },

  // ==================== 专题 2 ====================
  {
    id: "ch2",
    short: "2. 指导书8大编程",
    title: "专题 2：基本算法、减治法与变治法（任务指导书必考编程专题）",
    keywords: "霍纳法则 二进制幂 从左至右 从右至左 Horspool 移动表 Johnson-Trotter 全排列 反射格雷码 BRGC 二分法 试位法 牛顿法 求根 筛法 质数 欧几里得 冒泡 插入 分布计数 比较计数 俄式乘法 约瑟夫 Nim",
    body: `
    <div class="card">
      <div class="card-title">⭐ 任务指导书 8 大编程题 &amp; 基础题总攻地图</div>
      <div class="analogy-box">
        <strong>🎯 上机提分核心：</strong>《2024-2025-1 算法复习题_任务指导书》末尾明牌列出了 <strong>8 道编程/追踪大题</strong>，全是“减治法 / 变治法 / 时空权衡”的精华！本专题把 8 道题的手算规则一次讲透，完整代码均收录在「大题工坊」。
      </div>
      <table class="nice-table">
        <thead><tr><th>序号</th><th>算法名称</th><th>核心一句话口诀</th><th>时间复杂度</th><th>易错边界</th></tr></thead>
        <tbody>
          <tr><td>1</td><td><strong>霍纳法则 (Horner)</strong></td><td>从最高次系数开始，反复 <code>p ← p × x + P[i]</code>（i 从 n−1 到 0）</td><td>Θ(n)（恰 n 乘 n 加）</td><td>缺项系数必须补 0！</td></tr>
          <tr><td>2</td><td><strong>从左至右二进制幂</strong></td><td>每读 1 位先把累乘器平方；若该位为 1 再乘 a</td><td>Θ(log n)</td><td>初值 r=a 时跳过首位 1</td></tr>
          <tr><td>3</td><td><strong>从右至左二进制幂</strong></td><td>最低位起：位为 1 才把当前底数 t 乘入 r；每轮底数 t 平方</td><td>Θ(log n)</td><td>平方的是底数 t，不是答案 r</td></tr>
          <tr><td>4</td><td><strong>Horspool 匹配</strong></td><td>移位表默认 m，前 m−1 位写 m−1−j；从右往左比，失配查窗口最右 T[i]</td><td>平均 Θ(n)，最坏 O(nm)</td><td>末位不参与制表；返回 i−m+1</td></tr>
          <tr><td>5</td><td><strong>Warshall 传递闭包</strong></td><td>k 最外层，<code>R[i][j] ← R[i][j] OR (R[i][k] AND R[k][j])</code></td><td>Θ(n³)</td><td>至少走一条边，无出边对角线为 0</td></tr>
          <tr><td>6</td><td><strong>Johnson-Trotter</strong></td><td>全向左起，每轮找最大可移动数 k 与箭头所指交换，翻转所有大于 k 的方向</td><td>Θ(n·n!)</td><td>箭头指向相邻且更小才叫可移动</td></tr>
          <tr><td>7</td><td><strong>反射格雷码 BRGC</strong></td><td>L1=BRGC(n−1) 前缀加 0，L2=reverse(L1) 前缀加 1，拼接</td><td>Θ(n·2ⁿ)</td><td>共 2ⁿ 项，相邻恰差 1 位（n=3 别漏 100）</td></tr>
          <tr><td>8</td><td><strong>三种方程求根法</strong></td><td>二分取中点 (a+b)/2；试位取割线交点；牛顿沿切线 x − f(x)/f′(x)</td><td>二分每次宽减半</td><td>二分/试位须两端异号 f(a)f(b)&lt;0</td></tr>
        </tbody>
      </table>
    </div>

    <div class="card">
      <div class="card-title">🔢 霍纳法则 + 左右两种二进制幂（原题手算演示）</div>
      <div class="grid-2">
        <div class="mini-box">
          <div class="mini-head">① 霍纳法则求 p(x) = 2x⁴ − x³ + 3x² + x − 5（取 x = 2）</div>
          <p>低次到高次数组 <code>P = [-5, 1, 3, -1, 2]</code>。<br/>
          嵌套化简：<code>(((2x − 1)x + 3)x + 1)x − 5</code><br/>
          逐步：<code>2 → 2×2−1=3 → 3×2+3=9 → 9×2+1=19 → 19×2−5=<strong>33</strong></code>。</p>
        </div>
        <div class="mini-box">
          <div class="mini-head">② 计算 a¹³（13 = 1101₂）两种二进制幂对比</div>
          <p><b>从左到右（1, 1, 0, 1）：</b>首 1 取 <code>a</code> → 读 1：<code>a²·a=a³</code> → 读 0：<code>(a³)²=a⁶</code> → 读 1：<code>(a⁶)²·a=<strong>a¹³</strong></code>。<br/>
          <b>从右到左（1, 0, 1, 1）：</b>项 t 依次为 <code>a, a², a⁴, a⁸</code>，逢 1 乘入：<code>a × a⁴ × a⁸ = <strong>a¹³</strong></code>。</p>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-title">🔍 Horspool 匹配、分布计数 vs 比较计数、求根法与趣味减治</div>
      <p><b>Horspool 原题：</b>文本 <code>JIM_SAW_ME_IN_A_BARBERSHOP</code>（<code>_</code> 为空格），模式 <code>BARBER</code>（m=6）。只扫前 5 位 <code>BARBE</code> 得移动表：<code>E→1, B→2(下标3覆盖0), R→3, A→4, 其余(含空格)→6</code>。对齐窗口右端 i 依次跳：<code>5(+4)→9(+1)→10(+6)→16(+2)→18(+3)→21</code> 匹配成功，返回起点 <code>21−6+1 = 16</code>！</p>
      <div class="pitfall-box">
        <strong>⚠️ 大题第 6 题双版本辨析（分布计数 vs 比较计数）：</strong><br/>
        • <b>分布计数排序 (Distribution Counting)：</b>已知整数落在有限范围 <code>[l, u]</code>（桶数 <code>k = u−l+1</code>），先统计频数 <code>D[x−l]</code>，再求前缀和，最后<strong>倒序扫描原数组</strong>写入 <code>S[--D[A[i]−l]] = A[i]</code>。时间 <strong>Θ(n+k)</strong>，稳定，突破了比较排序 Ω(n log n) 下界！<br/>
        • <b>比较计数排序 (Comparison Counting)：</b>两两比较统计每个元素前面有几个更小元素存入 <code>Count[i]</code>，最后按 <code>S[Count[i]] = A[i]</code> 归位。时间 <strong>Θ(n²)</strong>（大题 PDF 第 4 页提示代码给的就是这种！）。
      </div>
      <div class="tip-box">
        <b>选择判断零散减治/变治必背结论（判 501–558）：</b><br/>
        • <b>直接插入排序</b>属于<strong>减治法（减一）</strong>，时间 Θ(n²)，稳定、在位（额外空间 Θ(1)）；<b>选择排序</b>排序趟数与初始序列无关（固定 n−1 趟）。<br/>
        • <b>俄式乘法：</b>左折半取整、右翻倍，左为奇数就累加右数（仅用折半、加倍、相加，判538）。<br/>
        • <b>约瑟夫问题：</b>每报到 2 出列，将 n 写成 <code>2ᵏ + r</code>，幸存者 <code>J(n) = 2r + 1</code>。n=40=32+8 → <strong>J(40) = 17</strong>（判539）；所有 2ᵏ 幂次 <code>J(2ᵏ) = 1</code>（判541）。<br/>
        • <b>Nim 拈游戏：</b>胜负与各堆棋子数的二进制按位异或（数位和）有关（判543）。<br/>
        • <b>完全平方数</b>的正约数个数为奇数，其余正整数为偶数（判504）；<b>折半查找</b>解决离散问题，<b>平分法求根</b>解决连续问题（判605）。
      </div>
    </div>`
  },

  // ==================== 专题 3 ====================
  {
    id: "ch3",
    short: "3. 分治法",
    title: "专题 3：分治法 (Divide & Conquer) —— 排序、查找与经典加速",
    keywords: "分治 折半查找 二分搜索 归并排序 快速排序 Partition 棋盘覆盖 循环赛 大整数乘法 Karatsuba Strassen 矩阵乘法 最近点对 线性时间选择 中位数的中位数 递归树",
    body: `
    <div class="card">
      <div class="card-title">🧩 零基础理解分治三步曲：分 (Divide) → 治 (Conquer) → 合 (Combine)</div>
      <div class="analogy-box">
        <strong>📦 大白话类比：</strong>给 1000 张考卷按分数排序，一个人排太慢。分治法是把考卷对半拆给两位助手分别排好，再把两摞有序卷子像拉链一样<strong>合并</strong>起来。两大前提（指导67）：<strong>问题的可分性</strong> + <strong>解的可归并性</strong>；且要求原问题与子问题<strong>规模不同、性质相同</strong>（指导90），并且<strong>子问题相互独立（不重叠）</strong>！
      </div>
      <div class="svg-box">
        <svg viewBox="0 0 820 265" width="820" height="265" xmlns="http://www.w3.org/2000/svg" font-family="Microsoft YaHei, sans-serif">
          <text x="270" y="22" text-anchor="middle" fill="#047857" font-size="14" font-weight="bold">手绘 SVG 图解 2：归并排序递归树 T(n) = 2T(n/2) + cn</text>
          <!-- Level 0 -->
          <rect x="220" y="36" width="100" height="32" rx="8" fill="#059669"/>
          <text x="270" y="57" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold">cn（第0层）</text>
          <text x="640" y="57" text-anchor="middle" fill="#047857" font-size="13" font-weight="bold">本层工作量 = cn</text>
          <line x1="330" y1="52" x2="555" y2="52" stroke="#94a3b8" stroke-dasharray="4,4"/>

          <!-- Level 1 -->
          <line x1="250" y1="68" x2="150" y2="104" stroke="#475569" stroke-width="1.8"/>
          <line x1="290" y1="68" x2="390" y2="104" stroke="#475569" stroke-width="1.8"/>
          <rect x="108" y="104" width="84" height="30" rx="8" fill="#2563eb"/>
          <text x="150" y="124" text-anchor="middle" fill="#fff" font-size="12.5">c(n/2)</text>
          <rect x="348" y="104" width="84" height="30" rx="8" fill="#2563eb"/>
          <text x="390" y="124" text-anchor="middle" fill="#fff" font-size="12.5">c(n/2)</text>
          <text x="640" y="124" text-anchor="middle" fill="#1d4ed8" font-size="13" font-weight="bold">本层工作量 = 2×c(n/2) = cn</text>
          <line x1="440" y1="119" x2="530" y2="119" stroke="#94a3b8" stroke-dasharray="4,4"/>

          <!-- Level 2 -->
          <line x1="135" y1="134" x2="80" y2="168" stroke="#475569" stroke-width="1.6"/>
          <line x1="165" y1="134" x2="215" y2="168" stroke="#475569" stroke-width="1.6"/>
          <line x1="375" y1="134" x2="325" y2="168" stroke="#475569" stroke-width="1.6"/>
          <line x1="405" y1="134" x2="460" y2="168" stroke="#475569" stroke-width="1.6"/>
          <rect x="48" y="168" width="66" height="28" rx="7" fill="#0891b2"/><text x="81" y="187" text-anchor="middle" fill="#fff" font-size="12">c(n/4)</text>
          <rect x="182" y="168" width="66" height="28" rx="7" fill="#0891b2"/><text x="215" y="187" text-anchor="middle" fill="#fff" font-size="12">c(n/4)</text>
          <rect x="292" y="168" width="66" height="28" rx="7" fill="#0891b2"/><text x="325" y="187" text-anchor="middle" fill="#fff" font-size="12">c(n/4)</text>
          <rect x="427" y="168" width="66" height="28" rx="7" fill="#0891b2"/><text x="460" y="187" text-anchor="middle" fill="#fff" font-size="12">c(n/4)</text>
          <text x="640" y="187" text-anchor="middle" fill="#0e7490" font-size="13" font-weight="bold">本层工作量 = 4×c(n/4) = cn</text>

          <!-- Leaves -->
          <text x="270" y="218" text-anchor="middle" fill="#64748b" font-size="13">⋮　共 log₂ n + 1 层　⋮</text>
          <rect x="48" y="228" width="445" height="28" rx="7" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
          <text x="270" y="247" text-anchor="middle" fill="#047857" font-size="12.5" font-weight="bold">叶层：共 n 个规模为 1 的子问题，工作量 Θ(n)</text>
          <rect x="520" y="218" width="275" height="38" rx="10" fill="#059669"/>
          <text x="657" y="242" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="bold">总计 = cn × (log₂ n + 1) = Θ(n log n)</text>
        </svg>
      </div>
    </div>

    <div class="card">
      <div class="card-title">📚 分治法 8 大经典考题一网打尽</div>
      <table class="nice-table">
        <thead><tr><th>经典问题</th><th>核心分治思路</th><th>递归式</th><th>时间复杂度</th><th>高频考题要点</th></tr></thead>
        <tbody>
          <tr><td><strong>折半查找</strong></td><td>有序顺序表每次与中点比较，抛弃一半</td><td>T(n)=T(n/2)+O(1)</td><td>O(log n)</td><td>仅适用<strong>顺序存储</strong>（指导66）；12元素等概率平均比较 <strong>37/12</strong>（选430）</td></tr>
          <tr><td><strong>归并排序</strong></td><td>先对半递归排左右，再用双指针合并</td><td>T(n)=2T(n/2)+Θ(n)</td><td>恒为 Θ(n log n)</td><td>合并两段长 n 有序表最坏比较 <strong>2n−1</strong> 次（选292）；稳定，空间 Θ(n)</td></tr>
          <tr><td><strong>快速排序</strong></td><td>先 Partition 选枢轴分左右，再递归（三步：分解→递归→合并，选177）</td><td>平均 2T(n/2)+n<br/>最坏 T(n−1)+n</td><td>平均 Θ(n log n)<br/>最坏 Θ(n²)</td><td>递归次数与分区处理先后无关（选464）；不稳定；原地栈 O(log n)~O(n)</td></tr>
          <tr><td><strong>棋盘覆盖</strong></td><td>2ᵏ×2ᵏ 棋盘缺 1 格，中心放 1 块 L 骨牌使 4 个子象限各缺 1 格</td><td>T(k)=4T(k−1)+O(1)</td><td>Θ(4ᵏ)</td><td>L 型骨牌数恰为 <strong>(4ᵏ − 1) / 3</strong>（指导81）；8×8 用 21 块</td></tr>
          <tr><td><strong>循环赛日程表</strong></td><td>n = 2ᵏ 名选手分两组各排日程，再交叉复制填对角块</td><td>T(n)=2T(n/2)+n²/2</td><td>Θ(n²)</td><td>最少需要 <strong>n − 1 = 2ᵏ − 1</strong> 天（选355、指导17）</td></tr>
          <tr><td><strong>大整数乘法 (Karatsuba)</strong></td><td>把 4 次半长乘法化为 <strong>3 次</strong>乘法 + 加减</td><td>T(n)=3T(n/2)+Θ(n)</td><td>Θ(n<sup>log₂3</sup>) ≈ Θ(n<sup>1.59</sup>)</td><td>比传统 O(n²) 更快（指导40）</td></tr>
          <tr><td><strong>Strassen 矩阵乘</strong></td><td>2×2 分块矩阵用 <strong>7 次乘法 + 18 次加减法</strong>代替 8 次乘法</td><td>T(n)=7T(n/2)+Θ(n²)</td><td>Θ(n<sup>log₂7</sup>) ≈ Θ(n<sup>2.81</sup>)</td><td>判556 必考数字：<strong>7 次乘法和 18 次加法</strong>！</td></tr>
          <tr><td><strong>平面最近点对 &amp; 线性选择</strong></td><td>最近点对按 x 切分后只查中线 2d 带内每点至多 6 个邻居；线性选择用“中位数的中位数”(5人一组)保证划分平衡</td><td>最近点对：2T(n/2)+n<br/>BFPRT：T(n/5)+T(7n/10)+n</td><td>最近点对 O(n log n)<br/>BFPRT 最坏 O(n)</td><td>选第 k 小可用随机/首元素/中位数基准，上界不同（指导91）</td></tr>
        </tbody>
      </table>
      <div class="pitfall-box">
        <strong>🔥 选 430 秒算演示：</strong>12 个元素二分查找判定树每层满节点数依次为 <code>1, 2, 4, 5</code>（1+2+4+5=12），故成功查找平均比较次数 = <code>(1×1 + 2×2 + 3×4 + 4×5) / 12 = (1+4+12+20)/12 = <strong>37/12</strong></code>！<br/>
        <strong>🔥 比较排序下界（选369）：</strong>任何基于“两两比较”的排序算法，最坏时间下界都是 <strong>Ω(n log n)</strong>（题库常写作 O(n log n)）。
      </div>
    </div>`
  },

  // ==================== 专题 4 ====================
  {
    id: "ch4",
    short: "4. 动态规划",
    title: "专题 4：动态规划 (DP) —— 背包、LCS、矩阵连乘、Warshall 与 Floyd",
    keywords: "动态规划 最优子结构 重叠子问题 无后效性 备忘录 自底向上 自顶向下 0-1背包 LCS 最长公共子序列 矩阵连乘 最大子段和 编辑距离 数塔 Warshall Floyd 传递闭包",
    body: `
    <div class="card">
      <div class="card-title">🧠 零基础吃透动态规划：为什么它比暴力递归快百万倍？</div>
      <div class="analogy-box">
        <strong>📒 大白话类比：</strong>问你 <code>1+1+1+1+1 = ?</code> 你数一遍答 5；再在旁边添个 <code>+1</code> 问等于几？你绝对不会重数，直接 <code>5+1=6</code>！动态规划的精髓就是<strong>拿张表格把算过的子问题答案记下来</strong>，下次用到直接查表，彻底消灭“重复劳动”。
      </div>
      <div class="grid-3">
        <div class="mini-box"><div class="mini-head">① 最优子结构（最优化原理）</div><p>大问题的最优解里包含子问题的最优解。它是 DP 和贪心的<strong>共同点</strong>（指导31、49）。</p></div>
        <div class="mini-box"><div class="mini-head">② 重叠子问题</div><p>分解出的子问题<strong>不独立</strong>，会被反复算。这是 DP 区别于分治、发挥优势的关键（指导59、75、80）。</p></div>
        <div class="mini-box"><div class="mini-head">③ 无后效性</div><p>当前状态已知后，未来决策只与当前状态有关，与之前怎么到达无关（指导63、252、判143）。</p></div>
      </div>
      <div class="tip-box">
        <b>自底向上 DP vs 自顶向下备忘录法（指导3、21、72、选448、判447）：</b><br/>
        • <b>动态规划（填表法）：</b><strong>自底向上</strong>从最小子问题逐步推到大问题；当所有子问题都至少解一次时，<b>DP 效果好于备忘录</b>（无递归开销，指导72）。<br/>
        • <b>备忘录方法：</b>DP 的变形，<strong>自顶向下</strong>递归 + 查表记忆（如大题 <code>MFKnapsack(i,j)</code>），适合只需解部分子问题的场景！
      </div>
    </div>

    <div class="card">
      <div class="card-title">📋 动态规划 6 大经典模型 + Warshall / Floyd 方程总表</div>
      <table class="nice-table">
        <thead><tr><th>问题名称</th><th>状态含义</th><th>核心状态转移方程</th><th>时间 / 空间</th></tr></thead>
        <tbody>
          <tr><td><strong>0-1 背包</strong></td><td><code>dp[i][j]</code>：前 i 件、容量 j 的最大价值</td><td><code>j &lt; wᵢ: dp[i-1][j]</code><br/><code>否则: max(dp[i-1][j], dp[i-1][j-wᵢ] + vᵢ)</code></td><td>O(nC)（跳跃点法 O(min{nC, 2ⁿ})，选207）<br/>一维优化须<strong>倒序</strong>遍历 j</td></tr>
          <tr><td><strong>最长公共子序列 LCS</strong></td><td><code>L[i][j]</code>：X 前 i 字符与 Y 前 j 字符的 LCS 长度</td><td><code>X[i]=Y[j]: L[i-1][j-1]+1 (↖)</code><br/><code>否则: max(L[i-1][j], L[i][j-1]) (↑/←)</code></td><td>Θ(mn) / Θ(mn)</td></tr>
          <tr><td><strong>矩阵连乘</strong></td><td><code>m[i][j]</code>：Aᵢ…Aⱼ 最少标量乘法次数（Aᵢ 为 pᵢ₋₁×pᵢ）</td><td><code>m[i][j] = min<sub>i≤k&lt;j</sub>(m[i][k]+m[k+1][j]+pᵢ₋₁pₖpⱼ)</code></td><td>Θ(n³) / Θ(n²)</td></tr>
          <tr><td><strong>最大子段和</strong></td><td><code>b[i]</code>：以第 i 个数结尾的最大连续子段和</td><td><code>b[i] = max(a[i], b[i-1] + a[i])</code><br/>答案取 <code>max(b[i])</code></td><td>Θ(n) / Θ(1)</td></tr>
          <tr><td><strong>编辑距离</strong></td><td><code>ed[i][j]</code>：串 X[1..i] 变 Y[1..j] 最少插/删/替次数</td><td><code>相等: ed[i-1][j-1]</code><br/><code>不等: 1 + min(ed[i-1][j], ed[i][j-1], ed[i-1][j-1])</code></td><td>Θ(mn) / Θ(mn)</td></tr>
          <tr><td><strong>数塔问题</strong></td><td><code>dp[i][j]</code>：从第 i 行第 j 列走到塔底的最大路径和</td><td>自底向上：<code>dp[i][j] = a[i][j] + max(dp[i+1][j], dp[i+1][j+1])</code></td><td>Θ(n²) / Θ(n²)</td></tr>
          <tr><td><strong>Warshall 传递闭包</strong></td><td><code>R<sup>(k)</sup>[i][j]</code>：仅允许前 k 个点中转时 i 能否到 j</td><td><code>R[i][j] = R[i][j] OR (R[i][k] AND R[k][j])</code></td><td>Θ(n³) / Θ(n²)</td></tr>
          <tr><td><strong>Floyd 全源最短路</strong></td><td><code>D<sup>(k)</sup>[i][j]</code>：仅允许前 k 个点中转时 i 到 j 最短路</td><td><code>D[i][j] = min(D[i][j], D[i][k] + D[k][j])</code></td><td>Θ(n³) / Θ(n²)（容许负边，忌负环）</td></tr>
        </tbody>
      </table>
      <div class="pitfall-box">
        <strong>🔥 必考辨析：子串 vs 子序列（选299）</strong><br/>
        • <b>子串 (Substring)：</b>必须<strong>连续</strong>！（如 <code>ABC</code> 和 <code>AC</code> 的最长公共子串长度是 <b>1</b>）<br/>
        • <b>子序列 (Subsequence)：</b>可以跳过字符不连续，但<strong>相对顺序必须与原串一致</strong>！（<code>ABC</code> 和 <code>AC</code> 的 LCS 长度是 <b>2</b>，即 <code>AC</code>）。<br/>
        <strong>🔥 Bitonic 双调旅行商问题（指导82）：</strong>动态规划时间复杂度为 <strong>O(n²)</strong>！
      </div>
      <div style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap;">
        <button class="btn primary small" onclick="goView('lab');switchLabTab('knapsack')">🎒 打开「0-1 背包交互填表器」→</button>
        <button class="btn soft small" onclick="goView('lab');switchLabTab('lcs')">🧬 打开「LCS 箭头填表器」→</button>
      </div>
    </div>`
  },

  // ==================== 专题 5 ====================
  {
    id: "ch5",
    short: "5. 贪心与图论",
    title: "专题 5：贪心算法 (Greedy) 与图论核心（哈夫曼、MST、Dijkstra）",
    keywords: "贪心 贪心选择性质 活动安排 部分背包 可拆分背包 最优装载 多机调度 Johnson 哈夫曼编码 WPL 前缀码 最小生成树 Prim Kruskal Dijkstra 单源最短路径 拓扑排序 AOE 关键路径 树叶子 割点",
    body: `
    <div class="card">
      <div class="card-title">⚡ 贪心算法的两大基本要素 &amp; 与动态规划的核心区别</div>
      <div class="analogy-box">
        <strong>🍬 大白话类比：</strong>贪心就像“只看眼前最划算的一步，选定就不反悔”。它和动态规划都要求<strong>最优子结构</strong>，但两者的主要区别在于<strong>贪心选择性质</strong>（指导42）：每一步做完局部最优选择，剩下直接变成更小的单个子问题，<strong>自顶向下</strong>一路推到底，不用像 DP 那样把所有分支都算完再挑最好的。
      </div>
      <div class="pitfall-box">
        <strong>⚠️ 高频判断陷阱：</strong>“满足贪心选择性质<strong>不一定</strong>满足最优子结构性质”（判46 标 ×，判370 标 √）！两者都要独立验证。此外，<b>0-1 背包</b>和<b>N 皇后</b>都不能用贪心解决（指导7、8、165）！
      </div>
      <table class="nice-table">
        <thead><tr><th>经典贪心问题</th><th>核心贪心排序/选择策略</th><th>时间复杂度</th><th>原题高频考点</th></tr></thead>
        <tbody>
          <tr><td><strong>活动安排</strong></td><td>按<strong>结束时间</strong>非降序排，选与上场不冲突（start ≥ last）的活动</td><td>O(n log n)</td><td>选出<strong>最大</strong>相容活动子集（指导61），可用交换法证明</td></tr>
          <tr><td><strong>可拆分背包</strong></td><td>按<strong>单位重量价值 v<sub>i</sub>/w<sub>i</sub></strong>（性价比）降序装入</td><td>O(n log n)</td><td>目标函数是最大收益，最优化量度是最大性价比，两者不同（判461）！同题总价值必 ≥ 0-1 背包（指导121）</td></tr>
          <tr><td><strong>单船最优装载</strong></td><td>装最多件数 → <strong>最轻、次轻</strong>优先（按重量升序）</td><td>O(n log n)</td><td>选347：C=50, w={20,10,50} → 选前两件 <strong>(1, 1, 0)</strong></td></tr>
          <tr><td><strong>排队等待 / 多机调度</strong></td><td>最小总等待 → <strong>短作业优先</strong>（判463）；<br/>多机最早完工 → <strong>长作业优先</strong>依次分给最空闲机器（指导122）</td><td>O(n log n)</td><td>两机流水作业 Johnson 法则：原题库选 214 归类为<strong>动态规划</strong>（务必记牢口径）</td></tr>
          <tr><td><strong>哈夫曼编码</strong></td><td>用最小堆反复合并<strong>权值最小的两棵树</strong>，左 0 右 1 得最优前缀码</td><td>O(n log n)</td><td>必须先统计信源频率（选362 错选 D）；<strong>WPL = Σ(w<sub>i</sub>×l<sub>i</sub>) = Σ(每次合并值)</strong></td></tr>
        </tbody>
      </table>
      <div style="margin-top:10px;"><button class="btn primary small" onclick="goView('lab');switchLabTab('huffman')">🌳 打开「哈夫曼树交互构造与 WPL 验算器」→</button></div>
    </div>

    <div class="card">
      <div class="card-title">🌐 图论与树高频计算公式 + Prim / Kruskal / Dijkstra 辨析</div>
      <div class="grid-2">
        <div class="mini-box">
          <div class="mini-head">📐 树与图必背计数公式（选 424–499）</div>
          <p>• n 点无向简单图最多边：<strong>n(n−1)/2</strong>（选424）<br/>
          • n 点有向简单图最多边：<strong>n(n−1)</strong>（选425）<br/>
          • 无向连通图生成树：含全部 n 点、恰 <strong>n−1 条边</strong>的<strong>极小连通子图</strong>（选477）<br/>
          • n 个点恰成 1 个环：有 <strong>n 棵</strong>生成树（选497）<br/>
          • 最小顶点度数 ≥ <strong>2</strong> → 必有环（选482）<br/>
          • <b>有根树叶子数公式（选432、433）：</b><br/>
            <code>n₀ = 1 + n₂ + 2n₃ + 3n₄ + …</code>（n₁ 被消去！）<br/>
            例选432：n₃=2, n₂=1 → <code>1+1+2×2 = <strong>6</strong></code>！<br/>
            例选433：n₄=20, n₃=10, n₂=1 → <code>1+1+20+60 = <strong>82</strong></code>！</p>
        </div>
        <div class="mini-box">
          <div class="mini-head">🧭 遍历、拓扑、关键路径与割点</div>
          <p>• <b>简单路径：</b>任意<strong>顶点</strong>不重复（选469）；邻接矩阵幂 Aᵏ 的 (i,j) 项是长度 k 的路径数（判568）。<br/>
          • <b>DFS 边类型：</b>树向边 + 回边（判526）；<b>BFS 边类型：</b>树向边 + 交叉边（判529）。<br/>
          • <b>拓扑排序：</b>仅<strong>有向无环图 (DAG)</strong> 可进行（选499）。<br/>
          • <b>AOE 关键路径：</b>从源点到汇点的<strong>最长路径</strong>（选479）。<br/>
          • <b>双连通图充要条件：</b>无向连通图不是双连通图 ⇔ 存在<strong>关节点（割点）</strong>（指导152）。</p>
        </div>
      </div>

      <table class="nice-table" style="margin-top:14px;">
        <thead><tr><th>算法</th><th>解决目标</th><th>核心贪心规则（对比记忆！）</th><th>时间复杂度</th><th>关键限制</th></tr></thead>
        <tbody>
          <tr><td><strong>Prim 算法</strong></td><td>最小生成树 MST</td><td>加点法：每次选跨界（已选集 S 到未选集 V−S）<strong>单条边权 w(u,v)</strong> 最小的边</td><td>邻接矩阵 O(n²)<br/>二叉堆 O((n+m)log n)</td><td>适合稠密图；连通图可有 1 棵或多棵 MST（选475）</td></tr>
          <tr><td><strong>Kruskal 算法</strong></td><td>最小生成树 MST</td><td>加边法：全图边按权升序扫描，用并查集判断<strong>不成环</strong>就选入，选满 n−1 条</td><td>O(m log m)</td><td>适合稀疏图</td></tr>
          <tr><td><strong>Dijkstra 算法</strong></td><td>单源最短路径</td><td>每次选未确定点中<strong>累计距离 d[u]</strong> 最小者，松弛邻居 <code>d[v] = min(d[v], d[u] + w(u,v))</code></td><td>数组版 <strong>O(n²)</strong>（选480）<br/>堆版 O((n+m)log n)</td><td>要求边权<strong>全部非负</strong>！含负权边可能出错！</td></tr>
        </tbody>
      </table>
    </div>`
  },

  // ==================== 专题 6 ====================
  {
    id: "ch6",
    short: "6. 回溯法",
    title: "专题 6：回溯法 (Backtracking) —— 解空间树、剪枝与四大经典题",
    keywords: "回溯法 深度优先 DFS 解空间树 状态空间树 子集树 排列树 满m叉树 活结点 扩展结点 死结点 约束函数 限界函数 N皇后 0-1背包 两船装载 子集和 图m着色 TSP 批处理作业调度",
    body: `
    <div class="card">
      <div class="card-title">🌲 零基础读懂回溯法：走迷宫式“试探 + 剪枝 + 掉头”</div>
      <div class="analogy-box">
        <strong>🧭 大白话类比：</strong>回溯法有“<strong>通用解题法</strong>”之称，本质是<strong>带剪枝的深度优先搜索 (DFS)</strong>，核心控制结构就是“<strong>不能走就掉头</strong>”（指导253）。就像走迷宫，每次沿一条岔路一直往下探；只要发现撞墙（违反<strong>约束函数</strong>）或就算后面全拿满分也超不过当前最佳记录（违反<strong>限界函数</strong>），立刻砍掉整棵子树掉头回退！
      </div>
      <div class="grid-3">
        <div class="mini-box"><div class="mini-head">三类结点辨析（判470！）</div><p>• <b>扩展结点：</b>当前正在生儿子的结点（DFS 中同时只有 1 个）<br/>• <b>活结点：</b>已生成但儿子还没生完<br/>• <b>死结点：</b>已扩展完或被剪枝</p></div>
        <div class="mini-box"><div class="mini-head">两种剪枝函数（选198）</div><p>• <b>约束函数：</b>剪去得不到<strong>可行解</strong>的子树（如超重、同列同斜线）<br/>• <b>限界函数：</b>剪去得不到<strong>最优解</strong>的子树（如 Bound ≤ bestp）</p></div>
        <div class="mini-box"><div class="mini-head">空间复杂度与实现</div><p>动态生成树，只存根到当前结点路径，空间 <strong>O(h(n))</strong>（树高，指导224）。<br/>两种编程方式：<strong>递归回溯</strong>与<strong>迭代回溯</strong>（指导328）。</p></div>
      </div>

      <div class="svg-box">
        <svg viewBox="0 0 840 280" width="840" height="280" xmlns="http://www.w3.org/2000/svg" font-family="Microsoft YaHei, sans-serif">
          <!-- Left: Subset Tree -->
          <rect x="8" y="8" width="404" height="264" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="210" y="32" text-anchor="middle" fill="#047857" font-size="14" font-weight="bold">手绘 SVG 图解 3A：子集树（0-1背包 / 装载 / 子集和）</text>
          <text x="210" y="50" text-anchor="middle" fill="#64748b" font-size="11.5">叶子数 2ⁿ · 遍历最坏 O(2ⁿ) · 选或不选（左1右0）</text>
          <!-- Nodes -->
          <circle cx="210" cy="80" r="15" fill="#059669"/><text x="210" y="84" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">根</text>
          <line x1="198" y1="90" x2="122" y2="132" stroke="#059669" stroke-width="2"/><text x="148" y="108" font-size="11" fill="#059669" font-weight="bold">x₁=1</text>
          <line x1="222" y1="90" x2="298" y2="132" stroke="#475569" stroke-width="2"/><text x="272" y="108" font-size="11" fill="#475569">x₁=0</text>
          <circle cx="115" cy="142" r="15" fill="#059669"/><text x="115" y="146" text-anchor="middle" fill="#fff" font-size="11">B</text>
          <circle cx="305" cy="142" r="15" fill="#2563eb"/><text x="305" y="146" text-anchor="middle" fill="#fff" font-size="11">C</text>
          <!-- Level 2 -->
          <line x1="104" y1="154" x2="65" y2="205" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
          <line x1="126" y1="154" x2="165" y2="205" stroke="#059669" stroke-width="2"/>
          <line x1="294" y1="154" x2="255" y2="205" stroke="#2563eb" stroke-width="2"/>
          <line x1="316" y1="154" x2="355" y2="205" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
          <circle cx="62" cy="216" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="62" y="220" text-anchor="middle" fill="#dc2626" font-size="12" font-weight="bold">✕</text>
          <text x="62" y="246" text-anchor="middle" fill="#dc2626" font-size="11">超重(约束剪枝)</text>
          <circle cx="168" cy="216" r="14" fill="#059669"/><text x="168" y="220" text-anchor="middle" fill="#fff" font-size="11">✓</text>
          <text x="168" y="246" text-anchor="middle" fill="#047857" font-size="11">继续深搜</text>
          <circle cx="252" cy="216" r="14" fill="#2563eb"/><text x="252" y="220" text-anchor="middle" fill="#fff" font-size="11">✓</text>
          <text x="252" y="246" text-anchor="middle" fill="#1d4ed8" font-size="11">保留活结点</text>
          <circle cx="358" cy="216" r="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/><text x="358" y="220" text-anchor="middle" fill="#d97706" font-size="12" font-weight="bold">✂</text>
          <text x="358" y="246" text-anchor="middle" fill="#b45309" font-size="11">上界≤最优(限界)</text>

          <!-- Right: Permutation Tree -->
          <rect x="428" y="8" width="404" height="264" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
          <text x="630" y="32" text-anchor="middle" fill="#1d4ed8" font-size="14" font-weight="bold">手绘 SVG 图解 3B：排列树（TSP / 批处理调度）</text>
          <text x="630" y="50" text-anchor="middle" fill="#64748b" font-size="11.5">叶子数 n!（TSP固定起点为(n−1)!）· 遍历最坏 O(n!)</text>
          <circle cx="630" cy="80" r="15" fill="#2563eb"/><text x="630" y="84" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">1</text>
          <!-- 3 branches -->
          <line x1="617" y1="90" x2="515" y2="134" stroke="#2563eb" stroke-width="2"/>
          <line x1="630" y1="95" x2="630" y2="132" stroke="#2563eb" stroke-width="2"/>
          <line x1="643" y1="90" x2="745" y2="134" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
          <circle cx="510" cy="144" r="14" fill="#2563eb"/><text x="510" y="148" text-anchor="middle" fill="#fff" font-size="11">2</text>
          <circle cx="630" cy="144" r="14" fill="#2563eb"/><text x="630" y="148" text-anchor="middle" fill="#fff" font-size="11">3</text>
          <circle cx="750" cy="144" r="14" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="750" y="148" text-anchor="middle" fill="#dc2626" font-size="11">4✕</text>
          <text x="750" y="176" text-anchor="middle" fill="#dc2626" font-size="11">无边 / 费超best</text>
          <!-- Level 2 under 2 and 3 -->
          <line x1="502" y1="157" x2="472" y2="205" stroke="#059669" stroke-width="1.8"/>
          <line x1="518" y1="157" x2="548" y2="205" stroke="#059669" stroke-width="1.8"/>
          <line x1="622" y1="157" x2="598" y2="205" stroke="#059669" stroke-width="1.8"/>
          <line x1="638" y1="157" x2="668" y2="205" stroke="#059669" stroke-width="1.8"/>
          <rect x="444" y="206" width="56" height="24" rx="6" fill="#ecfdf5" stroke="#059669"/><text x="472" y="222" text-anchor="middle" fill="#047857" font-size="11">1-2-3-4</text>
          <rect x="520" y="206" width="56" height="24" rx="6" fill="#ecfdf5" stroke="#059669"/><text x="548" y="222" text-anchor="middle" fill="#047857" font-size="11">1-2-4-3</text>
          <rect x="580" y="206" width="54" height="24" rx="6" fill="#ecfdf5" stroke="#059669"/><text x="607" y="222" text-anchor="middle" fill="#047857" font-size="11">1-3-2-4</text>
          <rect x="644" y="206" width="54" height="24" rx="6" fill="#ecfdf5" stroke="#059669"/><text x="671" y="222" text-anchor="middle" fill="#047857" font-size="11">1-3-4-2</text>
          <text x="630" y="255" text-anchor="middle" fill="#1d4ed8" font-size="11.5" font-weight="bold">通过 swap(x[t], x[i]) 原地生成全排列，回退再 swap 复原</text>
        </svg>
      </div>
    </div>

    <div class="card">
      <div class="card-title">📋 回溯法 6 大必考题型与剪枝条件速记</div>
      <table class="nice-table">
        <thead><tr><th>问题</th><th>解空间树</th><th>叶子数 / 时间</th><th>核心剪枝函数（必背！）</th></tr></thead>
        <tbody>
          <tr><td><strong>N 皇后</strong></td><td>完全 n 叉树（或排列树）</td><td>nⁿ（或 n!）</td><td>列与斜线约束 <code>place(k)</code>：<code>abs(k−j) == abs(x[k]−x[j]) || x[j] == x[k]</code>（指导78）</td></tr>
          <tr><td><strong>0-1 背包</strong></td><td><strong>子集树</strong>（指导222）</td><td>2ⁿ / O(n·2ⁿ)</td><td>先按 <strong>v/w 降序排序</strong>（指导133）；左子树约束 <code>cw+w[i]≤C</code>；右子树限界 <code>Bound(i+1) &gt; bestp</code>（可拆分上界）</td></tr>
          <tr><td><strong>两船装载</strong></td><td><strong>子集树</strong></td><td>2ⁿ / O(2ⁿ)</td><td>让第一船装最重：左子树 <code>cw+w[i] ≤ c1</code>；右子树 <code>cw + r &gt; bestw</code>；最终判 <code>总重 − bestw ≤ c2</code></td></tr>
          <tr><td><strong>子集和问题</strong></td><td><strong>子集树</strong></td><td>2ⁿ / O(2ⁿ)</td><td>左子树 <code>cw + w[i] ≤ target</code>；右子树 <code>cw + r ≥ target</code></td></tr>
          <tr><td><strong>图 m 着色</strong></td><td><strong>满 m 叉树</strong></td><td>mⁿ / O(nmⁿ)</td><td><code>OK(k)</code> 扫描邻接矩阵第 k 行耗时 O(n)，检验某扩展结点全部 m 个儿子共耗 <strong>O(mn)</strong>（指导229）</td></tr>
          <tr><td><strong>TSP / 批处理调度</strong></td><td><strong>排列树</strong>（指导2、223）</td><td>(n−1)! / n!</td><td>TSP：有边且当前费用 &lt; bestc；批处理作业调度：当前完成时间和 &lt; bestf</td></tr>
        </tbody>
      </table>
    </div>`
  },

  // ==================== 专题 7 ====================
  {
    id: "ch7",
    short: "7. 分支限界法",
    title: "专题 7：分支限界法 (Branch & Bound) —— FIFO 队列 vs 优先堆与回溯对比",
    keywords: "分支限界 队列式 FIFO 优先队列 最大堆 最小堆 广度优先 最小耗费优先 最大效益优先 布线问题 最大团 0-1背包 回溯对比",
    body: `
    <div class="card">
      <div class="card-title">🚀 零基础吃透分支限界法：它和回溯法到底差在哪？</div>
      <div class="analogy-box">
        <strong>🗺️ 大白话类比：</strong>回溯法像一个探险家单枪匹马钻进一条路走到底再回头；分支限界法则像指挥官带一个<strong>侦察兵队列</strong>——站在路口时，把<strong>所有岔路（所有儿子结点）一次性全探出来</strong>，扔掉死路，给有希望的路口打分放进活结点表，然后专挑“最有希望拿高分”的路口先推进，目标只是<strong>尽快抓到一个最优解</strong>（不用找全部解）！
      </div>
      <table class="nice-table">
        <thead><tr><th>对比维度</th><th>回溯法 (Backtracking)</th><th>分支限界法 (Branch &amp; Bound)</th></tr></thead>
        <tbody>
          <tr><td><strong>相同点（选192）</strong></td><td colspan="2">都是在问题的<strong>解空间树 T</strong> 上利用剪枝函数搜索问题解</td></tr>
          <tr><td><strong>求解目标（指导73、判476）</strong></td><td>找出满足约束条件的<strong>所有解</strong>（或最优解）</td><td>找出满足约束条件的<strong>一个解</strong>，或<strong>某种意义下的最优解</strong>（指导271）</td></tr>
          <tr><td><strong>搜索方式（指导4、19、94）</strong></td><td><strong>深度优先 (DFS)</strong></td><td><strong>广度优先 (FIFO)</strong> 或 <strong>最小耗费 / 最大效益优先</strong>（❌ 不是深度优先！）</td></tr>
          <tr><td><strong>扩展方式（指导79、判481）</strong></td><td>一次只生成一个儿子并立刻深入</td><td>在扩展结点处<strong>一次性产生其所有儿子结点</strong>，筛掉不可行/非最优后加入活结点表</td></tr>
          <tr><td><strong>活结点扩展次数（指导62、142、判478）</strong></td><td>一个活结点<strong>有多次机会</strong>成为扩展结点</td><td>一个活结点<strong>最多只有一次机会</strong>成为扩展结点！</td></tr>
          <tr><td><strong>常用数据结构（指导95、221）</strong></td><td>栈 / 递归调用栈，空间 O(h(n))</td><td>FIFO <strong>队列</strong>，或用<strong>最大堆 / 最小堆</strong>实现的优先队列，空间开销较大</td></tr>
        </tbody>
      </table>
    </div>

    <div class="card">
      <div class="card-title">⚙️ 分支限界法的两种实现形式与高频原题</div>
      <div class="grid-2">
        <div class="mini-box">
          <div class="mini-head">① 队列式 (FIFO) 分支限界法</div>
          <p>用<strong>先进先出 (FIFO) 队列</strong>管理活结点表（判378、379）。<br/>
          <b>经典题：布线问题（指导97）：</b><br/>
          • 解空间是一个<strong>图</strong>（方格阵列），四周可设“围墙”简化边界判断；<br/>
          • 用 BFS 队列标号法从起点 a 扩展到终点 b，<b>找到的路径如果存在则一定是最短的！</b>（指导97 错选 C）</p>
        </div>
        <div class="mini-box">
          <div class="mini-head">② 优先队列式 (LC) 分支限界法</div>
          <p>用<strong>堆 (Heap)</strong> 实现优先队列（指导68、95、判380）：<br/>
          • <b>最大效益优先 → 最大堆 (Max-Heap)：</b>0-1 背包（按上界 <code>Bound</code> 排序，需先按单位价值降序排物品，指导133）、<b>最大团问题</b>（指导6）！<br/>
          • <b>最小耗费优先 → 最小堆 (Min-Heap)：</b>单源最短路径、TSP 旅行售货员（下界费用越小越先出堆）。</p>
        </div>
      </div>
    </div>`
  },

  // ==================== 专题 8 ====================
  {
    id: "ch8",
    short: "8. 概率、NP与总表",
    title: "专题 8：概率算法、NP 完全性 (P/NP/NPC) 与全课程复杂度速查总表",
    keywords: "概率算法 随机化 数值概率 投点法 舍伍德 Sherwood 拉斯维加斯 LasVegas 蒙特卡罗 MonteCarlo 图灵机 7元组 P NP NPC NP完全 近似算法 启发式 复杂度总表 维恩图",
    body: `
    <div class="card">
      <div class="card-title">🎲 四大概率（随机化）算法终极辨析表（客观题必考 5–8 分！）</div>
      <div class="analogy-box">
        <strong>🎯 一句话记忆口诀：</strong><br/>
        • <b>数值概率</b> = 算近似数（投点估 π，算越久越准）；<br/>
        • <b>舍伍德 (Sherwood)</b> = 劫富济贫消差距（拉平好坏实例，<strong>必有解且必正确</strong>）；<br/>
        • <b>拉斯维加斯 (Las Vegas)</b> = 赌城宁缺毋滥（<strong>要么找不到解，找到必正确</strong>；多试几次可把失败率降到 pᵏ）；<br/>
        • <b>蒙特卡罗 (Monte Carlo)</b> = 必给答卷但可能错（<strong>总给准确解，未必正确，且难验证真假</strong>）。
      </div>
      <table class="nice-table">
        <thead><tr><th>类型</th><th>总能找到解？</th><th>得到的解必正确？</th><th>解的类型</th><th>核心作用与高频原题</th></tr></thead>
        <tbody>
          <tr><td><strong>数值概率算法</strong></td><td>是</td><td>近似解（非精确）</td><td>数值近似解</td><td>精度随时间提高（指导242）；<strong>投点法</strong>属此类（指导145、判284）</td></tr>
          <tr><td><strong>舍伍德 (Sherwood)</strong></td><td><strong>是（总能得1解）</strong></td><td><strong>是（总是正确）</strong></td><td>正确解</td><td>消除最坏情况与特定输入实例的关联（指导119、147、241、选196）</td></tr>
          <tr><td><strong>拉斯维加斯 (Las Vegas)</strong></td><td><strong>否（有时找不到）</strong></td><td><strong>是（找到必正确）</strong></td><td>正确解</td><td>重复调用可降低失败概率（指导13、18、150、240、判106）</td></tr>
          <tr><td><strong>蒙特卡罗 (Monte Carlo)</strong></td><td><strong>是（一定有解）</strong></td><td><strong>否（高概率正确）</strong></td><td>准确解（指导273、判283）</td><td>通常<strong>无法有效判定</strong>所得解是否正确（指导39、70、166、239、判492）</td></tr>
        </tbody>
      </table>
    </div>

    <div class="card">
      <div class="card-title">🧠 图灵机、P / NP / NPC 与近似算法 + 手绘 SVG 维恩图</div>
      <div class="grid-2">
        <div class="mini-box">
          <div class="mini-head">🖥️ 图灵机与难解性（指导 300、319–327、354）</div>
          <p>• <b>图灵机结构：</b>控制器、读写磁头、磁带（❌ 不含“计算器”，指导354）。<br/>
          • <b>7 元组 (Q, T, I, δ, b, q₀, q<sub>f</sub>)：</b><code>Q</code> 表示<strong>状态集合</strong>（指导319）。<br/>
          • <b>转移函数 δ：</b>单值 → <strong>确定型</strong>图灵机；多值 → <strong>不确定型</strong>图灵机（指导320、321）。<br/>
          • <b>算法两大分类（选276、判289/292）：</b>精确算法 和 近似算法（启发式算法）。<br/>
          • <b>对付 NP 完全问题（指导323–327）：</b>常用<strong>近似算法</strong>（保证误差范围内，求接近精确解的相似解代替最优解），而非概率算法！启发式算法得次最优解（指导266）。</p>
        </div>
        <div class="svg-box" style="margin:0;">
          <svg viewBox="0 0 380 235" width="380" height="235" xmlns="http://www.w3.org/2000/svg" font-family="Microsoft YaHei, sans-serif">
            <text x="190" y="20" text-anchor="middle" fill="#047857" font-size="13" font-weight="bold">手绘 SVG 图解 4：P / NP / NPC / NP-Hard（假设 P ≠ NP）</text>
            <!-- NP-Hard outer upper -->
            <ellipse cx="220" cy="95" rx="135" ry="64" fill="#fef3c7" fill-opacity="0.72" stroke="#d97706" stroke-width="2"/>
            <text x="292" y="64" text-anchor="middle" fill="#b45309" font-size="13" font-weight="bold">NP-Hard</text>
            <text x="292" y="80" text-anchor="middle" fill="#92400e" font-size="10.5">(至少和NP一样难)</text>
            <!-- NP lower -->
            <ellipse cx="165" cy="150" rx="140" ry="74" fill="#eff6ff" fill-opacity="0.75" stroke="#2563eb" stroke-width="2"/>
            <text x="72" y="138" text-anchor="middle" fill="#1d4ed8" font-size="14" font-weight="bold">NP</text>
            <text x="72" y="155" text-anchor="middle" fill="#3b82f6" font-size="10.5">多项式可验证</text>
            <!-- NPC intersection -->
            <path d="M 122 104 Q 185 75 262 108 Q 225 152 122 104 Z" fill="#fca5a5" fill-opacity="0.55" stroke="#dc2626" stroke-width="1.8"/>
            <text x="192" y="114" text-anchor="middle" fill="#b91c1c" font-size="12.5" font-weight="bold">NPC (NP完全)</text>
            <text x="192" y="128" text-anchor="middle" fill="#991b1b" font-size="9.5">NP ∩ NP-Hard</text>
            <!-- P inner -->
            <ellipse cx="165" cy="182" rx="76" ry="30" fill="#ecfdf5" stroke="#059669" stroke-width="2.2"/>
            <text x="165" y="180" text-anchor="middle" fill="#047857" font-size="13.5" font-weight="bold">P 类问题</text>
            <text x="165" y="196" text-anchor="middle" fill="#059669" font-size="10.5">多项式时间可解 (P ⊆ NP)</text>
          </svg>
        </div>
      </div>
      <div class="pitfall-box">
        <strong>⚠️ 高频必考正误：</strong>① <strong>P ⊆ NP</strong>（指导28 选 B）；② “每个 NP 问题都是难解的”是<strong>错的</strong>！因为 P 也在 NP 里，P 中问题都是多项式易处理的（指导300、判161）；③ <strong>NPC</strong>（SAT、TSP 判定、0-1 背包判定、图着色、最大团）既属于 NP，又能让所有 NP 问题多项式归约到它！
      </div>
    </div>

    <div class="card">
      <div class="card-title">🏆 全课程核心算法策略 &amp; 时间/空间复杂度速查终极总表（考前 5 分钟必刷！）</div>
      <div class="table-scroll">
        <table class="nice-table">
          <thead><tr><th>算法 / 问题</th><th>设计策略</th><th>时间复杂度</th><th>额外空间</th><th>一句话速记</th></tr></thead>
          <tbody>
            <tr><td>埃氏筛法 (Sieve)</td><td>蛮力/优化</td><td>O(N log log N)</td><td>O(N)</td><td>从 p² 开始步长 p 划倍数</td></tr>
            <tr><td>欧几里得 GCD</td><td>减治法</td><td>O(log min(m,n))</td><td>O(1)</td><td><code>while n≠0: (m,n)←(n, m mod n)</code></td></tr>
            <tr><td>霍纳法则 / 左右二进制幂</td><td>变治法</td><td>Θ(n) / Θ(log n)</td><td>Θ(1)</td><td>霍纳缺项补0；左幂平方答案，右幂平方底数</td></tr>
            <tr><td>冒泡 / 直接插入 / 选择排序</td><td>蛮力 / 减治</td><td>平均/最坏 Θ(n²)</td><td>Θ(1) 在位</td><td>冒泡、插入稳定；选择趟数恒为 n−1</td></tr>
            <tr><td>分布计数 / 比较计数排序</td><td>时空权衡</td><td>Θ(n+k) / Θ(n²)</td><td>Θ(n+k) / Θ(n)</td><td>分布计数用前缀和倒序写 S，稳定</td></tr>
            <tr><td>折半查找 (BinarySearch)</td><td>分治 / 减治</td><td>Θ(log n)</td><td>迭代 Θ(1)</td><td>仅顺序有序表；闭区间 l≤r</td></tr>
            <tr><td>归并排序 (MergeSort)</td><td>分治法</td><td>恒 Θ(n log n)</td><td>Θ(n)</td><td>稳定；合并两长 n 序列最坏比 2n−1 次</td></tr>
            <tr><td>快速排序 (QuickSort)</td><td>分治法</td><td>均 Θ(n log n) / 坏 Θ(n²)</td><td>O(log n)~O(n)</td><td>不稳定；先 Partition 再递归</td></tr>
            <tr><td>Strassen 矩阵乘 / 大整数乘</td><td>分治法</td><td>Θ(n<sup>2.81</sup>) / Θ(n<sup>1.59</sup>)</td><td>O(n²) / O(n)</td><td>Strassen: 7乘18加；Karatsuba: 3次乘法</td></tr>
            <tr><td>Horspool 字符串匹配</td><td>时空权衡</td><td>平均 Θ(n) / 坏 O(nm)</td><td>O(|Σ|)</td><td>从右比，失配查窗口最右 T[i]</td></tr>
            <tr><td>0-1 背包 (DP / 记忆化)</td><td>动态规划</td><td>O(nC) / O(min{nC, 2ⁿ})</td><td>O(nC)→O(C)</td><td>不可拆；不用排序；不能用贪心</td></tr>
            <tr><td>LCS 最长公共子序列</td><td>动态规划</td><td>Θ(mn)</td><td>Θ(mn)</td><td>相等左上+1，不等取上左最大</td></tr>
            <tr><td>矩阵连乘 / 最大子段和</td><td>动态规划</td><td>Θ(n³) / Θ(n)</td><td>Θ(n²) / Θ(1)</td><td>区间 DP 枚举断点 k / <code>max(x, end+x)</code></td></tr>
            <tr><td>Warshall / Floyd</td><td>动态规划</td><td>Θ(n³)</td><td>Θ(n²)</td><td>中转点 k 放最外层！OR/AND vs min/+</td></tr>
            <tr><td>活动安排 / 可拆分背包 / 最优装载</td><td>贪心法</td><td>O(n log n)</td><td>O(1)~O(n)</td><td>早结束 / 性价比降序 / 轻者优先</td></tr>
            <tr><td>哈夫曼编码 (Huffman)</td><td>贪心法</td><td>O(n log n)</td><td>O(n)</td><td>最小堆合并两最小权；WPL=合并值之和</td></tr>
            <tr><td>Prim / Kruskal / Dijkstra</td><td>贪心法</td><td>O(n²) / O(m log m) / O(n²)</td><td>O(n)</td><td>Prim 更新边权，Dijkstra 更新累计路长(非负权)</td></tr>
            <tr><td>回溯法 (子集树 / 排列树)</td><td>回溯法 (DFS)</td><td>最坏 O(2ⁿ) / O(n!)</td><td>O(h(n))</td><td>N皇后、两船装载、0-1背包、图着色、TSP</td></tr>
            <tr><td>分支限界法 (FIFO / 优先堆)</td><td>分支限界 (BFS)</td><td>最坏指数级</td><td>指数级</td><td>一次生全部儿子；每活结点最多扩展一次</td></tr>
          </tbody>
        </table>
      </div>
    </div>`
  }
];
