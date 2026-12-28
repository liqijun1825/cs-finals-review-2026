// ============================================================
// data-chapters.js — 计算机图形学全 11 讲 PPT 零基础精讲 + SVG 图解 + 考场大坑 + 冲刺计划
// 严格依据彭昌猛老师 11 份课件（03_实体造型 ~ 13_区域填充字符走样）
// ============================================================

const EXAM_TRAPS = [
  {
    title: "坑 1：列向量左乘 vs 投影章节行向量右乘",
    desc: "PPT 05/06（几何变换）与 08（观察变换）全用<strong>列向量左乘</strong> <code>P' = Tₙ…T₂T₁·P</code>（先做的矩阵放右边）；但 PPT 09（投影变换）采用经典教材写法，用<strong>行向量右乘</strong> <code>[x,y,z,1]·Mₚ</code>（<code>−1/d</code> 在第3行第4列）。转列向量只需矩阵转置，公式结果完全一样！"
  },
  {
    title: "坑 2：三维观察 ≠ 观察变换；几何变换 ≠ 坐标系变换",
    desc: "<b>三维观察 = 模型变换 + 观察变换 + 投影变换 + 视口变换</b>。几何变换是“坐标系不动、点动”，借助标准轴变换后必须<strong>逆变换回去</strong>；坐标系变换是“点不动、系动”，<strong>不需要反变换</strong>且矩阵参数取反。"
  },
  {
    title: "坑 3：Cohen-Sutherland 4位编码顺序必须按 PPT 来",
    desc: "彭老师 PPT 10 明确规定编码 <code>D₃D₂D₁D₀ = 上 下 右 左</code>：<code>D₀(x&lt;xₗ)</code>、<code>D₁(x&gt;xᵣ)</code>、<code>D₂(y&lt;y_b)</code>、<code>D₃(y&gt;yₜ)</code>；求交顺序为<strong>左 → 右 → 上 → 下</strong>。切忌和别的书“左右下上”搞反！"
  },
  {
    title: "坑 4：3D 绕 Y 轴旋转矩阵的正负号和 X/Z 轴相反",
    desc: "右手系下绕 Z 轴（X→Y）、绕 X 轴（Y→Z）都是 <code>[cosθ, −sinθ; sinθ, cosθ]</code>；但绕 Y 轴是从 <strong>Z 轴转到 X 轴</strong>，因此 <code>+sinθ</code> 在第 1 行第 3 列，<code>−sinθ</code> 在第 3 行第 1 列！"
  },
  {
    title: "坑 5：透视投影 ≠ 透视变换（伪深度与灭点坐标）",
    desc: "<b>透视变换</b>保留第三分量<strong>伪深度</strong> <code>z' = zd/(d−z)</code> 用于消隐；<b>透视投影</b>令 <code>z'=0</code>（即<code>透视投影 = 透视变换 + 正投影</code>）。垂直画面直线在透视变换下汇于灭点 <code>(0,0,−d)</code>，在透视投影下汇于视心 <code>(0,0,0)</code>！"
  },
  {
    title: "坑 6：扫描线极值点计交数 & S-H 裁凹多边形缺陷",
    desc: "扫描线穿过顶点时，相邻两边在同侧（极值点）计 <strong>2 个（或 0 个）</strong>交点，在两侧（非极值点）计 <strong>1 个</strong>交点。Sutherland-Hodgman 逐边裁剪只对凸多边形完全正确，裁<strong>凹多边形</strong>会出现多余边界线，需改用 Weiler-Atherton！"
  }
];

const STUDY_PLANS = {
  plan5: [
    {
      day: "Day 1（造型与曲线 · 拿稳概念与 Bezier 分）",
      goal: "吃透 PPT 03–04",
      tasks: [
        { id: "p5_1", text: "精读第 1 章《实体造型》：B-Rep三表、CSG树、八叉树F/E/P与欧拉公式", view: "chapters", param: 0 },
        { id: "p5_2", text: "精读第 2 章《曲线曲面》：C/G连续性、Hermite/Bezier/B样条矩阵与性质", view: "chapters", param: 1 },
        { id: "p5_3", text: "在「Bezier & 欧拉实验室」拖动 t=0.5 看 de Casteljau 递推并测 3 个多面体", view: "lab", param: "bezier" },
        { id: "p5_4", text: "刷完第 1–2 章对应客观题 + 翻牌记忆卡 #1–#6", view: "flash" }
      ]
    },
    {
      day: "Day 2（几何变换核心大题 · 稳拿矩阵满分）",
      goal: "吃透 PPT 05–06",
      tasks: [
        { id: "p5_5", text: "精读第 3 章《2D/3D几何变换》：背熟列向量左乘矩阵与绕 Y 轴特殊符号", view: "chapters", param: 2 },
        { id: "p5_6", text: "在「2D 复合变换实验室」演练绕任意定点旋转与 PPT 沿 (0,0)→(1,1) 拉伸原例", view: "lab", param: "matrix" },
        { id: "p5_7", text: "动手推演大题 #4–#6（绕定点旋转、对角线拉伸、先转后移 vs 先移后转）", view: "practice" }
      ]
    },
    {
      day: "Day 3（三维观察、投影与裁剪 · 突破难点）",
      goal: "吃透 PPT 07–10",
      tasks: [
        { id: "p5_8", text: "精读第 4 章《三维观察与投影》：分清三维观察流水线、观察变换四步矩阵与透视变换伪深度", view: "chapters", param: 3 },
        { id: "p5_9", text: "精读第 5 章《图形裁剪》：熟记 D₃D₂D₁D₀ 编码、Liang-Barsky 的 Q/D 符号表、S-H 四情形", view: "chapters", param: 4 },
        { id: "p5_10", text: "在「编码裁剪实验室」测试全部 5 套预设（简取/同侧简弃/双端穿窗）", view: "lab", param: "clip" },
        { id: "p5_11", text: "演练大题 #7–#12（视口、透视、编码裁剪、Liang-Barsky、S-H 顶点序列）", view: "practice" }
      ]
    },
    {
      day: "Day 4（光栅化画线画圆 + 扫描线AET + 反走样）",
      goal: "吃透 PPT 11–13",
      tasks: [
        { id: "p5_12", text: "精读第 6 章《基本图元光栅化》：DDA / 中点画线 / Bresenham / 中点画圆递推公式", view: "chapters", param: 5 },
        { id: "p5_13", text: "精读第 7 章《多边形光栅化、区域填充与反走样》：ET/AEL 填表、扫描线种子填充与反走样", view: "chapters", param: 6 },
        { id: "p5_14", text: "在「光栅化实验室」手算一遍 (0,0)→(6,4) 和 R=8 画圆，再核对像素表", view: "lab", param: "raster" },
        { id: "p5_15", text: "手推大题 #13–#16（Bresenham、中点画圆、PPT 原例 7 顶点多边形 ET/AEL）", view: "practice" }
      ]
    },
    {
      day: "Day 5（考前全真模考 + 错题与翻牌卡清零）",
      goal: "实战拉满 · 稳冲 90+",
      tasks: [
        { id: "p5_16", text: "完整做一遍 75 道高频客观题，把本轮错题筛选出来全部清零", view: "practice" },
        { id: "p5_17", text: "快速过一遍 24 张翻牌记忆卡，确保每张橙色关键词脱口而出", view: "flash" },
        { id: "p5_18", text: "掐表 120 分钟完成《全真闭卷模拟卷》，核对大题踩分点（备考完胜！）", view: "mock" }
      ]
    }
  ],
  plan2: [
    {
      day: "考前第 1 天（1月6日 · 猛攻四大必考计算套路）",
      goal: "先拿下 65 分稳过线",
      tasks: [
        { id: "p2_1", text: "通读主页「6 个考场大坑」，速览第 3、4、5 章核心公式框", view: "chapters", param: 2 },
        { id: "p2_2", text: "用「2D矩阵」「编码裁剪」「光栅化」三大实验室各跑通 2 道经典题", view: "lab", param: "raster" },
        { id: "p2_3", text: "重点看大题 #4(绕点转)、#9(透视投影)、#10(编码裁剪)、#14(Bresenham)、#15(中点圆)、#16(ET/AEL)", view: "practice" }
      ]
    },
    {
      day: "考前第 2 天（1月7日 · 客观题 + 概念卡 + 模考押题）",
      goal: "补齐概念简答 · 稳 80+",
      tasks: [
        { id: "p2_4", text: "速览第 1、2、7 章：欧拉公式、Bezier/B样条性质对比、种子填充、点阵/矢量字与反走样", view: "chapters", param: 0 },
        { id: "p2_5", text: "背完 24 张翻牌记忆卡的橙色关键词骨架", view: "flash" },
        { id: "p2_6", text: "刷 75 道客观题 + 浏览 120 分钟模拟卷压轴计算题标准答案", view: "mock" }
      ]
    }
  ]
};

// ============================================================
// 7 大零基础白话章节（全覆盖 03 ~ 13 全部 11 份 PPT）
// ============================================================
const CHAPTERS = [
  // -------------------- CH 1 (PPT 03) --------------------
  {
    id: "ch1",
    short: "第1章 实体造型 (03)",
    title: "第 1 章（PPT 03）：三维实体造型 — 计算机怎么把 3D 物体存进内存？",
    keywords: "实体造型 渲染管线 应用程序 几何处理 光栅化 线框 表面 实体 边界表示 B-Rep 多边形网格 几何信息 拓扑信息 9种拓扑关系 直接表示 顶点表 边表指针 翼边 半边 右手法则 欧拉公式 广义欧拉 CSG 构造表示 半空间 二叉树 推移 扫描 Sweep 空间细分 空间位置枚举 八叉树 F E P 单元细分 体路线 面路线",
    body: `
    <div class="card">
      <div class="card-title">1.1 先看全局：图形渲染流水线三大阶段（PPT 03 P2 &amp; PPT 11 P4）</div>
      <div class="analogy-box"><strong>🎬 零基础大白话比喻：</strong>拍一部 3D 动画片就像开餐馆：<b>① 应用程序阶段</b>是“进货备菜”（CPU 准备好三维模型的点、线、面、纹理数据）；<b>② 几何处理阶段</b>是“摆盘构图”（GPU 把三维顶点做旋转/平移/观察/投影/裁剪，变成二维坐标）；<b>③ 光栅化阶段</b>是“上色装盘”（算出每个三角形究竟盖住了屏幕上哪几个像素格子）。</div>
      <table class="nice-table">
        <tr><th>阶段</th><th>核心任务</th><th>常见内容</th></tr>
        <tr><td><b>应用程序阶段</b></td><td>建模与数据准备，以图元形式交给图形硬件</td><td>三维模型点/线/多边形、纹理图像、碰撞检测</td></tr>
        <tr><td><b>几何处理阶段（渲染）</b></td><td>以<b>每个顶点</b>为基础，三维坐标 → 二维坐标</td><td>模型变换、观察变换、投影变换、裁剪、顶点着色</td></tr>
        <tr><td><b>光栅化阶段（渲染）</b></td><td>已知顶点，确定每个图元由<b>哪些像素</b>组成</td><td>直线/圆/多边形扫描转换、区域填充、反走样</td></tr>
      </table>
    </div>

    <div class="card">
      <div class="card-title">1.2 三维建模演进与三大造型路线（PPT 03 P4–P36）</div>
      <p>计算机内部表示 3D 物体经历了三个时代：<b>线框模型</b>（只有顶点和棱边，没有面、分不清内外、拓扑关系不明，容易产生多义性） → <b>表面模型</b>（自由曲线曲面 / 多边形网格，有面但可能不封闭、分不清内外体积） → <b>实体模型</b>（最完善，封闭有界，明确区分内部、外部和表面，可算体积/重心）。</p>

      <div class="svg-box">
        <svg viewBox="0 0 820 225" width="820" height="225" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="#db2777"/>
            </marker>
          </defs>
          <!-- Box 1: B-Rep -->
          <rect x="10" y="14" width="250" height="196" rx="12" fill="#fdf2f8" stroke="#db2777" stroke-width="2"/>
          <text x="135" y="38" text-anchor="middle" font-weight="800" font-size="14" fill="#be185d">① 边界表示 B-Rep（面路线）</text>
          <rect x="75" y="50" width="120" height="24" rx="6" fill="#db2777"/><text x="135" y="67" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">体 (Solid)</text>
          <line x1="135" y1="74" x2="135" y2="87" stroke="#db2777" stroke-width="1.8" marker-end="url(#arr1)"/>
          <rect x="75" y="88" width="120" height="24" rx="6" fill="#ec4899"/><text x="135" y="105" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">面 (Face)</text>
          <line x1="135" y1="112" x2="135" y2="125" stroke="#db2777" stroke-width="1.8" marker-end="url(#arr1)"/>
          <rect x="75" y="126" width="120" height="24" rx="6" fill="#f472b6"/><text x="135" y="143" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">环 (Loop: 有向边边界)</text>
          <line x1="135" y1="150" x2="135" y2="163" stroke="#db2777" stroke-width="1.8" marker-end="url(#arr1)"/>
          <rect x="35" y="164" width="90" height="24" rx="6" fill="#fff" stroke="#db2777"/><text x="80" y="180" text-anchor="middle" fill="#be185d" font-size="12" font-weight="700">边 (Edge)</text>
          <rect x="145" y="164" width="90" height="24" rx="6" fill="#fff" stroke="#db2777"/><text x="190" y="180" text-anchor="middle" fill="#be185d" font-size="12" font-weight="700">点 (Vertex)</text>
          <text x="135" y="203" text-anchor="middle" font-size="11" fill="#645c73">几何(位置大小) + 拓扑(连接关系)</text>

          <!-- Box 2: CSG -->
          <rect x="285" y="14" width="250" height="196" rx="12" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
          <text x="410" y="38" text-anchor="middle" font-weight="800" font-size="14" fill="#6d28d9">② 构造表示 CSG（体路线）</text>
          <circle cx="410" cy="70" r="18" fill="#7c3aed"/><text x="410" y="75" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">−</text>
          <line x1="396" y1="84" x2="355" y2="115" stroke="#7c3aed" stroke-width="2"/>
          <line x1="424" y1="84" x2="465" y2="115" stroke="#7c3aed" stroke-width="2"/>
          <circle cx="350" cy="126" r="16" fill="#8b5cf6"/><text x="350" y="131" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">∪</text>
          <rect x="435" y="112" width="66" height="28" rx="6" fill="#fff" stroke="#7c3aed"/><text x="468" y="130" text-anchor="middle" font-size="11.5" fill="#5b21b6" font-weight="700">圆柱体素</text>
          <line x1="340" y1="140" x2="318" y2="165" stroke="#7c3aed" stroke-width="1.8"/>
          <line x1="360" y1="140" x2="385" y2="165" stroke="#7c3aed" stroke-width="1.8"/>
          <rect x="294" y="165" width="54" height="24" rx="5" fill="#fff" stroke="#7c3aed"/><text x="321" y="181" text-anchor="middle" font-size="11" fill="#5b21b6">立方体</text>
          <rect x="360" y="165" width="54" height="24" rx="5" fill="#fff" stroke="#7c3aed"/><text x="387" y="181" text-anchor="middle" font-size="11" fill="#5b21b6">球/平移</text>
          <text x="410" y="203" text-anchor="middle" font-size="11" fill="#645c73">有序二叉树：叶=体素/变换，非叶=并交差</text>

          <!-- Box 3: Octree -->
          <rect x="560" y="14" width="250" height="196" rx="12" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
          <text x="685" y="38" text-anchor="middle" font-weight="800" font-size="14" fill="#15803d">③ 空间细分 · 八叉树表示</text>
          <rect x="650" y="52" width="70" height="24" rx="6" fill="#f59e0b"/><text x="685" y="68" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">根 P (部分)</text>
          <line x1="665" y1="76" x2="600" y2="108" stroke="#16a34a" stroke-width="1.6"/>
          <line x1="680" y1="76" x2="655" y2="108" stroke="#16a34a" stroke-width="1.6"/>
          <line x1="695" y1="76" x2="715" y2="108" stroke="#16a34a" stroke-width="1.6"/>
          <line x1="708" y1="76" x2="770" y2="108" stroke="#16a34a" stroke-width="1.6"/>
          <circle cx="600" cy="120" r="14" fill="#16a34a"/><text x="600" y="125" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">F 满</text>
          <circle cx="655" cy="120" r="14" fill="#fff" stroke="#16a34a" stroke-width="2"/><text x="655" y="125" text-anchor="middle" fill="#15803d" font-size="11" font-weight="800">E 空</text>
          <circle cx="715" cy="120" r="14" fill="#f59e0b"/><text x="715" y="125" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">P 拆8</text>
          <text x="772" y="124" text-anchor="middle" font-size="12" fill="#15803d" font-weight="700">…共8叉</text>
          <line x1="707" y1="134" x2="688" y2="162" stroke="#f59e0b" stroke-width="1.5"/>
          <line x1="715" y1="134" x2="715" y2="162" stroke="#f59e0b" stroke-width="1.5"/>
          <line x1="723" y1="134" x2="742" y2="162" stroke="#f59e0b" stroke-width="1.5"/>
          <rect x="676" y="162" width="22" height="18" rx="4" fill="#16a34a"/><text x="687" y="175" text-anchor="middle" fill="#fff" font-size="10">F</text>
          <rect x="704" y="162" width="22" height="18" rx="4" fill="#fff" stroke="#16a34a"/><text x="715" y="175" text-anchor="middle" fill="#15803d" font-size="10">E</text>
          <rect x="732" y="162" width="22" height="18" rx="4" fill="#f59e0b"/><text x="743" y="175" text-anchor="middle" fill="#fff" font-size="10">P</text>
          <text x="685" y="203" text-anchor="middle" font-size="11" fill="#645c73">自适应分割：不同大小立方体粘合</text>
        </svg>
      </div>
    </div>

    <div class="card">
      <div class="card-title">1.3 边界表示法（B-Rep）与多边形网格数据结构（高频考点！）</div>
      <p><b>核心思想：几何与拓扑分离</b>——<b>几何信息</b>是顶点在欧氏空间的位置与大小 <code>(x, y, z)</code>；<b>拓扑信息</b>是体、面、环、边、点的数目及连接关系。改变顶点坐标（几何）时，连接关系（拓扑）可以保持不变！</p>
      <ul>
        <li><b>多边形网格四大性质（PPT P11）</b>：<b>实体性</b>（封闭有界区域）、<b>连通性</b>（任意两顶点间有边路径）、<b>简单性</b>（是实体且没有洞）、<b>平面性</b>（所有面都是平面多边形——三角网格一定满足平面性，极其好用）。</li>
        <li><b>平面立体的 9 种拓扑关系（PPT P14）</b>：点/边/面两两组合共 3×3=9 种相邻/包含关系；<b>至少需要其中 2 种关系的组合</b>才能完整构建一个平面物体（种类越少存储越省，但重建查询越慢）。</li>
        <li><b>多边形内外表面与右手法则（PPT P22–23）</b>：顶点顺序 <code>{0,1,2}</code> 与 <code>{1,2,0}</code> 等价，与 <code>{2,1,0}</code> 相反！用<b>右手法则</b>（右手四指顺顶点顺序卷曲，大拇指指向法向，指向立方体外侧）区分多边形内外表面。</li>
      </ul>
      <table class="nice-table">
        <tr><th>B-Rep 数据结构</th><th>存什么表（以两三角形 f₁, f₂ 共边 e₄ 为例）</th><th>优缺点（PPT P16–19 原问！）</th></tr>
        <tr><td><b>1. 直接表示</b></td><td><code>F₁ = {(x₁,y₁,z₁),(x₂,y₂,z₂),(x₄,y₄,z₄)}</code>，直接按面存坐标</td><td>简单，但<b>共享顶点坐标重复存储，公共边重复绘制</b>，修改顶点易不一致</td></tr>
        <tr><td><b>2. 顶点表指针表示</b></td><td>顶点表 <code>V={V₁..V₄}</code> + 面表 <code>F₁={1,2,4}, F₂={4,2,3}</code></td><td>避免顶点坐标重复存储；但若只画多边形的边，<b>公共边仍会被画两次</b>！</td></tr>
        <tr><td><b>3. 边表指针表示</b></td><td>面表(含边号) + 边表 <code>E₄={V₄,V₂,F₁,F₂}</code> + 顶点表（单面边界缺省面写 <code>λ</code>）</td><td>解决公共边重复绘制，一条边最多被两个面共用，可查边—面邻接</td></tr>
        <tr><td><b>4. 翼边 / 半边表示</b></td><td>记录边的左右邻面与顺逆时针相邻边指针</td><td>拓扑查询极高效（CAD 与现代网格处理引擎标配）</td></tr>
      </table>

      <div class="formula-box">
        <b>⭐ 必背校验公式：三维多面体欧拉公式（Euler's Formula）</b><br/>
        • <b>简单多面体（无贯穿孔、无面内环、单连通封闭实体）</b>：<code>V − E + F = 2</code>（如立方体 <code>8 − 12 + 6 = 2</code>，正四面体 <code>4 − 6 + 4 = 2</code>）。<br/>
        • <b>广义欧拉-庞加莱公式（含孔洞与多壳体）</b>：<code>V − E + F − H = 2(C − G)</code><br/>
        其中：<code>V</code> 顶点数，<code>E</code> 棱边数，<code>F</code> 面数，<code>H</code> 面上内环（不贯穿凹槽/内孔边界环）总数，<code>C</code> 独立体/壳数，<code>G</code> 贯穿整个实体的通孔数（亏格 Genus，如带 1 个方通孔的方框 <code>G=1</code>）。<br/>
        <span class="muted">👉 提示：可以在「实验室 4B」里输入任意 V, E, F, H, C, G 实时校验！</span>
      </div>
    </div>

    <div class="card">
      <div class="card-title">1.4 构造表示（CSG / 推移）与空间细分表示全对比（PPT P25–42）</div>
      <table class="nice-table">
        <tr><th>表示方法</th><th>核心原理</th><th>优点</th><th>缺点（考试简答高频！）</th></tr>
        <tr><td><b>构造表示 CSG</b></td><td>基本体素（立方体/圆柱/圆锥/<b>半空间</b>）经几何变换与<b>正则并、交、差</b>运算构成<b>有序二叉树</b>（叶=体素/变换，非叶=运算，根=结果）</td><td>数据结构简单、易管理、形状易修改控制</td><td>受体素和操作种类限制；<b>点边面边界隐含表示，绘制显示慢</b>；破坏显式拓扑；<b>表示不唯一</b></td></tr>
        <tr><td><b>推移 / 扫描 Sweep</b></td><td>物体沿轨迹推移：<b>平移 Sweep</b>、<b>旋转 Sweep</b>、<b>广义 Sweep</b>（过程可变形）</td><td>容易构建，适合作为图形输入手段</td><td>绘制需前处理（不能直接得边界）；覆盖形体域有限</td></tr>
        <tr><td><b>空间位置枚举</b></td><td>像《我的世界》：均匀分割为相同小立方体，三维数组 <code>C[I][J][K] ∈ {0,1}</code></td><td>最直观，易做集合运算</td><td><b>存储空间巨大</b>，无边界信息，精度受限于网格</td></tr>
        <tr><td><b>八叉树 Octree</b></td><td><b>自适应分割</b>：外接立方体 8 等分；全满标 <b>F(Full)</b>、全空标 <b>E(Empty)</b> 停止；部分占标 <b>P(Partial)</b> 继续 8 等分</td><td>比均匀枚举省空间；易做交并差；<b>简化消隐</b>（空间天然有序）</td><td>仍占较大存储；无显式边界信息，不适于直接图形显示</td></tr>
        <tr><td><b>单元细分表示</b></td><td>把单一体素改进为<b>多种体素</b>粘合</td><td>比纯立方体更灵活</td><td>边界提取与显示不便</td></tr>
      </table>
      <div class="tip-box"><b>🎯 建模两条路线互补（PPT P38–42）：</b><b>基于体的方法</b>（CSG/实体造型，CAD 常用，类似切、钻加工，能算体积/重心，但难以精确控制自由曲面外观）与<b>基于面的方法</b>（曲线曲面/B-Rep，可直接操纵表面外形，但光有表面算不出体积/重心）<b>相互支持、相互补充</b>！</div>
    </div>
    `
  },

  // -------------------- CH 2 (PPT 04) --------------------
  {
    id: "ch2",
    short: "第2章 曲线曲面 (04)",
    title: "第 2 章（PPT 04）：自由曲线曲面 — Hermite、Bezier 与 B 样条全解",
    keywords: "曲线曲面 多边形网格缺陷 参数表示 插值 逼近 参数连续 C0 C1 C2 几何连续 G0 G1 G2 三次曲线 Hermite 基函数 调和函数 Bezier 贝塞尔 Bernstein de Casteljau 递推 凸包性 变差缩减 几何不变性 控制多边形 切矢 B样条 局部修改 拼接 双线性曲面 Bezier曲面 B样条曲面",
    body: `
    <div class="card">
      <div class="card-title">2.1 为什么用参数曲线曲面？插值 vs 逼近 &amp; 连续性 C vs G</div>
      <p><b>多边形网格的缺陷（PPT 04 P2）</b>：变形困难、基本单元是平面多边形、固定分辨率、难以精确描述光滑曲面。改用<b>参数曲线曲面</b>（如 16 个控制点即可精确表示一张双三次曲面，远胜 1000 个三角形）具有<b>表示简洁、表示精确、变形控制性好</b>三大优势。</p>
      <ul>
        <li><b>拟合分类（P6）</b>：<b>插值</b>（曲线<b>严格通过</b>所有特征点，如线性插值、抛物线插值、Hermite 端点插值）；<b>逼近</b>（曲线<b>不通过或仅部分通过</b>特征点，整体贴近控制多边形，如 Bezier 中间点、B 样条）。</li>
        <li><b>为什么最常用三次参数曲线？（P16 必考简答！）</b>：一次太直；二次多项式只有一个灵活点（极大/极小值点）不够灵活且无法画空间非平面拐点；高于三次的多项式虽然更灵活，但计算复杂且<b>缺少稳定性</b>（易剧烈震荡）。<b>三次曲线是“灵活、简单、稳定”的黄金平衡！</b></li>
      </ul>
      <table class="nice-table">
        <tr><th>连续性级别</th><th>参数连续性 Cⁿ（要求导数向量<strong>大小+方向</strong>全相等）</th><th>几何连续性 Gⁿ（只看<strong>几何形状</strong>光滑，放宽比例系数）</th></tr>
        <tr><td><b>0 阶（位置连续）</b></td><td><code>C⁰</code>：两段曲线在连接点位置重合 <code>P₁(1) = P₂(0)</code></td><td><code>G⁰</code>：与 <code>C⁰</code> 完全等价（首尾相接）</td></tr>
        <tr><td><b>1 阶（切线连续）</b></td><td><code>C¹</code>：<code>P₁'(1) = P₂'(0)</code>（切向量方向与模长都相等）</td><td><code>G¹</code>：<code>P₁'(1) = k·P₂'(0) (k&gt;0)</code>（切线方向相同即可，模长可成正比）</td></tr>
        <tr><td><b>2 阶（曲率连续）</b></td><td><code>C²</code>：一阶、二阶导数向量全相等 <code>P₁''(1) = P₂''(0)</code></td><td><code>G²</code>：切线方向相同且曲率相同（<code>Cⁿ</code> 必推 <code>Gⁿ</code>，反之不一定）</td></tr>
      </table>
    </div>

    <div class="card">
      <div class="card-title">2.2 三大核心三次参数曲线对比与原版矩阵（PPT 04 P18–39）</div>
      <div class="analogy-box"><strong>🎨 零基础秒懂三兄弟区别：</strong><br/>
        • <b>Hermite 曲线</b>：给“起点、终点 + 两端的出发/到达速度（切向量）”。缺点：<b>实际画图时人很难直接输切向量斜率</b>！<br/>
        • <b>Bezier 曲线</b>：法国工程师贝塞尔的绝招——改用<b>4 个几何控制点 P₀,P₁,P₂,P₃</b>！首尾自动经过 <code>P₀, P₃</code>，用 <code>P₀P₁</code> 和 <code>P₂P₃</code> 的方向代替切向量，拖动控制点所见即所得！<br/>
        • <b>B 样条曲线</b>：升级版 Bezier！弥补了 Bezier 两大痛点：① <b>牵一发动全身</b>（无法局部修改）→ B 样条改一点只影响局部；② <b>曲线次数与顶点数严格绑定（n+1 点必为 n 次）</b>→ B 样条阶次与顶点数解耦！
      </div>

      <div class="formula-box">
        <b>① 三次 Hermite 曲线（PPT P20–21）：</b> <code>P(t) = [t³, t², t, 1] · Mₕ · [P₁, P₂, V₁, V₂]ᵀ</code>，<code>t ∈ [0, 1]</code><br/>
        <span class="mat-inline"><table><tr><td>2</td><td>−2</td><td>1</td><td>1</td></tr><tr><td>−3</td><td>3</td><td>−2</td><td>−1</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td></tr></table></span>
        展开为调和基函数：<code>H₀(t) = 2t³−3t²+1</code>，<code>H₁(t) = −2t³+3t²</code>，<code>H₂(t) = t³−2t²+t</code>，<code>H₃(t) = t³−t²</code>。
      </div>

      <div class="formula-box">
        <b>② n 次与三次 Bezier 曲线（PPT P25–29 必背！）：</b><br/>
        • 一般 n 次表达式：<code>P(t) = ∑ᵢ₌₀ⁿ Pᵢ · Bᵢ,ₙ(t)</code>，其中 Bernstein 基函数 <code>Bᵢ,ₙ(t) = Cₙⁱ · tⁱ · (1 − t)ⁿ⁻ⁱ</code>（<code>t ∈ [0, 1]</code>）。<br/>
        • 三次展开：<code>P(t) = (1−t)³P₀ + 3t(1−t)²P₁ + 3t²(1−t)P₂ + t³P₃ = [t³, t², t, 1] · M_be · [P₀, P₁, P₂, P₃]ᵀ</code><br/>
        <span class="mat-inline"><table><tr><td>−1</td><td>3</td><td>−3</td><td>1</td></tr><tr><td>3</td><td>−6</td><td>3</td><td>0</td></tr><tr><td>−3</td><td>3</td><td>0</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>0</td></tr></table></span>
        <b>与 Hermite 的切矢关系（PPT P29）：</b><code>P(0)=P₀</code>，<code>P(1)=P₃</code>，<code>P'(0) = 3(P₁ − P₀)</code>（沿 P₀P₁ 方向），<code>P'(1) = 3(P₃ − P₂)</code>（沿 P₂P₃ 方向）！
      </div>

      <div class="formula-box">
        <b>③ 三次均匀 B 样条曲线（PPT P36–39）：</b><br/>
        <code>P(t) = (1/6) · [t³, t², t, 1] · M_bs · [P₀, P₁, P₂, P₃]ᵀ</code>，<code>t ∈ [0, 1]</code><br/>
        <span class="mat-inline"><table><tr><td>−1</td><td>3</td><td>−3</td><td>1</td></tr><tr><td>3</td><td>−6</td><td>3</td><td>0</td></tr><tr><td>−3</td><td>0</td><td>3</td><td>0</td></tr><tr><td>1</td><td>4</td><td>1</td><td>0</td></tr></table></span>
        四个基函数：<code>B₀,₃=(−t³+3t²−3t+1)/6</code>、<code>B₁,₃=(3t³−6t²+4)/6</code>、<code>B₂,₃=(−3t³+3t²+3t+1)/6</code>、<code>B₃,₃=t³/6</code>。<br/>
        <b>拼接特性（P39）</b>：<code>Pᵢ, Pᵢ₊₁, Pᵢ₊₂, Pᵢ₊₃</code> 生成一段，再加 1 个点 <code>Pᵢ₊₄</code> 用后 4 点生成下一段，天然达到 <b>C² 连续</b>！注意：三次均匀 B 样条一般<b>不经过</b>首尾控制点（如 <code>P(0) = (P₀ + 4P₁ + P₂)/6</code>）！
      </div>
    </div>

    <div class="card">
      <div class="card-title">2.3 de Casteljau 几何递推算法 &amp; Bezier/B 样条核心性质（PPT P30–38）</div>
      <div class="svg-box">
        <svg viewBox="0 0 780 230" width="780" height="230" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="780" height="230" rx="12" fill="#faf5fa"/>
          <!-- Control polygon -->
          <polyline points="60,190 150,40 340,40 430,190" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6,4"/>
          <!-- Level 1 at t=0.5 -->
          <polyline points="105,115 245,40 385,115" fill="none" stroke="#7c3aed" stroke-width="2"/>
          <!-- Level 2 at t=0.5 -->
          <line x1="175" y1="77.5" x2="315" y2="77.5" stroke="#0ea5e9" stroke-width="2.2"/>
          <!-- Actual Cubic Bezier Curve -->
          <path d="M 60,190 C 150,40 340,40 430,190" fill="none" stroke="#db2777" stroke-width="3.5"/>
          <!-- Points -->
          <circle cx="60" cy="190" r="5" fill="#1e293b"/><text x="42" y="210" font-size="12" font-weight="700" fill="#1e293b">P₀</text>
          <circle cx="150" cy="40" r="5" fill="#1e293b"/><text x="138" y="28" font-size="12" font-weight="700" fill="#1e293b">P₁</text>
          <circle cx="340" cy="40" r="5" fill="#1e293b"/><text x="332" y="28" font-size="12" font-weight="700" fill="#1e293b">P₂</text>
          <circle cx="430" cy="190" r="5" fill="#1e293b"/><text x="435" y="210" font-size="12" font-weight="700" fill="#1e293b">P₃</text>

          <circle cx="105" cy="115" r="4.5" fill="#7c3aed"/><text x="68" y="114" font-size="11" font-weight="700" fill="#7c3aed">P₀,₁</text>
          <circle cx="245" cy="40" r="4.5" fill="#7c3aed"/><text x="233" y="28" font-size="11" font-weight="700" fill="#7c3aed">P₁,₁</text>
          <circle cx="385" cy="115" r="4.5" fill="#7c3aed"/><text x="394" y="114" font-size="11" font-weight="700" fill="#7c3aed">P₂,₁</text>

          <circle cx="175" cy="77.5" r="4.5" fill="#0ea5e9"/><text x="148" y="72" font-size="11" font-weight="700" fill="#0ea5e9">P₀,₂</text>
          <circle cx="315" cy="77.5" r="4.5" fill="#0ea5e9"/><text x="320" y="72" font-size="11" font-weight="700" fill="#0ea5e9">P₁,₂</text>

          <circle cx="245" cy="77.5" r="6" fill="#db2777"/><text x="220" y="102" font-size="12.5" font-weight="800" fill="#be185d">P₀,₃ = P(0.5)</text>

          <!-- Formula panel on right -->
          <rect x="475" y="20" width="285" height="190" rx="10" fill="#fff" stroke="#ecdbe8" stroke-width="1.5"/>
          <text x="492" y="46" font-size="13.5" font-weight="800" fill="#be185d">de Casteljau 递推公式（PPT P32）</text>
          <text x="492" y="72" font-size="12.5" font-weight="700" fill="#1e293b">Pᵢ,ₗ(t) = (1−t)·Pᵢ,ₗ₋₁ + t·Pᵢ₊₁,ₗ₋₁</text>
          <text x="492" y="96" font-size="12" fill="#475569">• 每条边按 t : (1−t) 比例取分点</text>
          <text x="492" y="118" font-size="12" fill="#475569">• 步数 l = 1..n，折线每次少一条边</text>
          <text x="492" y="140" font-size="12" fill="#475569">• 最后一步单点 P₀,ₙ 即曲线点 P(t)</text>
          <text x="492" y="164" font-size="12" fill="#0ea5e9" font-weight="700">• 倒数第 2 步向量 (P₁,ₙ₋₁ − P₀,ₙ₋₁)</text>
          <text x="492" y="182" font-size="12" fill="#0ea5e9" font-weight="700">  方向就是曲线在 P(t) 处的切线！</text>
        </svg>
      </div>

      <table class="nice-table">
        <tr><th>重要性质</th><th>Bezier 曲线</th><th>B 样条曲线（三次均匀）</th></tr>
        <tr><td><b>凸包性</b></td><td><b>全局凸包</b>：整条曲线落在全部控制点的凸包内（因 <code>Bᵢ,ₙ(t)≥0</code> 且 <code>∑Bᵢ,ₙ(t)=1</code>）</td><td><b>局部凸包</b>：每一段仅落在相邻 <code>k+1</code> 个控制点的局部凸包内</td></tr>
        <tr><td><b>变差缩减性</b></td><td>任意直线与曲线交点数 ≤ 与控制多边形交点数（不比折线更扭曲）</td><td>同样满足变差缩减性</td></tr>
        <tr><td><b>几何不变性（仿射不变）</b></td><td>先对控制点做仿射变换再画曲线 = 先画曲线再做变换</td><td>同样满足几何不变性</td></tr>
        <tr><td><b>局部修改 &amp; 阶次</b></td><td>❌ <b>缺陷</b>：改 1 个点影响整条曲线；<code>n+1</code> 个点必为 <code>n</code> 次</td><td>✅ <b>优势</b>：移动 1 点只改局部几段；阶次与顶点数无关</td></tr>
      </table>

      <div class="formula-box">
        <b>④ 参数曲面（PPT P41–50）：</b>“点动成线，线动成面”——令曲线的控制点沿另一条参数 <code>v</code> 的曲线运动！<br/>
        • <b>双线性曲面（P43）</b>：插值四个角点 <code>P₀₀, P₀₁, P₁₀, P₁₁</code>。<br/>
        • <b>双三次 Bezier / B 样条曲面（P46–49）</b>：每方向 4 个控制点，共 <b>4×4 = 16 个控制点</b>，统一矩阵形式：<code>P(u, v) = U · M · P · Mᵀ · Vᵀ</code>（其中 <code>U=[u³,u²,u,1]</code>，<code>V=[v³,v²,v,1]</code>，<code>P</code> 为 4×4 控制点网格，<code>M</code> 取 <code>M_be</code> 或 <code>M_bs</code>）。
      </div>
    </div>
    `
  },

  // -------------------- CH 3 (PPT 05–06) --------------------
  {
    id: "ch3",
    short: "第3章 2D/3D几何变换 (05–06)",
    title: "第 3 章（PPT 05–06）：二维与三维几何变换 — 齐次坐标与复合矩阵",
    keywords: "二维几何变换 三维几何变换 齐次坐标 哑坐标 规格化坐标 列向量左乘 平移 旋转 放缩 错切 对称 仿射变换 保线性 保比例 复合变换 绕任意点旋转 绕任意轴旋转 绕x轴 绕y轴 绕z轴 交换律 固定坐标系模式 先执行放右边",
    body: `
    <div class="card">
      <div class="card-title">3.1 齐次坐标：为什么 2D 点非要加个 “1” 变成 3 维？（PPT 05 P15–18）</div>
      <div class="analogy-box"><strong>💡 零基础一秒顿悟：</strong>缩放、旋转都能写成 2×2 矩阵乘法，唯独<b>平移</b> <code>x'=x+tx, y'=y+ty</code> 带着和 <code>x, y</code> 无关的常数项，2×2 矩阵根本装不下！于是数学家“升一维”：给二维点 <code>(x, y)</code> 尾巴补一个哑坐标 <code>h</code> 变成 <code>(hx, hy, h)</code>（取 <code>h=1</code> 叫<b>规格化坐标</b> <code>[x, y, 1]ᵀ</code>）。从此<b>平移、旋转、缩放、错切、对称全部统一成 3×3 矩阵乘法</b>，连续十次变换也能提前乘成一个总矩阵，硬件一次算完！</div>
      <ul>
        <li><b>一对多关系（PPT 05 P16）</b>：普通坐标 <code>×h →</code> 齐次坐标，齐次坐标 <code>÷h →</code> 普通坐标。例如 <code>(2, 3)</code> 对应 <code>(2, 3, 1), (4, 6, 2), (6, 9, 3)…</code>，几何上构成三维空间中过原点的一条直线！</li>
        <li><b>仿射变换本质（PPT 05 P27）</b>：<code>x' = ax + by + m, y' = cx + dy + n</code>，包含平移/旋转/缩放/错切/对称；核心性质：<b>保线性（共线仍共线）</b>、<b>保比例（同一直线上三点距离比不变）</b>。</li>
      </ul>
      <div class="pitfall-box"><strong>🚨 彭老师 PPT 05 &amp; 06 绝对铁律（列向量左乘 + 固定坐标系模式）：</strong><br/>
        点一律写成<b>列向量</b> <code>P = [x, y, 1]ᵀ</code>（3D 为 <code>[x, y, z, 1]ᵀ</code>），变换矩阵<b>左乘</b>点向量：<code>P' = M · P</code>。<br/>
        复合变换：若依次执行 <code>T₁ → T₂ → … → Tₙ</code>，合并矩阵时<b>先执行的放右边，后执行的放左边</b>：<code>P' = Tₙ · … · T₂ · T₁ · P</code>！且<b>矩阵乘法不满足交换律</b>！
      </div>
    </div>

    <div class="card">
      <div class="card-title">3.2 二维五大基本变换矩阵速查表（严格按 PPT 05 P19–26）</div>
      <table class="nice-table">
        <tr><th>基本变换</th><th>坐标方程</th><th>3×3 齐次矩阵（列向量左乘）</th><th>复合规律</th></tr>
        <tr>
          <td><b>平移 T(tₓ, tᵧ)</b></td>
          <td><code>x' = x + tₓ</code><br/><code>y' = y + tᵧ</code></td>
          <td><span class="mat-inline"><table><tr><td>1</td><td>0</td><td>tₓ</td></tr><tr><td>0</td><td>1</td><td>tᵧ</td></tr><tr><td>0</td><td>0</td><td>1</td></tr></table></span></td>
          <td>连续平移是<b>加性</b>的：<br/><code>T(t₂)·T(t₁) = T(t₁+t₂)</code></td>
        </tr>
        <tr>
          <td><b>旋转 R(θ)</b><br/><span class="muted">绕原点逆时针为正</span></td>
          <td><code>x' = xcosθ − ysinθ</code><br/><code>y' = xsinθ + ycosθ</code></td>
          <td><span class="mat-inline"><table><tr><td>cosθ</td><td>−sinθ</td><td>0</td></tr><tr><td>sinθ</td><td>cosθ</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td></tr></table></span></td>
          <td>连续旋转是<b>加性</b>的：<br/><code>R(θ₂)·R(θ₁) = R(θ₁+θ₂)</code></td>
        </tr>
        <tr>
          <td><b>放缩 S(Sₓ, Sᵧ)</b><br/><span class="muted">原点不动</span></td>
          <td><code>x' = x·Sₓ</code><br/><code>y' = y·Sᵧ</code></td>
          <td><span class="mat-inline"><table><tr><td>Sₓ</td><td>0</td><td>0</td></tr><tr><td>0</td><td>Sᵧ</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td></tr></table></span></td>
          <td>连续放缩是<b>乘性</b>的：<br/><code>S(m)·S(t) = S(mₓtₓ, mᵧtᵧ)</code></td>
        </tr>
        <tr>
          <td><b>错切 SHₓ / SHᵧ</b></td>
          <td>X错切：<code>x'=x+ay, y'=y</code><br/>Y错切：<code>x'=x, y'=bx+y</code></td>
          <td>SHₓ:<span class="mat-inline"><table><tr><td>1</td><td>a</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td></tr></table></span> SHᵧ:<span class="mat-inline"><table><tr><td>1</td><td>0</td><td>0</td></tr><tr><td>b</td><td>1</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td></tr></table></span></td>
          <td>产生弹性剪切变形</td>
        </tr>
        <tr>
          <td><b>对称 / 镜像</b></td>
          <td>关于 x 轴：<code>(x, −y)</code><br/>关于 y 轴：<code>(−x, y)</code><br/>关于 y=x：<code>(y, x)</code></td>
          <td>x轴:<code>diag(1,−1,1)</code>；y轴:<code>diag(−1,1,1)</code><br/>y=x:<span class="mat-inline"><table><tr><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td></tr></table></span></td>
          <td>行列式为 −1（改变手性）</td>
        </tr>
      </table>

      <div class="svg-box">
        <svg viewBox="0 0 800 185" width="800" height="185" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="#db2777"/>
            </marker>
          </defs>
          <!-- Step 0 -->
          <rect x="8" y="16" width="166" height="152" rx="10" fill="#fff" stroke="#ecdbe8"/>
          <text x="91" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="#1e293b">原图：绕定点 O'(x_f,y_f)</text>
          <line x1="28" y1="145" x2="155" y2="145" stroke="#94a3b8"/><line x1="38" y1="155" x2="38" y2="52" stroke="#94a3b8"/>
          <circle cx="90" cy="105" r="4" fill="#db2777"/><text x="97" y="114" font-size="11" fill="#be185d" font-weight="700">O'</text>
          <polygon points="90,105 135,105 112,72" fill="#fdf2f8" stroke="#db2777" stroke-width="2"/>
          <text x="91" y="162" text-anchor="middle" font-size="11" fill="#64748b">非标准位置</text>
          <line x1="176" y1="92" x2="205" y2="92" stroke="#db2777" stroke-width="2" marker-end="url(#arr2)"/>
          <!-- Step 1 -->
          <rect x="208" y="16" width="174" height="152" rx="10" fill="#fdf2f8" stroke="#db2777"/>
          <text x="295" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="#be185d">① T(−x_f, −y_f) 移至原点</text>
          <line x1="228" y1="138" x2="365" y2="138" stroke="#94a3b8"/><line x1="248" y1="152" x2="248" y2="52" stroke="#94a3b8"/>
          <circle cx="248" cy="138" r="4" fill="#db2777"/><text x="234" y="152" font-size="11" fill="#be185d" font-weight="700">O</text>
          <polygon points="248,138 293,138 270,105" fill="#fff" stroke="#db2777" stroke-width="2"/>
          <text x="295" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#be185d">先做 → 放最右边！</text>
          <line x1="384" y1="92" x2="413" y2="92" stroke="#db2777" stroke-width="2" marker-end="url(#arr2)"/>
          <!-- Step 2 -->
          <rect x="416" y="16" width="166" height="152" rx="10" fill="#f5f3ff" stroke="#7c3aed"/>
          <text x="499" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="#6d28d9">② R(θ) 绕原点转 θ</text>
          <line x1="436" y1="138" x2="565" y2="138" stroke="#94a3b8"/><line x1="478" y1="152" x2="478" y2="52" stroke="#94a3b8"/>
          <polygon points="478,138 478,93 445,116" fill="#fff" stroke="#7c3aed" stroke-width="2"/>
          <text x="499" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#6d28d9">放中间</text>
          <line x1="584" y1="92" x2="613" y2="92" stroke="#db2777" stroke-width="2" marker-end="url(#arr2)"/>
          <!-- Step 3 -->
          <rect x="616" y="16" width="176" height="152" rx="10" fill="#f0fdf4" stroke="#16a34a"/>
          <text x="704" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">③ T(x_f, y_f) 反平移回去</text>
          <line x1="636" y1="145" x2="775" y2="145" stroke="#94a3b8"/><line x1="646" y1="155" x2="646" y2="52" stroke="#94a3b8"/>
          <circle cx="705" cy="105" r="4" fill="#16a34a"/><text x="711" y="114" font-size="11" fill="#15803d" font-weight="700">O'</text>
          <polygon points="705,105 705,60 672,83" fill="#fff" stroke="#16a34a" stroke-width="2"/>
          <text x="704" y="162" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">后做 → 放最左边！</text>
        </svg>
        <div class="muted" style="margin-top:6px;">合成公式：<code>M = T(x_f, y_f) · R(θ) · T(−x_f, −y_f)</code>（“先标准化 → 做基本变换 → 去标准化”万能三板斧！）</div>
      </div>

      <details class="fold" open>
        <summary>⭐ PPT 05 P34 经典原例：沿 (0,0)→(1,1) 方向将单位正方形拉伸 2 倍</summary>
        <p><b>题目：</b>单位正方形 <code>O(0,0), C(1,0), B(1,1), A(0,1)</code> 沿 45° 方向 <code>(0,0)→(1,1)</code> 拉伸 2 倍，变为 <code>O(0,0), C'(3/2,1/2), B'(2,2), A'(1/2,3/2)</code>，写出变换过程与总矩阵。</p>
        <p><b>三步标准化：</b>① 绕原点顺时针转 45°（即 <code>R(−45°)</code>）使拉伸方向与 X 轴重合；② 沿 X 轴放缩 2 倍 <code>S(2, 1)</code>（注意 PPT P35 提问：第 2 步是<b>放缩/放大</b>，不是错切！）；③ 逆时针反旋转 <code>R(45°)</code>。<br/>
        <b>总矩阵（从右到左）：</b><code>M = R(45°) · S(2, 1) · R(−45°) = [[3/2, 1/2, 0], [1/2, 3/2, 0], [0, 0, 1]]</code>！验算 <code>C(1,0) → (3/2, 1/2)</code>，<code>B(1,1) → (2, 2)</code>，满分吻合！</p>
      </details>
    </div>

    <div class="card">
      <div class="card-title">3.3 三维 4×4 齐次矩阵 &amp; 绕任意轴 AB 旋转（PPT 06 P6–27）</div>
      <div class="formula-box">
        <b>三大主轴旋转矩阵（右手坐标系，大拇指指向轴正方向，四指方向为正角度 θ）：</b><br/><br/>
        <b>绕 Z 轴 T<sub>RZ</sub>：</b><span class="mat-inline"><table><tr><td>cosθ</td><td>−sinθ</td><td>0</td><td>0</td></tr><tr><td>sinθ</td><td>cosθ</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></table></span>
        <b>绕 X 轴 T<sub>RX</sub>：</b><span class="mat-inline"><table><tr><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>cosθ</td><td>−sinθ</td><td>0</td></tr><tr><td>0</td><td>sinθ</td><td>cosθ</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></table></span>
        <b>绕 Y 轴 T<sub>RY</sub>（⚠️ 符号相反！）：</b><span class="mat-inline"><table><tr><td>cosθ</td><td>0</td><td><b>+sinθ</b></td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td><b>−sinθ</b></td><td>0</td><td>cosθ</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></table></span>
      </div>
      <ul>
        <li><b>3D 平移</b>：第 4 列为 <code>[tₓ, tᵧ, t_z, 1]ᵀ</code>；<b>3D 放缩</b>：主对角线 <code>diag(sₓ, sᵧ, s_z, 1)</code>；<b>3D 错切</b>（如沿 X 方向 <code>x' = x + my + nz</code>）：第 1 行为 <code>[1, m, n, 0]</code>（变化量与不变轴正相关）。</li>
        <li><b>绕任意空间轴 AB 旋转 θ 的五步 / 七矩阵（PPT 06 P17–23 必背！）：</b><br/>
          设轴向量 <code>AB = (a, b, c)</code>，起点 <code>A(x₁, y₁, z₁)</code>：<br/>
          (1) 平移 <code>T_tA</code> 使 <code>A</code> 到原点；<br/>
          (2) 绕 X 轴逆时针转 <code>α = arctan(b/c)</code>（<code>T_Rx</code>），使轴落入 XOZ 平面；<br/>
          (3) 绕 Y 轴顺时针转 <code>β = arctan(a / √(b²+c²))</code>（<code>T_Ry</code>），使轴与 Z 轴重合；<br/>
          (4) 绕 Z 轴旋转 <code>θ</code>（<code>T_Rz(θ)</code>）；<br/>
          (5) 依次做逆旋转和逆平移回去！<br/>
          <b>合成总矩阵（先做的放右边）：</b><code>T_RAB = T_tA⁻¹ · T_Rx⁻¹ · T_Ry⁻¹ · T_Rz(θ) · T_Ry · T_Rx · T_tA</code>！
        </li>
        <li><b>顺序不可交换经典对比（PPT 06 P25–27 原例！）</b>：<br/>
          • 先绕 Z 轴转 30°，再沿 X 轴平移 7：<code>M₁ = T(7,0,0) · R_z(30°)</code> → 第 4 列平移量是 <code>[7, 0, 0, 1]ᵀ</code>；<br/>
          • 先沿 X 轴平移 7，再绕 Z 轴转 30°：<code>M₂ = R_z(30°) · T(7,0,0)</code> → 第 4 列平移量变成 <code>[7cos30°, 7sin30°, 0, 1]ᵀ</code>！结果截然不同！
        </li>
      </ul>
    </div>
    `
  },

  // -------------------- CH 4 (PPT 07–09) --------------------
  {
    id: "ch4",
    short: "第4章 观察与投影 (07–09)",
    title: "第 4 章（PPT 07–09）：三维观察流水线、观察变换与投影变换",
    keywords: "三维观察 观察流水线 建模变换 模型变换 世界坐标 观察坐标 观察变换 投影坐标 投影变换 视口变换 屏幕坐标 规范化坐标系 坐标系变换 球坐标 左手系 右手系 UVN 平行投影 正投影 斜投影 三视图 主视图 俯视图 侧视图 焦点透视 散点透视 透视投影 透视变换 伪深度 灭点 主灭点 视心 一点透视 两点透视 三点透视 观察体 glFrustum gluPerspective",
    body: `
    <div class="card">
      <div class="card-title">4.1 用“拍照”秒懂三维观察流水线（PPT 07 P9–41）</div>
      <div class="analogy-box"><strong>📷 彭老师独家拍照类比：</strong>拍一张大合影分 4 步——<b>① 建模/模型变换</b>：安排每个人站到操场上的指定位置（局部→世界坐标系）；<b>② 观察变换</b>：摄影师找好机位和角度举起相机（世界→观察坐标系）；<b>③ 投影变换 + 裁剪</b>：调焦距把三维场景压成胶片上的二维像，并裁掉取景框外的人（观察→投影/规范化坐标系）；<b>④ 视口变换</b>：把胶片冲印放大贴到相框/显示器指定区域（窗口→视区屏幕坐标）。</div>

      <div class="svg-box">
        <svg viewBox="0 0 820 140" width="820" height="140" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" fill="#7c3aed"/>
            </marker>
          </defs>
          <rect x="8" y="34" width="112" height="58" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
          <text x="64" y="59" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5b21b6">局部/建模坐标</text>
          <text x="64" y="78" text-anchor="middle" font-size="10.5" fill="#64748b">单个零件</text>
          <line x1="120" y1="63" x2="162" y2="63" stroke="#7c3aed" stroke-width="2" marker-end="url(#arr3)"/>
          <text x="141" y="53" text-anchor="middle" font-size="10.5" font-weight="700" fill="#db2777">模型变换</text>

          <rect x="166" y="34" width="112" height="58" rx="10" fill="#fdf2f8" stroke="#db2777" stroke-width="2"/>
          <text x="222" y="59" text-anchor="middle" font-size="12.5" font-weight="800" fill="#be185d">世界坐标系</text>
          <text x="222" y="78" text-anchor="middle" font-size="10.5" fill="#64748b">右手系(统一场景)</text>
          <line x1="278" y1="63" x2="322" y2="63" stroke="#7c3aed" stroke-width="2" marker-end="url(#arr3)"/>
          <text x="300" y="53" text-anchor="middle" font-size="10.5" font-weight="700" fill="#db2777">观察变换</text>

          <rect x="326" y="34" width="114" height="58" rx="10" fill="#fdf2f8" stroke="#db2777" stroke-width="2"/>
          <text x="383" y="59" text-anchor="middle" font-size="12.5" font-weight="800" fill="#be185d">观察坐标系</text>
          <text x="383" y="78" text-anchor="middle" font-size="10.5" fill="#64748b">左手系(相机为中心)</text>
          <line x1="440" y1="63" x2="492" y2="63" stroke="#7c3aed" stroke-width="2" marker-end="url(#arr3)"/>
          <text x="466" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#db2777">投影+裁剪</text>

          <rect x="496" y="34" width="134" height="58" rx="10" fill="#eff6ff" stroke="#0ea5e9" stroke-width="2"/>
          <text x="563" y="59" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0369a1">投影 / 规范化坐标</text>
          <text x="563" y="78" text-anchor="middle" font-size="10.5" fill="#64748b">[−1,1] 设备无关性</text>
          <line x1="630" y1="63" x2="682" y2="63" stroke="#7c3aed" stroke-width="2" marker-end="url(#arr3)"/>
          <text x="656" y="53" text-anchor="middle" font-size="10.5" font-weight="700" fill="#db2777">视口变换</text>

          <rect x="686" y="34" width="124" height="58" rx="10" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
          <text x="748" y="59" text-anchor="middle" font-size="12.5" font-weight="800" fill="#15803d">屏幕设备坐标</text>
          <text x="748" y="78" text-anchor="middle" font-size="10.5" fill="#64748b">像素视区显示</text>

          <text x="410" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#be185d">⚠️ 三维观察 = 模型变换 + 观察变换 + 投影变换 + 视口变换（三维观察 ≠ 观察变换！）</text>
        </svg>
      </div>

      <div class="formula-box">
        <b>⭐ 视口变换（窗口 → 视区）等比计算公式（PPT 07 P33–34 必背！）：</b><br/>
        窗口四界 <code>W_L, W_R, W_B, W_T</code>，视区四界 <code>V_L, V_R, V_B, V_T</code>，由相对位置等比：<br/>
        <code>(X_v − V_L) / (V_R − V_L) = (X_w − W_L) / (W_R − W_L)</code> ⇒ <code><b>X_v = (X_w − W_L) / (W_R − W_L) · (V_R − V_L) + V_L</b></code><br/>
        同理：<code><b>Y_v = (Y_w − W_B) / (W_T − W_B) · (V_T − V_B) + V_B</b></code><br/>
        <b>引入规范化坐标系（NDC，如 <code>[−1, 1]</code> 或 <code>[0, 1]</code>）的作用（PPT 07 P40）：</b>实现<b>设备无关性</b>，让前端图形处理与后端具体显示器分辨率解耦！
      </div>
    </div>

    <div class="card">
      <div class="card-title">4.2 观察变换：坐标系变换本质与四步推导（PPT 08 全讲）</div>
      <ul>
        <li><b>几何变换 vs 坐标系变换（PPT 07 P23 &amp; 08 P2 必考辨析！）</b>：几何变换是坐标系不动、物体绝对位置动（借助辅助变换后需要<b>逆变换</b>）；坐标系变换是物体不动、坐标系动（只需把旧系变到新系或新系拉回旧系，<b>不需要逆变换</b>）。</li>
        <li><b>2D 坐标系变换结论（PPT 08 P10–12）</b>：新系原点在 <code>O'(x₀, y₀)</code>、逆时针转角 <code>θ</code>，则点 <code>P</code> 在新系下的坐标为 <code>P'' = R(−θ) · T(−x₀, −y₀) · P</code>（先平移再旋转，参数均取反！）。</li>
        <li><b>3D 观察变换构建与四步矩阵（PPT 08 P14–28 核心推导！）</b>：选取世界原点 <code>O</code> 为观察点，视点 <code>O'</code> 用球坐标 <code>(R, φ, θ)</code> 描述，坐标为 <code>(Rsinφcosθ, Rsinφsinθ, Rcosφ)</code>；世界系为<b>右手系</b>，观察系为<b>左手系</b>（视线 <code>z_v</code> 指向观察点 <code>O</code>）。采用“点不动，旧系→新系（参数取反）”方案：
          <ol>
            <li><code>T₁ = T(−Rsinφcosθ, −Rsinφsinθ, −Rcosφ)</code>：将世界原点平移至视点 <code>O'</code>；</li>
            <li><code>T₂ = R_z(+(π/2 − θ))</code>：坐标系绕 z₁ 顺时针转 <code>α = π/2 − θ</code>，参数取反负负得正；</li>
            <li><code>T₃ = R_x(−(π − φ))</code>：坐标系绕 x₁ 逆时针转 <code>β = π − φ</code>，使 z₁ 沿视线方向；</li>
            <li><code>T₄ = diag(−1, 1, 1, 1)</code>：关于 <code>y₁o₁z₁</code> 面对称，将右手系转为观察左手系！</li>
          </ol>
          合成观察矩阵 <code><b>T = T₄ · T₃ · T₂ · T₁</b></code>（列向量左乘）：
          <div class="formula-box">
            <span class="mat-inline"><table>
              <tr><td>−sinθ</td><td>cosθ</td><td>0</td><td>0</td></tr>
              <tr><td>−cosφcosθ</td><td>−cosφsinθ</td><td>sinφ</td><td>0</td></tr>
              <tr><td>−sinφcosθ</td><td>−sinφsinθ</td><td>−cosφ</td><td>R</td></tr>
              <tr><td>0</td><td>0</td><td>0</td><td>1</td></tr>
            </table></span>
            <span class="muted">（对照 UVN 相机基向量法：先定观察方向 <code>n</code>、右轴 <code>u = VUP × n</code>、上轴 <code>v = n × u</code>，旋转部分每行即 <code>u, v, n</code> 单位基向量，本质完全一致！）</span>
          </div>
        </li>
      </ul>
    </div>

    <div class="card">
      <div class="card-title">4.3 投影变换：平行三视图、透视变换（伪深度）与灭点（PPT 09 全讲）</div>
      <p><b>投影分类（PPT 09 P3–13）</b>：投影中心在无穷远 → <b>平行投影</b>（投影线平行，又分投影线垂直投影面的<b>正投影</b>[三视图、正轴测]与不垂直的<b>斜投影</b>[斜等测、斜二测]）；投影中心在有限远 → <b>透视投影</b>（符合近大远小，西方<b>焦点透视</b>固定单一视点写实，中国画<b>散点透视</b>移动多视域写意）。</p>
      <ul>
        <li><b>为什么三视图需要三个面？（P5–6）</b>：单面投影是“多对一”病态问题，丢失深度，无法唯一还原空间点位置，需增加先验信息（多面投影）。</li>
        <li><b>三视图变换过程（P8–10）</b>：<b>主视图</b>直接向 <code>xoz</code>（V面）正投影；<b>俯视图</b>向 <code>xoy</code>（H面）正投影再绕 x 轴转 <b>−90°</b>；<b>侧视图</b>向 <code>yoz</code>（W面）正投影再绕 z 轴转 <b>+90°</b>。</li>
      </ul>

      <div class="pitfall-box"><strong>⚠️ 本章最容易混淆的两个矩阵（PPT 09 P21–25 必背！注意 PPT 09 使用行向量右乘）：</strong><br/>
        模型设定：视点 <code>E(0, 0, d)</code>（视距 <code>d</code>），投影面（画面）为 <code>xoy</code> 平面（<code>z = 0</code>），视心 <code>O(0, 0, 0)</code>。<br/>
        • <b>① 透视投影</b>（直接压平到 <code>z'=0</code>，丢失深度，无法消隐）：<code>x' = xd/(d−z) = x/(1−z/d)</code>，<code>y' = yd/(d−z) = y/(1−z/d)</code>，<code>z' = 0</code><br/>
        • <b>② 透视变换</b>（保留<b>伪深度</b> <code>z' = zd/(d−z) = z/(1−z/d)</code>，单调反映远近供后续消隐！）：<br/>
        行向量右乘（PPT 原版）：<code>[x', y', z', 1] = [x, y, z, 1] · M_透变</code>（归一化除以 <code>1 − z/d</code>）：
        <span class="mat-inline"><table><tr><td>1</td><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>0</td><td>1</td><td>−1/d</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr></table></span>
        （注：透视投影矩阵只需把第 3 行第 3 列的 <code>1</code> 改成 <code>0</code>！可见：<b>透视投影 = 透视变换 + 向 xoy 面的正投影</b>！若改用列向量左乘，则取上述矩阵的转置，把 <code>−1/d</code> 放到第 4 行第 3 列。）
      </div>

      <table class="nice-table">
        <tr><th>空间直线与画面的 4 种关系（PPT 09 P31–38）</th><th>透视变换结果与对称性结论</th></tr>
        <tr><td>1. 与画面平行（<code>c_z = 0</code>）</td><td>透视变换后<b>仍平行于画面</b>，不产生灭点</td></tr>
        <tr><td>2. <b>与画面垂直</b>（平行 z 轴，<code>cₓ=cᵧ=0</code>）</td><td>透视变换汇于灭点 <b><code>(0, 0, −d)</code></b>；透视投影汇于视心 <b><code>(0, 0, 0)</code></b></td></tr>
        <tr><td>3. 与画面相交（一般斜线，<code>t→∞</code>）</td><td>透视趋近于固定灭点 <code>V'</code>（一组平行线共用同一灭点）</td></tr>
        <tr><td>4. <b>过视点 E(0,0,d) 的直线</b></td><td>透视变换后<b>平行于 z 轴</b>（与情形 2 构成完美<b>对称性</b>！）</td></tr>
      </table>

      <ul>
        <li><b>一 / 二 / 三点透视（PPT 09 P40–45）</b>：按世界坐标系三条主轴与投影面相交的个数（产生<b>主灭点</b>的个数）划分——<b>一点透视</b>（平行透视：1 轴垂直画面、2 轴平行画面，主灭点即视心）、<b>两点透视</b>（成角透视：1 轴平行、2 轴相交）、<b>三点透视</b>（3 轴全相交）。</li>
        <li><b>三维观察体与规范化（PPT 09 P48–53）</b>：正交观察体是长方体，透视观察体是平截头棱台（OpenGL 函数：<code>glFrustum(left, right, bottom, top, near, far)</code> 通用透视，<code>gluPerspective(fovy, aspect, near, far)</code> 对称透视）。<b>非对称透视棱台</b>先经<b>错切变换</b>化为对称棱台，再变换为标准立方体 <code>[−1, 1]³</code> 便于统一裁剪！</li>
      </ul>
    </div>
    `
  },

  // -------------------- CH 5 (PPT 10) --------------------
  {
    id: "ch5",
    short: "第5章 图形裁剪 (10)",
    title: "第 5 章（PPT 10）：点、直线段、多边形与文字裁剪",
    keywords: "裁剪 窗口 视区 点裁剪 直线段裁剪 Cohen-Sutherland 区域编码 D3D2D1D0 上下右左 简取 简弃 左上右下 三维裁剪 6位编码 中点分割 Liang-Barsky 梁友栋 参数化裁剪 始边 终边 QL QR QB QT 多边形裁剪 Sutherland-Hodgman 逐边裁剪 凹多边形 Weiler-Atherton 双边裁剪 进点 出点 文字裁剪 串精度 字符精度 笔画精度 外部裁剪",
    body: `
    <div class="card">
      <div class="card-title">5.1 窗口、视区与点裁剪（PPT 10 P5–9）</div>
      <p><b>窗口（Window）</b>是用户坐标系中要观察处理的区域；<b>视区（Viewport）</b>是窗口映射到显示设备上的区域。裁剪本质就是<b>分类</b>（保留窗口内，去掉窗口外）。对矩形窗口 <code>[x_L, x_R] × [y_B, y_T]</code>，点 <code>P(x, y)</code> 保留的充要条件是 <code>x_L ≤ x ≤ x_R</code> 且 <code>y_B ≤ y ≤ y_T</code>。</p>
    </div>

    <div class="card">
      <div class="card-title">5.2 Cohen-Sutherland 编码裁剪算法（PPT 10 P14–23 绝对必考！）</div>
      <div class="analogy-box"><strong>🧩 零基础“九宫格邮编”秒懂法：</strong>把矩形窗口的四条边无限延长，把平面切成 9 块（像井字棋）。每个点按“<b>上、下、右、左</b>”回答 4 个是非题组成 4 位二进制邮编 <code>D₃D₂D₁D₀</code>：在窗口里面是 <code>0000</code>；两个端点都是 <code>0000</code>（按位或 <code>= 0</code>）直接<b>简取</b>；两个端点在同一侧越界（比如都在左边，<code>D₀</code> 都是 1，按位与 <code>≠ 0</code>）绝不可能穿过窗口，直接<b>简弃</b>！</div>

      <div class="svg-box">
        <svg viewBox="0 0 780 235" width="780" height="235" xmlns="http://www.w3.org/2000/svg">
          <!-- 9-grid -->
          <rect x="130" y="75" width="150" height="85" fill="#fdf2f8" stroke="#db2777" stroke-width="2.5"/>
          <line x1="25" y1="75" x2="395" y2="75" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,4"/>
          <line x1="25" y1="160" x2="395" y2="160" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,4"/>
          <line x1="130" y1="18" x2="130" y2="215" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,4"/>
          <line x1="280" y1="18" x2="280" y2="215" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,4"/>

          <!-- 9 codes -->
          <text x="77" y="52" text-anchor="middle" font-family="Consolas" font-weight="800" font-size="16" fill="#7c3aed">1001</text>
          <text x="205" y="52" text-anchor="middle" font-family="Consolas" font-weight="800" font-size="16" fill="#7c3aed">1000</text>
          <text x="338" y="52" text-anchor="middle" font-family="Consolas" font-weight="800" font-size="16" fill="#7c3aed">1010</text>

          <text x="77" y="122" text-anchor="middle" font-family="Consolas" font-weight="800" font-size="16" fill="#0ea5e9">0001</text>
          <text x="205" y="114" text-anchor="middle" font-family="Consolas" font-weight="900" font-size="17" fill="#be185d">0000</text>
          <text x="205" y="135" text-anchor="middle" font-size="12" font-weight="700" fill="#be185d">裁剪窗口</text>
          <text x="338" y="122" text-anchor="middle" font-family="Consolas" font-weight="800" font-size="16" fill="#0ea5e9">0010</text>

          <text x="77" y="192" text-anchor="middle" font-family="Consolas" font-weight="800" font-size="16" fill="#d97706">0101</text>
          <text x="205" y="192" text-anchor="middle" font-family="Consolas" font-weight="800" font-size="16" fill="#d97706">0100</text>
          <text x="338" y="192" text-anchor="middle" font-family="Consolas" font-weight="800" font-size="16" fill="#d97706">0110</text>

          <!-- Boundary labels -->
          <text x="130" y="229" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">x = xₗ</text>
          <text x="280" y="229" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">x = xᵣ</text>
          <text x="400" y="79" font-size="11.5" font-weight="700" fill="#334155">y = yₜ</text>
          <text x="400" y="164" font-size="11.5" font-weight="700" fill="#334155">y = y_b</text>

          <!-- Sample clipped segment -->
          <line x1="95" y1="90" x2="265" y2="205" stroke="#ef4444" stroke-width="2" stroke-dasharray="4,3"/>
          <line x1="130" y1="113.7" x2="198.5" y2="160" stroke="#16a34a" stroke-width="3.5"/>
          <circle cx="95" cy="90" r="4" fill="#ef4444"/><text x="80" y="88" font-size="11" font-weight="800" fill="#dc2626">P₁</text>
          <circle cx="130" cy="113.7" r="4.5" fill="#16a34a"/><text x="136" y="109" font-size="11" font-weight="800" fill="#15803d">P₃</text>
          <circle cx="198.5" cy="160" r="4.5" fill="#16a34a"/><text x="204" y="154" font-size="11" font-weight="800" fill="#15803d">P₄</text>
          <circle cx="265" cy="205" r="4" fill="#ef4444"/><text x="272" y="210" font-size="11" font-weight="800" fill="#dc2626">P₂</text>

          <!-- Rules box -->
          <rect x="448" y="18" width="320" height="202" rx="10" fill="#fff" stroke="#ecdbe8" stroke-width="1.5"/>
          <text x="464" y="42" font-size="13.5" font-weight="800" fill="#be185d">PPT 10 P15–19 严格编码与流程</text>
          <text x="464" y="66" font-size="12.5" font-weight="700" fill="#1e293b">4位码 D₃D₂D₁D₀（上下右左）：</text>
          <text x="464" y="86" font-size="12" fill="#475569">• D₀ = 1 当 x &lt; xₗ（左）  • D₁ = 1 当 x &gt; xᵣ（右）</text>
          <text x="464" y="105" font-size="12" fill="#475569">• D₂ = 1 当 y &lt; y_b（下） • D₃ = 1 当 y &gt; yₜ（上）</text>
          <text x="464" y="130" font-size="12" font-weight="700" fill="#16a34a">① code1 | code2 == 0 → 完全可见，简取</text>
          <text x="464" y="150" font-size="12" font-weight="700" fill="#dc2626">② code1 &amp; code2 ≠ 0 → 同侧窗外，简弃</text>
          <text x="464" y="170" font-size="12" font-weight="700" fill="#7c3aed">③ 否则：保证 P₁ 在窗外，按「左→右→上→下」</text>
          <text x="464" y="189" font-size="12" fill="#475569">   求交点替换 P₁，重新编码循环！</text>
          <text x="464" y="209" font-size="11.5" fill="#d97706" font-weight="700">★ 3D 推广：6位编码（前后上下右左），共 27 区域</text>
        </svg>
      </div>

      <p><b>补充对比 · 中点分割裁剪算法：</b>同样使用 4 位区域编码做简取/简弃，但对相交线段不直接解方程求交，而是不断取中点 <code>P_m = (P₁+P₂)/2</code> 二分逼近窗口边界交点，<b>仅需加法和右移除 2，极适合硬件实现</b>。</p>
    </div>

    <div class="card">
      <div class="card-title">5.3 Liang-Barsky（梁友栋-Barsky）参数化直线裁剪（PPT 10 P26–39）</div>
      <div class="analogy-box"><strong>🚄 一维轨道秒懂法：</strong>把线段写成参数方程 <code>x = x₀ + uΔx, y = y₀ + uΔy (0 ≤ u ≤ 1)</code>。把 4 条窗口边分成两组：线段“钻进窗口”穿过的是<b>始边</b>（对应始参 <code>u_s</code>），“钻出窗口”穿过的是<b>终边</b>（对应终参 <code>u_e</code>）。只要把起点取最晚进入 <code>u_s = max(u_sx, u_sy, 0)</code>，终点取最早离开 <code>u_e = min(u_ex, u_ey, 1)</code>，若 <code>u_s ≤ u_e</code> 就是最终裁剪段，否则直接舍弃！</div>
      <div class="formula-box">
        <b>彭老师 PPT 10 P37–39 原版 Q/D 参数表（记住口诀：R/T 正，L/B 负；起点在窗内时 4 个 D 全为正！）：</b><br/>
        • <code>Q_L = −Δx, D_L = x₀ − x_L</code> ｜ <code>Q_R = +Δx, D_R = x_R − x₀</code><br/>
        • <code>Q_B = −Δy, D_B = y₀ − y_B</code> ｜ <code>Q_T = +Δy, D_T = y_T − y₀</code><br/>
        <b>4 步算法：</b><br/>
        1. 若存在 <code>Qᵢ = 0</code> 且 <code>Dᵢ &lt; 0</code>（平行于窗口边且落在该边外侧）→ <b>直接舍弃</b>！（注意若 <code>Qᵢ = 0, Dᵢ ≥ 0</code> 还必须检验另一侧的 D，不能直接判定可见！）<br/>
        2. 对所有 <code>Qᵢ &lt; 0</code>（始边），算 <code>uᵢ = Dᵢ / Qᵢ</code>，取 <code>u_s = max(0, 所有始参)</code>；<br/>
        3. 对所有 <code>Qᵢ &gt; 0</code>（终边），算 <code>uᵢ = Dᵢ / Qᵢ</code>，取 <code>u_e = min(1, 所有终参)</code>；<br/>
        4. 若 <code>u_s &gt; u_e</code> 舍弃；否则代入 <code>(x₀ + uΔx, y₀ + uΔy)</code> 得两裁剪端点！
      </div>
    </div>

    <div class="card">
      <div class="card-title">5.4 多边形裁剪（S-H 逐边 &amp; W-A 双边）与文字裁剪（PPT 10 P40–63）</div>
      <div class="grid-2">
        <div class="mini-box">
          <div class="mini-head">① Sutherland-Hodgman 逐边裁剪法（P43–51）</div>
          <p>用窗口四条边界直线按流水线（如<b>左 → 下 → 右 → 上</b>）依次裁多边形，前一条边输出的顶点表作为下一条边的输入！<br/>
          <b>对多边形每条有向边 S → P 的 4 种输出口诀（必背！）：</b><br/>
          • (1) <b>内 → 内</b>：输出 <code>P</code><br/>
          • (2) <b>外 → 外</b>：<b>无输出</b><br/>
          • (3) <b>内 → 外</b>：输出交点 <code>I</code><br/>
          • (4) <b>外 → 内</b>：输出交点 <code>I</code> 和 <code>P</code><br/>
          ⚠️ <b>致命缺陷</b>：凸多边形结果正确，但裁<b>凹多边形</b>时会产生一条多余的窗口边界连线！</p>
        </div>
        <div class="mini-box">
          <div class="mini-head">② Weiler-Atherton 双边裁剪法（P52–59）</div>
          <p>完美解决<b>凹多边形</b>、带洞多边形及任意多边形窗口的<b>内裁剪 (A∩B) / 外裁剪 (A−B)</b>！<br/>
          <b>核心思想</b>：沿多边形有向边跟踪，交点成对出现为<b>进点</b>（外→内）和<b>出点</b>（内→外）：<br/>
          • 遇<b>进点</b>：继续沿主多边形边走并输出可见段；<br/>
          • 遇<b>出点</b>：转向沿<b>窗口边界</b>同方向（顺/逆时针）前进，直到遇到最近的另一交点（入点）再切回主多边形，直到闭合回到起点！</p>
        </div>
      </div>
      <div class="tip-box"><b>🔤 文字裁剪 3 种精度策略（PPT 10 P60–63）&amp; 外部裁剪：</b><br/>
        1. <b>串精度裁剪</b>：测整个字符串外接矩形，全在窗内才显示（最快、最粗）；<br/>
        2. <b>字符精度裁剪</b>：逐个字符测外接矩形，全在窗内的字符才显示；<br/>
        3. <b>笔画 / 像素精度裁剪</b>：矢量字转化为<b>直线段裁剪</b>，点阵字转化为<b>点裁剪</b>（最精细、最慢）。<br/>
        <b>外部裁剪（空白裁剪）</b>：保留窗口<b>外部</b>、去掉窗口内部（常用于多窗口重叠遮挡或插图留白）。
      </div>
    </div>
    `
  },

  // -------------------- CH 6 (PPT 11) --------------------
  {
    id: "ch6",
    short: "第6章 基本图元光栅化 (11)",
    title: "第 6 章（PPT 11）：基本图元光栅化 — DDA、中点线、Bresenham 与中点画圆",
    keywords: "光栅化 扫描转换 直接法 DDA 数值微分法 增量算法 中点画线算法 Midpoint Bresenham 画线算法 整数运算 圆光栅化 八分对称 Naive 角度DDA 中点画圆法 F(x,y)",
    body: `
    <div class="card">
      <div class="card-title">6.1 直线光栅化的四代进化（PPT 11 P9–26，均以 0 ≤ k ≤ 1 为标准推导）</div>
      <div class="analogy-box"><strong>🪜 零基础看懂“为什么发明 4 种画线法”：</strong>屏幕像素是离散整数方格。以 <code>0 ≤ k ≤ 1</code> 为例，X 是最大位移方向，每次 <code>x</code> 走 1 步，<code>y</code> 要么不变（选右方像素 <b>Pd</b>），要么加 1（选右上方像素 <b>Pu</b>）。<br/>
        • <b>直接法</b>：每步算 <code>y = kx + b</code> 并 <code>int(y+0.5)</code> → 有<b>浮点乘法 + 加法 + 取整</b>，太慢！<br/>
        • <b>DDA 数值微分法</b>：变成增量 <code>yᵢ₊₁ = yᵢ + k</code> → 消灭了乘法，但仍有<b>浮点加法 + 取整</b>！<br/>
        • <b>中点画线 / Bresenham</b>：只看“中点在直线哪一侧”或“谁到直线距离更近”的<b>正负号</b>，再把判别式变成递推，彻底变成<b>纯整数加减 + 移位</b>，硬件飙到飞起！
      </div>

      <div class="svg-box">
        <svg viewBox="0 0 800 225" width="800" height="225" xmlns="http://www.w3.org/2000/svg">
          <!-- Left: Midpoint/Bresenham Line -->
          <rect x="8" y="10" width="385" height="205" rx="10" fill="#fff" stroke="#ecdbe8"/>
          <text x="200" y="32" text-anchor="middle" font-size="13" font-weight="800" fill="#be185d">中点画线 &amp; Bresenham 判别图 (0 &lt; k &lt; 1)</text>
          <!-- Grid -->
          <line x1="65" y1="60" x2="65" y2="190" stroke="#cbd5e1"/><line x1="155" y1="60" x2="155" y2="190" stroke="#cbd5e1"/><line x1="245" y1="60" x2="245" y2="190" stroke="#cbd5e1"/>
          <line x1="40" y1="80" x2="275" y2="80" stroke="#cbd5e1"/><line x1="40" y1="165" x2="275" y2="165" stroke="#cbd5e1"/>
          <!-- Ideal line -->
          <line x1="45" y1="176" x2="270" y2="90" stroke="#db2777" stroke-width="2.6"/>
          <!-- Pixels -->
          <circle cx="65" cy="165" r="7" fill="#1e293b"/><text x="34" y="158" font-size="11.5" font-weight="700">P(xᵢ,yᵢ)</text>
          <circle cx="155" cy="80" r="7" fill="#7c3aed"/><text x="166" y="76" font-size="11.5" font-weight="700" fill="#6d28d9">P_u(xᵢ+1, yᵢ+1)</text>
          <circle cx="155" cy="165" r="7" fill="#0ea5e9"/><text x="166" y="178" font-size="11.5" font-weight="700" fill="#0369a1">P_d(xᵢ+1, yᵢ)</text>
          <!-- Midpoint M and Q -->
          <circle cx="155" cy="122.5" r="5" fill="#f59e0b"/><text x="166" y="126" font-size="11.5" font-weight="800" fill="#d97706">M(xᵢ+1, yᵢ+0.5)</text>
          <circle cx="155" cy="134" r="4.5" fill="#db2777"/><text x="137" y="139" font-size="11.5" font-weight="800" fill="#be185d">Q</text>
          <!-- s and t brackets -->
          <text x="275" y="108" font-size="11" fill="#6d28d9" font-weight="700">t = P_u.y − Q.y</text>
          <text x="275" y="148" font-size="11" fill="#0369a1" font-weight="700">s = Q.y − P_d.y</text>
          <text x="200" y="204" text-anchor="middle" font-size="11" fill="#475569">Q 在 M 下方(s&lt;t, Δ&gt;0)选 P_d；Q 在 M 上方(s&gt;t, Δ&lt;0)选 P_u</text>

          <!-- Right: Midpoint Circle -->
          <rect x="408" y="10" width="384" height="205" rx="10" fill="#fff" stroke="#ecdbe8"/>
          <text x="600" y="32" text-anchor="middle" font-size="13" font-weight="800" fill="#7c3aed">圆的八分对称 &amp; 第 1 八分圆中点判别</text>
          <!-- Octant circle -->
          <circle cx="500" cy="122" r="64" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>
          <path d="M 500,58 A 64,64 0 0,1 545.2,76.8" fill="none" stroke="#db2777" stroke-width="3.5"/>
          <line x1="425" y1="122" x2="575" y2="122" stroke="#94a3b8"/><line x1="500" y1="48" x2="500" y2="196" stroke="#94a3b8"/>
          <line x1="450" y1="72" x2="550" y2="172" stroke="#94a3b8" stroke-dasharray="4,3"/>
          <line x1="550" y1="72" x2="450" y2="172" stroke="#94a3b8" stroke-dasharray="4,3"/>
          <text x="515" y="54" font-size="10.5" font-weight="800" fill="#be185d">(x,y) 1/8圆</text>
          <text x="548" y="105" font-size="10" fill="#64748b">(y,x)</text>
          <text x="546" y="148" font-size="10" fill="#64748b">(y,−x)</text>
          <text x="512" y="196" font-size="10" fill="#64748b">(x,−y)</text>
          <text x="454" y="196" font-size="10" fill="#64748b">(−x,−y)</text>
          <text x="424" y="148" font-size="10" fill="#64748b">(−y,−x)</text>
          <text x="427" y="105" font-size="10" fill="#64748b">(−y,x)</text>
          <text x="454" y="54" font-size="10" fill="#64748b">(−x,y)</text>

          <!-- Right subbox -->
          <rect x="595" y="52" width="184" height="145" rx="8" fill="#fdf2f8" stroke="#f472b6"/>
          <text x="605" y="72" font-size="11.5" font-weight="800" fill="#be185d">从 (0, R) 到 x = y：</text>
          <text x="605" y="92" font-size="11" fill="#1e293b">候选右 P₁(x+1, y)</text>
          <text x="605" y="110" font-size="11" fill="#1e293b">候选右下 P₂(x+1, y−1)</text>
          <text x="605" y="130" font-size="11" fill="#d97706" font-weight="700">M = (x+1, y−0.5)</text>
          <text x="605" y="150" font-size="11" fill="#15803d" font-weight="700">d&lt;0(M在圆内)→选P₁</text>
          <text x="605" y="168" font-size="11" fill="#7c3aed" font-weight="700">d≥0(M在圆外)→选P₂</text>
          <text x="605" y="187" font-size="10.5" fill="#475569">初值 d₀ = 1.25 − R ≈ 1 − R</text>
        </svg>
      </div>

      <table class="nice-table">
        <tr><th>直线算法 (0 ≤ k ≤ 1)</th><th>判别式与初值</th><th>分支决策与递推增量</th><th>核心特点</th></tr>
        <tr>
          <td><b>DDA 数值微分法</b><br/>(PPT P15–16)</td>
          <td><code>dm = max(|Δx|, |Δy|)</code><br/><code>dx = Δx/dm, dy = Δy/dm</code></td>
          <td>每步 <code>x += dx; y += dy;</code><br/>取整 <code>putpixel(int(x+0.5), int(y+0.5))</code></td>
          <td>无乘法，但有浮点加法与取整，累计误差</td>
        </tr>
        <tr>
          <td><b>中点画线算法</b><br/>(PPT P19–24)</td>
          <td>隐式 <code>ax + by + c = 0</code><br/><code>a = y₀ − y₁, b = x₁ − x₀ (b&gt;0)</code><br/><code>Δ₀ = a + 0.5b</code>（翻倍整数化：<code>2a + b</code>）</td>
          <td>• <b>Δ &lt; 0</b>（中点在直线下方）：选右上 <code>P_u(x+1, y+1)</code>，<code>Δ += a + b</code>（整数版 <code>+2(a+b)</code>）<br/>• <b>Δ ≥ 0</b>（中点在直线上方）：选右 <code>P_d(x+1, y)</code>，<code>Δ += a</code>（整数版 <code>+2a</code>）</td>
          <td>每步仅 <b>1 次加法 + 1 次判断</b>，翻倍可完全去小数</td>
        </tr>
        <tr>
          <td><b>Bresenham 算法</b><br/>(PPT P26)</td>
          <td>令 <code>dᵢ = Δx(s − t)</code><br/><code>d₁ = 2Δy − Δx</code><br/><code>d_d = 2Δy</code>，<code>d_u = 2(Δy − Δx)</code></td>
          <td>• <b>d &lt; 0</b>（<code>s &lt; t</code>，离下方近）：选右 <code>P_d(x+1, y)</code>，<code>d += 2Δy</code><br/>• <b>d ≥ 0</b>（<code>s ≥ t</code>，离上方近）：选右上 <code>P_u(x+1, y+1)</code>，<code>d += 2(Δy − Δx)</code></td>
          <td><b>全整数加减与移位</b>！注意符号与中点法正好相反（因 <code>a = −Δy, b = Δx</code>）</td>
        </tr>
      </table>
      <div class="pitfall-box"><strong>⚠️ 别把中点法和 Bresenham 的 <code>&lt;0 / ≥0</code> 分支记混！</strong><br/>
        • 中点法用 <code>a = y₀ − y₁ = −Δy &lt; 0</code>，所以 <code>Δ &lt; 0</code> 表示中点在直线下方 → <b>选右上 P_u</b>；<br/>
        • Bresenham 用 <code>d = Δx(s − t)</code>，实际上 <code>d = −2Δ</code>！所以 <code>d ≥ 0</code> 表示 <code>s ≥ t</code> → <b>选右上 P_u</b>！记不住时现场拿 <code>(0,0)→(2,1)</code>（<code>Δx=2, Δy=1</code>）代一步 3 秒即验！
      </div>
    </div>

    <div class="card">
      <div class="card-title">6.2 圆弧光栅化：八分对称、角度 DDA 与中点画圆法（PPT 11 P28–33）</div>
      <ul>
        <li><b>八分对称性（P29）</b>：圆心在原点，只须算出 1/8 圆弧上的点 <code>(x, y)</code>，立刻映射出其余 7 个对称点：<code>(x,y), (y,x), (y,−x), (x,−y), (−x,−y), (−y,−x), (−y,x), (−x,y)</code>！（圆心在 <code>(x_c, y_c)</code> 则统一加平移量）。</li>
        <li><b>Naive 直接法（P30）</b>：<code>y = ±√(R² − x²)</code> —— 缺点：<b>浮点运算、开方、取整、且像素分布不均匀</b>（斜率大处稀疏）。</li>
        <li><b>角度 DDA 法（P31）</b>：极坐标微分递推 <code>xₙ₊₁ = xₙ − (yₙ − y₀)dθ</code>，<code>yₙ₊₁ = yₙ + (xₙ − x₀)dθ</code> —— 缺点：仍有浮点、乘法和取整。</li>
        <li><b>中点画圆法（P32–33 必考填表！）</b>：构造 <code>F(x, y) = x² + y² − R²</code>（<code>&lt;0</code> 圆内，<code>=0</code> 圆上，<code>&gt;0</code> 圆外）。从 <b><code>(0, R)</code></b> 顺时针走到 <b><code>x ≤ y</code></b>，中点 <code>M = (x + 1, y − 0.5)</code>：
          <div class="formula-box">
            • <b>初值</b>：<code>d₀ = F(1, R − 0.5) = 1.25 − R</code>（若 <code>R</code> 为整数，因增量全是整数，<code>0.25</code> 不影响 <code>d &lt; 0</code> 符号，可直接用纯整数初值 <b><code>d₀ = 1 − R</code></b>！）<br/>
            • 若 <b><code>d &lt; 0</code></b>（M 在圆内，圆弧更靠近上方 P₁）：取 <b><code>P₁(x + 1, y)</code></b>，递推 <b><code>d_next = d + 2x + 3</code></b><br/>
            • 若 <b><code>d ≥ 0</code></b>（M 在圆外或圆上，圆弧靠近下方 P₂）：取 <b><code>P₂(x + 1, y − 1)</code></b>，递推 <b><code>d_next = d + 2(x − y) + 5</code></b><br/>
            <span class="muted">（注意公式里的 x, y 是更新前的当前像素坐标！PPT P24 讲稿特别指出：圆是二阶方程，所以递推增量含变量 x, y，而直线是一阶方程，递推增量全是常量！）</span>
          </div>
        </li>
      </ul>
    </div>
    `
  },

  // -------------------- CH 7 (PPT 12–13) --------------------
  {
    id: "ch7",
    short: "第7章 填充/字符/反走样 (12–13)",
    title: "第 7 章（PPT 12–13）：多边形光栅化（ET/AEL）、种子填充、字符与反走样",
    keywords: "多边形光栅化 逐点填充法 射线法 奇偶性 极值点 非极值点 累计角度法 弧长法 扫描线填充法 活动边表 ET AET AEL 桶 区域填充 内点表示 边界表示 种子填充 漫水法 FloodFill4 BoundaryFill4 4连通 8连通 扫描线种子填充 有关像素 字符显示 ASCII GB2312 点阵字库 矢量字库 轮廓字型 TrueType 走样 反走样 提高分辨率 超采样 简单区域取样 盒式滤波器 加权区域取样 圆锥形滤波器",
    body: `
    <div class="card">
      <div class="card-title">7.1 多边形光栅化三代算法：逐点 → 扫描线 → 活动边表 ET/AEL（PPT 12 全讲）</div>
      <ul>
        <li><b>① 逐点填充（判断）法（PPT 12 P6–11）</b>：逐像素测内外，两种判断法：
          <br/>• <b>射线法</b>：从点 <code>v</code> 发出射线数交点个数 <code>k</code>（奇内偶外）。遇顶点时：若两边在射线<b>同侧（极值点）算 2 个（或 0 个）</b>；在射线<b>两侧（非极值点）算 1 个</b>！
          <br/>• <b>累计角度法（弧长法）</b>：从点 <code>v</code> 连向多边形各顶点求有向夹角和 <code>∑θᵢ</code>：<b>在多边形外 = 0，在多边形内 = ±2π</b>！
          <br/>• <b>缺点</b>：割断像素间相关性，孤立判断、大量乘除求交，效率极低（即使加包围盒依然很慢）。
        </li>
        <li><b>② 基本扫描线填充法（P13–18）</b>：对 <code>y = y_min .. y_max</code> 每条扫描线执行 4 步：<b>a.求交 → b.按 x 排序 → c.两两配对 → d.区间填色</b>。仍需所有边与所有扫描线求交，仍有大提升空间。</li>
        <li><b>③ 活动边表填充法 ET / AEL（P19–34 超级重点！）</b>：利用<b>边的相关性</b>与<b>扫描线连贯性</b>（DDA 增量 <code>xᵢ₊₁ = xᵢ + 1/k</code>）彻底消灭无效求交！
          <div class="formula-box">
            <b>边结点 4 个字段（PPT 12 P26 &amp; P30）：</b> <code>[ x|y_min ｜ y_max ｜ 1/k ｜ next ]</code><br/>
            • <code>x|y_min</code>：该边下端点（y 较小端）的 x 坐标（起始交点）；<br/>
            • <code>y_max</code>：该边上端点 y 坐标（用于到顶自动删除，避免多余求交）；<br/>
            • <code>1/k = Δx / Δy</code>：斜率倒数（扫描线每上升 1 格，交点 x 增加 <code>1/k</code>！水平边直接忽略）。<br/>
            <b>构建边表 ET（新边表 NET）：</b>按 <code>y_min</code> 放入对应扫描线的“桶”中；同桶内按 <b><code>x|y_min</code> 从小到大</b>排序，若相等再按 <b><code>1/k</code> 从小到大</b>排序！<br/>
            <b>活动边链表 AEL（AET）维护步骤（P33）：</b>① 置空 AEL；② 从 <code>y_min</code> 开始把 ET[y] 合并有序插入 AEL；③ 从 AEL 两两配对填色；④ <code>y++</code>，<b>删除 <code>y_max == y</code> 的旧边</b>，剩余边更新 <b><code>x = x + 1/k</code></b>，再并入 ET[y] 新边并重排序；⑤ 重复至 AEL 为空！<br/>
            <b>优缺点（P34）：</b>效率远胜逐点法和基本扫描线法，但<b>链表维护与排序开销大，适合软件实现，不适合硬件实现</b>。
          </div>
        </li>
      </ul>

      <div class="svg-box">
        <svg viewBox="0 0 800 260" width="800" height="260" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="800" height="260" rx="12" fill="#fff" stroke="#ecdbe8"/>
          <text x="195" y="24" text-anchor="middle" font-size="13" font-weight="800" fill="#be185d">PPT 12 原例多边形 P₀..P₆ 扫描线图</text>
          <!-- Coordinate grid for x:0..13, y:0..13 (scale 22px, origin at (42, 240)) -->
          <!-- Polygon: P0(7,8), P1(3,12), P2(1,7), P3(3,1), P4(6,5), P5(8,1), P6(12,9) -->
          <!-- Map: sx = 42 + x*24, sy = 242 - y*16 -->
          <!-- Scanlines y=1,5,7 -->
          <line x1="35" y1="226" x2="355" y2="226" stroke="#0ea5e9" stroke-width="1.4" stroke-dasharray="4,3"/>
          <line x1="35" y1="162" x2="355" y2="162" stroke="#0ea5e9" stroke-width="1.4" stroke-dasharray="4,3"/>
          <line x1="35" y1="130" x2="355" y2="130" stroke="#0ea5e9" stroke-width="1.4" stroke-dasharray="4,3"/>
          <text x="20" y="230" font-size="10.5" fill="#0369a1" font-weight="700">y=1</text>
          <text x="20" y="166" font-size="10.5" fill="#0369a1" font-weight="700">y=5</text>
          <text x="20" y="134" font-size="10.5" fill="#0369a1" font-weight="700">y=7</text>

          <polygon points="210,114 114,50 66,130 114,226 186,162 234,226 330,98" fill="#fdf2f8" stroke="#db2777" stroke-width="2.4"/>
          <circle cx="210" cy="114" r="4" fill="#1e293b"/><text x="206" y="104" font-size="11" font-weight="700">P₀(7,8)</text>
          <circle cx="114" cy="50" r="4" fill="#1e293b"/><text x="120" y="52" font-size="11" font-weight="700">P₁(3,12)</text>
          <circle cx="66" cy="130" r="4.5" fill="#16a34a"/><text x="42" y="122" font-size="11" font-weight="700" fill="#15803d">P₂(1,7)非极值</text>
          <circle cx="114" cy="226" r="4.5" fill="#dc2626"/><text x="90" y="244" font-size="11" font-weight="700" fill="#dc2626">P₃(3,1)极值</text>
          <circle cx="186" cy="162" r="4.5" fill="#dc2626"/><text x="174" y="153" font-size="11" font-weight="700" fill="#dc2626">P₄(6,5)极值</text>
          <circle cx="234" cy="226" r="4.5" fill="#dc2626"/><text x="220" y="244" font-size="11" font-weight="700" fill="#dc2626">P₅(8,1)极值</text>
          <circle cx="330" cy="98" r="4" fill="#1e293b"/><text x="315" y="88" font-size="11" font-weight="700">P₆(12,9)</text>

          <!-- ET Table on Right -->
          <rect x="385" y="18" width="400" height="228" rx="10" fill="#faf5fa" stroke="#ecdbe8"/>
          <text x="585" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="#7c3aed">该多边形的边表 ET（格式 [x|y_min, y_max, 1/k]）</text>
          <text x="400" y="68" font-family="Consolas" font-size="11.5" font-weight="700" fill="#be185d">桶 y=1 → [3, 7, −1/3](P₃P₂) → [3, 5, 3/4](P₃P₄)</text>
          <text x="448" y="88" font-family="Consolas" font-size="11.5" font-weight="700" fill="#be185d">→ [8, 5, −1/2](P₅P₄) → [8, 9, 1/2](P₅P₆)</text>
          <text x="400" y="114" font-family="Consolas" font-size="11.5" fill="#64748b">桶 y=2..6 → 空</text>
          <text x="400" y="138" font-family="Consolas" font-size="11.5" font-weight="700" fill="#15803d">桶 y=7 → [1, 12, 2/5](P₂P₁)</text>
          <text x="400" y="164" font-family="Consolas" font-size="11.5" font-weight="700" fill="#0369a1">桶 y=8 → [7, 12, −1](P₀P₁) → [7, 9, 5](P₀P₆)</text>
          <text x="400" y="196" font-size="11.5" fill="#475569">💡 同桶按 x|y_min 升序，相等按 1/k 升序（如 −1/3 &lt; 3/4）</text>
          <text x="400" y="218" font-size="11.5" fill="#475569">💡 y=7 时删去 y_max=7 的 P₃P₂，并入 P₂P₁，P₂ 自动只算 1 次！</text>
        </svg>
      </div>
    </div>

    <div class="card">
      <div class="card-title">7.2 区域填充（种子填充）、字符显示与反走样（PPT 13 全讲）</div>
      <ul>
        <li><b>区域的两种点阵表示（PPT 13 P5–6）</b>：<b>内点表示</b>（内部像素统一旧色，对应 <code>FloodFill4</code> 漫水法）；<b>边界表示</b>（边界像素统一边界色，对应 <code>BoundaryFill4</code>）。</li>
        <li><b>4 连通 vs 8 连通</b>：4 连通只看上下左右 4 邻域；8 连通多看 4 个对角邻域（注意：8 连通区域不能穿过 8 连通边界，但可能从 4 连通斜线边界“漏水”出去！）。</li>
        <li><b>简单种子填充缺陷 &amp; 扫描线种子填充改进（PPT 13 P14–19 必考！）</b>：<br/>
          • 简单递归/栈种子填充：<b>每个像素都要进出栈，且许多像素会重复入栈多次，极其耗栈空间和时间</b>。<br/>
          • <b>扫描线种子填充 3 步</b>：① 栈顶种子出栈；② 向左右铺满当前扫描线整段连续区间；③ 检查紧邻的<b>上下两条扫描线</b>中与当前区间横坐标有交集的“<b>有关像素</b>”区段，把每个未填充非边界子区段的<b>最右像素</b>作为新种子压栈！<br/>
          • <b>为什么只查“有关像素”？（P17 讲稿原问！）</b>：<b>防止相邻扫描线上的不连续区段被重复入栈</b>！
        </li>
        <li><b>多边形扫描转换 vs 区域种子填充区别与联系（PPT 13 P20 必考简答！）</b>：<br/>
          • <b>联系</b>：扫描转换 + 着色可实现区域填充；<br/>
          • <b>区别 1（基本思想）</b>：前者把<b>顶点表示转换为点阵表示</b>；后者只改变区域内像素颜色，<b>没有改变表示方法</b>；<br/>
          • <b>区别 2（基本条件）</b>：前者从<b>边界顶点坐标序列</b>出发；后者从<b>区域内种子点</b>和像素点阵出发。
        </li>
      </ul>

      <div class="grid-2" style="margin-top:12px;">
        <div class="mini-box">
          <div class="mini-head">🔤 字符显示技术（PPT 13 P22–28）</div>
          <p>• 编码：<b>ASCII（7位，如 'A'=65）</b>、国标码 <b>GB2312-80（6763 个基本汉字）</b>。<br/>
          • <b>点阵字符</b>：矩形位图（如 5×7、16×16），直接拷入帧缓存速度快，但放大失真且<b>存储巨大</b>（PPT P25：6763 汉字 × 72×72 点阵 × 10 字号 × 10 字体 ≈ <b>418 MB</b>！）。<br/>
          • <b>矢量字符</b>：记录笔画顶点折线序列（polyline），可任意放大/旋转/透视不变形。<br/>
          • <b>轮廓字型法</b>：直线 + Bezier 曲线描述轮廓再区域填充（如 Windows <b>TrueType</b>、我国<b>北大方正/华光</b>印刷系统）。</p>
        </div>
        <div class="mini-box">
          <div class="mini-head">✨ 走样与反走样技术（PPT 13 P30–45 必考！）</div>
          <p>• <b>走样（Aliasing）定义</b>：用<b>离散量表示连续量</b>引起的失真现象。<br/>
          • <b>三大表现</b>：① 阶梯状锯齿边界；② 图形细节失真；③ 狭小图形遗失与动态图形闪烁。<br/>
          • <b>反走样（Antialiasing）三大方法</b>：<br/>
          1. <b>提高分辨率 / 超采样</b>：水平垂直各翻倍 → 帧缓存容量和耗时均增为 <b>4 倍</b>，代价太大；软件超采样每像素分 4 子像素求均值。<br/>
          2. <b>简单区域取样（盒式滤波器 w=1）</b>：按直线矩形与像素相交面积定亮度。缺陷：只看面积不看位置，仍有锯齿和相邻灰度突变。<br/>
          3. <b>加权区域取样（圆锥形滤波器）</b>：锥心在像素中心、底半径=1像素、锥高=1，在相交区积分。优点：离理想线越近权重越高，且<b>相邻像素滤波器重叠</b>，平滑缩小相邻灰度差！</p>
        </div>
      </div>
    </div>
    `
  }
];
