// ============================================================
// data-quizzes.js — 并行分布式计算完整题库
//   1. OBJECTIVE_BANK: 79道官方客观题(1-79) + 25道课件补充题 = 104题
//   2. SUBJECTIVE_OFFICIAL: 21道官方简答与综合题(80-100)
//   3. FLASHCARDS: 24张高频概念与大题关键词记忆卡
//   4. MOCK_EXAM: 闭卷全真模拟卷(26题/100分，含自动阅卷与自评标准)
// ============================================================

const OBJECTIVE_BANK = [
  {
    "id": 1,
    "source": "官方100题",
    "topic": "GAE",
    "type": "single",
    "q": "GAE整体架构的四个组成部分是？",
    "opts": [
      "A．前端和静态文件、应用服务器、应用管理节点、服务器群",
      "B．Master、Chunk、Lock、Tablet",
      "C．API网关、容器、数据库、对象存储",
      "D．负载均衡、计算、存储、队列"
    ],
    "ans": "A",
    "exp": "前端负责转发、负载均衡和静态文件；应用服务器运行多运行时；管理节点负责启停和计费；服务器群提供Memcache、Data Store等服务。（知识点：整体架构）"
  },
  {
    "id": 2,
    "source": "官方100题",
    "topic": "GAE",
    "type": "single",
    "q": "GAE应用持久化运行数据必须使用的存储是？",
    "opts": [
      "A．本地磁盘文件",
      "B．Data Store数据库",
      "C．注册表",
      "D．内存变量"
    ],
    "ans": "B",
    "exp": "沙盒禁止写文件系统，持久数据须存入Data Store（基于Bigtable/GFS）。（知识点：沙盒限制；Data Store）"
  },
  {
    "id": 3,
    "source": "官方100题",
    "topic": "GFS",
    "type": "single",
    "q": "GFS将文件按照固定大小分块，默认每个Chunk的大小是？",
    "opts": [
      "A．32MB",
      "B．64MB",
      "C．128MB",
      "D．4KB"
    ],
    "ans": "B",
    "exp": "GFS默认Chunk大小为64MB，每个Chunk有唯一句柄和索引号。（知识点：GFS架构；Chunk）"
  },
  {
    "id": 4,
    "source": "官方100题",
    "topic": "GFS",
    "type": "single",
    "q": "下列哪一项不属于课件总结的GFS四个特点？",
    "opts": [
      "A．采用中心服务器模式",
      "B．在用户态下实现",
      "C．提供完全兼容POSIX的标准接口",
      "D．不缓存数据"
    ],
    "ans": "C",
    "exp": "GFS只提供专用接口（以库文件形式提供），而非完整POSIX兼容接口；其余三项均是其特点。（知识点：GFS特点；专用接口）"
  },
  {
    "id": 5,
    "source": "官方100题",
    "topic": "GFS",
    "type": "single",
    "q": "GFS对下列哪类数据采取了缓存策略？",
    "opts": [
      "A．大块文件数据",
      "B．Master中的元数据",
      "C．客户端的全部数据流",
      "D．Chunk副本内容"
    ],
    "ans": "B",
    "exp": "GFS一般不缓存文件数据，但Master频繁操作元数据，将其保存在内存并压缩以提高效率。（知识点：不缓存数据；元数据缓存）"
  },
  {
    "id": 6,
    "source": "官方100题",
    "topic": "PowerDrill",
    "type": "single",
    "q": "PowerDrill主要面向的查询场景是？",
    "opts": [
      "A．周期性固定报表",
      "B．数据探索与ad hoc即席查询",
      "C．高并发点查询",
      "D．离线ETL批处理"
    ],
    "ans": "B",
    "exp": "数据探索中查询反复修正，ad hoc查询无法预先用索引优化，PowerDrill据此设计。（知识点：产生背景）"
  },
  {
    "id": 7,
    "source": "官方100题",
    "topic": "PowerDrill",
    "type": "single",
    "q": "PowerDrill统计大数据集基数（不同值个数）时采用的方法是？",
    "opts": [
      "A．精确count distinct",
      "B．Hyperloglog变种",
      "C．布隆过滤器",
      "D．RLE"
    ],
    "ans": "B",
    "exp": "精确基数统计在大数据下耗时，采用可保证一定精度的Hyperloglog变种估计，再据此选择可变比特位记录块id。（知识点：基数估计；变长编码）"
  },
  {
    "id": 8,
    "source": "官方100题",
    "topic": "Megastore",
    "type": "single",
    "q": "Megastore所有的表要么是实体组根表，要么是子表；子表必须具备的是？",
    "opts": [
      "A．全局索引",
      "B．参照根表的外键",
      "C．STORING子句",
      "D．独立行键前缀"
    ],
    "ans": "B",
    "exp": "子表必须声明参照根表的外键，同一实体组内可提供事务。（知识点：根表与子表；外键）"
  },
  {
    "id": 9,
    "source": "官方100题",
    "topic": "Megastore",
    "type": "single",
    "q": "下列哪种读会忽略日志状态、直接读取最新值，适合低延迟且容忍数据过期的场景？",
    "opts": [
      "A．current读",
      "B．snapshot读",
      "C．inconsistent读",
      "D．多数派读"
    ],
    "ans": "C",
    "exp": "inconsistent读忽略日志状态直接读最新值；current读保证所有已提交写生效，snapshot读最后完整提交点。（知识点：三种读）"
  },
  {
    "id": 10,
    "source": "官方100题",
    "topic": "Megastore",
    "type": "single",
    "q": "只存储Paxos日志而不存储实际数据、在无法形成决议时参与投票的副本是？",
    "opts": [
      "A．完整副本",
      "B．见证者副本",
      "C．只读副本",
      "D．协调者副本"
    ],
    "ans": "B",
    "exp": "见证者副本只存日志不存数据，用于投票；只读副本不能投票，只提供历史时间点数据。（知识点：三种副本）"
  },
  {
    "id": 11,
    "source": "官方100题",
    "topic": "MapReduce",
    "type": "single",
    "q": "MapReduce编程模型中，Map函数的输入和输出分别是？",
    "opts": [
      "A．输入一组键值对，输出单个数值",
      "B．输入in_key、in_value，输出一组中间<key,value>对",
      "C．输入排序结果，输出原始文件",
      "D．输入Reduce结果，输出Split"
    ],
    "ans": "B",
    "exp": "Map对原始数据进行处理，输出若干中间键值对；Reduce对相同key的value集合进行归并。（知识点：MapReduce编程模型）"
  },
  {
    "id": 12,
    "source": "官方100题",
    "topic": "MapReduce",
    "type": "single",
    "q": "MapReduce实现机制中，输入文件首先被分成M块，每块大小约为？",
    "opts": [
      "A．4KB~64KB",
      "B．16MB~64MB（可配置）",
      "C．1GB~2GB",
      "D．固定128MB且不可调"
    ],
    "ans": "B",
    "exp": "课件给出输入分片大小约16M~64MB，可通过参数调整。（知识点：MapReduce实现机制；Split）"
  },
  {
    "id": 13,
    "source": "官方100题",
    "topic": "MapReduce",
    "type": "single",
    "q": "Reduce Worker读取所有中间数据后，首先要做的关键操作是？",
    "opts": [
      "A．删除重复文件",
      "B．按中间key排序，使相同key的value聚集",
      "C．把数据复制回Master",
      "D．立即写最终输出且不调用Reduce函数"
    ],
    "ans": "B",
    "exp": "由于不同Map的相同key对应同一Reduce，需要排序（数据过大时使用外排序）将相同key聚到一起，再调用Reduce函数。（知识点：Shuffle排序；Reduce执行）"
  },
  {
    "id": 14,
    "source": "官方100题",
    "topic": "Bigtable",
    "type": "single",
    "q": "Bigtable行关键字的最大大小及行内操作的特点是？",
    "opts": [
      "A．不超过64KB；对行的读写具有原子性",
      "B．不超过64MB；支持跨表事务",
      "C．不超过1GB；只能追加",
      "D．无限制；不保证原子性"
    ],
    "ans": "A",
    "exp": "行关键字可为任意字符串但不超过64KB；Bigtable不支持一般跨表事务，但保证行级读写原子性。（知识点：行关键字；行原子性）"
  },
  {
    "id": 15,
    "source": "官方100题",
    "topic": "Bigtable",
    "type": "single",
    "q": "Bigtable将网址（如www.cnn.com）倒排为com.cnn.www存储，主要好处是？",
    "opts": [
      "A．加密网址并节省带宽",
      "B．使同一域名网页在表中连续存放，便于查找分析并提高压缩率",
      "C．便于按时间排序",
      "D．减少列族数量"
    ],
    "ans": "B",
    "exp": "倒排后同一地址域的网页在词典序下连续，既方便分析，又因前缀相似而提高压缩率。（知识点：行键设计；网址倒排）"
  },
  {
    "id": 16,
    "source": "官方100题",
    "topic": "Bigtable",
    "type": "single",
    "q": "Bigtable中较新的数据和较早的数据分别主要存储在？",
    "opts": [
      "A．GFS中的SSTable；内存表",
      "B．内存表（Memtable）；GFS中的SSTable",
      "C．Chubby；Bigtable日志",
      "D．本地磁盘；Chubby"
    ],
    "ans": "B",
    "exp": "新写入数据先进入内存中的有序缓冲Memtable，达到阈值后压缩为SSTable存入GFS。（知识点：Memtable与SSTable）"
  },
  {
    "id": 17,
    "source": "官方100题",
    "topic": "Chubby",
    "type": "single",
    "q": "Chubby保证副本间一致性所使用的核心算法是？",
    "opts": [
      "A．Raft",
      "B．Paxos",
      "C．Gossip",
      "D．两阶段提交"
    ],
    "ans": "B",
    "exp": "Chubby基于Paxos解决主服务器选举和读写一致性。（知识点：Paxos；Chubby一致性）"
  },
  {
    "id": 18,
    "source": "官方100题",
    "topic": "Dynamo",
    "type": "single",
    "q": "Dynamo数据备份采用的机制是？",
    "opts": [
      "A．参数可调的弱Quorum（Sloppy Quorum）机制",
      "B．单一副本加磁带备份",
      "C．由Master指定唯一副本",
      "D．同步双写且R+W=N"
    ],
    "ans": "A",
    "exp": "Dynamo用N、W、R可调的弱Quorum控制副本数、写成功副本数和读最小副本数；preference list节点数多于N。（知识点：弱Quorum；数据备份）"
  },
  {
    "id": 19,
    "source": "官方100题",
    "topic": "Dynamo",
    "type": "single",
    "q": "Dynamo处理临时故障（如节点假死、网络中断）采用的机制是？",
    "opts": [
      "A．Merkle哈希树",
      "B．Hinted Handoff（带监听的数据回传）",
      "C．直接丢弃写入",
      "D．等待人工重启"
    ],
    "ans": "B",
    "exp": "preference list中前N个节点某节点失效时，由第N+1个节点临时保存数据并监听，待原节点恢复后回传。（知识点：Hinted Handoff；临时故障）"
  },
  {
    "id": 20,
    "source": "官方100题",
    "topic": "云计算",
    "type": "single",
    "q": "通过互联网按需提供可动态伸缩的廉价计算服务，通常被称为？",
    "opts": [
      "A．网格计算",
      "B．云计算",
      "C．超级计算",
      "D．嵌入式计算"
    ],
    "ans": "B",
    "exp": "这是课件给出的云计算短定义；其长定义强调将任务分布在大量计算机构成的资源池上。（知识点：云计算定义）"
  },
  {
    "id": 21,
    "source": "官方100题",
    "topic": "云计算",
    "type": "single",
    "q": "在简化的IaaS实现机制中，系统管理模块的核心是？",
    "opts": [
      "A．用户计费",
      "B．负载均衡",
      "C．网页渲染",
      "D．数据加密"
    ],
    "ans": "B",
    "exp": "系统管理模块负责管理和分配所有可用资源，其核心是负载均衡。（知识点：IaaS实现机制；负载均衡）"
  },
  {
    "id": 22,
    "source": "官方100题",
    "topic": "Dapper",
    "type": "single",
    "q": "Dapper监控系统设计的两个基本要求是？",
    "opts": [
      "A．低开销和开源",
      "B．广泛可部署性与不间断监控",
      "C．强一致和高并发",
      "D．可视化和告警短信"
    ],
    "ans": "B",
    "exp": "两个基本要求是广泛可部署性（尽可能监控更多服务）和不间断监控（全天候运行以捕获难复现故障）。（知识点：Dapper设计要求）"
  },
  {
    "id": 23,
    "source": "官方100题",
    "topic": "Dapper",
    "type": "single",
    "q": "关于区间（Span）中的监控id（Trace id），下列说法正确的是？",
    "opts": [
      "A．树中每个区间各不相同",
      "B．同一棵监控树的所有区间共享，全局唯一且随机分配",
      "C．由父id顺序生成",
      "D．只在单台服务器内唯一"
    ],
    "ans": "B",
    "exp": "Trace id用于区分不同监控，对同一棵树的所有区间相同；Span id区分树内不同区间，parent id用于重建父子关系。（知识点：Span标识）"
  },
  {
    "id": 24,
    "source": "官方100题",
    "topic": "EC2 / S3",
    "type": "single",
    "q": "EC2中包含操作系统、服务器程序和应用配置、用于启动实例的模板称为？",
    "opts": [
      "A．EBS卷",
      "B．AMI机器映像",
      "C．快照",
      "D．密钥对"
    ],
    "ans": "B",
    "exp": "AMI是启动实例的模板，分为EBS支持和实例存储支持两类。（知识点：AMI）"
  },
  {
    "id": 25,
    "source": "官方100题",
    "topic": "EC2 / S3",
    "type": "single",
    "q": "实例自带的临时存储（Instance Store）中数据的特点是？",
    "opts": [
      "A．永久保存",
      "B．仅在实例生命周期内存在，实例故障或终止会丢失",
      "C．自动多副本跨区复制",
      "D．只能存对象"
    ],
    "ans": "B",
    "exp": "需长期保存的数据应使用EBS或S3。（知识点：实例存储）"
  },
  {
    "id": 26,
    "source": "官方100题",
    "topic": "Dremel",
    "type": "single",
    "q": "Dremel底层使用的统一分布式存储平台是？",
    "opts": [
      "A．Bigtable",
      "B．GFS",
      "C．Chubby",
      "D．Dynamo"
    ],
    "ans": "B",
    "exp": "Dremel使用GFS作为底层数据存储平台，以实现高效、可靠的数据存储。（知识点：Dremel技术支撑；GFS）"
  },
  {
    "id": 27,
    "source": "官方100题",
    "topic": "Dremel",
    "type": "single",
    "q": "Dremel数据重组所用有限状态机（FSM）中，一个状态对应于？",
    "opts": [
      "A．一个数据块的校验器",
      "B．一个字段的读取器（reader）",
      "C．一台叶子服务器",
      "D．一个查询分发器"
    ],
    "ans": "B",
    "exp": "一个字段的FSM状态对应该字段的reader，重复深度驱动状态之间的变迁。（知识点：数据重组；FSM）"
  },
  {
    "id": 28,
    "source": "官方100题",
    "topic": "Dremel",
    "type": "single",
    "q": "在课件给出的3000节点对比实验中，关于性能下列说法正确的是？",
    "opts": [
      "A．Dremel比面向记录的MapReduce读取了更多数据",
      "B．由面向记录转为列存储使MR性能提升约一个数量级，使用Dremel又提升约一个数量级",
      "C．Dremel将查询从秒级提高到小时级",
      "D．三者读取的数据量完全相同"
    ],
    "ans": "B",
    "exp": "MR从记录存储转到列状存储由小时级降到分钟级，Dremel进一步由分钟级降到秒级；列存仅读约0.5TB而记录存储读87TB。（知识点：Dremel性能分析；列存储）"
  },
  {
    "id": 29,
    "source": "官方100题",
    "topic": "TFS",
    "type": "single",
    "q": "TFS把大量小文件在内部合并成的大文件称为？",
    "opts": [
      "A．Chunk",
      "B．Block",
      "C．Tablet",
      "D．Segment"
    ],
    "ans": "B",
    "exp": "小文件合并为Block，类似GFS的Chunk；定位Block用一级索引，Block内文件用二级索引。（知识点：Block；二级索引）"
  },
  {
    "id": 30,
    "source": "官方100题",
    "topic": "OceanBase",
    "type": "single",
    "q": "OceanBase客户端访问方式与下列哪种数据库高度兼容，原有应用可较平滑迁移？",
    "opts": [
      "A．Oracle",
      "B．MySQL",
      "C．SQL Server",
      "D．Redis"
    ],
    "ans": "B",
    "exp": "支持MySQL协议、JDBC、C客户端，基于MySQL开发的应用和工具可直接迁移。（知识点：客户端兼容性）"
  },
  {
    "id": 31,
    "source": "官方100题",
    "topic": "GAE",
    "type": "judge",
    "q": "在GAE上开发应用时，程序员仍需自行搭建和维护服务器运行环境。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "错",
    "exp": "GAE屏蔽运行环境设置，程序员只需专注应用代码，平台自动扩展和升级。（知识点：PaaS特点）"
  },
  {
    "id": 32,
    "source": "官方100题",
    "topic": "GAE",
    "type": "judge",
    "q": "GAE应用只能通过平台提供的URL抓取API和邮件API访问其他计算机，外部连接也只能走HTTP/HTTPS标准接口。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "这是沙盒网络隔离的重要限制。（知识点：网络限制）"
  },
  {
    "id": 33,
    "source": "官方100题",
    "topic": "GFS",
    "type": "judge",
    "q": "GFS采用昂贵的高可靠小型机来构建存储集群，通过硬件保证不出故障。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "错",
    "exp": "GFS的新颖之处在于采用廉价商用机，并把容错交给软件，将服务器故障视为正常现象。（知识点：GFS设计理念）"
  },
  {
    "id": 34,
    "source": "官方100题",
    "topic": "GFS",
    "type": "judge",
    "q": "新的Chunk Server加入GFS集群时，只需作为裸机接入并注册到Master，即可自动安装运行。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "这是GFS节点动态加入技术，Chunk Server之间无直接依赖，扩展方便。（知识点：节点动态加入）"
  },
  {
    "id": 35,
    "source": "官方100题",
    "topic": "GFS",
    "type": "judge",
    "q": "GFS主服务器需要持久化保存每个块所有副本的精确位置，且这些位置在重启后不能丢失。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "错",
    "exp": "块位置信息由ChunkServer通过心跳上报，Master启动后可重建；Master持久化的主要是命名空间和文件—块映射等元数据。（知识点：Master元数据；心跳）"
  },
  {
    "id": 36,
    "source": "官方100题",
    "topic": "PowerDrill",
    "type": "judge",
    "q": "在ad hoc查询场景下，传统关系数据库依赖的预建索引通常难以发挥作用。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "查询在使用时才产生，无法预先针对其建立索引，因此PowerDrill依靠分块裁剪。（知识点：ad hoc查询）"
  },
  {
    "id": 37,
    "source": "官方100题",
    "topic": "Megastore",
    "type": "judge",
    "q": "快速写是指一次写成功后，下一次写可跳过Paxos准备阶段直接进入接受阶段。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "成功写意味着已知下一日志位置，可跳过prepare；leader用于裁决0号提议。（知识点：快速写）"
  },
  {
    "id": 38,
    "source": "官方100题",
    "topic": "Megastore",
    "type": "judge",
    "q": "若一次写未被所有副本接受，相关实体组会从协调者中失效；失效信息总是安全的，而生效信息必须依靠日志序号谨慎处理竞争。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "失效保证协调者只跟踪已观察到全部Paxos写的副本；通过时间戳/序列号防止旧生效覆盖新失效。（知识点：失效；竞争条件）"
  },
  {
    "id": 39,
    "source": "官方100题",
    "topic": "MapReduce",
    "type": "judge",
    "q": "MapReduce封装了并行处理、容错处理、本地化计算和负载均衡等细节，并提供简单而强大的接口。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "这是MapReduce相对传统分布式程序设计的重要优势。（知识点：MapReduce特点）"
  },
  {
    "id": 40,
    "source": "官方100题",
    "topic": "MapReduce",
    "type": "judge",
    "q": "Reduce Worker通过远程过程调用从Map Worker的本地磁盘读取中间数据，这一过程常被称为Shuffle的一部分。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "Master把中间结果位置告知Reduce后，Reduce通过RPC远程读取并排序。（知识点：远程读取；Shuffle）"
  },
  {
    "id": 41,
    "source": "官方100题",
    "topic": "Bigtable",
    "type": "judge",
    "q": "Bigtable支持一般意义上的跨表事务，但不能保证单行读写的原子性。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "错",
    "exp": "恰好相反：Bigtable不支持一般跨表事务，但保证对行的读写操作具有原子性。（知识点：事务与原子性）"
  },
  {
    "id": 42,
    "source": "官方100题",
    "topic": "Bigtable",
    "type": "judge",
    "q": "Bigtable每个子表服务器使用独立的多个日志文件，且不同子表的SSTable绝不能共享。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "错",
    "exp": "Bigtable采用共享日志，每个子表服务器通常只有一个日志文件，子表日志只是其片段；不同子表的SSTable可以共享。（知识点：共享日志；SSTable共享）"
  },
  {
    "id": 43,
    "source": "官方100题",
    "topic": "Chubby",
    "type": "judge",
    "q": "Chubby的代理（Proxy）技术既能减少KeepAlive和读请求负载，也能显著减少写操作通信量。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "错",
    "exp": "代理不能减少写操作通信量；但统计表明写请求占比极小。分区可减少读写通信量，却不能减少KeepAlive通信量。（知识点：性能优化；代理与分区）"
  },
  {
    "id": 44,
    "source": "官方100题",
    "topic": "Chubby",
    "type": "judge",
    "q": "KeepAlive请求由客户端发起，主服务器可让其阻塞到租约接近到期再回复，从而以较少交互维持租约并传递事件。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "KeepAlive兼具租约续期和事件通知作用。（知识点：KeepAlive机制）"
  },
  {
    "id": 45,
    "source": "官方100题",
    "topic": "Dynamo",
    "type": "judge",
    "q": "Dynamo采用完全分布式、去中心化的架构，其底层存储也使用无中心模式。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "为保证稳定性，Amazon平台和Dynamo都采用无中心设计，这与GFS的Master中心模式形成对比。（知识点：去中心化架构）"
  },
  {
    "id": 46,
    "source": "官方100题",
    "topic": "Dynamo",
    "type": "judge",
    "q": "Merkle树比较时若根哈希相同，说明参与比较的对应数据整体一致；若不同，则自顶向下继续比较以定位差异叶子。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "这使节点间同步只需传输差异部分的哈希与数据，显著减少传输量。（知识点：Merkle树一致性检测）"
  },
  {
    "id": 47,
    "source": "官方100题",
    "topic": "云计算",
    "type": "judge",
    "q": "云计算本质上可以看作分布式计算的一种实现方式，天然适配MapReduce等并行计算模型。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "课件指出云计算基于分布式系统，为并行计算提供基础设施，并行计算又提升云资源利用率。（知识点：并行分布式与云计算关系）"
  },
  {
    "id": 48,
    "source": "官方100题",
    "topic": "云计算",
    "type": "judge",
    "q": "超级计算机与云计算都以提供通用、按需的商业计算服务为主要目标。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "错",
    "exp": "超算追求极致性能以解决特定复杂问题，通常由特定机构拥有；云提供通用服务、由服务商运营、用户更广泛。（知识点：云计算与超算区别）"
  },
  {
    "id": 49,
    "source": "官方100题",
    "topic": "Dapper",
    "type": "judge",
    "q": "Dapper要求监控系统对应用程序员尽可能透明，核心监控功能由轻量级库和通用线程、控制流、RPC代码库实现。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "轻量级核心库实现区间创建、抽样和本地日志记录，使监控基本对应用层透明。（知识点：轻量级核心库）"
  },
  {
    "id": 50,
    "source": "官方100题",
    "topic": "Dapper",
    "type": "judge",
    "q": "Dapper只跟踪单机内函数调用，无法跨服务、跨机器关联一次请求。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "错",
    "exp": "Dapper正是为大规模分布式系统设计，通过RPC埋点和全局Trace ID跨进程、跨节点关联。（知识点：分布式跟踪）"
  },
  {
    "id": 51,
    "source": "官方100题",
    "topic": "EC2 / S3",
    "type": "judge",
    "q": "同一AMI只能启动一种固定计算和存储能力的实例。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "错",
    "exp": "同一AMI可创建不同类型（计算、内存、存储优化等）的实例，并可按需调整类型。（知识点：实例）"
  },
  {
    "id": 52,
    "source": "官方100题",
    "topic": "EC2 / S3",
    "type": "judge",
    "q": "为提高容灾能力，用户最好把多个实例分布在同一地理区域的不同可用区域乃至不同地理区域。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "各可用区域有独立供电和冷却，故障相互隔离；跨区部署降低同时失效概率。（知识点：区域与可用区）"
  },
  {
    "id": 53,
    "source": "官方100题",
    "topic": "Dremel",
    "type": "judge",
    "q": "Dremel的设计目标是完全取代MapReduce，二者应用场景完全相同。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "错",
    "exp": "课件小结明确指出Dremel与MapReduce相互补充而非互相替代。（知识点：Dremel与MapReduce关系）"
  },
  {
    "id": 54,
    "source": "官方100题",
    "topic": "Dremel",
    "type": "judge",
    "q": "在数据重组的FSM中，一次状态变化从开始到结束的完整过程，正好对应一条记录装配的全过程。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "课件指出一个FSM状态变化的始终就是一条记录装配的全过程。（知识点：FSM数据重组）"
  },
  {
    "id": 55,
    "source": "官方100题",
    "topic": "Dremel",
    "type": "judge",
    "q": "Dremel的列式存储只需读取查询涉及的列，可减少IO并利于压缩。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "列存是其分析性能的重要基础。（知识点：列存优点）"
  },
  {
    "id": 56,
    "source": "官方100题",
    "topic": "TFS",
    "type": "judge",
    "q": "TFS写入时只要有一个Block副本写成功即可返回成功。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "错",
    "exp": "与GFS类似，必须所有Block副本都写入成功才算成功。（知识点：副本写入）"
  },
  {
    "id": 57,
    "source": "官方100题",
    "topic": "TFS",
    "type": "judge",
    "q": "TFS文件名中编码了一级、二级索引等定位信息，客户端在写入文件前需要先向NameServer申请文件名。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "申请文件名后，客户端可直接由文件名解析出Block与块内位置，简化后续访问。（知识点：TFS文件名；写入流程）"
  },
  {
    "id": 58,
    "source": "官方100题",
    "topic": "OceanBase",
    "type": "judge",
    "q": "ChunkServer执行表格扫描时只需读取本地基准数据，不需要读取UpdateServer上的修改增量。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "错",
    "exp": "扫描时需要从UPS读取修改增量并与本地基准数据合并，才能得到最新结果。（知识点：读流程；增量合并）"
  },
  {
    "id": 59,
    "source": "官方100题",
    "topic": "GAE",
    "type": "fill",
    "q": "GAE由Python应用服务器群、（　　）数据库和（　　）数据存储服务等组成，提供一体化可自动升级的在线应用服务。",
    "opts": [],
    "ans": "Bigtable　／　GFS",
    "exp": "（知识点：GAE基础）",
    "acceptGroups": [
      [
        "BIGTABLE"
      ],
      [
        "GFS"
      ]
    ]
  },
  {
    "id": 60,
    "source": "官方100题",
    "topic": "GAE",
    "type": "fill",
    "q": "GAE服务器群提供的主要服务包括Memcache、Images、（　　）、E-mail和（　　）等。",
    "opts": [],
    "ans": "URLfetch　／　Data Store",
    "exp": "（知识点：服务器群服务）",
    "acceptGroups": [
      [
        "URLFETCH",
        "URL抓取"
      ],
      [
        "DATA STORE",
        "DATASTORE"
      ]
    ]
  },
  {
    "id": 61,
    "source": "官方100题",
    "topic": "GFS",
    "type": "fill",
    "q": "GFS通过（　　）日志提供容错，Master还提供远程（　　）备份以防止主服务器彻底故障。",
    "opts": [],
    "ans": "操作　／　实时",
    "exp": "（知识点：Master容错）",
    "acceptGroups": [
      [
        "操作"
      ],
      [
        "实时"
      ]
    ]
  },
  {
    "id": 62,
    "source": "官方100题",
    "topic": "GFS",
    "type": "fill",
    "q": "GFS在系统管理上采用蓄电池代替传统的（　　）以降低能耗成本。",
    "opts": [],
    "ans": "UPS",
    "exp": "（知识点：节能技术）",
    "acceptGroups": [
      [
        "UPS"
      ]
    ]
  },
  {
    "id": 63,
    "source": "官方100题",
    "topic": "PowerDrill",
    "type": "fill",
    "q": "PowerDrill开发团队的两个基本假设：绝大多数查询是（　　）和一致的；表中只有（　　）部分经常被使用。",
    "opts": [],
    "ans": "类似　／　一小（很少）",
    "exp": "（知识点：两个假设）",
    "acceptGroups": [
      [
        "类似"
      ],
      [
        "一小",
        "很少",
        "小"
      ]
    ]
  },
  {
    "id": 64,
    "source": "官方100题",
    "topic": "PowerDrill",
    "type": "fill",
    "q": "PowerDrill采用双层数据字典：（　　）字典保存global-id与真实值的对应；每个块由（　　）字典和块（　　）组成，查询需两层映射。",
    "opts": [],
    "ans": "全局　／　块　／　元素",
    "exp": "（知识点：双层字典结构）",
    "acceptGroups": [
      [
        "全局"
      ],
      [
        "块"
      ],
      [
        "元素"
      ]
    ]
  },
  {
    "id": 65,
    "source": "官方100题",
    "topic": "Megastore",
    "type": "fill",
    "q": "Megastore底层数据和日志都存储在（　　）中；为支持远距离同步复制，它改进了（　　）算法。",
    "opts": [],
    "ans": "Bigtable　／　Paxos",
    "exp": "（知识点：存储底座；复制协议）",
    "acceptGroups": [
      [
        "BIGTABLE"
      ],
      [
        "PAXOS"
      ]
    ]
  },
  {
    "id": 66,
    "source": "官方100题",
    "topic": "Megastore",
    "type": "fill",
    "q": "属性的约束可以设置为必需的、（　　）的和可重复的；索引按作用域分为（　　）索引和（　　）索引。",
    "opts": [],
    "ans": "可选　／　局部　／　全局",
    "exp": "（知识点：属性约束；索引分类）",
    "acceptGroups": [
      [
        "可选",
        "OPTIONAL"
      ],
      [
        "局部"
      ],
      [
        "全局"
      ]
    ]
  },
  {
    "id": 67,
    "source": "官方100题",
    "topic": "MapReduce",
    "type": "fill",
    "q": "在26字母字符串排序案例中，Map阶段按首字母把字符串分配到（　　）个桶中，随后启动（　　）个Reduce分别处理对应首字母的字符串。",
    "opts": [],
    "ans": "26　／　26",
    "exp": "（知识点：排序案例；桶排序）",
    "acceptGroups": [
      [
        "26"
      ]
    ]
  },
  {
    "id": 68,
    "source": "官方100题",
    "topic": "Bigtable",
    "type": "fill",
    "q": "Bigtable按行键字典序组织，行区间被划分为若干（　　）（子表/tablet），其底层数据文件采用（　　）格式存储在GFS上，并依赖（　　）进行主服务器选举和元数据管理。",
    "opts": [],
    "ans": "Tablet　／　SSTable　／　Chubby",
    "exp": "（知识点：Tablet；SSTable；Chubby依赖）",
    "acceptGroups": [
      [
        "TABLET",
        "子表"
      ],
      [
        "SSTABLE"
      ],
      [
        "CHUBBY"
      ]
    ]
  },
  {
    "id": 69,
    "source": "官方100题",
    "topic": "Chubby",
    "type": "fill",
    "q": "Paxos决议分为两个阶段：（　　）阶段（prepare/promise）和（　　）阶段（accept）。",
    "opts": [],
    "ans": "准备　／　提出（接受）",
    "exp": "（知识点：Paxos两阶段）",
    "acceptGroups": [
      [
        "准备",
        "PREPARE"
      ],
      [
        "提出",
        "接受",
        "ACCEPT"
      ]
    ]
  },
  {
    "id": 70,
    "source": "官方100题",
    "topic": "Chubby",
    "type": "fill",
    "q": "为避免多个proposer相互用更大编号提案打断对方而陷入（　　），Paxos通常选举一个唯一的（　　）（主proposer）来提出提案。",
    "opts": [],
    "ans": "活锁　／　president 或 领导者 或 leader",
    "exp": "（知识点：活锁；proposer选举）",
    "acceptGroups": [
      [
        "活锁",
        "LIVELOCK"
      ],
      [
        "PRESIDENT",
        "领导者",
        "LEADER",
        "主提议"
      ]
    ]
  },
  {
    "id": 71,
    "source": "官方100题",
    "topic": "Dynamo",
    "type": "fill",
    "q": "Dynamo存储节点呈无中心的（　　）状分布；执行一次读写操作的节点称为（　　），通常是preference list上的第一个节点。",
    "opts": [],
    "ans": "环　／　coordinator（协调节点）",
    "exp": "（知识点：Dynamo节点与协调者）",
    "acceptGroups": [
      [
        "环"
      ],
      [
        "COORDINATOR",
        "协调"
      ]
    ]
  },
  {
    "id": 72,
    "source": "官方100题",
    "topic": "云计算",
    "type": "fill",
    "q": "AWS的收费服务项目包括存储空间、（　　）、CPU资源以及（　　）；Google以论文形式公开的云计算三大法宝是GFS、MapReduce和（　　）。",
    "opts": [],
    "ans": "带宽　／　月租费　／　Bigtable",
    "exp": "（知识点：AWS服务；Google三大法宝）",
    "acceptGroups": [
      [
        "带宽"
      ],
      [
        "月租"
      ],
      [
        "BIGTABLE"
      ]
    ]
  },
  {
    "id": 73,
    "source": "官方100题",
    "topic": "Dapper",
    "type": "fill",
    "q": "Dapper的两项关键技术是轻量级（　　）和（　　）技术。",
    "opts": [],
    "ans": "核心功能库　／　二次抽样",
    "exp": "（知识点：关键性技术）",
    "acceptGroups": [
      [
        "核心功能库",
        "核心库"
      ],
      [
        "二次抽样"
      ]
    ]
  },
  {
    "id": 74,
    "source": "官方100题",
    "topic": "Dapper",
    "type": "fill",
    "q": "Dapper监控数据只存储RPC（　　）的名称，不存储任何RPC（　　）数据，并通过应用层注释提供选择性数据开放机制。",
    "opts": [],
    "ans": "方法　／　负载（payload）",
    "exp": "（知识点：安全与隐私；Opt-in）",
    "acceptGroups": [
      [
        "方法"
      ],
      [
        "负载",
        "PAYLOAD"
      ]
    ]
  },
  {
    "id": 75,
    "source": "官方100题",
    "topic": "EC2 / S3",
    "type": "fill",
    "q": "EC2采用（　　）组控制入站流量，未指定时分配默认组，默认组只接受（　　）成员的消息；登录实例使用SSH（　　）对。",
    "opts": [],
    "ans": "安全（Security）　／　组内　／　密钥",
    "exp": "（知识点：安全组；SSH密钥）",
    "acceptGroups": [
      [
        "安全",
        "SECURITY"
      ],
      [
        "组内"
      ],
      [
        "密钥"
      ]
    ]
  },
  {
    "id": 76,
    "source": "官方100题",
    "topic": "Dremel",
    "type": "fill",
    "q": "Dremel使用（　　）格式描述嵌套消息结构（字段、重复约束等）；重复级别为（　　）表示新记录的开始（根级重复）。",
    "opts": [],
    "ans": "Schema（模式/Protocol Buffers）　／　0",
    "exp": "（知识点：Schema；重复级别语义）",
    "acceptGroups": [
      [
        "SCHEMA",
        "模式",
        "PROTOCOL BUFFERS",
        "PROTOBUF"
      ],
      [
        "0"
      ]
    ]
  },
  {
    "id": 77,
    "source": "官方100题",
    "topic": "TFS",
    "type": "fill",
    "q": "定位Block的信息称为（　　）级索引，Block内部的文件定位信息称为（　　）级索引；这些索引信息包含在TFS（　　）中。",
    "opts": [],
    "ans": "一　／　二　／　文件名",
    "exp": "（知识点：两级索引；TFS文件名）",
    "acceptGroups": [
      [
        "一",
        "1"
      ],
      [
        "二",
        "2"
      ],
      [
        "文件名"
      ]
    ]
  },
  {
    "id": 78,
    "source": "官方100题",
    "topic": "OceanBase",
    "type": "fill",
    "q": "OceanBase主要由客户端、（　　）、UpdateServer、（　　）和MergeServer五部分组成。",
    "opts": [],
    "ans": "RootServer　／　ChunkServer",
    "exp": "（知识点：系统架构）",
    "acceptGroups": [
      [
        "ROOTSERVER"
      ],
      [
        "CHUNKSERVER"
      ]
    ]
  },
  {
    "id": 79,
    "source": "官方100题",
    "topic": "OceanBase",
    "type": "fill",
    "q": "基准数据按主键（row key）划分为（　　），保存3副本；过小的会被（　　），过大的会被（　　）。",
    "opts": [],
    "ans": "tablet　／　合并　／　分裂",
    "exp": "（知识点：tablet分段）",
    "acceptGroups": [
      [
        "TABLET",
        "子表"
      ],
      [
        "合并"
      ],
      [
        "分裂"
      ]
    ]
  },
  {
    "id": 101,
    "source": "课件补充",
    "topic": "AWS 数据库/生态",
    "type": "single",
    "q": "Amazon SimpleDB 的数据组织层次自顶向下依次是？",
    "opts": [
      "A．表 → 行 → 列 → 单元格",
      "B．域(Domain) → 条目(Item) → 属性(Attribute) → 值(Value)",
      "C．桶 → 对象 → 键 → 版本号",
      "D．实体组 → 根表 → 子表 → 外键"
    ],
    "ans": "B",
    "exp": "SimpleDB 采用树状组织：域 → 条目 → 属性 → 值，且一个属性可以包含多个值并自动索引。（PPT 3.4）"
  },
  {
    "id": 102,
    "source": "课件补充",
    "topic": "AWS 数据库/生态",
    "type": "single",
    "q": "关于 Amazon SimpleDB 中每个属性值的大小限制及大文件处理策略，正确的是？",
    "opts": [
      "A．单属性值无大小限制，可直接存高清视频",
      "B．单属性值不超过 1 KB，较大数据应存 S3 而在 SimpleDB 保存指针",
      "C．单属性值上限 64 MB，存放在 EBS 中",
      "D．仅允许单值属性，不支持多值"
    ],
    "ans": "B",
    "exp": "课件明确指出 SimpleDB 每个属性值不能超过 1 KB，存储范围有限，大文件应存 S3，SimpleDB 仅保存指向文件位置的指针。（PPT 3.4）"
  },
  {
    "id": 103,
    "source": "课件补充",
    "topic": "AWS 数据库/生态",
    "type": "single",
    "q": "与 SimpleDB 相比，Amazon DynamoDB 的主要改进特点不包括？",
    "opts": [
      "A．取消了每张表的数据大小限制，自动分布数据和负载",
      "B．允许用户自主选择弱一致性或强一致性读",
      "C．以表为基本单位且无需预定义模式",
      "D．强制要求跨多表复杂 SQL JOIN 事务"
    ],
    "ans": "D",
    "exp": "DynamoDB 是托管非关系型键值服务，取消表大小限制、自动分片、支持可选一致读，但并非传统复杂 SQL JOIN 数据库。（PPT 3.4）"
  },
  {
    "id": 104,
    "source": "课件补充",
    "topic": "AWS 数据库/生态",
    "type": "single",
    "q": "Amazon RDS 将 MySQL 移植到集群中以提升可扩展性，采用的关键架构手段包括？",
    "opts": [
      "A．表单水平划分(Sharding)与主从备份(读写分离)",
      "B．仅依赖单台超级小型机纵向升级",
      "C．把全部数据合并到单个 64 MB Chunk",
      "D．仅支持内存计算不落盘"
    ],
    "ans": "A",
    "exp": "RDS 基于 Share-Nothing 集群思路，通过 Sharding（分表）分散数据量、主从备份提升读扩展与可靠性。（PPT 3.5）"
  },
  {
    "id": 105,
    "source": "课件补充",
    "topic": "AWS 数据库/生态",
    "type": "single",
    "q": "Share-Nothing（无共享）分布式架构的核心特征是？",
    "opts": [
      "A．所有节点共享同一块物理内存和磁盘",
      "B．每个节点拥有独立的 CPU、内存和硬盘，通过网络协作",
      "C．所有节点共享同一个 Master 锁表",
      "D．只能用于离线批处理"
    ],
    "ans": "B",
    "exp": "Share-Nothing 中各节点互不共享 CPU/内存/硬盘，易于水平扩展。（PPT 3.5 & 3.8）"
  },
  {
    "id": 106,
    "source": "课件补充",
    "topic": "AWS 数据库/生态",
    "type": "single",
    "q": "Amazon SQS（简单队列服务）基本模型的三个核心组成部分是？",
    "opts": [
      "A．桶、对象、键",
      "B．系统组件(Component)、队列(Queue)、消息(Message)",
      "C．主节点、从节点、见证者",
      "D．交换器、路由表、子网"
    ],
    "ans": "B",
    "exp": "SQS 作为分布式系统组件间异步解耦通信桥梁，由系统组件、队列、消息三部分组成。（PPT 3.5/3.6）"
  },
  {
    "id": 107,
    "source": "课件补充",
    "topic": "AWS 数据库/生态",
    "type": "judge",
    "q": "在 AWS SQS 中，消息被某个消费者接收后在「可见性超时」期间暂时不可见；若处理失败且未用接收句柄删除，超时后消息会重新变为可见。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "可见性超时防止消息被并发重复消费，同时保证消费者故障后消息不会丢失（消息在队列中最长保留约 4 天）。（PPT 3.5/3.6）"
  },
  {
    "id": 108,
    "source": "课件补充",
    "topic": "AWS 数据库/生态",
    "type": "judge",
    "q": "AWS SQS 底层冗余存储消息，采用加权随机分布取样，因此课件明确指出 SQS 天然严格保证所有消息按 FIFO 顺序到达。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "错",
    "exp": "课件指出 SQS 采用加权随机分布取样，无法保证先进入的消息一定最先到达，有顺序需求需在消息内自行加序列号。（PPT 3.5/3.6）"
  },
  {
    "id": 109,
    "source": "课件补充",
    "topic": "AWS 数据库/生态",
    "type": "single",
    "q": "Amazon CloudFront 借助分布在全球的边缘节点加速内容访问，它本质上属于哪类服务？",
    "opts": [
      "A．内容分发网络 (CDN)",
      "B．分布式锁服务",
      "C．实时流计算引擎",
      "D．关系型数据库"
    ],
    "ans": "A",
    "exp": "CloudFront 通过全球边缘节点缓存 S3/源服务器内容并就近分发，起到 CDN 与智能 DNS 负载均衡作用。（PPT 3.5/3.7）"
  },
  {
    "id": 110,
    "source": "课件补充",
    "topic": "AWS 数据库/生态",
    "type": "single",
    "q": "下列关于 AWS 其他服务的匹配中，完全正确的一项是？",
    "opts": [
      "A．Route 53=列式数据仓库；Redshift=DNS解析",
      "B．CloudFormation=按模板创建资源环境；Elastic Beanstalk=快速部署应用",
      "C．Kinesis=邮件服务；SES=实时数据流分析",
      "D．VPC=众包人计算；土耳其机器人=虚拟私有网络"
    ],
    "ans": "B",
    "exp": "Route 53 是 DNS、Redshift 是列式数仓、Kinesis 是实时数据流、SES 是邮件、VPC 是隔离网络、土耳其机器人是众包人计算。（PPT 3.8）"
  },
  {
    "id": 111,
    "source": "课件补充",
    "topic": "EC2 / S3",
    "type": "single",
    "q": "AWS S3 用于验证服务请求发送者合法身份的机制，以及 S3 ACL 的特点分别是？",
    "opts": [
      "A．明文密码；ACL 自动向下继承",
      "B．HMAC-SHA1 数字签名；ACL 不具有继承性",
      "C．仅靠 IP 白名单；ACL 强制全局继承",
      "D．Paxos 投票；无访问控制"
    ],
    "ans": "B",
    "exp": "S3 使用 Access Key ID + Secret Access Key 进行 HMAC-SHA1 签名认证，且课件明确强调「S3 的 ACL 不具有继承性」。（PPT 3.2/3.3）"
  },
  {
    "id": 112,
    "source": "课件补充",
    "topic": "EC2 / S3",
    "type": "judge",
    "q": "在 AWS EC2 中，弹性 IP（Elastic IP）与账户绑定而非永久绑定单个实例，故障时可迅速重绑到备用实例。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "私有 IP 用于内部通信，公有 IP 随实例变动，弹性 IP 可在实例间灵活重映射以屏蔽故障。（PPT 3.2）"
  },
  {
    "id": 113,
    "source": "课件补充",
    "topic": "AWS 数据库/生态",
    "type": "single",
    "q": "关于传统关系数据库与非关系型数据库（NoSQL）在 CAP 原则上的典型权衡，课件总结正确的是？",
    "opts": [
      "A．关系数据库侧重 C 和 A，P 较弱；非关系型侧重 A 和 P，C 较弱",
      "B．二者都同时 100% 满足 C、A、P 三者",
      "C．非关系型数据库完全放弃可用性 A",
      "D．关系数据库可扩展性远强于非关系型数据库"
    ],
    "ans": "A",
    "exp": "PPT 3.4 第 3 页表格明确给出：传统关系库满足 C 和 A、在 P 方面较弱；非关系型满足 A 和 P、在 C 方面较弱（多采用最终一致性）。"
  },
  {
    "id": 114,
    "source": "课件补充",
    "topic": "虚拟化与OpenStack",
    "type": "single",
    "q": "在服务器虚拟化的两种典型层次架构中，Hypervisor 直接运行在底层物理硬件之上、不依赖主机操作系统的是？",
    "opts": [
      "A．寄居式虚拟化（Type-2）",
      "B．裸机式虚拟化（Type-1）",
      "C．应用容器化",
      "D．桌面虚拟化"
    ],
    "ans": "B",
    "exp": "裸机式（Type-1）：硬件 → Hypervisor → 客户机，效率高；寄居式（Type-2）：硬件 → Host OS → VMM → 客户机，多一层开销。（PPT 7）"
  },
  {
    "id": 115,
    "source": "课件补充",
    "topic": "虚拟化与OpenStack",
    "type": "single",
    "q": "需要修改客户机操作系统内核代码、使其与虚拟化层协同从而降低虚拟化性能损耗的技术称为？",
    "opts": [
      "A．完全虚拟化",
      "B．半虚拟化（准虚拟化）",
      "C．网络隔离",
      "D．超融合"
    ],
    "ans": "B",
    "exp": "完全虚拟化无需修改 Guest OS（靠动态指令转换模拟硬件，兼容性好）；半虚拟化通过修改 OS 代码降低损耗。（PPT 7）"
  },
  {
    "id": 116,
    "source": "课件补充",
    "topic": "虚拟化与OpenStack",
    "type": "single",
    "q": "在 Xen 等服务器内存虚拟化隔离机制中，地址映射的三层关系是？",
    "opts": [
      "A．虚拟地址 → 伪物理内存(中间地址) → 真实机器内存(物理地址)",
      "B．MAC地址 → IP地址 → 端口号",
      "C．行键 → 列族 → 时间戳",
      "D．块元素 → 块字典 → 全局字典"
    ],
    "ans": "A",
    "exp": "Xen 引入中间地址（伪物理内存）把不连续物理内存以连续方式呈现给 Guest OS，配合 MMU 实现内存隔离。（PPT 7）"
  },
  {
    "id": 117,
    "source": "课件补充",
    "topic": "虚拟化与OpenStack",
    "type": "single",
    "q": "虚拟机实时迁移（Live Migration）中，通过不断迭代预拷贝内存页以极大幅度缩短停机时间、但反复被修改的脏页可能多次重传的组合策略是？",
    "opts": [
      "A．纯 Stop-and-Copy",
      "B．Push（预复制）+ Stop-and-Copy",
      "C．仅 Pull",
      "D．离线冷迁移"
    ],
    "ans": "B",
    "exp": "纯 Stop-and-Copy 停机时间长；Push + Stop-and-Copy 显著缩短停机时间，代价是频繁写脏页需多次传输；Stop-and-Copy + Pull 总迁移时间长。（PPT 7）"
  },
  {
    "id": 118,
    "source": "课件补充",
    "topic": "虚拟化与OpenStack",
    "type": "judge",
    "q": "虚拟机在局域网内实时迁移后，可通过发送 ARP 重定向包将虚拟机 IP 与目标宿主机 MAC 绑定，且存储通常借助 NAS 共享而非真正跨网搬迁整盘数据。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "ARP 重定向保持网络与 TCP 连接不断，共享存储（如 NAS）避免搬运海量磁盘数据占用带宽与时间。（PPT 7）"
  },
  {
    "id": 119,
    "source": "课件补充",
    "topic": "虚拟化与OpenStack",
    "type": "single",
    "q": "课件介绍的存储虚拟化三种主要实现方式是？",
    "opts": [
      "A．基于主机、基于存储设备、基于网络",
      "B．基于应用、基于浏览器、基于数据库",
      "C．基于单副本、双副本、三副本",
      "D．基于 IaaS、PaaS、SaaS"
    ],
    "ans": "A",
    "exp": "存储虚拟化分为基于主机（LVM，性价比高但扩展弱）、基于存储设备（控制器内置，难跨厂商级联）和基于网络（互连/路由器）。（PPT 7）"
  },
  {
    "id": 120,
    "source": "课件补充",
    "topic": "虚拟化与OpenStack",
    "type": "single",
    "q": "在 OpenStack 开源虚拟化平台的三大核心服务中，Nova、Swift、Glance 分别负责？",
    "opts": [
      "A．镜像管理、计算调度、对象存储",
      "B．计算服务、对象存储、镜像管理",
      "C．对象存储、网络转发、身份认证",
      "D．关系数据库、消息队列、监控追踪"
    ],
    "ans": "B",
    "exp": "Nova 管理虚拟机实例生命周期，Swift 提供可扩展对象存储，Glance 提供镜像目录仓库连接 Nova 与 Swift。（PPT 7）"
  },
  {
    "id": 121,
    "source": "课件补充",
    "topic": "虚拟化与OpenStack",
    "type": "judge",
    "q": "OpenStack 的 Nova 组件自身直接实现底层硬件虚拟化，因此无需借助 Libvirt 或其他 Hypervisor。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "错",
    "exp": "课件明确指出 Nova 并不具有虚拟化能力，而是通过 Libvirt API 统一调用底层 Xen、KVM、QEMU 等 Hypervisor，各模块间通过 RabbitMQ 以 RPC 通信。（PPT 7）"
  },
  {
    "id": 122,
    "source": "课件补充",
    "topic": "虚拟化与OpenStack",
    "type": "single",
    "q": "在 OpenStack Swift 对象存储架构中，用于记录存储对象与物理存储位置映射关系的最重要组件是？",
    "opts": [
      "A．Ring",
      "B．Registry Server",
      "C．NameServer",
      "D．RootServer"
    ],
    "ans": "A",
    "exp": "Swift 的 Ring 是最重要组件，负责对象到物理位置映射；Proxy Server 提供 API，Auditor 扫坏隔离，Replicator 补齐缺失副本。（PPT 7）"
  },
  {
    "id": 123,
    "source": "课件补充",
    "topic": "虚拟化与OpenStack",
    "type": "single",
    "q": "超融合基础架构（HCI）的一个最小集群单元至少需要几台服务器节点，以保证投票多数派容错正常运行？",
    "opts": [
      "A．1 台",
      "B．2 台",
      "C．3 台",
      "D．10 台"
    ],
    "ans": "C",
    "exp": "课件明确：最小超融合单元至少 3 台服务器节点，分布式存储采用多数派投票算法，半数以上节点存活即可正常工作。（PPT 7）"
  },
  {
    "id": 124,
    "source": "课件补充",
    "topic": "虚拟化与OpenStack",
    "type": "judge",
    "q": "若企业希望利旧原有已采购的多台物理服务器搭建超融合架构，应选择「软件派」实现方案而非纯软硬结合一体机。",
    "opts": [
      "对",
      "错"
    ],
    "ans": "对",
    "exp": "PPT 7 第 86 页原话：利用企业原来的多个服务器搭建超融合需选软件派；从头构建则软件派与软硬结合派皆可选。"
  },
  {
    "id": 125,
    "source": "课件补充",
    "topic": "云计算",
    "type": "single",
    "q": "关于大数据「新摩尔定律」的提出者与含义，表述正确的是？",
    "opts": [
      "A．Jim Gray 提出：每 18 个月全球新增信息量等于计算机有史以来全部信息量总和",
      "B．Gordon Moore 提出：磁盘价格每 3 年翻倍",
      "C．指超级计算机算力每年清零",
      "D．指每 18 个月云服务价格上涨一倍"
    ],
    "ans": "A",
    "exp": "Jim Gray 提出新摩尔定律：每 18 个月全球新增信息量等于此前有史以来全部信息量总和，是大数据爆发的经典表述。（PPT 1）"
  }
];

const SUBJECTIVE_OFFICIAL = [
  {
    "id": 80,
    "kind": "简答",
    "topic": "GAE",
    "q": "简述GAE应用程序环境的主要特性。",
    "ans": "①完整支持常用Web技术的动态网络服务；②提供支持查询、分类和事务操作的持久存储空间；③自主的网络与系统负载均衡及自动扩展；④用户身份验证并支持使用Google账户发送邮件；⑤可在本地模拟GAE环境的完整开发环境；⑥支持在指定时间或周期性触发事件的计划任务。",
    "key": "应用环境特性"
  },
  {
    "id": 81,
    "kind": "简答",
    "topic": "GFS",
    "q": "GFS为什么选择在用户态实现并只提供专用接口，而不是在内核态提供POSIX兼容接口？",
    "ans": "用户态实现可利用POSIX接口、开发调试工具丰富、进程隔离性好、与操作系统耦合低且便于单独升级。专用接口以库文件形式与应用一起编译，可降低实现难度（无需在内核一级实现兼容接口），能针对应用特点提供如多客户端并发追加等特殊支持，并减少操作系统上下文切换、提高效率。",
    "key": "用户态实现；专用接口"
  },
  {
    "id": 82,
    "kind": "简答",
    "topic": "PowerDrill",
    "q": "为什么PowerDrill认为行重排等效于TSP？课件给出的实测效果如何？",
    "ans": "把每一行（或选定域编码后的行串）看作汉明空间中的一个点，两行不同字符（位）的个数即汉明距离。重排相当于寻找一条经过所有行、每行仅一次的访问顺序，使相邻行汉明距离累加和最小，这与以城市间距离为边权、求最短哈密顿回路的TSP同构，是NP困难问题，实际采用按选定域字典序排序等启发式方法。相邻行越相似，RLE游程越长、压缩越好。实测查询平均约92.41%的数据被略去、5.02%直接缓存命中，一般仅需扫描约2.66%的数据；超过70%的查询无需访问磁盘，96.5%的查询访问磁盘量不超过1GB。",
    "key": "行重排；汉明距离；性能数据"
  },
  {
    "id": 83,
    "kind": "简答",
    "topic": "Megastore",
    "q": "简述Megastore的协调者如何支持“快速读”，以及协调者故障时的保守处理。",
    "ans": "协调者是运行在每个副本数据中心的服务，跟踪那些其副本已观察到所有Paxos写的实体组集合；处于集合中的副本数据最新，可直接本地读取实现快速读，协调者状态由写算法维护。写未被某副本接受时，会把该副本相关实体组从协调者中失效。协调者启动时从各数据中心获取Chubby锁并须持有多数锁；一旦丢失大部分锁，就进入默认保守状态，认为其可见的所有实体组都已失效，恢复前自身也视为失效。协调者突然不可用时，写入者需等待Chubby锁过期，可能出现几十秒写停顿。",
    "key": "协调者；快速读；Chubby锁"
  },
  {
    "id": 84,
    "kind": "简答",
    "topic": "MapReduce",
    "q": "简述MapReduce一次作业从输入到输出的主要执行步骤。",
    "ans": "①将输入文件分成约16~64MB的M个分片；②Master把M个Map任务和R个Reduce任务分派给空闲Worker；③Map Worker读取分片，调用用户Map函数，输出的中间键值对先缓冲在内存；④缓冲数据定时写到本地磁盘，并由分区函数分成R区，位置信息经Master转告Reduce；⑤Reduce Worker通过RPC远程读取属于自己的中间数据并按key排序（必要时外排序）；⑥对每个相同key调用Reduce函数归并，结果写入最终输出文件；⑦全部任务完成后Master唤醒用户程序返回。",
    "key": "MapReduce执行流程"
  },
  {
    "id": 85,
    "kind": "简答",
    "topic": "Chubby",
    "q": "Google为什么选择实现独立的Chubby锁服务，而不是直接提供一个Paxos函数库？",
    "ans": "主要原因有三：①独立锁服务可以保持原有系统架构不变，而函数库会侵入各系统；②很多事件需要通知其他用户和服务器，基于文件系统的锁服务可把系统变动写入文件（节点/事件），避免大量组件直接通信造成性能下降；③基于锁和文件的开发接口更易被开发者接受。Chubby因此同时承担粗粒度锁、小数据存储（元数据）和名字服务等职责。",
    "key": "Chubby设计动机"
  },
  {
    "id": 86,
    "kind": "简答",
    "topic": "Dynamo",
    "q": "请将Dynamo面临的六类主要问题与其采用的技术对应起来。",
    "ans": "①数据均衡分布——改进的一致性哈希（虚拟节点+数据分区）；②数据备份——参数可调的弱Quorum机制（N/W/R）；③数据冲突处理——向量时钟；④成员资格及错误检测——基于Gossip协议；⑤临时故障处理——Hinted Handoff（带监听的数据回传）；⑥永久故障处理——Merkle哈希树。",
    "key": "Dynamo技术总览"
  },
  {
    "id": 87,
    "kind": "简答",
    "topic": "Dynamo",
    "q": "简述Dynamo向量时钟检测并发冲突的过程，并说明冲突解决方式及其局限。",
    "ans": "每个版本用若干[节点,计数器]记录因果历史。节点Sx先更新产生[Sx,1]、再更新产生[Sx,2]；之后Sy与Sz在同一版本基础上并发更新，分别得到([Sx,2],[Sy,1])和([Sx,2],[Sz,1])，二者互不包含，构成冲突版本。当Sx再次更新时，由协调节点/客户端合并分支，产生如([Sx,3],[Sy,1],[Sz,1])的新版本。冲突解决可交由客户端（用户/应用）合并，或系统自动选择时间戳最近的版本；但节点间时钟难以严格同步，按时间戳取舍不能完全保证正确，且向量时钟条目过多时会按时间戳删除最早条目。",
    "key": "向量时钟冲突解决"
  },
  {
    "id": 88,
    "kind": "简答",
    "topic": "云计算",
    "q": "云计算有哪些主要特点？请至少列出5项。",
    "ans": "课件给出7个特点：超大规模、虚拟化、高可靠性、通用性、高可伸缩性、按需服务、极其廉价。云通过资源池化和自动化管理，使用户可动态申请释放资源并按使用量付费。",
    "key": "云计算特点"
  },
  {
    "id": 89,
    "kind": "简答",
    "topic": "Dapper",
    "q": "为什么Dapper要采用二次抽样？两次抽样分别解决什么问题？",
    "ans": "Google请求量和监控数据量极大（每天监控数据可超过1TB），全量监控开销和存储压力难以接受。第一次抽样在请求入口决定是否对该请求进行监控，直接降低运行时开销、保证广泛可部署性；第二次抽样在监控数据写入Bigtable前进行，将Trace id散列为z并与汇总抽样系数比较，决定整棵监控树是否保留，从而控制写入与存储规模，使少量数据保存更久。只需调整z阈值即可改变全系统写入数据量；对低流量服务还需适应性抽样以避免漏掉关键事件。",
    "key": "二次抽样；开销控制"
  },
  {
    "id": 90,
    "kind": "简答",
    "topic": "EC2 / S3",
    "q": "简述S3中桶与对象的核心概念，以及对象键和版本控制的作用。",
    "ans": "桶是存储对象的容器，类似文件夹但不能嵌套，桶名在整个S3中全局唯一并建议符合DNS规范，每用户桶数量受限而桶内对象数不限。对象是基本存储单元，由数据和元数据（如last-modified、ETag、Content-Type、Content-Length）组成。每个对象在桶内由唯一键标识，键创建后不可更改，因此重命名实质无效；默认不启用版本控制，启用后同键对象保留不同版本号，以“桶名+键+版本号”唯一标识，可用于归档历史版本和防止误删，且版本控制只能对整个桶启用。",
    "key": "桶；对象；键；版本控制"
  },
  {
    "id": 91,
    "kind": "简答",
    "topic": "TFS",
    "q": "简述TFS三个层次的容错机制。",
    "ans": "①集群容错：配置位于不同机房的主辅集群，主集群提供全部功能并把操作重放到辅集群，辅集群通常只提供读，主机房异常时不中断服务、不丢数据；②NameServer容错：采用一主一备HA，主节点操作重放到备节点，故障可实时切换，DataServer通过心跳上报所持Block，NameServer据此重建DataServer与Block的映射；③DataServer容错：Block默认保存3份副本于不同网段，所有副本写成功才算成功，节点或磁盘故障时自动复制补齐最小副本数，并通过CRC校验发现损坏，客户端改读完好副本并自动修复损坏文件。",
    "key": "集群容错；NameServer容错；DataServer容错"
  },
  {
    "id": 92,
    "kind": "主观",
    "topic": "GFS",
    "q": "【综合应用】某GFS集群中一个Chunk默认有3个副本。请结合GFS架构与容错机制，分析：（1）客户端写入该Chunk时控制流与数据流大致过程；（2）若其中一个副本所在Chunk Server永久损坏，系统如何恢复；（3）GFS通过哪些机制保证Chunk数据的完整性。",
    "ans": "（1）客户端先向Master请求文件名与Chunk索引对应的Chunk句柄及副本位置（控制流），Master返回副本信息；客户端据此直接与相关Chunk Server通信写入数据（数据流），Master不转发文件数据；课件明确要求所有副本均写入成功，该次写入才被判定成功。（2）Master通过Chunk Server状态监控和故障检测发现节点或副本失效；若为磁盘损坏等永久故障，Master根据副本位置信息在其他健康Chunk Server上自动复制该Chunk，直到恢复默认3副本；Master元数据由操作日志和远程备份保护，节点恢复后可重新注册。（3）完整性方面：Chunk按64KB划分为Block，每个Block维护32bit校验和，读取时进行校验以发现损坏；多副本冗余保证单副本失效时仍有可用数据；副本全量写入确认与操作日志有助于一致性和故障恢复。",
    "key": "GFS读写流程；副本恢复；校验和"
  },
  {
    "id": 93,
    "kind": "主观",
    "topic": "MapReduce",
    "q": "【综合应用】给定4行文本：hadoop is very good；mapreduce is very good；hadoop is easy to learn；mapreduce is easy to learn。若分成2个输入分片，请说明Map阶段输出、Shuffle后按键聚集以及Reduce阶段的结果，并解释为什么相同单词必须汇聚到同一Reduce。",
    "ans": "分片1（前两行）Map输出：<hadoop,1><is,1><very,1><good,1><mapreduce,1><is,1><very,1><good,1>；分片2（后两行）输出：<hadoop,1><is,1><easy,1><to,1><learn,1><mapreduce,1><is,1><easy,1><to,1><learn,1>。Shuffle按key分区、排序并聚集后，每个单词对应一个1的列表，例如is对应[1,1,1,1]，hadoop对应[1,1]，mapreduce对应[1,1]，very、good、easy、to、learn各为[1,1]。Reduce对列表求和得到：is=4，hadoop=2，mapreduce=2，very=2，good=2，easy=2，to=2，learn=2。相同单词必须汇聚到同一Reduce，是因为分区与排序保证同一key的所有value进入同一个Reduce任务，只有在该处才能得到该key的完整计数；不同Reduce处理的key互不交叉，最终结果直接拼接即可。",
    "key": "WordCount综合；Shuffle分组"
  },
  {
    "id": 94,
    "kind": "主观",
    "topic": "MapReduce",
    "q": "以WordCount为例，完整描述MapReduce作业从输入到输出的执行过程，并说明分区、远程读取与排序阶段的作用。",
    "ans": "①分割：输入文件被分成约16~64MB的M个块（Split），每块对应一个Map任务；②Map：读取文本并切词，对每个单词输出中间键值对<单词,1>，结果先缓冲在内存；③落盘与分发：缓冲数据定时写入本地磁盘，通过分区函数分成R个区，位置信息经Master转告Reduce Worker；④远程读取与排序：Reduce Worker通过远程过程调用读取属于自己的中间数据并按key排序，使相同单词的value聚集；⑤Reduce：对同一单词的所有计数求和，输出<单词,总次数>并写入最终输出文件。分区、远程读取与排序保证相同key汇聚到同一个Reduce，是连接Map与Reduce的关键环节。",
    "key": "WordCount；MapReduce流程；分区与排序"
  },
  {
    "id": 95,
    "kind": "主观",
    "topic": "Bigtable",
    "q": "【综合应用】某物联网平台要用Bigtable存储设备数据：设备device_id_123的名称为Robot1，温度、湿度、位置传感器按时间上报。请设计行键、列族、列限定符和时间戳方案，并说明：（1）为何把设备ID作为行键、把传感器数据放在同一列族；（2）若某时间段温度查询很多，可采用哪些Bigtable优化手段提升读取性能。",
    "ans": "可设计行键为device_id_123；设置列族device_info，限定符name，存Robot1；设置列族sensor_data，限定符temperature、humidity、location，时间戳采用上报时间（如64位毫秒时间），单元格存对应数值或经应用序列化的字符串，例如(device_id_123,sensor_data:temperature,t)=22.5℃。（1）同一设备的数据按行键词典序连续存放，便于按设备和时间范围扫描；温度、湿度、位置属于同类高频传感器数据，放入同一列族可一起压缩并共享存储策略，而设备静态信息单独成族，避免与高频时序数据相互影响；列族也是权限控制和版本/压缩配置单元。（2）可设置局部性群组，把温度等常用列单独组织到一个SSTable（垂直分区），减少读取无关列；对热数据利用缓存并将较小的局部性群组SSTable载入内存；通过合理设置版本保留与主压缩及时清理过期数据；使用布隆过滤器快速判断所需SSTable/子表是否存在目标数据，减少磁盘查找；配合客户端缓存与预存取减少寻址开销，并通过子表分裂与负载均衡避免热点。",
    "key": "Bigtable建模综合；列族设计；性能优化"
  },
  {
    "id": 96,
    "kind": "主观",
    "topic": "Dynamo",
    "q": "【综合应用】某电商购物车系统使用Dynamo，副本数N=3，要求高可用、可接受短暂不一致。请分析：（1）应如何配置W、R以兼顾写性能与读一致性；（2）当preference list中一个副本节点临时宕机时，写入如何继续、恢复后如何处理；（3）若该节点磁盘损坏、数据永久丢失，Dynamo如何高效完成副本同步；（4）两用户/多端并发修改同一购物车产生版本分歧时如何处理。",
    "ans": "（1）N=3时可采用R=2、W=2，使R+W=4>3，读写集合重叠，在单节点故障时仍较可能读到最新数据并取得读写平衡；若更强调写性能可用W=1、R=3（或按业务接受R=W=1的更高可用但更弱一致），若强调读性能可用R=1、W=3。Dynamo通过可调NWR在可用性、性能和一致性间权衡，整体采用最终一致性。（2）临时故障使用Hinted Handoff：preference list前3个节点中某节点不可写时，由第4个节点在临时空间保存本应写入的数据并记录、监听故障节点；写入只需一个副本落盘、其余可先写内存以降低延迟。待故障节点恢复，代存节点把数据回传并清理临时空间，即“临时存储→监听→回传”。（3）永久故障（如磁盘损坏）需从其他副本同步：Dynamo为每个区间构建Merkle哈希树，先比较树根哈希，相同则数据一致；不同则逐层比较子树，快速定位哈希不一致的叶子数据文件，只同步差异部分，减少检测开销和网络传输。（4）并发更新通过向量时钟记录因果版本；若出现并发分支（如购物车在手机和网页同时修改），读操作返回多个版本，由客户端/应用合并（如合并商品条目）后写回新的向量时钟版本，也可按时间戳选择最近版本，但时钟不完全同步可能影响准确性。",
    "key": "Dynamo综合应用；NWR；Hinted Handoff；Merkle树；向量时钟"
  },
  {
    "id": 97,
    "kind": "主观",
    "topic": "云计算",
    "q": "【综合应用】试从规模效应、选址与能耗、资源利用率三个角度，分析云计算相比传统企业自建数据中心具有压倒性成本优势的原因，并说明这种优势是否意味着云在所有场景下都优于超级计算。",
    "ans": "规模效应：特大型数据中心在网络带宽、存储和运维管理上的单位成本显著低于中型数据中心（课件给出网络约7.3倍、存储约5.7倍、人均管理服务器约7.1倍的差异）。选址与能耗：数据中心可建在水电丰富、气候寒冷、地价和人力成本低的地区，借助密集波分复用技术以较低成本传输海量数据，降低电价与散热支出。资源利用率：传统IDC按峰值为每个业务预留资源，利用率仅约10%~15%，云通过超大资源池动态分配与负载均衡，利用率可达约80%（约5~7倍），并通过自动化管理减少人工。但这并不意味着云在所有场景优于超算：超算面向特定大规模科学与工程计算、追求极致浮点性能和低延迟互联，通常由专门机构拥有；云更适合通用、弹性、多租户的服务场景，二者目标、所有权和用户群体不同，应按负载特征选择。",
    "key": "成本优势综合分析；云计算与超算"
  },
  {
    "id": 98,
    "kind": "主观",
    "topic": "云计算",
    "q": "试比较IaaS、PaaS、SaaS三种云服务模式在服务内容、用户管理范围和典型应用上的区别，并说明它们之间的联系。",
    "ans": "①IaaS提供虚拟机、存储、网络等基础计算资源，用户管理操作系统、中间件、数据和应用，云厂商管理硬件与虚拟化，典型如EC2、S3；②PaaS提供应用开发、运行和部署平台（运行时、数据库、消息队列等），用户只管理应用和数据，典型如GAE；③SaaS直接提供通过网络使用的应用软件，用户无需管理底层平台，典型如在线办公、CRM。联系：三者都基于资源池化、虚拟化和按需服务，体现了从基础设施到运行平台再到应用软件的抽象层次递进，用户需要自行管理的内容依次减少；课件分别以EC2/S3、GAE/Azure、在线CRM作为三类服务的典型代表。",
    "key": "云服务模式；责任边界"
  },
  {
    "id": 99,
    "kind": "主观",
    "topic": "Dapper",
    "q": "【综合应用】一次用户搜索请求经过前端、中间层和多个后台RPC服务。请结合Dapper的监控树/Span模型说明：（1）如何把跨服务的大量消息关联为同一次请求；（2）监控数据为何通常异步汇总到Bigtable而不是随RPC应答返回；（3）当搜索出现长尾延迟时，工程师如何借助Dapper定位关键路径。",
    "ans": "（1）Dapper采用基于注释的方案，为整条请求分配全局唯一的Trace id；每次RPC处理对应一个Span，Span记录Span id、parent id、区间名和时间注释（如Client Send、Server Recv、Server Send、Client Recv），通过parent id重建父子关系，把前端、中间层和后台的消息组织成一棵监控树，应用还可用文本或键值对注释补充业务信息。（2）异步汇总的原因：区间数据量远大于通常小于10KB的RPC应答，随应答头返回会改变网络流量结构、“矮化”正常应答并影响分析；内置汇总还要求所有RPC完全嵌套，而部分中间件会在后台全部返回前先回复调用者，导致监控信息缺失。因此各机器先写本地日志，再离线汇集写入Bigtable，利用其松散表结构存储变长区间；同时只记录RPC方法名、不记录负载，以保护数据安全。（3）在Dapper界面按时间和服务筛选请求，查看开销频度直方图与监控样例，进入跟踪视图后沿监控树和关键路径比较各Span耗时及网络通信时间，识别是哪个后台服务、哪一跳RPC或网络环节造成长尾，再采取优化查询、调整缓存或调度等措施；这也可用于推断服务依赖和资源竞争。",
    "key": "监控树综合；异步汇总；长尾延迟定位"
  },
  {
    "id": 100,
    "kind": "主观",
    "topic": "Dremel",
    "q": "【构造 FSM 并完成数据重组】原题缺少列数据，按课件第 78–83 页补全。DocId 必需，Links 可选且 Backward 可重复，Name 和下属 Identity 均可重复，Identity 下 Role 必需、Jender 可选，Name 下 Number 可选。请从以下五列构造状态机，列出完整读取顺序并还原记录。每项依次为值、r、d。\nD　(11,0,0)　　 B　(10,0,2)　(30,1,2)\nR　(teacher,0,2)　(student,2,2)　(NULL,1,1)　(student,1,2)\nJ　(female,0,3)　(NULL,2,2)　(NULL,1,1)　(male,1,3)\nN　(2023112009,0,2)　(2021225883,1,2)　(NULL,1,1)",
    "ans": "用五个叶字段的 reader 作状态。每处理一项，查看同一列下一项的 r，列末按 0。D 到 B，B 遇 1 自环否则去 R，R 到 J，J 遇 2 回 R 否则去 N，N 遇 1 回 R 否则结束。\n写入次序为 11 → 10 → 30 → teacher → female → student → NULL → 2023112009 → NULL → NULL → 2021225883 → student → male → NULL。\nDocId 为 11，Backward 为 [10,30]。第一个 Name 有两个身份（teacher、female）和（student、缺 Jender），号码 2023112009。第二个 Name 仅有号码 2021225883。第三个 Name 只有一个身份（student、male），缺号码。详见讲义第 15 页。",
    "key": "FSM构造；(f,t)→n转移；数据重组；重复深度前瞻"
  }
];

const FLASHCARDS = [
  {
    "id": "fc_80",
    "cat": "官题 #80 · 简答 · GAE",
    "q": "[官题 80] 简述GAE应用程序环境的主要特性。",
    "kw": "①动态Web服务 ②查询/分类/事务持久存储 ③自主负载均衡与自动扩展 ④身份验证与发邮件 ⑤本地模拟开发环境 ⑥定时/周期计划任务",
    "a": "①完整支持常用Web技术的动态网络服务；②提供支持查询、分类和事务操作的持久存储空间；③自主的网络与系统负载均衡及自动扩展；④用户身份验证并支持使用Google账户发送邮件；⑤可在本地模拟GAE环境的完整开发环境；⑥支持在指定时间或周期性触发事件的计划任务。"
  },
  {
    "id": "fc_81",
    "cat": "官题 #81 · 简答 · GFS",
    "q": "[官题 81] GFS为什么选择在用户态实现并只提供专用接口，而不是在内核态提供POSIX兼容接口？",
    "kw": "用户态：复用POSIX/调试丰富/隔离好/低耦合易升级；专用接口(库)：降内核难度/支持多客户端并发追加/少上下文切换提效",
    "a": "用户态实现可利用POSIX接口、开发调试工具丰富、进程隔离性好、与操作系统耦合低且便于单独升级。专用接口以库文件形式与应用一起编译，可降低实现难度（无需在内核一级实现兼容接口），能针对应用特点提供如多客户端并发追加等特殊支持，并减少操作系统上下文切换、提高效率。"
  },
  {
    "id": "fc_82",
    "cat": "官题 #82 · 简答 · PowerDrill",
    "q": "[官题 82] 为什么PowerDrill认为行重排等效于TSP？课件给出的实测效果如何？",
    "kw": "每行=汉明空间点 → 汉明距离最小哈密顿路径 = TSP(NP难) → 选定域字典序启发式排序 → 延长RLE游程；实测：92.41%略过、5.02%缓存、2.66%扫描，>70%免磁盘、96.5%≤1GB",
    "a": "把每一行（或选定域编码后的行串）看作汉明空间中的一个点，两行不同字符（位）的个数即汉明距离。重排相当于寻找一条经过所有行、每行仅一次的访问顺序，使相邻行汉明距离累加和最小，这与以城市间距离为边权、求最短哈密顿回路的TSP同构，是NP困难问题，实际采用按选定域字典序排序等启发式方法。相邻行越相似，RLE游程越长、压缩越好。实测查询平均约92.41%的数据被略去、5.02%直接缓存命中，一般仅需扫描约2.66%的数据；超过70%的查询无需访问磁盘，96.5%的查询访问磁盘量不超过1GB。"
  },
  {
    "id": "fc_83",
    "cat": "官题 #83 · 简答 · Megastore",
    "q": "[官题 83] 简述Megastore的协调者如何支持“快速读”，以及协调者故障时的保守处理。",
    "kw": "协调者跟踪观察到全部Paxos写的实体组 → 在集合内直接本地快速读；未全写则失效(恢复需比对日志序号防旧覆盖新)；丢多数Chubby锁→保守全部失效(写停顿等锁过期)",
    "a": "协调者是运行在每个副本数据中心的服务，跟踪那些其副本已观察到所有Paxos写的实体组集合；处于集合中的副本数据最新，可直接本地读取实现快速读，协调者状态由写算法维护。写未被某副本接受时，会把该副本相关实体组从协调者中失效。协调者启动时从各数据中心获取Chubby锁并须持有多数锁；一旦丢失大部分锁，就进入默认保守状态，认为其可见的所有实体组都已失效，恢复前自身也视为失效。协调者突然不可用时，写入者需等待Chubby锁过期，可能出现几十秒写停顿。"
  },
  {
    "id": "fc_84",
    "cat": "官题 #84 · 简答 · MapReduce",
    "q": "[官题 84] 简述MapReduce一次作业从输入到输出的主要执行步骤。",
    "kw": "①切分M片(16-64MB) ②Master派M个Map/R个Reduce ③Map读片输出<k,v>缓冲 ④分区R写本地盘报Master ⑤Reduce RPC拉取+按key排序(外排序) ⑥同key归并写输出 ⑦Master唤醒返回",
    "a": "①将输入文件分成约16~64MB的M个分片；②Master把M个Map任务和R个Reduce任务分派给空闲Worker；③Map Worker读取分片，调用用户Map函数，输出的中间键值对先缓冲在内存；④缓冲数据定时写到本地磁盘，并由分区函数分成R区，位置信息经Master转告Reduce；⑤Reduce Worker通过RPC远程读取属于自己的中间数据并按key排序（必要时外排序）；⑥对每个相同key调用Reduce函数归并，结果写入最终输出文件；⑦全部任务完成后Master唤醒用户程序返回。"
  },
  {
    "id": "fc_85",
    "cat": "官题 #85 · 简答 · Chubby",
    "q": "[官题 85] Google为什么选择实现独立的Chubby锁服务，而不是直接提供一个Paxos函数库？",
    "kw": "①不侵入保持原架构不变 ②写入文件节点+事件通知避免两两直接通信 ③文件+锁接口开发者易接受；三大职责：粗粒度锁、小数据存储、名字服务",
    "a": "主要原因有三：①独立锁服务可以保持原有系统架构不变，而函数库会侵入各系统；②很多事件需要通知其他用户和服务器，基于文件系统的锁服务可把系统变动写入文件（节点/事件），避免大量组件直接通信造成性能下降；③基于锁和文件的开发接口更易被开发者接受。Chubby因此同时承担粗粒度锁、小数据存储（元数据）和名字服务等职责。"
  },
  {
    "id": "fc_86",
    "cat": "官题 #86 · 简答 · Dynamo",
    "q": "[官题 86] 请将Dynamo面临的六类主要问题与其采用的技术对应起来。",
    "kw": "①均衡→改进一致性哈希(虚拟节点+分区) ②备份→可调弱Quorum(N/W/R) ③冲突→向量时钟 ④成员检测→Gossip ⑤临时故障→Hinted Handoff ⑥永久故障→Merkle哈希树",
    "a": "①数据均衡分布——改进的一致性哈希（虚拟节点+数据分区）；②数据备份——参数可调的弱Quorum机制（N/W/R）；③数据冲突处理——向量时钟；④成员资格及错误检测——基于Gossip协议；⑤临时故障处理——Hinted Handoff（带监听的数据回传）；⑥永久故障处理——Merkle哈希树。"
  },
  {
    "id": "fc_87",
    "cat": "官题 #87 · 简答 · Dynamo",
    "q": "[官题 87] 简述Dynamo向量时钟检测并发冲突的过程，并说明冲突解决方式及其局限。",
    "kw": "[节点,计数]记录因果；Sx连写(2,0,0) → Sy/Sz并发分叉(2,1,0)与(2,0,1)互不包含 → 合并取逐项最大+Sx加1得(3,1,1)；解决：应用合并或时间戳取最新(局限：时钟不同步+裁剪丢历史)",
    "a": "每个版本用若干[节点,计数器]记录因果历史。节点Sx先更新产生[Sx,1]、再更新产生[Sx,2]；之后Sy与Sz在同一版本基础上并发更新，分别得到([Sx,2],[Sy,1])和([Sx,2],[Sz,1])，二者互不包含，构成冲突版本。当Sx再次更新时，由协调节点/客户端合并分支，产生如([Sx,3],[Sy,1],[Sz,1])的新版本。冲突解决可交由客户端（用户/应用）合并，或系统自动选择时间戳最近的版本；但节点间时钟难以严格同步，按时间戳取舍不能完全保证正确，且向量时钟条目过多时会按时间戳删除最早条目。"
  },
  {
    "id": "fc_88",
    "cat": "官题 #88 · 简答 · 云计算",
    "q": "[官题 88] 云计算有哪些主要特点？请至少列出5项。",
    "kw": "7大特点：超大规模、虚拟化、高可靠性、通用性、高可伸缩性、按需服务、极其廉价（资源池化、动态伸缩、按量付费）",
    "a": "课件给出7个特点：超大规模、虚拟化、高可靠性、通用性、高可伸缩性、按需服务、极其廉价。云通过资源池化和自动化管理，使用户可动态申请释放资源并按使用量付费。"
  },
  {
    "id": "fc_89",
    "cat": "官题 #89 · 简答 · Dapper",
    "q": "[官题 89] 为什么Dapper要采用二次抽样？两次抽样分别解决什么问题？",
    "kw": "日数据超1TB；①入口第一次抽样：决定是否监控，降运行时开销保广泛部署(低流量适应性抽样) ②入库Bigtable前第二次抽样：Trace id散列z比阈值整树取舍，控写入与存储规模",
    "a": "Google请求量和监控数据量极大（每天监控数据可超过1TB），全量监控开销和存储压力难以接受。第一次抽样在请求入口决定是否对该请求进行监控，直接降低运行时开销、保证广泛可部署性；第二次抽样在监控数据写入Bigtable前进行，将Trace id散列为z并与汇总抽样系数比较，决定整棵监控树是否保留，从而控制写入与存储规模，使少量数据保存更久。只需调整z阈值即可改变全系统写入数据量；对低流量服务还需适应性抽样以避免漏掉关键事件。"
  },
  {
    "id": "fc_90",
    "cat": "官题 #90 · 简答 · EC2 / S3",
    "q": "[官题 90] 简述S3中桶与对象的核心概念，以及对象键和版本控制的作用。",
    "kw": "桶：不可嵌套、全局唯一、桶数受限对象不限；对象：数据+元数据(last-modified/ETag/Content-Type/Length)；键不可改；版本控制：桶级启用，桶名+键+版本号定位，防误删归档",
    "a": "桶是存储对象的容器，类似文件夹但不能嵌套，桶名在整个S3中全局唯一并建议符合DNS规范，每用户桶数量受限而桶内对象数不限。对象是基本存储单元，由数据和元数据（如last-modified、ETag、Content-Type、Content-Length）组成。每个对象在桶内由唯一键标识，键创建后不可更改，因此重命名实质无效；默认不启用版本控制，启用后同键对象保留不同版本号，以“桶名+键+版本号”唯一标识，可用于归档历史版本和防止误删，且版本控制只能对整个桶启用。"
  },
  {
    "id": "fc_91",
    "cat": "官题 #91 · 简答 · TFS",
    "q": "[官题 91] 简述TFS三个层次的容错机制。",
    "kw": "①集群：异地主辅集群，主全功能重放至辅，辅提供读并容灾 ②NameServer：一主一备HA重放+DataServer心跳重建映射 ③DataServer：跨网段3副本全写确认，缺失自动补齐+CRC校验修复",
    "a": "①集群容错：配置位于不同机房的主辅集群，主集群提供全部功能并把操作重放到辅集群，辅集群通常只提供读，主机房异常时不中断服务、不丢数据；②NameServer容错：采用一主一备HA，主节点操作重放到备节点，故障可实时切换，DataServer通过心跳上报所持Block，NameServer据此重建DataServer与Block的映射；③DataServer容错：Block默认保存3份副本于不同网段，所有副本写成功才算成功，节点或磁盘故障时自动复制补齐最小副本数，并通过CRC校验发现损坏，客户端改读完好副本并自动修复损坏文件。"
  },
  {
    "id": "fc_92",
    "cat": "官题 #92 · 主观 · GFS",
    "q": "[官题 92] 【综合应用】某GFS集群中一个Chunk默认有3个副本。请结合GFS架构与容错机制，分析：（1）客户端写入该Chunk时控制流与数据流大致过程；（2）若其中一个副本所在Chunk Server永久损坏，系统如何恢复；（3）GFS通过哪些机制保证Chunk数据的完整性。",
    "kw": "①控制流：Client→Master查句柄与副本位置；数据流：Client直连ChunkServer写，全副本成功才确认 ②永久坏：Master检测并复制到健康节点补回3副本 ③完整性：64KB Block配32bit校验和 + 3副本 + 操作日志",
    "a": "（1）客户端先向Master请求文件名与Chunk索引对应的Chunk句柄及副本位置（控制流），Master返回副本信息；客户端据此直接与相关Chunk Server通信写入数据（数据流），Master不转发文件数据；课件明确要求所有副本均写入成功，该次写入才被判定成功。（2）Master通过Chunk Server状态监控和故障检测发现节点或副本失效；若为磁盘损坏等永久故障，Master根据副本位置信息在其他健康Chunk Server上自动复制该Chunk，直到恢复默认3副本；Master元数据由操作日志和远程备份保护，节点恢复后可重新注册。（3）完整性方面：Chunk按64KB划分为Block，每个Block维护32bit校验和，读取时进行校验以发现损坏；多副本冗余保证单副本失效时仍有可用数据；副本全量写入确认与操作日志有助于一致性和故障恢复。"
  },
  {
    "id": "fc_93",
    "cat": "官题 #93 · 主观 · MapReduce",
    "q": "[官题 93] 【综合应用】给定4行文本：hadoop is very good；mapreduce is very good；hadoop is easy to learn；mapreduce is easy to learn。若分成2个输入分片，请说明Map阶段输出、Shuffle后按键聚集以及Reduce阶段的结果，并解释为什么相同单词必须汇聚到同一Reduce。",
    "kw": "片1/片2逐词发<词,1> → Shuffle分区排序聚集(is:[1,1,1,1], 其余7词各[1,1]) → Reduce得is=4其余各2(验算总词数=18)；同词必进同Reduce才能汇总完整计数且结果可直接拼接",
    "a": "分片1（前两行）Map输出：<hadoop,1><is,1><very,1><good,1><mapreduce,1><is,1><very,1><good,1>；分片2（后两行）输出：<hadoop,1><is,1><easy,1><to,1><learn,1><mapreduce,1><is,1><easy,1><to,1><learn,1>。Shuffle按key分区、排序并聚集后，每个单词对应一个1的列表，例如is对应[1,1,1,1]，hadoop对应[1,1]，mapreduce对应[1,1]，very、good、easy、to、learn各为[1,1]。Reduce对列表求和得到：is=4，hadoop=2，mapreduce=2，very=2，good=2，easy=2，to=2，learn=2。相同单词必须汇聚到同一Reduce，是因为分区与排序保证同一key的所有value进入同一个Reduce任务，只有在该处才能得到该key的完整计数；不同Reduce处理的key互不交叉，最终结果直接拼接即可。"
  },
  {
    "id": "fc_94",
    "cat": "官题 #94 · 主观 · MapReduce",
    "q": "[官题 94] 以WordCount为例，完整描述MapReduce作业从输入到输出的执行过程，并说明分区、远程读取与排序阶段的作用。",
    "kw": "①Split 16-64MB ②Map切词发<词,1>内存缓冲 ③定时落本地盘按分区函数分R区报Master ④Reduce RPC远程拉取+按key排序聚集 ⑤Reduce求和输出；分区+排序保证同key汇聚同一Reduce",
    "a": "①分割：输入文件被分成约16~64MB的M个块（Split），每块对应一个Map任务；②Map：读取文本并切词，对每个单词输出中间键值对<单词,1>，结果先缓冲在内存；③落盘与分发：缓冲数据定时写入本地磁盘，通过分区函数分成R个区，位置信息经Master转告Reduce Worker；④远程读取与排序：Reduce Worker通过远程过程调用读取属于自己的中间数据并按key排序，使相同单词的value聚集；⑤Reduce：对同一单词的所有计数求和，输出<单词,总次数>并写入最终输出文件。分区、远程读取与排序保证相同key汇聚到同一个Reduce，是连接Map与Reduce的关键环节。"
  },
  {
    "id": "fc_95",
    "cat": "官题 #95 · 主观 · Bigtable",
    "q": "[官题 95] 【综合应用】某物联网平台要用Bigtable存储设备数据：设备device_id_123的名称为Robot1，温度、湿度、位置传感器按时间上报。请设计行键、列族、列限定符和时间戳方案，并说明：（1）为何把设备ID作为行键、把传感器数据放在同一列族；（2）若某时间段温度查询很多，可采用哪些Bigtable优化手段提升读取性能。",
    "kw": "行键=device_id_123；device_info:name=Robot1；sensor_data:temperature/humidity/location + 64位ms时间戳；①同设备字典序连续+静动分族分别压缩权限 ②优化：温度独立成族建局部性群组+内存常驻+布隆过滤器+缓存/主压缩+子表分裂",
    "a": "可设计行键为device_id_123；设置列族device_info，限定符name，存Robot1；设置列族sensor_data，限定符temperature、humidity、location，时间戳采用上报时间（如64位毫秒时间），单元格存对应数值或经应用序列化的字符串，例如(device_id_123,sensor_data:temperature,t)=22.5℃。（1）同一设备的数据按行键词典序连续存放，便于按设备和时间范围扫描；温度、湿度、位置属于同类高频传感器数据，放入同一列族可一起压缩并共享存储策略，而设备静态信息单独成族，避免与高频时序数据相互影响；列族也是权限控制和版本/压缩配置单元。（2）可设置局部性群组，把温度等常用列单独组织到一个SSTable（垂直分区），减少读取无关列；对热数据利用缓存并将较小的局部性群组SSTable载入内存；通过合理设置版本保留与主压缩及时清理过期数据；使用布隆过滤器快速判断所需SSTable/子表是否存在目标数据，减少磁盘查找；配合客户端缓存与预存取减少寻址开销，并通过子表分裂与负载均衡避免热点。"
  },
  {
    "id": "fc_96",
    "cat": "官题 #96 · 主观 · Dynamo",
    "q": "[官题 96] 【综合应用】某电商购物车系统使用Dynamo，副本数N=3，要求高可用、可接受短暂不一致。请分析：（1）应如何配置W、R以兼顾写性能与读一致性；（2）当preference list中一个副本节点临时宕机时，写入如何继续、恢复后如何处理；（3）若该节点磁盘损坏、数据永久丢失，Dynamo如何高效完成副本同步；（4）两用户/多端并发修改同一购物车产生版本分歧时如何处理。",
    "kw": "①N=3选W=2,R=2(固定3副本R+W=4>3读写均衡；写优先W=1,R=3；弱Quorum仍最终一致) ②临时宕→Hinted Handoff第4台代存→监听→回传 ③永久坏→Merkle树自顶向下定位差异叶同步 ④并发→向量时钟保留分支交应用合并写回",
    "a": "（1）N=3时可采用R=2、W=2，使R+W=4>3，读写集合重叠，在单节点故障时仍较可能读到最新数据并取得读写平衡；若更强调写性能可用W=1、R=3（或按业务接受R=W=1的更高可用但更弱一致），若强调读性能可用R=1、W=3。Dynamo通过可调NWR在可用性、性能和一致性间权衡，整体采用最终一致性。（2）临时故障使用Hinted Handoff：preference list前3个节点中某节点不可写时，由第4个节点在临时空间保存本应写入的数据并记录、监听故障节点；写入只需一个副本落盘、其余可先写内存以降低延迟。待故障节点恢复，代存节点把数据回传并清理临时空间，即“临时存储→监听→回传”。（3）永久故障（如磁盘损坏）需从其他副本同步：Dynamo为每个区间构建Merkle哈希树，先比较树根哈希，相同则数据一致；不同则逐层比较子树，快速定位哈希不一致的叶子数据文件，只同步差异部分，减少检测开销和网络传输。（4）并发更新通过向量时钟记录因果版本；若出现并发分支（如购物车在手机和网页同时修改），读操作返回多个版本，由客户端/应用合并（如合并商品条目）后写回新的向量时钟版本，也可按时间戳选择最近版本，但时钟不完全同步可能影响准确性。"
  },
  {
    "id": "fc_97",
    "cat": "官题 #97 · 主观 · 云计算",
    "q": "[官题 97] 【综合应用】试从规模效应、选址与能耗、资源利用率三个角度，分析云计算相比传统企业自建数据中心具有压倒性成本优势的原因，并说明这种优势是否意味着云在所有场景下都优于超级计算。",
    "kw": "①规模效应(网络7.3倍/存储5.7倍/人均管机7.1倍) ②选址能耗(水电低温低地价+密集波分复用) ③利用率(10-15%→80%)；边界：超算面向特定科学计算求极致浮点与低延迟，云面向通用弹性多租户",
    "a": "规模效应：特大型数据中心在网络带宽、存储和运维管理上的单位成本显著低于中型数据中心（课件给出网络约7.3倍、存储约5.7倍、人均管理服务器约7.1倍的差异）。选址与能耗：数据中心可建在水电丰富、气候寒冷、地价和人力成本低的地区，借助密集波分复用技术以较低成本传输海量数据，降低电价与散热支出。资源利用率：传统IDC按峰值为每个业务预留资源，利用率仅约10%~15%，云通过超大资源池动态分配与负载均衡，利用率可达约80%（约5~7倍），并通过自动化管理减少人工。但这并不意味着云在所有场景优于超算：超算面向特定大规模科学与工程计算、追求极致浮点性能和低延迟互联，通常由专门机构拥有；云更适合通用、弹性、多租户的服务场景，二者目标、所有权和用户群体不同，应按负载特征选择。"
  },
  {
    "id": "fc_98",
    "cat": "官题 #98 · 主观 · 云计算",
    "q": "[官题 98] 试比较IaaS、PaaS、SaaS三种云服务模式在服务内容、用户管理范围和典型应用上的区别，并说明它们之间的联系。",
    "kw": "IaaS(底层硬件/虚拟化，用户管OS+环境+应用，EC2/S3) → PaaS(运行部署平台，用户管代码+数据，GAE) → SaaS(直接用软件，CRM)；联系：皆基于资源池/虚拟化/按需，抽象递进用户管理渐少",
    "a": "①IaaS提供虚拟机、存储、网络等基础计算资源，用户管理操作系统、中间件、数据和应用，云厂商管理硬件与虚拟化，典型如EC2、S3；②PaaS提供应用开发、运行和部署平台（运行时、数据库、消息队列等），用户只管理应用和数据，典型如GAE；③SaaS直接提供通过网络使用的应用软件，用户无需管理底层平台，典型如在线办公、CRM。联系：三者都基于资源池化、虚拟化和按需服务，体现了从基础设施到运行平台再到应用软件的抽象层次递进，用户需要自行管理的内容依次减少；课件分别以EC2/S3、GAE/Azure、在线CRM作为三类服务的典型代表。"
  },
  {
    "id": "fc_99",
    "cat": "官题 #99 · 主观 · Dapper",
    "q": "[官题 99] 【综合应用】一次用户搜索请求经过前端、中间层和多个后台RPC服务。请结合Dapper的监控树/Span模型说明：（1）如何把跨服务的大量消息关联为同一次请求；（2）监控数据为何通常异步汇总到Bigtable而不是随RPC应答返回；（3）当搜索出现长尾延迟时，工程师如何借助Dapper定位关键路径。",
    "kw": "①全局Trace id + Span id + parent id + 4时间戳(CS/SR/SS/CR)连调用树 ②不随RPC返回：区间远大于10KB应答会改变流量+非严格嵌套上游早返回会丢Span → 异步本地日志汇入Bigtable(稀疏表) ③查长尾直方图沿关键路径对比服务耗时与网络开销",
    "a": "（1）Dapper采用基于注释的方案，为整条请求分配全局唯一的Trace id；每次RPC处理对应一个Span，Span记录Span id、parent id、区间名和时间注释（如Client Send、Server Recv、Server Send、Client Recv），通过parent id重建父子关系，把前端、中间层和后台的消息组织成一棵监控树，应用还可用文本或键值对注释补充业务信息。（2）异步汇总的原因：区间数据量远大于通常小于10KB的RPC应答，随应答头返回会改变网络流量结构、“矮化”正常应答并影响分析；内置汇总还要求所有RPC完全嵌套，而部分中间件会在后台全部返回前先回复调用者，导致监控信息缺失。因此各机器先写本地日志，再离线汇集写入Bigtable，利用其松散表结构存储变长区间；同时只记录RPC方法名、不记录负载，以保护数据安全。（3）在Dapper界面按时间和服务筛选请求，查看开销频度直方图与监控样例，进入跟踪视图后沿监控树和关键路径比较各Span耗时及网络通信时间，识别是哪个后台服务、哪一跳RPC或网络环节造成长尾，再采取优化查询、调整缓存或调度等措施；这也可用于推断服务依赖和资源竞争。"
  },
  {
    "id": "fc_100",
    "cat": "官题 #100 · 主观 · Dremel",
    "q": "[官题 100] 【构造 FSM 并完成数据重组】原题缺少列数据，按课件第 78–83 页补全。DocId 必需，Links 可选且 Backward 可重复，Name 和下属 Identity 均可重复，Identity 下 Role 必需、Jender 可选，Name 下 Number 可选。请从以下五列构造状态机，列出完整读取顺序并还原记录。每项依次为值、r、d。\nD　(11,0,0)　　 B　(10,0,2)　(30,1,2)\nR　(teacher,0,2)　(student,2,2)　(NULL,1,1)　(student,1,2)\nJ　(female,0,3)　(NULL,2,2)　(NULL,1,1)　(male,1,3)\nN　(2023112009,0,2)　(2021225883,1,2)　(NULL,1,1)",
    "kw": "5叶reader作状态，前瞻本列下一项r(列末=0)；D→B，B遇1自环否则→R，R→J，J遇2回R否则→N，N遇1回R否则结束；14步还原：DocId=11, Backward=[10,30], Name1(2身份+2023112009), Name2(无身份+2021225883), Name3(student/male, 缺Number)",
    "a": "用五个叶字段的 reader 作状态。每处理一项，查看同一列下一项的 r，列末按 0。D 到 B，B 遇 1 自环否则去 R，R 到 J，J 遇 2 回 R 否则去 N，N 遇 1 回 R 否则结束。\n写入次序为 11 → 10 → 30 → teacher → female → student → NULL → 2023112009 → NULL → NULL → 2021225883 → student → male → NULL。\nDocId 为 11，Backward 为 [10,30]。第一个 Name 有两个身份（teacher、female）和（student、缺 Jender），号码 2023112009。第二个 Name 仅有号码 2021225883。第三个 Name 只有一个身份（student、male），缺号码。详见讲义第 15 页。"
  },
  {
    "id": "fc_sup1",
    "cat": "课件压轴 · 虚拟化与 OpenStack",
    "q": "[PPT 7] 对比 Type-1 裸机式与 Type-2 寄居式虚拟化，简述虚拟机实时迁移 6 步、OpenStack 三大组件协作与超融合 HCI 特点。",
    "kw": "裸机式(硬件→Hypervisor→VM) vs 寄居式(硬件→HostOS→VMM→VM)；迁移6步(选宿主→订资源→预复制→停机复制+ARP重定向→提交→启动，NAS共享存)；OpenStack(Nova算/Libvirt/RabbitMQ + Glance镜像 + Swift对象/Ring)；HCI最小3节点多数派投票",
    "a": "1. 架构：裸机式（Type-1，如 Xen/ESXi）由 Hypervisor 直接管理硬件，性能与隔离强；寄居式（Type-2）运行在 Host OS 之上，多一层调度开销。\n2. 实时迁移 6 步：预迁移选宿主 → 预订资源 → 预复制内存页(Push) → 停机复制剩余脏页并发送 ARP 重定向网络 → 提交确认 → 目标启动。存储一般借助 NAS 共享避免海量搬运。\n3. OpenStack 协作：Nova 负责计算与实例调度（靠 Libvirt 调用底层 Hypervisor，模块间靠 RabbitMQ 通信）；Glance 管理镜像目录（API + Registry），为 Nova 查镜像；Swift（核心 Ring）提供可扩展对象存储存放镜像。\n4. 超融合 HCI：软件定义融合计算/存储/网络，最小 3 节点靠投票多数派保证容错；硬件成本降约 40%、部署快，但按节点扩容比例受限；利旧旧服务器选软件派。"
  },
  {
    "id": "fc_sup2",
    "cat": "课件压轴 · AWS 全家桶选型",
    "q": "[PPT 3.2–3.8] 搭建一个高并发校园相册/电商应用，如何为不同需求精准挑选 AWS 服务（EC2/EBS/S3/RDS/SimpleDB/DynamoDB/SQS/CloudFront/Kinesis）？",
    "kw": "算力EC2 + 挂载盘EBS + 原图对象S3(版本控制/HMAC-SHA1) + 关系订单RDS(Sharding/主从) + 小目录SimpleDB(≤1KB多值) + 大键值DynamoDB(可选一致) + 异步解耦SQS(可见性超时) + 边缘加速CloudFront + 实时流Kinesis",
    "a": "① 计算与块盘：EC2 跑 Web/后台实例（AMI 启动，跨可用区容灾，弹性 IP 漂移，安全组管入站），持久盘挂 EBS（Instance Store 仅临时）；\n② 图片与静态文件：S3 存原图（桶全局唯一不可嵌套，桶级开启版本控制防误删），配合 CloudFront 全球 CDN 边缘节点就近加速；\n③ 数据库分层：订单/选课等关系强、需 SQL 选 RDS（MySQL 集群 Sharding + 主从备份 + Share-Nothing）；小规模属性多变目录选 SimpleDB（域→条目→属性→多值，单值 ≤1KB，大文件放 S3 存指针）；海量高并发键值表选 DynamoDB（无表大小限制，支持可选弱/强一致读）；\n④ 异步与流分析：SQS 队列异步解耦上传与缩略图压缩（可见性超时防丢、按 ID 幂等去重）；Kinesis 处理实时数据流，Redshift 做 PB 级列式数仓，CloudFormation 按模板建环境，Elastic Beanstalk 快速部署。"
  },
  {
    "id": "fc_sup3",
    "cat": "课件压轴 · Dremel r/d 手算秘诀",
    "q": "[PPT 2.7] 简述 Dremel 嵌套列存储中重复深度 r、定义深度 d 的计算法则，以及 FSM 状态转移 (f, t) → n 的判断口诀。",
    "kw": "r 只给 repeated 层编号(新记录首次=0，重复哪层取哪层编号)；d 数实际存在的 repeated+optional 层(required 不加 d！缺值补 NULL)；FSM 转移看同列下一项 r 作前瞻 t(列末按 0)，沿模式树找深度 t 祖先的下一叶字段",
    "a": "1. 重复深度 r：仅对模式树路径上的 repeated 层从外向内编号（1, 2, …）。某列在一条新记录中第一次出现必为 r = 0；同一 Name 下换第二个 Identity 为 r = 2；换新 Name 为 r = 1。\n2. 定义深度 d：沿路径自顶向下数【实际存在】的 repeated 和 optional 层数，遇到缺失立即停止，required 字段不增加 d！若当前字段缺失但父层存在，须写 NULL 并标出实际存在的 d（区分“缺字段”与“根本没父对象”）。\n3. FSM 重组转移：每个叶字段 reader 是一个状态。处理完当前项后，前瞻同一列下一项的重复深度记为 t（若已到本记录列末，按 t = 0）。在模式树中找到当前字段在深度 t 处的祖先，跳转到该祖先对应的下一个叶字段（若 t 等于当前自身重复层则自环停留在当前字段）。"
  }
];

const MOCK_EXAM = {
  "single": [
    {
      "q": "1．希望只提交代码和业务数据，由平台管理运行时，应优先选哪一项？（2分）",
      "opts": [
        "A．SaaS",
        "B．IaaS",
        "C．PaaS",
        "D．本地物理机"
      ],
      "ans": "C",
      "pts": 2,
      "exp": "PaaS（如 GAE）由平台托管运行环境与自动扩展，用户只负责应用代码与业务数据。"
    },
    {
      "q": "2．按课件默认值，GFS 中一个恰好 128 MB 的文件需要几个 Chunk（未计副本）？（2分）",
      "opts": [
        "A．2",
        "B．3",
        "C．4",
        "D．2048"
      ],
      "ans": "A",
      "pts": 2,
      "exp": "GFS 默认 Chunk 大小为 64 MB，128 ÷ 64 = 2 个逻辑块，副本不增加逻辑块数。"
    },
    {
      "q": "3．哪个环节决定两个 Map 发出的相同城市名最终由同一个 Reduce 处理？（2分）",
      "opts": [
        "A．切分文件",
        "B．随机抽样",
        "C．生成副本",
        "D．按城市名分区"
      ],
      "ans": "D",
      "pts": 2,
      "exp": "分区函数决定相同 key 落入同一个分区并送往同一个 Reduce，排序使同键聚集。"
    },
    {
      "q": "4．要在 Bigtable 中区分同一设备同一温度列的多次上报，直接使用什么？（2分）",
      "opts": [
        "A．行长度",
        "B．时间戳",
        "C．副本号",
        "D．Tablet 数量"
      ],
      "ans": "B",
      "pts": 2,
      "exp": "Bigtable 单元格由 (行键, 列族:限定符, 时间戳) 三维坐标定位，时间戳区分不同版本。"
    },
    {
      "q": "5．Chubby 主服务器的 KeepAlive 和读请求负载很重，适合引入什么？（2分）",
      "opts": [
        "A．代理 (Proxy)",
        "B．仅做分区 (Partition)",
        "C．行重排",
        "D．向量时钟"
      ],
      "ans": "A",
      "pts": 2,
      "exp": "代理 (Proxy) 可减少 KeepAlive 和读请求负载；分区 (Partition) 不能减少 KeepAlive。"
    },
    {
      "q": "6．Megastore 中哪个角色可参与投票，却不保存实际业务数据？（2分）",
      "opts": [
        "A．只读副本",
        "B．完整副本",
        "C．见证者副本",
        "D．客户端"
      ],
      "ans": "C",
      "pts": 2,
      "exp": "见证者副本只保存 Paxos 日志不存实际数据，用于在无法形成决议时参与投票。"
    },
    {
      "q": "7．Dynamo 某节点短暂失联，哪项技术负责代存和回传？（2分）",
      "opts": [
        "A．Gossip",
        "B．Hinted Handoff",
        "C．Merkle 树",
        "D．RLE"
      ],
      "ans": "B",
      "pts": 2,
      "exp": "临时故障由 Hinted Handoff 候补节点临时存储、监听并在恢复后回传清理。"
    },
    {
      "q": "8．同一次搜索的多条 Dapper 区间记录一定相同的字段是什么？（2分）",
      "opts": [
        "A．Span id",
        "B．parent id",
        "C．持续时间",
        "D．Trace id"
      ],
      "ans": "D",
      "pts": 2,
      "exp": "同一次请求的整棵监控树共享全局唯一的 Trace id。"
    },
    {
      "q": "9．PowerDrill 块元素内存放的是什么？（2分）",
      "opts": [
        "A．原始字符串",
        "B．全局编号",
        "C．块内局部编号",
        "D．完整查询"
      ],
      "ans": "C",
      "pts": 2,
      "exp": "双层字典结构：块元素存块内局部编号 → 块字典映射到 global-id → 全局字典映射真实值。"
    },
    {
      "q": "10．后台需要异步接收缩略图处理任务，哪个服务最直接？（2分）",
      "opts": [
        "A．SQS",
        "B．AMI",
        "C．Glance",
        "D．S3 版本控制"
      ],
      "ans": "A",
      "pts": 2,
      "exp": "SQS（简单队列服务）用消息队列将上传与后台压缩异步解耦。"
    }
  ],
  "judge": [
    {
      "q": "11．GFS 的 Master 重启后可利用各块服务器的上报重建副本位置。（2分）",
      "ans": "对",
      "pts": 2,
      "exp": "对。副本位置表靠 ChunkServer 心跳上报重建，目录和文件到块的映射靠操作日志保护。"
    },
    {
      "q": "12．只要存在三份副本，TFS 写成功任意一份即可对客户端确认成功。（2分）",
      "ans": "错",
      "pts": 2,
      "exp": "错。本课 TFS 与 GFS 均要求所有副本写入成功才确认成功。"
    },
    {
      "q": "13．只要 Dynamo 满足 R + W > N，即使使用了临时候补，也必然是强一致。（2分）",
      "ans": "错",
      "pts": 2,
      "exp": "错。R + W > N 交集推理以固定同一副本集合为前提；弱 Quorum 故障换候补后不能单凭此式断言强一致。"
    },
    {
      "q": "14．Dremel 中 required 字段本身不增加定义深度。（2分）",
      "ans": "对",
      "pts": 2,
      "exp": "对。定义深度 d 只计入路径上实际存在的 repeated 和 optional 层。"
    },
    {
      "q": "15．OceanBase 扫描基准数据时，如果忽略已提交的修改增量，就可能读到旧结果。（2分）",
      "ans": "对",
      "pts": 2,
      "exp": "对。ChunkServer 扫描基准数据时必须读取并合并 UpdateServer (UPS) 的修改增量。"
    }
  ],
  "fill": [
    {
      "q": "16．Paxos 的 Prepare 请求得到多数承诺后，进入 ______ 阶段。（2分）",
      "ans": "提出 / 接受（Accept）",
      "acceptGroups": [
        [
          "提出",
          "接受",
          "ACCEPT"
        ]
      ],
      "pts": 2
    },
    {
      "q": "17．Bigtable 在 GFS 中存放有序数据文件，课件称这种文件格式为 ______。（2分）",
      "ans": "SSTable",
      "acceptGroups": [
        [
          "SSTABLE"
        ]
      ],
      "pts": 2
    },
    {
      "q": "18．GAE 课件沙盒要求应用把持久运行数据放入 ______。（2分）",
      "ans": "Data Store",
      "acceptGroups": [
        [
          "DATA STORE",
          "DATASTORE"
        ]
      ],
      "pts": 2
    },
    {
      "q": "19．S3 启用版本控制后，同桶同键还需要用 ______ 区分不同历史内容。（2分）",
      "ans": "版本号（Version ID）",
      "acceptGroups": [
        [
          "版本",
          "VERSION"
        ]
      ],
      "pts": 2
    },
    {
      "q": "20．在 OpenStack 三个主要服务中，负责镜像管理的是 ______。（2分）",
      "ans": "Glance",
      "acceptGroups": [
        [
          "GLANCE"
        ]
      ],
      "pts": 2
    }
  ],
  "short": [
    {
      "q": "21．某高校选课网站每年只有两周流量特别高。从三个角度解释使用云服务可能节约成本的原因，并举出一种仍值得考虑专用超级计算机的工作。（8分）",
      "max": 8,
      "ref": "评分点（四项，每项 2 分）：\n① 规模效应：特大型数据中心集中采购和自动化运维显著降低网络、存储和运维单位成本。\n② 选址与能耗：部署在低价水电、气候寒冷、地价和人力成本低的地区，降低供电和散热支出。\n③ 资源利用率：多业务错峰共用超大资源池，选课高峰弹性扩容、结束后释放资源，消除按峰值预留造成的长期闲置。\n④ 超算边界：大规模科学/工程仿真（如气象模拟、流体力学、核物理等）对极致浮点算力和超低延迟互联要求极高，仍适合采用专用超级计算机。"
    },
    {
      "q": "22．某请求先经过网关，再并行调用两个后端。解释 Dapper 如何重建调用关系、为什么异步收集，以及两次抽样各控制什么成本。（8分）",
      "max": 8,
      "ref": "评分点（四项，每项 2 分）：\n① 重建调用树：整次请求共享全局唯一 Trace id，每个调用区间有独立 Span id，用 parent id 指向父区间，结合时间戳注释重建调用树（并行子区间不可直接累加）。\n② 异步收集原因：区间数据量大于普通 RPC 应答（通常 <10KB），随应答带回会改变网络流量结构；且中间件提前返回会导致非嵌套后台区间丢失，故先写本地日志再异步汇总到 Bigtable。\n③ 第一次抽样（入口）：决定是否监控该请求，降低系统运行时开销。\n④ 第二次抽样（入库前）：按 Trace id 散列值与阈值比较整棵树统一取舍，控制 Bigtable 写入量与长期存储规模。"
    },
    {
      "q": "23．用 Bigtable 存图书馆每间阅览室的名称、温度、噪声。写一个具体温度单元格，说明列族如何划分，以及只查温度时的两种优化。（8分）",
      "max": 8,
      "ref": "评分点（四项，每项 2 分）：\n① 具体温度单元格示例：(room_301, env:temperature, t) = 24 ℃（含行键、列族:限定符、时间戳、值）。\n② 列族划分：静态名称放入 info:name，高频上报的温度与噪声放入 env 列族（区分静态与高频时序数据，便于分别设置压缩、版本保留和权限）。\n③ 优化一：查询时限定行键范围、目标列与时间范围，并启用热点缓存 / 布隆过滤器排除无关 SSTable。\n④ 优化二：若温度长期高频单独查询，可将温度拆成独立列族并单独设置局部性群组（垂直分区，小热群组常驻内存），减少读取噪声等无关列；配合主压缩清理过期版本。"
    }
  ],
  "comp": [
    {
      "q": "24．两片输入分别为「云 计算 云」和「计算 表 云」。逐片写出 Map 输出，列出 Shuffle 分组、Reduce 结果，并解释同键分区的必要性。（12分）",
      "max": 12,
      "ref": "评分点（共 12 分）：\n• Map 输出（4分，每片2分）：\n  片一：<云, 1>、<计算, 1>、<云, 1>\n  片二：<计算, 1>、<表, 1>、<云, 1>（同一词多次出现须逐个保留）\n• Shuffle 分组（3分，每组1分）：\n  云 → [1, 1, 1]；计算 → [1, 1]；表 → [1]\n• Reduce 结果（3分）：\n  <云, 3>、<计算, 2>、<表, 1>（验算：3 + 2 + 1 = 6，与输入总词数一致！）\n• 同键分区必要性（2分）：\n  分区函数把相同 key 指定到同一个 Reduce，使其能收齐来自所有 Map 分片的全部值；若分到不同 Reduce 各自汇总后直接拼接，同一个词会出现多条残缺小计。"
    },
    {
      "q": "25．购物车 N = 3。给出均衡读写的 W、R 及理由，分别处理临时失联与永久损坏。两个版本为 (2,1,0) 和 (2,0,2)，判断关系并计算第一节点合并后再写的新向量。（12分）",
      "max": 12,
      "ref": "评分点（共 12 分）：\n• NWR 配置（3分）：推荐 W = 2、R = 2。固定三副本时 R + W = 4 > 3，读写集合至少重叠 1 个副本，单台故障仍可正常读写，兼顾读写均衡；同时须注明弱 Quorum 故障换候补时整体仍是最终一致性。\n• 临时失联（3分）：采用 Hinted Handoff，由优先列表中下一台可用候补节点临时代存数据、记录原归属并监听故障节点，待其恢复后将数据回传并清理临时空间。\n• 永久损坏（3分）：通过比较 Merkle 哈希树根，沿哈希不一致的子树逐层向下定位差异叶子文件，仅利用健康副本同步差异数据。\n• 向量时钟计算（3分）：(2,1,0) 第二项更大、(2,0,2) 第三项更大，二者互不支配，属于【并发冲突】；应用层合并后逐项取最大值得到 (2,1,2)，再由第一节点写入使其第一分量加 1，新向量为 (3,1,2)！"
    },
    {
      "q": "26．Dremel 模式同题 100（DocId 必需；Name 可重复；Name 下 Identity 可重复、Number 可选；Identity 下 Role 必需、Jender 可选）。现只有一个 Name，内有两个 Identity，第一个是 teacher、female，第二个只有 student（缺 Jender）；Number 为 7。写出 Role、Jender、Number 三列的 (值, r, d)，再从 Role 开始列出每一步前瞻 t 及下一状态。（12分）",
      "max": 12,
      "ref": "评分点（共 12 分）：\n• 三列无损表示（6分，每行2分）：\n  - Role：(teacher, 0, 2)、(student, 2, 2)\n  - Jender：(female, 0, 3)、(NULL, 2, 2)\n  - Number：(7, 0, 2)\n• 状态迁移 5 步（5分，每步1分，前瞻值 t 为本列下一项 r，列末按 0）：\n  1) R 写 teacher，前瞻 t = 2 → 去 J\n  2) J 写 female，前瞻 t = 2 → 回 R（同 Name 下第二个 Identity）\n  3) R 写 student，前瞻 t = 0 → 去 J\n  4) J 读 NULL，前瞻 t = 0 → 去 N\n  5) N 写 7，前瞻 t = 0 → 结束\n• 解释（1分）：第二个身份存在但缺少可选的 Jender，故 Jender 的 NULL 定义深度 d = 2（Name + Identity 两层存在）；只有一个 Name，故 Number 未重复、r = 0。"
    }
  ]
};
