/* 马原查漏补缺复习 —— 数据文件（纯静态，数据与页面分离） */
window.MA_DATA = (function(){
var meta = {
  title: "马克思主义基本原理 · 查漏补缺复习",
  method: [
    "主观题考到任何一个关键词：这个词的【定义/本质】→ 相关【原理】→ 【方法论意义】（三步，不要忘写定义概念）。",
    "考到多个关键词：每个关键词按上面完成 → 【关系原理】 → 【关系的方法论】。"
  ],
  sources: [
    "《马原简答题.pdf》22页，覆盖第一章至第四章（章—节—题号整理的主观题及参考答案）",
    "《马原选择题.pdf》9页，覆盖导论、第一至第五章（第五章只到第一节），选择题考点清单"
  ]
};
var chapters = [
  {id:"ch0", name:"导论", short:"导论"},
  {id:"ch1", name:"第一章 世界的物质性及发展规律", short:"第一章"},
  {id:"ch2", name:"第二章 实践与认识及其发展规律", short:"第二章"},
  {id:"ch3", name:"第三章 人类社会及其发展规律", short:"第三章"},
  {id:"ch4", name:"第四章 资本主义的本质及规律", short:"第四章"},
  {id:"ch5", name:"第五章（只考到第一节：垄断资本主义）", short:"第五章"}
];
var sections = [
  {id:"s0",  chapter:"ch0", name:"导论"},
  {id:"s11", chapter:"ch1", name:"第一节 世界多样性与物质统一性（唯物论）"},
  {id:"s12", chapter:"ch1", name:"第二节 事物的普遍联系和变化发展（辩证法）"},
  {id:"s13", chapter:"ch1", name:"第三节 唯物辩证法是认识和改造世界的根本方法"},
  {id:"s21", chapter:"ch2", name:"第一节 实践与认识"},
  {id:"s22", chapter:"ch2", name:"第二节 真理与价值"},
  {id:"s23", chapter:"ch2", name:"第三节 认识世界和改造世界"},
  {id:"s31", chapter:"ch3", name:"第一节 人类社会的存在与发展"},
  {id:"s32", chapter:"ch3", name:"第二节 社会历史发展的动力"},
  {id:"s33", chapter:"ch3", name:"第三节 人民群众在历史发展中的作用"},
  {id:"s41", chapter:"ch4", name:"第一节 商品经济和价值规律"},
  {id:"s42", chapter:"ch4", name:"第二节 资本主义经济制度"},
  {id:"s43", chapter:"ch4", name:"第三节 资本主义上层建筑"},
  {id:"s51", chapter:"ch5", name:"第一节 垄断资本主义"}
];
var knowledge = [];
var shortAnswer = [];
var choice = [];/* ===== 选择题考点（知识清单·结论） 来源：《马原选择题.pdf》 ===== */
/* ---------- 导论 ---------- */
knowledge.push({id:"k0-1",ch:"ch0",sec:"s0",n:1,title:"马克思主义理论体系的三个基本组成部分",content:"马克思主义哲学、马克思主义政治经济学、科学社会主义。",imp:3,page:1,tags:["组成部分","哲学","政治经济学","科学社会主义"]});
knowledge.push({id:"k0-2",ch:"ch0",sec:"s0",n:2,title:"马克思主义基本原理的内涵",content:"马克思主义基本原理是对马克思主义立场、观点、方法的集中概括，体现马克思主义的根本性质、整体特征，体现马克思主义科学性与革命性的统一。",imp:2,page:1,tags:["基本原理","立场观点方法"]});
knowledge.push({id:"k0-3",ch:"ch0",sec:"s0",n:3,title:"马克思主义基本立场",content:"是马克思主义观察、分析、解决问题的根本立足点、出发点。",imp:2,page:1,tags:["基本立场"]});
knowledge.push({id:"k0-4",ch:"ch0",sec:"s0",n:4,title:"马克思主义基本观点",content:"是关于自然、社会发展规律、人类思想成果和社会实践一般规律的科学认识与总结。",imp:2,page:1,tags:["基本观点"]});
knowledge.push({id:"k0-5",ch:"ch0",sec:"s0",n:5,title:"马克思主义基本方法",content:"基于辩证唯物主义和历史唯物主义世界观方法论，指导人们正确认识世界、改造世界的思想方法和工作方法。",imp:2,page:1,tags:["基本方法"]});
knowledge.push({id:"k0-6",ch:"ch0",sec:"s0",n:6,title:"马克思主义的诞生",content:"马克思主义诞生于19世纪40年代，创始人是马克思和恩格斯；1848年2月《共产党宣言》发表，标志着马克思主义的诞生。",imp:3,page:1,tags:["诞生","共产党宣言"]});
knowledge.push({id:"k0-7",ch:"ch0",sec:"s0",n:7,title:"三大工人运动的历史意义",content:"法、英、德三国工人运动的兴起，标志着现代无产阶级作为独立的政治力量登上了历史舞台。",imp:2,page:1,tags:["工人运动","无产阶级"]});
knowledge.push({id:"k0-8",ch:"ch0",sec:"s0",n:8,title:"马克思主义的理论来源",content:"德国古典哲学、英国古典政治经济学、英法空想社会主义。",imp:3,page:1,tags:["理论来源"]});
knowledge.push({id:"k0-9",ch:"ch0",sec:"s0",n:9,title:"《德意志意识形态》",content:"马克思、恩格斯合写的《德意志意识形态》，首次系统阐述了历史唯物主义的基本观点。",imp:2,page:1,tags:["德意志意识形态","历史唯物主义"]});
knowledge.push({id:"k0-10",ch:"ch0",sec:"s0",n:10,title:"马克思一生的两个伟大发现",content:"唯物史观和剩余价值学说。",imp:3,page:1,tags:["两个发现","唯物史观","剩余价值"]});
knowledge.push({id:"k0-11",ch:"ch0",sec:"s0",n:11,title:"《反杜林论》",content:"恩格斯写的《反杜林论》全面阐述了马克思主义理论体系。",imp:2,page:1,tags:["反杜林论"]});
knowledge.push({id:"k0-12",ch:"ch0",sec:"s0",n:12,title:"马克思主义的基本特征",content:"科学性、人民性、实践性、发展性；一句话概括是科学性与革命性的统一（人民性、实践性、发展性集中体现为革命性）。",imp:3,page:1,tags:["基本特征","革命性"]});
knowledge.push({id:"k0-13",ch:"ch0",sec:"s0",n:13,title:"马克思主义首要和基本的观点",content:"实践。",imp:3,page:1,tags:["实践","首要观点"]});
knowledge.push({id:"k0-14",ch:"ch0",sec:"s0",n:14,title:"马克思主义诞生的背景/原因",content:"社会根源：工业革命与科技进步促进生产力发展，同时导致两极分化、经济危机频发；阶级基础：三大工人运动标志无产阶级登上历史舞台；自然科学前提：细胞学说、能量守恒与转化定律、生物进化论三大科学发现；直接理论来源：德国古典哲学、英国古典政治经济学、英法空想社会主义。",imp:2,page:1,tags:["诞生背景","三大发现"]});
knowledge.push({id:"k0-15",ch:"ch0",sec:"s0",n:15,title:"马克思主义的三次历史飞跃",content:"第一次：新民主主义革命时期形成的毛泽东思想；第二次：改革开放新时期形成的中国特色社会主义理论体系（邓小平理论、“三个代表”重要思想、科学发展观等）；第三次：新时代创立的习近平新时代中国特色社会主义思想（“两个结合”）。",imp:3,page:2,tags:["历史飞跃","中国化时代化"]});
knowledge.push({id:"k0-16",ch:"ch0",sec:"s0",n:16,title:"马克思主义的当代价值",content:"观察当代世界变化的认识工具；指引当代中国发展的行动指南；引领人类社会进步的科学真理。",imp:2,page:2,tags:["当代价值"]});
knowledge.push({id:"k0-17",ch:"ch0",sec:"s0",n:17,title:"青年如何学习运用马克思主义",content:"学习和掌握基本立场观点方法；学习和掌握中国化时代化的理论成果；坚持理论联系实际的学风；内化于心、外化于行。",imp:1,page:2,tags:["学习运用"]});
/* ---------- 第一章 第一节 ---------- */
knowledge.push({id:"k1-1",ch:"ch1",sec:"s11",n:1,title:"哲学的内涵",content:"哲学是系统化、理论化的世界观。",imp:2,page:2,tags:["哲学","世界观"]});
knowledge.push({id:"k1-2",ch:"ch1",sec:"s11",n:2,title:"哲学基本问题",content:"思维与存在的关系问题。包括两方面：思维与存在何者为本原（划分唯物主义与唯心主义）；思维与存在是否具有同一性（划分可知论与不可知论）。",imp:3,page:2,tags:["哲学基本问题","唯物主义","可知论"]});
knowledge.push({id:"k1-3",ch:"ch1",sec:"s11",n:3,title:"唯物主义的三种历史形态",content:"古代朴素唯物主义（把物质等同于具体的物质形态）、近代形而上学唯物主义（把物质等同于微观结构原子）、辩证唯物主义（客观实在的各种事物共同本质的概括）。唯心主义分为主观唯心主义和客观唯心主义。",imp:3,page:2,tags:["唯物主义历史形态","朴素","形而上学","辩证"]});
knowledge.push({id:"k1-4",ch:"ch1",sec:"s11",n:4,title:"恩格斯、列宁的物质定义",content:"恩格斯：物、物质是各种物的总和，这个概念就是从这一总和中抽象出来的。列宁：物质是标志客观实在的哲学范畴，不依赖我们的感觉而存在，为我们的感觉所复写、摄影、反映。",imp:3,page:2,tags:["物质定义","客观实在"]});
knowledge.push({id:"k1-5",ch:"ch1",sec:"s11",n:5,title:"旧唯物主义的缺陷（半截子唯物）",content:"旧唯物主义是“半截子唯物”：对物质（自然）直观、机械，在社会历史观上陷入唯心主义。",imp:2,page:2,tags:["旧唯物主义","半截子"]});
knowledge.push({id:"k1-6",ch:"ch1",sec:"s11",n:6,title:"物质的唯一特性",content:"客观实在性（注意：不是“客观存在性”，思维也可以是存在的，但不能是实在的）。",imp:3,page:2,tags:["客观实在性","唯一特性"]});
knowledge.push({id:"k1-7",ch:"ch1",sec:"s11",n:7,title:"物质的根本属性和存在方式",content:"运动。物质与运动不可分割。",imp:3,page:2,tags:["运动","根本属性"]});
knowledge.push({id:"k1-8",ch:"ch1",sec:"s11",n:8,title:"相对静止的两个方面",content:"空间的相对位置暂时不变；事物的根本性质暂时不变。",imp:2,page:2,tags:["相对静止"]});
knowledge.push({id:"k1-9",ch:"ch1",sec:"s11",n:9,title:"运动着的物质的基本存在形式",content:"时间和空间。",imp:2,page:2,tags:["时间","空间"]});
knowledge.push({id:"k1-10",ch:"ch1",sec:"s11",n:10,title:"时间、空间的特点",content:"时间的特点是一维性；空间的特点是三维性。",imp:2,page:2,tags:["一维性","三维性"]});
knowledge.push({id:"k1-11",ch:"ch1",sec:"s11",n:11,title:"物质运动与时空统一的方法论要求",content:"物质、运动、时间、空间内在统一，要求我们一切以时间、地点、条件为转移。",imp:2,page:2,tags:["方法论","一切以时间地点条件为转移"]});
knowledge.push({id:"k1-12",ch:"ch1",sec:"s11",n:12,title:"物质世界的二重化",content:"指从自然界分化出人类社会、从客观世界分化出主观世界。",imp:2,page:2,tags:["二重化"]});
knowledge.push({id:"k1-13",ch:"ch1",sec:"s11",n:13,title:"最高级的物质存在形态",content:"人类社会是最高级的物质存在形态。",imp:1,page:2,tags:["人类社会"]});
knowledge.push({id:"k1-14",ch:"ch1",sec:"s11",n:14,title:"社会存在的基础",content:"物质生产。",imp:2,page:2,tags:["社会存在","物质生产"]});
knowledge.push({id:"k1-15",ch:"ch1",sec:"s11",n:15,title:"二重化分化的关键",content:"人的实践活动是自然界与人类社会、客观世界与主观世界分化与统一的关键。",imp:3,page:2,tags:["实践","二重化"]});
knowledge.push({id:"k1-16",ch:"ch1",sec:"s11",n:16,title:"意识的本质",content:"意识是人脑的机能和属性（不是大脑），是客观世界的主观映像；内容是客观的，形式是主观的。",imp:3,page:2,tags:["意识","人脑","主观映像"]});
knowledge.push({id:"k1-17",ch:"ch1",sec:"s11",n:17,title:"主观能动性与客观规律性统一的基础",content:"实践是客观规律性与主观能动性统一的基础。",imp:3,page:2,tags:["实践","统一基础"]});
knowledge.push({id:"k1-18",ch:"ch1",sec:"s11",n:18,title:"坚持自信自立",content:"坚持自信自立，强调的是把尊重客观规律和激发创新创造活力贯通起来。",imp:1,page:2,tags:["自信自立"]});
knowledge.push({id:"k1-19",ch:"ch1",sec:"s11",n:19,title:"正确发挥主观能动性的前提",content:"从实际出发是正确发挥人的主观能动性的前提。",imp:3,page:2,tags:["从实际出发","前提"]});
knowledge.push({id:"k1-20",ch:"ch1",sec:"s11",n:20,title:"正确发挥主观能动性的根本途径",content:"实践是正确发挥人的主观能动性的根本途径。",imp:3,page:2,tags:["实践","根本途径"]});
knowledge.push({id:"k1-21",ch:"ch1",sec:"s11",n:21,title:"世界的物质统一性原理的地位",content:"世界的物质统一性原理是辩证唯物主义最基本、最核心的观点，是马克思主义的基石；一切从实际出发是这一原理在现实生活中的生动体现。",imp:3,page:2,tags:["物质统一性","基石"]});/* ---------- 第一章 第二节 ---------- */
knowledge.push({id:"k1-22",ch:"ch1",sec:"s12",n:1,title:"唯物辩证法的总观点、总特征",content:"联系和发展的观点。",imp:3,page:2,tags:["总特征","联系","发展"]});
knowledge.push({id:"k1-23",ch:"ch1",sec:"s12",n:2,title:"发展的实质",content:"发展是前进的、上升的运动，发展的实质是新事物的产生和旧事物的灭亡。",imp:3,page:2,tags:["发展","实质","新事物"]});
knowledge.push({id:"k1-24",ch:"ch1",sec:"s12",n:3,title:"唯物辩证法的三大规律",content:"对立统一规律（源泉、动力）、量变质变规律（状态）和否定之否定规律（趋势、道路），其中对立统一规律是根本规律。",imp:3,page:2,tags:["三大规律","对立统一","根本规律"]});
knowledge.push({id:"k1-25",ch:"ch1",sec:"s12",n:4,title:"唯物辩证法的实质和核心",content:"对立统一规律（矛盾规律）是唯物辩证法的实质和核心，矛盾是事物发展的内在动力。",imp:3,page:3,tags:["实质","核心","矛盾"]});
knowledge.push({id:"k1-26",ch:"ch1",sec:"s12",n:5,title:"认识世界和改造世界的根本方法",content:"矛盾分析方法。",imp:3,page:3,tags:["矛盾分析方法"]});
knowledge.push({id:"k1-27",ch:"ch1",sec:"s12",n:6,title:"同一性与斗争性的关系",content:"斗争性寓于同一性之中。",imp:3,page:3,tags:["斗争性","同一性"]});
knowledge.push({id:"k1-28",ch:"ch1",sec:"s12",n:7,title:"矛盾同一性与斗争性的属性",content:"矛盾的同一性是有条件的、相对的；矛盾的斗争性是无条件的、绝对的。",imp:3,page:3,tags:["同一性","斗争性","绝对相对"]});
knowledge.push({id:"k1-29",ch:"ch1",sec:"s12",n:8,title:"矛盾特殊性的作用",content:"矛盾的特殊性决定事物不同的性质。",imp:3,page:3,tags:["特殊性","决定性质"]});
knowledge.push({id:"k1-30",ch:"ch1",sec:"s12",n:9,title:"矛盾问题精髓的哲学基础地位",content:"矛盾的普遍性和特殊性（共性和个性）辩证关系的原理，是马克思主义基本原理同各国具体实际相结合的哲学基础。",imp:3,page:3,tags:["普遍性与特殊性","哲学基础"]});
knowledge.push({id:"k1-31",ch:"ch1",sec:"s12",n:10,title:"事物的性质由什么规定",content:"事物的性质是由主要矛盾的主要方面所规定的。",imp:3,page:3,tags:["主要矛盾","主要方面"]});
knowledge.push({id:"k1-32",ch:"ch1",sec:"s12",n:11,title:"质与量的统一",content:"事物质和量的统一在度中得到体现。",imp:2,page:3,tags:["质","量","度"]});
knowledge.push({id:"k1-33",ch:"ch1",sec:"s12",n:12,title:"区分量变和质变的根本标志",content:"事物的变化是否超出度的范围。",imp:3,page:3,tags:["量变质变","度"]});
knowledge.push({id:"k1-34",ch:"ch1",sec:"s12",n:13,title:"事物发展的方式",content:"事物的发展是通过其内在矛盾运动、以自我否定的方式实现的。",imp:2,page:3,tags:["自我否定"]});
knowledge.push({id:"k1-35",ch:"ch1",sec:"s12",n:14,title:"肯定因素与否定因素",content:"肯定因素：维持现存事物存在的因素；否定因素：促使现存事物灭亡的因素。",imp:2,page:3,tags:["肯定因素","否定因素"]});
/* ---------- 第一章 第三节 ---------- */
knowledge.push({id:"k1-36",ch:"ch1",sec:"s13",n:1,title:"唯物辩证法的本质",content:"唯物辩证法的本质是批判的和革命的。",imp:3,page:3,tags:["本质","批判","革命"]});
knowledge.push({id:"k1-37",ch:"ch1",sec:"s13",n:2,title:"矛盾分析方法的核心",content:"分析矛盾的特殊性。",imp:2,page:3,tags:["特殊性"]});
knowledge.push({id:"k1-38",ch:"ch1",sec:"s13",n:3,title:"马克思主义活的灵魂",content:"具体问题具体分析。",imp:3,page:3,tags:["活的灵魂","具体问题具体分析"]});
knowledge.push({id:"k1-39",ch:"ch1",sec:"s13",n:4,title:"认识事物的根本方法",content:"矛盾分析方法是我们认识事物的根本方法。",imp:2,page:3,tags:["根本方法"]});
knowledge.push({id:"k1-40",ch:"ch1",sec:"s13",n:5,title:"坚持问题导向",content:"坚持问题导向，是辩证唯物主义矛盾观点和矛盾分析方法的时代表达与时代升华。",imp:1,page:3,tags:["问题导向"]});
/* ---------- 第二章 ---------- */
knowledge.push({id:"k2-1",ch:"ch2",sec:"s21",n:1,title:"马克思主义区别于其他理论的根本特征",content:"实践性是马克思主义理论区别于其他理论的根本特征；实践的观点是马克思主义基本观点。",imp:3,page:3,tags:["实践性","根本特征"]});
knowledge.push({id:"k2-2",ch:"ch2",sec:"s21",n:2,title:"马克思主义认识论首要的基本观点",content:"实践。",imp:3,page:3,tags:["实践","首要观点"]});
knowledge.push({id:"k2-3",ch:"ch2",sec:"s21",n:3,title:"人与世界的关系",content:"一是认识世界，二是改造世界。",imp:2,page:3,tags:["认识世界","改造世界"]});
knowledge.push({id:"k2-4",ch:"ch2",sec:"s21",n:4,title:"科学实践观的创立",content:"《关于费尔巴哈的提纲》中，马克思阐明了人类实践的本质和作用，创立了科学的实践观。",imp:2,page:3,tags:["关于费尔巴哈的提纲","实践观"]});
knowledge.push({id:"k2-5",ch:"ch2",sec:"s21",n:5,title:"列宁论实践",content:"列宁：实践的观点应该是认识论的首要的和基本的观点。",imp:2,page:3,tags:["列宁","实践"]});
knowledge.push({id:"k2-6",ch:"ch2",sec:"s21",n:6,title:"最基本的实践活动",content:"物质生产实践是人类最基本的实践活动，解决人与自然的矛盾，决定社会的基本性质和面貌。",imp:3,page:3,tags:["物质生产实践"]});
knowledge.push({id:"k2-7",ch:"ch2",sec:"s21",n:7,title:"认识的目的",content:"人们通过实践获得认识，最终目的是为实践服务、指导实践，满足生活和生产的需要。",imp:2,page:3,tags:["认识目的"]});
knowledge.push({id:"k2-8",ch:"ch2",sec:"s21",n:8,title:"辩证唯物主义认识论的根本区别",content:"坚持以科学的社会实践为特征的实践观，是辩证唯物主义认识论与唯心主义认识论、形而上学唯物主义认识论的根本区别。",imp:3,page:3,tags:["实践观","根本区别"]});
knowledge.push({id:"k2-9",ch:"ch2",sec:"s21",n:9,title:"割裂感性认识与理性认识",content:"割裂二者辩证统一，走向唯理论会犯教条主义错误，走向经验论会导致经验主义。",imp:2,page:4,tags:["唯理论","经验论"]});
knowledge.push({id:"k2-10",ch:"ch2",sec:"s21",n:10,title:"认识过程的两次飞跃哪个更重要",content:"第二次飞跃（从认识到实践）更重要。",imp:3,page:4,tags:["第二次飞跃"]});
knowledge.push({id:"k2-11",ch:"ch2",sec:"s22",n:11,title:"割裂真理绝对性与相对性",content:"会走向形而上学的真理观，即绝对主义和相对主义。",imp:2,page:4,tags:["绝对主义","相对主义"]});
knowledge.push({id:"k2-12",ch:"ch2",sec:"s21",n:12,title:"实践的直接现实性",content:"实践的直接现实性是其客观实在性的具体表现。",imp:2,page:4,tags:["直接现实性"]});
knowledge.push({id:"k2-13",ch:"ch2",sec:"s22",n:13,title:"价值评价的最高标准",content:"推动社会历史进步、符合社会发展趋势、满足最广大人民需要和根本利益。",imp:2,page:4,tags:["价值评价","最高标准"]});
knowledge.push({id:"k2-14",ch:"ch2",sec:"s23",n:14,title:"改造主观世界的核心",content:"改造主观世界包括提高认识能力、丰富情感世界、提升意志品质，其核心是改造世界观。",imp:2,page:4,tags:["改造主观世界","世界观"]});
knowledge.push({id:"k2-15",ch:"ch2",sec:"s23",n:15,title:"认识世界的根本目的",content:"改造世界。",imp:2,page:4,tags:["改造世界"]});
knowledge.push({id:"k2-16",ch:"ch2",sec:"s23",n:16,title:"认识世界和改造世界的根本目标",content:"认识必然和争取自由，是一个历史性的过程。",imp:2,page:4,tags:["必然","自由"]});
knowledge.push({id:"k2-17",ch:"ch2",sec:"s23",n:17,title:"马克思主义认识论的根本要求",content:"一切从实际出发。",imp:3,page:4,tags:["从实际出发"]});
knowledge.push({id:"k2-18",ch:"ch2",sec:"s23",n:18,title:"实事求是",content:"实事求是是中国共产党人的根本思想方法、工作方法和领导方法，是中国共产党思想路线的核心。",imp:3,page:4,tags:["实事求是","思想路线"]});
knowledge.push({id:"k2-19",ch:"ch2",sec:"s23",n:19,title:"当前“一切从实际出发”的指向",content:"就是一切从中国特色社会主义进入新时代这个我国发展新的历史方位出发。",imp:2,page:4,tags:["新时代","历史方位"]});/* ---------- 第三章 ---------- */
knowledge.push({id:"k3-1",ch:"ch3",sec:"s31",n:1,title:"社会存在和发展的基础及决定力量",content:"物质生产方式是社会存在和发展的基础及决定力量。",imp:3,page:4,tags:["生产方式","决定力量"]});
knowledge.push({id:"k3-2",ch:"ch3",sec:"s31",n:2,title:"社会历史发展的决定力量",content:"社会物质生活条件中，生产方式是社会历史发展的决定力量，决定着社会的结构、性质和面貌。",imp:3,page:4,tags:["生产方式"]});
knowledge.push({id:"k3-3",ch:"ch3",sec:"s31",n:3,title:"社会意识的两个层次",content:"社会意识可分为社会心理和社会意识形式；社会意识形式分为意识形态和非意识形态。",imp:2,page:4,tags:["社会意识","社会心理","社会意识形式"]});
knowledge.push({id:"k3-4",ch:"ch3",sec:"s31",n:4,title:"阶级社会中意识形态的阶级性",content:"阶级社会中意识形态有鲜明的阶级属性。",imp:2,page:4,tags:["意识形态","阶级性"]});
knowledge.push({id:"k3-5",ch:"ch3",sec:"s31",n:5,title:"社会意识相对独立性的突出表现",content:"社会意识对社会存在能动的反作用。",imp:3,page:4,tags:["相对独立性","反作用"]});
knowledge.push({id:"k3-6",ch:"ch3",sec:"s31",n:6,title:"社会历史观的基本问题",content:"社会存在和社会意识的关系问题。",imp:3,page:4,tags:["社会历史观","基本问题"]});
knowledge.push({id:"k3-7",ch:"ch3",sec:"s31",n:7,title:"唯物史观与唯心史观的根本分歧",content:"主张社会存在决定社会意识，还是社会意识决定社会存在。",imp:3,page:4,tags:["根本分歧"]});
knowledge.push({id:"k3-8",ch:"ch3",sec:"s31",n:8,title:"唯物史观与唯心史观的分水岭",content:"历史创造者是英雄还是人民。",imp:3,page:4,tags:["分水岭","群众史观","英雄史观"]});
knowledge.push({id:"k3-9",ch:"ch3",sec:"s31",n:9,title:"区分社会经济时代的客观依据",content:"生产工具。",imp:2,page:4,tags:["生产工具"]});
knowledge.push({id:"k3-10",ch:"ch3",sec:"s31",n:10,title:"第一资源与第一生产力",content:"人才资源是第一资源；科学技术是第一生产力。",imp:3,page:4,tags:["第一资源","第一生产力"]});
knowledge.push({id:"k3-11",ch:"ch3",sec:"s31",n:11,title:"生产资料所有制关系的地位",content:"生产资料所有制关系是最基本的、具有决定意义的方面，是区分不同生产方式、判定社会经济结构性质的客观依据。",imp:3,page:4,tags:["所有制","决定意义"]});
knowledge.push({id:"k3-12",ch:"ch3",sec:"s31",n:12,title:"生产方式的构成",content:"生产方式=生产力+生产关系（是社会存在中最重要的方面）。",imp:3,page:4,tags:["生产方式"]});
knowledge.push({id:"k3-13",ch:"ch3",sec:"s31",n:13,title:"生产力的构成",content:"生产力=生产资料+劳动者。",imp:2,page:4,tags:["生产力"]});
knowledge.push({id:"k3-14",ch:"ch3",sec:"s31",n:14,title:"生产资料的构成",content:"生产资料=劳动资料+劳动对象。",imp:2,page:4,tags:["生产资料"]});
knowledge.push({id:"k3-15",ch:"ch3",sec:"s31",n:15,title:"科技与生产力的关系",content:"生产力中包含着科技（√）；科技是生产力中独立的要素（×）。",imp:3,page:4,tags:["科技","生产力"]});
knowledge.push({id:"k3-16",ch:"ch3",sec:"s31",n:16,title:"科技是否起决定性作用",content:"要分情况：在社会历史发展中，科技起重要影响作用；在生产劳动中，科技起决定性作用。",imp:3,page:4,tags:["科技","决定性作用"]});
knowledge.push({id:"k3-17",ch:"ch3",sec:"s31",n:17,title:"上层建筑的核心",content:"整个上层建筑中，政治上层建筑居主导地位，国家政权是政治上层建筑的核心。",imp:3,page:4,tags:["上层建筑","国家政权"]});
knowledge.push({id:"k3-18",ch:"ch3",sec:"s31",n:18,title:"交往与世界历史的决定因素",content:"生产力水平制约交往水平；生产方式的发展变革是世界历史形成和发展的基础。",imp:2,page:4,tags:["交往","世界历史"]});
knowledge.push({id:"k3-19",ch:"ch3",sec:"s31",n:19,title:"社会根本性变革的实现",content:"社会的根本性变革和进步，就是通过社会形态的更替实现的。",imp:2,page:4,tags:["社会形态更替"]});
knowledge.push({id:"k3-20",ch:"ch3",sec:"s31",n:20,title:"社会形态更替统一性与多样性的根源",content:"根源于社会发展的客观必然性与人们的历史选择性相统一的过程。",imp:3,page:4,tags:["统一性","多样性"]});
knowledge.push({id:"k3-21",ch:"ch3",sec:"s32",n:21,title:"社会主要矛盾与社会基本矛盾",content:"社会主要矛盾是社会基本矛盾的具体体现。",imp:3,page:4,tags:["主要矛盾","基本矛盾"]});
knowledge.push({id:"k3-22",ch:"ch3",sec:"s32",n:22,title:"社会形态变革的首要的基本标志",content:"国家政权从反动阶级手里转移到革命阶级手里。",imp:3,page:4,tags:["国家政权","社会形态变革"]});
knowledge.push({id:"k3-23",ch:"ch3",sec:"s32",n:23,title:"社会革命的实质",content:"革命阶级推翻反动阶级的统治，用新的社会制度代替旧的社会制度，解放生产力，推动社会发展。",imp:3,page:4,tags:["社会革命"]});
knowledge.push({id:"k3-24",ch:"ch3",sec:"s32",n:24,title:"文化的核心",content:"价值观。",imp:3,page:4,tags:["文化","价值观"]});
knowledge.push({id:"k3-25",ch:"ch3",sec:"s33",n:25,title:"人民群众的判断标准",content:"“人民群众在任何时候都不包括剥削阶级”是错的——是否属于人民群众，看是否推动了历史发展，剥削阶级在一定时期也可以推动历史发展。",imp:2,page:4,tags:["人民群众","剥削阶级"]});
knowledge.push({id:"k3-26",ch:"ch3",sec:"s33",n:26,title:"群众路线的地位",content:"群众路线是我们党的生命线和根本工作路线。",imp:3,page:5,tags:["群众路线","生命线"]});
knowledge.push({id:"k3-27",ch:"ch3",sec:"s33",n:27,title:"群众路线的性质",content:"群众路线是无产阶级政党的根本路线，也是党的根本领导方法和工作方法。",imp:3,page:5,tags:["群众路线"]});
knowledge.push({id:"k3-28",ch:"ch3",sec:"s33",n:28,title:"历史人物的作用边界",content:"在某个历史事件中，历史人物可能起决定性作用；但在整个社会历史发展中（总进程和总方向），不起决定性作用。",imp:3,page:5,tags:["历史人物","决定性作用"]});
knowledge.push({id:"k3-29",ch:"ch3",sec:"s33",n:29,title:"人的本质",content:"历史唯物主义认为，人的本质在其现实性上是一切社会关系的总和。",imp:3,page:5,tags:["人的本质","社会关系"]});/* ---------- 第四章 ---------- */
knowledge.push({id:"k4-1",ch:"ch4",sec:"s41",n:1,title:"商品经济",content:"商品经济是以交换为目的而进行生产的经济形式。",imp:2,page:5,tags:["商品经济"]});
knowledge.push({id:"k4-2",ch:"ch4",sec:"s41",n:2,title:"使用价值的共有性",content:"使用价值是一切劳动产品所共有的属性，商品只是劳动产品中用来交换而生产的一种。",imp:2,page:5,tags:["使用价值"]});
knowledge.push({id:"k4-3",ch:"ch4",sec:"s41",n:3,title:"价值存在的条件",content:"必须劳动、必须交换，才有价值。",imp:3,page:5,tags:["价值"]});
knowledge.push({id:"k4-4",ch:"ch4",sec:"s41",n:4,title:"使用价值与价值的属性",content:"使用价值是自然属性，价值是社会属性。",imp:3,page:5,tags:["自然属性","社会属性"]});
knowledge.push({id:"k4-5",ch:"ch4",sec:"s41",n:5,title:"货币的本质",content:"货币的本质体现一种社会关系。",imp:3,page:5,tags:["货币","社会关系"]});
knowledge.push({id:"k4-6",ch:"ch4",sec:"s41",n:6,title:"货币产生后的矛盾外化",content:"商品内在的使用价值和价值的矛盾，发展成为外在的商品和货币的矛盾。",imp:3,page:5,tags:["货币","矛盾"]});
knowledge.push({id:"k4-7",ch:"ch4",sec:"s41",n:7,title:"商品的本质因素",content:"价值。",imp:3,page:5,tags:["本质因素"]});
knowledge.push({id:"k4-8",ch:"ch4",sec:"s41",n:8,title:"私有制商品经济的基本矛盾",content:"私人劳动和社会劳动的矛盾。",imp:3,page:5,tags:["基本矛盾","私人劳动","社会劳动"]});
knowledge.push({id:"k4-9",ch:"ch4",sec:"s42",n:9,title:"资本主义生产过程的二重性",content:"它是劳动过程和价值增殖过程的统一。",imp:3,page:5,tags:["生产过程","二重性"]});
knowledge.push({id:"k4-10",ch:"ch4",sec:"s42",n:10,title:"资本主义制度最终确立的标志",content:"资产阶级政治统治的建立和资本主义生产方式支配地位的形成。",imp:2,page:5,tags:["确立标志"]});
knowledge.push({id:"k4-11",ch:"ch4",sec:"s42",n:11,title:"资本在流通中增殖的原因",content:"商品要求等价交换，但资本在流通中创造了新价值，原因是劳动力成为商品。",imp:3,page:5,tags:["劳动力商品","增殖"]});
knowledge.push({id:"k4-12",ch:"ch4",sec:"s42",n:12,title:"资本主义生产的直接目的",content:"无休止地获得尽可能多的剩余价值。",imp:3,page:5,tags:["直接目的","剩余价值"]});
knowledge.push({id:"k4-13",ch:"ch4",sec:"s42",n:13,title:"资本主义生产方式的绝对规律",content:"生产剩余价值。",imp:3,page:5,tags:["绝对规律"]});
knowledge.push({id:"k4-14",ch:"ch4",sec:"s42",n:14,title:"资本主义劳动过程的两个方面",content:"一方面是生产使用价值的劳动过程，另一方面是生产剩余价值的增殖过程。",imp:2,page:5,tags:["劳动过程"]});
knowledge.push({id:"k4-15",ch:"ch4",sec:"s42",n:15,title:"资本主义生产过程的主要方面",content:"价值增殖过程是剩余价值的生产过程，是资本主义生产过程的主要方面。",imp:3,page:5,tags:["价值增殖过程"]});
knowledge.push({id:"k4-16",ch:"ch4",sec:"s42",n:16,title:"资本的本质",content:"资本的本质不是物，而是一定的历史社会形态下的生产关系。",imp:3,page:5,tags:["资本本质","生产关系"]});
knowledge.push({id:"k4-17",ch:"ch4",sec:"s42",n:17,title:"划分不变资本与可变资本的依据",content:"资本在剩余价值生产中起的不同作用。",imp:3,page:5,tags:["不变资本","可变资本"]});
knowledge.push({id:"k4-18",ch:"ch4",sec:"s42",n:18,title:"绝对与相对剩余价值生产的共同点(1)",content:"绝对剩余价值生产和相对剩余价值生产都延长了剩余劳动时间。（√）",imp:2,page:5,tags:["剩余劳动时间"]});
knowledge.push({id:"k4-19",ch:"ch4",sec:"s42",n:19,title:"绝对与相对剩余价值生产的共同点(2)",content:"“都缩短了必要劳动时间”是错的：绝对剩余价值生产没有缩短必要劳动时间，相对剩余价值生产缩短了。",imp:3,page:5,tags:["必要劳动时间"]});
knowledge.push({id:"k4-20",ch:"ch4",sec:"s42",n:20,title:"绝对与相对剩余价值生产的共同点(3)",content:"“都伴随着技术进步”是错的：绝对剩余价值生产没有技术进步，相对剩余价值生产有。",imp:3,page:5,tags:["技术进步"]});
knowledge.push({id:"k4-21",ch:"ch4",sec:"s42",n:21,title:"两种剩余价值生产的历史次序",content:"资本主义发展初期主要依靠绝对剩余价值生产；随着技术改进和工人反抗，相对剩余价值生产的作用日益突出。",imp:2,page:5,tags:["绝对剩余价值","相对剩余价值"]});
knowledge.push({id:"k4-22",ch:"ch4",sec:"s42",n:22,title:"超额剩余价值",content:"企业由于提高劳动生产率而使商品的个别价值低于社会价值的差额。",imp:3,page:5,tags:["超额剩余价值"]});
knowledge.push({id:"k4-23",ch:"ch4",sec:"s42",n:23,title:"超额与相对剩余价值的关系",content:"获得超额剩余价值的结果是整个社会劳动生产率普遍提高，必要劳动时间缩短，剩余劳动时间相对延长，整个资产阶级普遍获得更多相对剩余价值（超额是原因，相对是结果）。",imp:3,page:5,tags:["超额","相对"]});
knowledge.push({id:"k4-24",ch:"ch4",sec:"s42",n:24,title:"生产自动化与剩余价值的源泉",content:"资本主义条件下的生产自动化是资本家获取高额剩余价值的手段，雇佣工人的剩余劳动仍然是这种剩余价值的唯一源泉。",imp:3,page:5,tags:["生产自动化","唯一源泉"]});
knowledge.push({id:"k4-25",ch:"ch4",sec:"s42",n:25,title:"不变资本与可变资本的区分依据",content:"资本不同部分在剩余价值生产中的不同作用，即资本的价值是否发生增殖（不是物质形态是否变化）。",imp:3,page:5,tags:["区分依据"]});
knowledge.push({id:"k4-26",ch:"ch4",sec:"s42",n:26,title:"资本主义生产目的的客观作用",content:"资本主义生产的根本目的是追求剩余价值，但客观上也会促进生产力发展和社会进步。",imp:2,page:5,tags:["根本目的"]});
knowledge.push({id:"k4-27",ch:"ch4",sec:"s42",n:27,title:"资本主义再生产的特点",content:"资本主义再生产的特点是扩大再生产；资本积累是资本主义扩大再生产的源泉。",imp:3,page:6,tags:["扩大再生产","资本积累"]});
knowledge.push({id:"k4-28",ch:"ch4",sec:"s42",n:28,title:"资本积累的源泉",content:"剩余价值。",imp:3,page:6,tags:["资本积累","源泉"]});
knowledge.push({id:"k4-29",ch:"ch4",sec:"s42",n:29,title:"资本有机构成的判定",content:"技术变、价值变，有机就也变；技术不变、价值变，有机就不变。",imp:3,page:6,tags:["资本有机构成"]});
knowledge.push({id:"k4-30",ch:"ch4",sec:"s42",n:30,title:"资本积聚",content:"资本积聚是资本积累的直接结果。",imp:2,page:6,tags:["资本积聚"]});
knowledge.push({id:"k4-31",ch:"ch4",sec:"s42",n:31,title:"资本集中",content:"资本集中是个别资本通过结合形成较大的资本；竞争和信用是资本集中最有力的杠杆。",imp:3,page:6,tags:["资本集中"]});
knowledge.push({id:"k4-32",ch:"ch4",sec:"s42",n:32,title:"资本主义失业问题",content:"经常性的庞大失业人口的存在是资本主义的痼疾，资产阶级政府干预能缓解但不可能彻底消灭失业。",imp:2,page:6,tags:["失业"]});
knowledge.push({id:"k4-33",ch:"ch4",sec:"s42",n:33,title:"资本三种职能形式的对应",content:"货币→采购→货币资本；资本（生产资料+劳动力）→生产→生产资本；商品→销售→商品资本。",imp:3,page:6,tags:["货币资本","生产资本","商品资本"]});
knowledge.push({id:"k4-34",ch:"ch4",sec:"s42",n:34,title:"产业资本三种形式的划分依据",content:"资本各个部分在循环中的职能不同。",imp:3,page:6,tags:["划分依据"]});
knowledge.push({id:"k4-35",ch:"ch4",sec:"s42",n:35,title:"社会再生产的核心问题",content:"社会总产品的实现问题，即价值补偿（商品卖出去、钱收回来）和实物补偿（原材料能采回来）。",imp:3,page:6,tags:["社会再生产","价值补偿","实物补偿"]});
knowledge.push({id:"k4-36",ch:"ch4",sec:"s42",n:36,title:"经济危机的强制作用",content:"经济危机是资本主义条件下以强制方式解决社会再生产实现问题的途径，以社会经济的严重混乱和资源财富的极大浪费为代价。",imp:2,page:6,tags:["经济危机"]});
knowledge.push({id:"k4-37",ch:"ch4",sec:"s42",n:37,title:"生产价格的构成",content:"生产价格=成本价格+平均利润。",imp:3,page:6,tags:["生产价格"]});
knowledge.push({id:"k4-38",ch:"ch4",sec:"s42",n:38,title:"价值规律表现形式的三次变化",content:"内容不变，表现形式变三次：简单商品经济时期价格围绕价值波动；自由竞争资本主义时期价格围绕生产价格波动；垄断时期价格围绕垄断价格上下波动。",imp:3,page:6,tags:["价值规律","三次变化"]});
knowledge.push({id:"k4-39",ch:"ch4",sec:"s42",n:39,title:"社会主义从空想变为科学",content:"唯物史观和剩余价值理论的发现使社会主义从空想变成了科学。",imp:3,page:6,tags:["唯物史观","剩余价值"]});
knowledge.push({id:"k4-40",ch:"ch4",sec:"s42",n:40,title:"马克思主义的基石",content:"世界物质统一性原理。",imp:3,page:6,tags:["基石"]});
knowledge.push({id:"k4-41",ch:"ch4",sec:"s42",n:41,title:"马克思经济学说的核心内容和基石",content:"剩余价值理论。",imp:3,page:6,tags:["剩余价值理论","基石"]});/* ---------- 第五章 第一节（垄断资本主义） ---------- */
knowledge.push({id:"k5-1",ch:"ch5",sec:"s51",n:1,title:"资本主义发展的两个阶段",content:"自由竞争资本主义和垄断资本主义。",imp:3,page:6,tags:["两个阶段","垄断"]});
knowledge.push({id:"k5-2",ch:"ch5",sec:"s51",n:2,title:"垄断资本主义的两种形式",content:"私人垄断资本主义和国家垄断资本主义。",imp:3,page:6,tags:["私人垄断","国家垄断"]});
knowledge.push({id:"k5-3",ch:"ch5",sec:"s51",n:3,title:"垄断形成的途径：生产集中与资本集中",content:"生产集中指生产资料、劳动力和商品的生产日益集中于少数大企业的过程；资本集中指大资本吞并小资本或许多小资本合并成大资本的过程。",imp:3,page:6,tags:["生产集中","资本集中"]});
knowledge.push({id:"k5-4",ch:"ch5",sec:"s51",n:4,title:"垄断的概念",content:"少数资本主义大企业为获得高额利润，通过相互协议或联合，对一个或几个部门商品的生产、销售和价格进行操纵与控制。",imp:3,page:6,tags:["垄断"]});
knowledge.push({id:"k5-5",ch:"ch5",sec:"s51",n:5,title:"垄断产生的原因",content:"①生产集中发展到相当高的程度，极少数企业联合操纵和控制本部门产销；②激烈竞争损失严重，为避免两败俱伤而联合；③企业规模巨大形成对竞争的限制。",imp:3,page:6,tags:["垄断原因"]});
knowledge.push({id:"k5-6",ch:"ch5",sec:"s51",n:6,title:"垄断组织及其本质",content:"垄断组织是在一个或几个经济部门中占据垄断地位的大企业联合；最简单的初级形式是短期价格协定。本质是通过联合实现独占和瓜分市场、操纵垄断价格，攫取高额垄断利润。",imp:3,page:6,tags:["垄断组织","短期价格协定"]});
knowledge.push({id:"k5-7",ch:"ch5",sec:"s51",n:7,title:"垄断阶段仍存在竞争的原因",content:"①垄断没有消除产生竞争的经济条件——私有制；②垄断必须通过竞争来维持；③任何垄断组织都不可能把全部社会生产包下来。",imp:3,page:7,tags:["垄断竞争"]});
knowledge.push({id:"k5-8",ch:"ch5",sec:"s51",n:8,title:"垄断竞争的新特点",content:"更残酷、更激烈、更广泛。目的上主要是获得高额垄断利润、巩固扩大垄断地位；手段上不仅用经济手段还用非经济手段；范围上由国内扩展到国外。",imp:3,page:7,tags:["竞争新特点"]});
knowledge.push({id:"k5-9",ch:"ch5",sec:"s51",n:9,title:"金融资本及其形成途径",content:"金融资本由工业垄断资本和银行垄断资本融合而成；形成途径是金融联系、资本参与和人事参与。",imp:3,page:7,tags:["金融资本"]});
knowledge.push({id:"k5-10",ch:"ch5",sec:"s51",n:10,title:"金融寡头",content:"指操纵国民经济命脉，并在实际上控制国家政权的少数垄断资本家或垄断资本家集团。",imp:3,page:7,tags:["金融寡头"]});
knowledge.push({id:"k5-11",ch:"ch5",sec:"s51",n:11,title:"金融寡头控制社会的方式",content:"经济上主要通过“参与制”；政治上主要通过同政府的“个人联合”；还通过政策咨询机构、掌握新闻出版和科学教育文化等上层建筑领域左右国家内政外交。",imp:3,page:7,tags:["参与制","个人联合"]});
knowledge.push({id:"k5-12",ch:"ch5",sec:"s51",n:12,title:"垄断利润",content:"垄断资本家凭借其在社会生产和流通中的垄断地位而获得的超过平均利润的高额利润。",imp:3,page:7,tags:["垄断利润"]});
knowledge.push({id:"k5-13",ch:"ch5",sec:"s51",n:13,title:"垄断利润的来源",content:"归根到底来自无产阶级和其他劳动人民创造的剩余价值，包括剥削本国劳动人民、通过垄断高价低价获取其他企业利润、掠夺其他国家劳动人民、通过国家政权进行有利于垄断资本的再分配。",imp:3,page:7,tags:["垄断利润来源"]});
knowledge.push({id:"k5-14",ch:"ch5",sec:"s51",n:14,title:"垄断利润的实现",content:"主要通过垄断组织制定的垄断价格来实现。",imp:3,page:7,tags:["垄断价格"]});
knowledge.push({id:"k5-15",ch:"ch5",sec:"s51",n:15,title:"垄断价格的构成",content:"垄断价格=成本价格+平均利润+垄断利润。",imp:3,page:7,tags:["垄断价格"]});
knowledge.push({id:"k5-16",ch:"ch5",sec:"s51",n:16,title:"垄断价格的另一种表述",content:"垄断价格=生产价格+垄断利润。",imp:2,page:7,tags:["垄断价格"]});
knowledge.push({id:"k5-17",ch:"ch5",sec:"s51",n:17,title:"垄断价格的两种形式",content:"垄断高价（出售商品时高于生产价格）和垄断低价（购买原材料时低于生产价格）；垄断价格并没有否定价值规律，是价值规律在垄断阶段作用的具体表现。",imp:3,page:7,tags:["垄断高价","垄断低价"]});
knowledge.push({id:"k5-19",ch:"ch5",sec:"s51",n:19,title:"国家垄断资本主义",content:"国家政权和私人垄断资本融合在一起的垄断资本主义。",imp:3,page:8,tags:["国家垄断资本主义"]});
knowledge.push({id:"k5-20",ch:"ch5",sec:"s51",n:20,title:"国家垄断资本主义形成的原因",content:"社会生产力的发展（根本原因）；经济波动和经济危机的深化；缓和社会矛盾、协调利益关系的需求。",imp:3,page:8,tags:["形成原因"]});
knowledge.push({id:"k5-21",ch:"ch5",sec:"s51",n:21,title:"国家垄断资本主义的主要形式",content:"五种：国家所有并直接经营的企业；国家与私人共有、合营企业；国家通过多种形式参与私人垄断资本再生产；宏观调节（财政、货币政策等经济手段）；微观规制（反托拉斯法、公共事业规制、社会经济规制）。",imp:3,page:8,tags:["主要形式","宏观调节","微观规制"]});
knowledge.push({id:"k5-22",ch:"ch5",sec:"s51",n:22,title:"对国家垄断资本主义的评价",content:"积极作用：对资本主义经济发展起积极作用；局限性：是制度内的经济关系调整，没有从根本上消除资本主义基本矛盾，实质是私人垄断资本利用国家机器为其服务的手段。",imp:3,page:8,tags:["评价","实质"]});
knowledge.push({id:"k5-23",ch:"ch5",sec:"s51",n:23,title:"金融垄断资本形成的条件",content:"金融自由化与金融创新。",imp:2,page:8,tags:["金融自由化","金融创新"]});
knowledge.push({id:"k5-24",ch:"ch5",sec:"s51",n:24,title:"金融垄断资本扩张的后果",content:"实体经济资本利润率下降、金融资本膨胀、制造业人数减少、虚拟经济越来越脱离实体经济（经济泡沫化）。",imp:2,page:8,tags:["金融资本","泡沫化"]});
knowledge.push({id:"k5-25",ch:"ch5",sec:"s51",n:25,title:"垄断资本向世界扩展的经济动因",content:"①输出过剩资本谋取高额利润；②转移非要害技术获取垄断优势；③争夺商品销售市场；④确保原材料和能源来源。",imp:2,page:8,tags:["资本输出"]});
knowledge.push({id:"k5-26",ch:"ch5",sec:"s51",n:26,title:"垄断资本向外扩展的基本形式",content:"借贷资本输出、生产资本输出、商品资本输出三种。",imp:3,page:8,tags:["借贷资本","生产资本","商品资本"]});
knowledge.push({id:"k5-27",ch:"ch5",sec:"s51",n:27,title:"垄断资本向外扩展的经济社会后果",content:"对输出国：带来巨额利润、带动商品输出、改善国际收支、控制发展中国家经济命脉；对输入国（发展中国家）：有积极作用（吸收资金、引进技术、增加就业外贸）也有不利影响（经济资源代价、冲击民族工业、债务负担加重）。",imp:2,page:8,tags:["资本输出后果"]});
knowledge.push({id:"k5-28",ch:"ch5",sec:"s51",n:28,title:"国际垄断组织的作用",content:"国际垄断组织、国际垄断同盟和国际经济协调机构一定程度上促进经济全球化发展，但从根本上说是为资产阶级利益、为攫取高额垄断利润服务。",imp:2,page:8,tags:["国际垄断组织"]});
knowledge.push({id:"k5-29",ch:"ch5",sec:"s51",n:29,title:"三大国际协调组织",content:"国际货币基金组织、世界银行、世界贸易组织。",imp:2,page:9,tags:["国际组织"]});
knowledge.push({id:"k5-30",ch:"ch5",sec:"s51",n:30,title:"经济全球化的表现",content:"生产全球化、贸易全球化、金融全球化。",imp:3,page:9,tags:["经济全球化"]});
knowledge.push({id:"k5-31",ch:"ch5",sec:"s51",n:31,title:"经济全球化的原因",content:"科学技术进步和生产力发展（根本原因、根本推动力）；跨国公司的发展（企业组织形式）；各国经济体制变革和国际经济组织发展（体制与组织保障）。",imp:3,page:9,tags:["全球化原因"]});
knowledge.push({id:"k5-32",ch:"ch5",sec:"s51",n:32,title:"经济全球化对发展中国家的作用",content:"积极作用：提供先进技术和管理经验、就业机会、推动国际贸易发展、促进跨国公司发展；消极作用：地位收益不平等不平衡、加剧资源短缺和环境污染、增加经济风险。",imp:3,page:9,tags:["发展中国家","全球化作用"]});/* ===== 简答题（题干+参考答案） 来源：《马原简答题.pdf》 ===== */
/* ---------- 第一章 第一节 ---------- */
shortAnswer.push({id:"sa1-1-1",ch:"ch1",sec:"s11",n:1,title:"什么是物质？",imp:3,page:1,points:[
 {t:"客观实在性是物质的唯一特性。物质，就是不依赖于人类的意识而存在，并能为人类的意识所反映的客观存在；物质范畴，就是标志客观实在的哲学范畴。",key:true}
]});
shortAnswer.push({id:"sa1-1-2",ch:"ch1",sec:"s11",n:2,title:"物质的存在方式",imp:3,page:1,points:[
 {t:"物质和运动：物质的根本属性是运动；运动是标志一切事物和现象的变化及其过程的哲学范畴。物质和运动不可分割——设想不运动的物质将导致形而上学，设想无物质的运动将导致唯心主义。",key:true},
 {t:"运动与静止：运动是绝对的（变动性、无条件性），静止是相对的（稳定性、有条件性）；相对静止包括空间相对位置暂时不变和事物根本性质暂时不变。二者相互依赖、渗透、包含，构成对立统一关系。只承认静止否认运动是形而上学不变论，只承认绝对运动否认相对静止是相对主义和诡辩论。",key:true},
 {t:"时间和空间：是运动着的物质的基本存在形式。时间指物质运动的持续性、顺序性，特点是一维性；空间指物质运动的广延性、伸张性，特点是三维性。物质运动总在一定时空进行，二者不可分割；具体物质形态的时空是有限的，整个物质世界的时空是无限的。",key:false},
 {t:"方法论：物质、运动、时间、空间具有内在的统一性，要求我们想问题、办事情以具体的时间、地点、条件为转移。",key:true}
]});
shortAnswer.push({id:"sa1-1-3",ch:"ch1",sec:"s11",n:3,title:"物质世界的二重化是什么意思？",imp:2,page:1,points:[
 {t:"指从自然界分化出人类社会、从客观世界分化出主观世界。",key:true},
 {t:"世界分化为自然界和人类社会：自然界一切自发产生，人类社会一切有人的意识作用；自然中有人化自然，社会中有自然物质与自然力的运用。",key:false},
 {t:"世界分化为客观世界和主观世界：客观世界是不依赖人的思想意识而存在的现实世界（包括自然界和人类社会）；主观世界是人的意识观念世界，从客观世界中分化出来，具有相对独立性，但不能脱离客观世界独立存在，是对客观世界的反映并反作用于客观世界。",key:false},
 {t:"人的实践活动是自然界与人类社会、客观世界与主观世界分化与统一的关键。",key:true}
]});
shortAnswer.push({id:"sa1-1-4",ch:"ch1",sec:"s11",n:4,title:"物质与意识的辩证关系",imp:3,page:2,points:[
 {t:"物质决定意识：意识是自然界和社会历史发展的产物，社会实践特别是劳动起决定性作用；意识是人脑的机能与属性，是客观世界的主观映像，是客观内容与主观形式的统一。",key:true},
 {t:"意识对物质具有反作用（意识的能动作用）：具有目的性和计划性、创造性、指导实践改造客观世界的作用、调控人的行为和生理活动的作用。",key:true},
 {t:"要坚持主观能动性与客观规律性的辩证统一：尊重客观规律是正确发挥主观能动性的前提；只有充分发挥主观能动性，才能正确认识和利用客观规律。",key:true},
 {t:"正确发挥主观能动性的三个前提条件：从实际出发是前提，实践是根本途径，还需要依赖一定的物质条件和物质手段。方法论：充分发扬历史主动精神。",key:false}
]});
shortAnswer.push({id:"sa1-1-5",ch:"ch1",sec:"s11",n:5,title:"意识与人工智能",imp:2,page:2,points:[
 {t:"联系：人工智能是人的意识能动性的一种特殊表现，是人的本质力量的对象化、现实化。",key:false},
 {t:"区别：人类意识是知情意的统一体，人工智能只是对人类理性智能的模拟和扩展，不具备情感、信念、意志等意识形式。",key:true},
 {t:"社会性是人的意识所固有的本质属性，人工智能不可能真正具备人类的社会属性。",key:true},
 {t:"自然语言是思维的物质外壳和意识的现实形式，人工智能难以完全具备理解自然语言真实意义的能力；人脑中总有许多东西是无法被化约的。",key:false}
]});
shortAnswer.push({id:"sa1-1-6",ch:"ch1",sec:"s11",n:6,title:"世界的物质统一性",imp:3,page:2,points:[
 {t:"原理：世界的统一性在于它的物质性。",key:true},
 {t:"自然界是物质的，先于人类存在、不依赖于人类意识；人类社会本质上是生产实践基础上形成的物质体系。",key:false},
 {t:"人的意识统一于物质：从起源看是物质世界长期发展的产物，从本质看是人脑的机能、客观存在的主观映象，从作用看必须以尊重物质世界的客观规律为前提。",key:true},
 {t:"方法论：坚持辩证唯物主义的物质统一性原则，坚持一切从实际出发、实事求是。",key:true}
]});/* ---------- 第一章 第二节 ---------- */
shortAnswer.push({id:"sa1-2-1",ch:"ch1",sec:"s12",n:1,title:"联系的含义及特点",imp:3,page:3,points:[
 {t:"含义：事物内部各要素之间和事物之间相互影响、相互制约、相互作用的关系。",key:true},
 {t:"客观性：事物的联系是本身固有的、不以人的意志为转移的。方法论：从客观事物本身固有联系出发认识事物。",key:true},
 {t:"普遍性：事物内部不同部分和要素间相互联系，事物与其他事物处于一定联系中，整个世界是相互联系的统一整体。方法论：用联系的观点看问题。",key:true},
 {t:"多样性、条件性：善于分析把握各种条件，一切以时间、地点、条件为转移；条件可以改变，化不利为有利，但要尊重客观规律。方法论：树立全局观念、立足整体，坚持系统思维。",key:false}
]});
shortAnswer.push({id:"sa1-2-2",ch:"ch1",sec:"s12",n:2,title:"发展的普遍性原理",imp:3,page:3,points:[
 {t:"原理：发展是前进的、上升的运动，实质是新事物的产生和旧事物的灭亡。",key:true},
 {t:"方法论：要求我们用发展的观点看问题。",key:false}
]});
shortAnswer.push({id:"sa1-2-3",ch:"ch1",sec:"s12",n:3,title:"事物发展的过程性",imp:2,page:3,points:[
 {t:"事物的发展是一个过程，一切事物只有经过一定的过程才能实现自身的发展。",key:true},
 {t:"一切事物都有其产生、发展和转化为其他事物的过去、现在和未来。",key:false}
]});
shortAnswer.push({id:"sa1-2-4",ch:"ch1",sec:"s12",n:4,title:"为什么新事物是不可战胜的",imp:3,page:4,points:[
 {t:"新事物是指合乎历史前进方向、具有远大前途的东西；旧事物是指丧失历史必然性、日趋灭亡的东西。",key:true},
 {t:"环境：新事物有新的要素、结构和功能，适应已经变化了的环境和条件。",key:false},
 {t:"新旧关系：新事物否定了旧事物中消极腐朽的东西，保留了旧事物中合理、适应新条件的因素，添加了旧事物不能容纳的新内容。",key:true},
 {t:"社会历史：新事物由社会上先进、富有创造力的人创造，符合人民群众的利益和要求，得到人民群众拥护。",key:false}
]});
shortAnswer.push({id:"sa1-2-5",ch:"ch1",sec:"s12",n:5,title:"为什么对立统一规律是根本规律",imp:3,page:4,points:[
 {t:"对立统一规律是唯物辩证法的实质和核心，揭示了事物普遍联系的根本内容和变化发展的内在动力。",key:true},
 {t:"是贯穿量变质变规律、否定之否定规律以及唯物辩证法基本范畴的中心线索。",key:true},
 {t:"提供了人们认识世界和改造世界的根本方法——矛盾分析方法。",key:true}
]});
shortAnswer.push({id:"sa1-2-6",ch:"ch1",sec:"s12",n:6,title:"矛盾的基本属性",imp:3,page:4,points:[
 {t:"矛盾即对立统一，同一性和斗争性是矛盾的两个基本属性。",key:true},
 {t:"同一性指矛盾双方相互依存、相互贯通并在一定条件下相互转化；斗争性指矛盾双方相互排斥、相互分离的属性和趋势，有对抗性与非对抗性。",key:true},
 {t:"同一性与斗争性相互联结、相互制约、相辅相成：同一性不能脱离斗争性而存在；斗争性寓于同一性之中，同一性通过斗争性来体现。同一性是有条件的、相对的，斗争性是无条件的、绝对的，二者结合构成矛盾运动，推动事物发展。",key:true},
 {t:"方法论：用一分为二的观点看问题；在斗争中把握同一、在同一中把握斗争；正确把握和谐对事物发展的作用。",key:false}
]});
shortAnswer.push({id:"sa1-2-7",ch:"ch1",sec:"s12",n:7,title:"同一性、斗争性在事物发展中的作用",imp:3,page:4,points:[
 {t:"同一性的作用：是事物存在和发展的前提；使矛盾双方相互吸取有利于自身的因素各自得到发展；规定着事物转化的可能和发展的趋势。",key:true},
 {t:"斗争性的作用：促进矛盾双方力量的变化，为对立面转化、质变创造条件；促使旧矛盾统一体破裂、新统一体产生，旧事物发展为新事物。",key:true},
 {t:"方法论：学会逆向思维、反向思考；事物发展既相反相成，又相辅相成。",key:false}
]});
shortAnswer.push({id:"sa1-2-8",ch:"ch1",sec:"s12",n:8,title:"矛盾的普遍性原理",imp:2,page:5,points:[
 {t:"原理：矛盾具有普遍性，时时有矛盾、处处有矛盾。",key:true},
 {t:"方法论：敢于承认矛盾、善于分析矛盾、积极寻找正确方法解决矛盾，用一分为二、全面的观点看问题。",key:true}
]});
shortAnswer.push({id:"sa1-2-9",ch:"ch1",sec:"s12",n:9,title:"矛盾的特殊性原理",imp:2,page:5,points:[
 {t:"原理：矛盾具有特殊性，矛盾的特殊性决定事物不同的性质；不同事物的矛盾、同一事物的诸多矛盾、矛盾的不同方面在发展的不同阶段各有特点。",key:true},
 {t:"方法论：具体问题具体分析，认清事物本质和发展规律。",key:true}
]});
shortAnswer.push({id:"sa1-2-10",ch:"ch1",sec:"s12",n:10,title:"矛盾的普遍性与特殊性辩证关系原理（矛盾问题的精髓）",imp:3,page:5,points:[
 {t:"原理：普遍性和特殊性是辩证统一关系（普遍＝共性，特殊＝个性）。共性是无条件的、绝对的，个性是有条件的、相对的；任何现实事物的矛盾都是共性和个性的有机统一；共性寓于个性之中，没有离开个性的共性，也没有离开共性的个性。",key:true},
 {t:"矛盾的共性和个性、绝对和相对的道理，是关于事物矛盾问题的精髓。",key:true},
 {t:"既是客观事物固有的辩证法，也是科学的认识方法；人的认识规律是由个别上升到一般、再由一般到个别。",key:false},
 {t:"是马克思主义基本原理同各国具体实际相结合的哲学基础；“两个结合”不断推进马克思主义中国化时代化；具体问题具体分析。",key:true}
]});
shortAnswer.push({id:"sa1-2-11",ch:"ch1",sec:"s12",n:11,title:"主次矛盾与矛盾的主次方面",imp:3,page:5,points:[
 {t:"主要矛盾是矛盾体系中处于支配地位、对事物发展起决定作用的矛盾；次要矛盾处于从属地位、起次要作用。",key:true},
 {t:"每一对矛盾中处于支配地位、起主导作用的是矛盾的主要方面，处于被支配地位的是矛盾的次要方面；事物的性质是由主要矛盾的主要方面所规定的。",key:true},
 {t:"方法论：坚持“两点论”和“重点论”的统一，既把握主要矛盾、矛盾的主要方面，也看到次要矛盾和次要方面；既全面看问题，又看主流、大势、发展趋势。",key:true}
]});
shortAnswer.push({id:"sa1-2-13",ch:"ch1",sec:"s12",n:13,title:"质量度",imp:2,page:5,points:[
 {t:"事物包括质、量、度三方面的规定性。",key:true},
 {t:"质：一事物区别于另一事物的内在规定性；量：事物可以用数量关系表示的规定性。",key:false},
 {t:"度：保持质的稳定性的量的界限，质和量的统一在度中得到体现；度的两端叫关节点或临界点，超出度的范围此物转化为他物。认识处理问题要掌握适度原则。",key:true}
]});
shortAnswer.push({id:"sa1-2-14",ch:"ch1",sec:"s12",n:14,title:"量变与质变（发展的状态）的定义",imp:2,page:5,points:[
 {t:"量变体现了事物发展渐进过程的连续性。",key:true},
 {t:"质变是事物性质的根本变化，是事物由一种质态向另一种质态的飞跃，体现了事物发展渐进过程和连续性的中断。",key:true}
]});
shortAnswer.push({id:"sa1-2-15",ch:"ch1",sec:"s12",n:15,title:"量变和质变的辩证关系",imp:3,page:6,points:[
 {t:"量变是质变的必要准备，任何事物的变化都有一个量的积累过程。",key:true},
 {t:"质变是量变的必然结果，量变达到一定程度必然引起质变。",key:true},
 {t:"量变和质变相互渗透：总量变中有阶段性和局部性的部分质变，质变中也有旧质在量上的收缩和新质在量上的扩张；新质基础上开始新的量变。量变质变规律体现了渐进性和飞跃性的统一。",key:false},
 {t:"方法论：量变阶段踏实做好日常工作为质变作准备；质变来临时果断抓住机遇促成质变。",key:true}
]});
shortAnswer.push({id:"sa1-2-16",ch:"ch1",sec:"s12",n:16,title:"辩证否定观的基本内容",imp:3,page:6,points:[
 {t:"否定是事物的自我否定、自我发展，是事物内部矛盾运动的结果。",key:true},
 {t:"否定是事物发展的环节，是旧质向新质的飞跃；否定是新旧事物联系的环节。",key:true},
 {t:"辩证否定的实质是“扬弃”，即既批判又继承，既克服消极因素又保留积极因素。",key:true},
 {t:"方法论：树立辩证的否定观，反对形而上学地肯定一切或否定一切；既看到道路曲折，更要看到前途光明。",key:false}
]});
shortAnswer.push({id:"sa1-2-17",ch:"ch1",sec:"s12",n:17,title:"事物的辩证发展过程（肯定—否定—否定之否定）",imp:2,page:6,points:[
 {t:"事物发展经过肯定—否定—否定之否定三个阶段。",key:true},
 {t:"否定：第一次否定使矛盾得到初步解决，但仍具有片面性；否定之否定：实现对立面的统一，矛盾得到根本解决，是在更高阶段的“回复”，是“扬弃”的结果。",key:false},
 {t:"事物发展呈现周期性，不同周期的交替使发展呈现波浪式前进或螺旋式上升的总趋势。",key:true}
]});
shortAnswer.push({id:"sa1-2-18",ch:"ch1",sec:"s12",n:18,title:"否定之否定规律（发展的趋势）",imp:3,page:6,points:[
 {t:"揭示了事物发展的前进性与曲折性的统一。",key:true},
 {t:"前进性：每一次否定都是质变，都把事物推到新阶段；每一个周期都是开放的，不存在不被否定的终点。",key:false},
 {t:"曲折性体现在回复性上，有暂时停顿或倒退，但经过曲折终将为发展开辟道路——发展不是直线式前进而是螺旋式上升。",key:true},
 {t:"方法论：遇到困难和挫折要坚定信心、知难而上。",key:false}
]});
/* ---------- 第一章 第三节 ---------- */
shortAnswer.push({id:"sa1-3-1",ch:"ch1",sec:"s13",n:1,title:"唯物辩证法的本质、特征和认识功能",imp:2,page:6,points:[
 {t:"唯物辩证法的本质是批判的、革命的。",key:true},
 {t:"是客观辩证法与主观辩证法的统一。",key:true},
 {t:"是科学的认识方法。",key:false}
]});
shortAnswer.push({id:"sa1-3-2",ch:"ch1",sec:"s13",n:2,title:"中国特色社会主义事业如何发扬唯物辩证法批判的、革命的精神",imp:1,page:6,points:[
 {t:"解放思想、实事求是、与时俱进，用发展着的马克思主义指导新实践。",key:false},
 {t:"坚持改革开放，不断推进社会主义制度自我完善。",key:false},
 {t:"以自我革命引领社会革命。",key:false},
 {t:"提倡创新创造，反对因循守旧。",key:false}
]});
shortAnswer.push({id:"sa1-3-3",ch:"ch1",sec:"s13",n:3,title:"唯物辩证法的特征：客观辩证法与主观辩证法的统一",imp:2,page:7,points:[
 {t:"唯物辩证法包括客观辩证法与主观辩证法，体现了唯物主义、辩证法、认识论的统一。",key:true},
 {t:"客观辩证法是客观事物或客观存在的辩证法，主观辩证法是人类认识和思维运动的辩证法；主观辩证法是客观辩证法在人的思维中的反映，二者本质统一、表现形式不同。",key:true},
 {t:"客观辩证法采取外部必然性的形式，主观辩证法则采取观念逻辑的形式。",key:false}
]});/* ---------- 第二章 第一节 实践与认识 ---------- */
shortAnswer.push({id:"sa2-1-1",ch:"ch2",sec:"s21",n:1,title:"科学实践观的意义",imp:2,page:7,points:[
 {t:"克服了旧唯物主义的根本缺陷，为辩证唯物主义奠定了科学的理论基础。",key:true},
 {t:"揭示了实践对认识的决定作用，为创立能动的、革命的反映论奠定理论基础。",key:false},
 {t:"第一次揭示了社会生活的实践本质，为创立唯物史观奠定了理论基础。",key:true},
 {t:"为人们能动地认识世界和改造世界提供了基本的思想方法和工作方法。",key:false}
]});
shortAnswer.push({id:"sa2-1-2",ch:"ch2",sec:"s21",n:2,title:"实践的本质",imp:3,page:7,points:[
 {t:"实践是人类能动的改造世界的社会性的物质活动。",key:true}
]});
shortAnswer.push({id:"sa2-1-3",ch:"ch2",sec:"s21",n:3,title:"实践的特征",imp:3,page:7,points:[
 {t:"客观实在性（直接现实性是客观实在性的体现）。",key:true},
 {t:"自觉能动性。",key:true},
 {t:"社会历史性。",key:true}
]});
shortAnswer.push({id:"sa2-1-4",ch:"ch2",sec:"s21",n:4,title:"实践的基本结构",imp:2,page:7,points:[
 {t:"实践主体：有主体能力、从事现实社会实践和认识活动的人，是实践活动中自主性、能动性的因素。",key:false},
 {t:"实践客体：实践活动所指向的对象；客观事物只有被纳入主体实践范围、与主体相互作用时才成为现实的实践客体。",key:false},
 {t:"实践中介：分为物质性工具系统和语言符号工具系统两个子系统。",key:false},
 {t:"基本结构随主体、客体、中介的变化而变化：主体客体化（人的智力体力物化）与客体主体化（客体成为主体的延伸）。",key:true}
]});
shortAnswer.push({id:"sa2-1-5",ch:"ch2",sec:"s21",n:5,title:"实践主体与客体的相互作用关系",imp:2,page:7,points:[
 {t:"包括实践关系（最根本）、认识关系和价值关系。",key:true},
 {t:"认识主体与客体首先是改造与被改造的关系，主体认识客体的过程也是改造的过程。",key:false},
 {t:"主体对客体的认识和改造是为了满足自己的需要，构成价值关系。",key:false}
]});
shortAnswer.push({id:"sa2-1-6",ch:"ch2",sec:"s21",n:6,title:"实践的基本类型",imp:2,page:7,points:[
 {t:"物质生产实践：人类最基本的实践活动，决定着社会的基本性质和面貌。",key:true},
 {t:"社会政治实践。",key:false},
 {t:"科学文化实践。",key:false},
 {t:"虚拟实践：当代社会产生的新的实践形式。",key:false}
]});
shortAnswer.push({id:"sa2-1-7",ch:"ch2",sec:"s21",n:7,title:"实践对认识的决定作用",imp:3,page:7,points:[
 {t:"实践是认识的来源。",key:true},
 {t:"实践是认识发展的动力。",key:true},
 {t:"实践是认识的目的。",key:true},
 {t:"实践是检验认识真理性的唯一标准。",key:true}
]});
shortAnswer.push({id:"sa2-1-8",ch:"ch2",sec:"s21",n:8,title:"认识的本质",imp:3,page:8,points:[
 {t:"主体在实践基础上对客体的能动反映。",key:true}
]});
shortAnswer.push({id:"sa2-1-9",ch:"ch2",sec:"s21",n:9,title:"唯物主义与唯心主义认识论的分歧",imp:2,page:8,points:[
 {t:"唯物主义认识路线坚持从物到感觉和思想，坚持反映论，认为认识是主体对客体的反映。",key:true},
 {t:"唯心主义认为认识先于实践，否认认识是人脑对客观世界的反映。",key:true}
]});
shortAnswer.push({id:"sa2-1-10",ch:"ch2",sec:"s21",n:10,title:"旧唯物主义认识论的误区",imp:2,page:8,points:[
 {t:"直观、消极、被动的反映论。",key:true},
 {t:"离开实践谈认识。",key:true},
 {t:"离开辩证法谈认识；最根本的是看不到主客观矛盾及其相互作用，没有把认识看作不断发展的过程。",key:true}
]});
shortAnswer.push({id:"sa2-1-11",ch:"ch2",sec:"s21",n:11,title:"辩证唯物主义认识论的特点",imp:2,page:8,points:[
 {t:"把实践的观点引入认识论。",key:true},
 {t:"把辩证法应用于反映论，考察认识的发展过程。",key:true}
]});
shortAnswer.push({id:"sa2-1-12",ch:"ch2",sec:"s21",n:12,title:"认识的两个特征",imp:2,page:8,points:[
 {t:"反映性：人类认识的基本规定性。",key:true},
 {t:"创造性：认识的能动反映具有创造性。",key:true},
 {t:"二者关系：反映性与创造性的统一——创造离不开反映，反映也离不开创造。",key:false},
 {t:"方法论：以科学的实践观为基础，坚持反映性和创造性的辩证统一。",key:false}
]});
shortAnswer.push({id:"sa2-1-13",ch:"ch2",sec:"s21",n:13,title:"认识运动的第一次飞跃（从实践到认识）",imp:3,page:8,points:[
 {t:"感性认识：认识的低级阶段，关于事物外部联系的认识，形式包括感觉、知觉、表象，特点是直接性和具体性。",key:true},
 {t:"理性认识：认识的高级阶段，关于事物本质、规律的认识，形式包括概念、判断、推理，特点是间接性和抽象性。",key:true},
 {t:"二者辩证统一：理性认识依赖于感性认识；感性认识有待于发展到理性认识；二者相互渗透、相互包含。",key:true},
 {t:"感性认识上升到理性认识的两个条件：投身实践、获取丰富的感性材料是基础；经过思考加工，形成概念和理论的系统。还要重视非理性因素的积极作用并防止其消极影响。",key:false}
]});
shortAnswer.push({id:"sa2-1-14",ch:"ch2",sec:"s21",n:14,title:"认识运动的第二次飞跃（从认识到实践）",imp:3,page:8,points:[
 {t:"意义：认识世界的目的是改造世界。",key:true},
 {t:"认识的真理性只有在实践中才能得到检验和发展。",key:true}
]});
shortAnswer.push({id:"sa2-1-15",ch:"ch2",sec:"s21",n:15,title:"经历两次飞跃，实践与认识的运动完成了吗？",imp:2,page:8,points:[
 {t:"既完成了，又没有完成。",key:true},
 {t:"“完成了”是针对具体事物的认识而言：在由认识到实践飞跃中实现预想目的，某一发展阶段内某一客观过程的认识运动完成了。",key:false},
 {t:"“没有完成”是针对实践和认识运动的向前推移发展而言：实践和认识都向前发展，经过多次反复，人们对真理的认识永远没有完结。",key:true}
]});
shortAnswer.push({id:"sa2-1-16",ch:"ch2",sec:"s21",n:16,title:"认识的规律",imp:2,page:9,points:[
 {t:"反复性：受主客观条件制约，正确认识往往要经过从实践到认识、认识到实践的多次反复。",key:true},
 {t:"无限性：事物发展变化，认识永无止境。",key:true},
 {t:"上升性：实践—认识—实践的循环是波浪式前进、螺旋式上升的过程。",key:true},
 {t:"方法论：坚持主观与客观、理论与实践具体的历史的统一。",key:false}
]});
/* ---------- 第二章 第二节 真理与价值 ---------- */
shortAnswer.push({id:"sa2-2-1",ch:"ch2",sec:"s22",n:1,title:"真理的客观性",imp:3,page:9,points:[
 {t:"真理是标志主观与客观相符合的哲学范畴，是对客观事物及其规律的正确反映。",key:true},
 {t:"真理的内容是客观的，检验真理的唯一标准是客观的（“有用即真理”否定了真理的客观性）。",key:true},
 {t:"客观性是真理的本质属性，但真理的形式是主观的。",key:false},
 {t:"真理的客观性决定了真理的一元性：同一条件下对特定客体的真理性认识只有一个；真理是内容一元性与形式多样性的统一。",key:true}
]});
shortAnswer.push({id:"sa2-2-2",ch:"ch2",sec:"s22",n:2,title:"真理的绝对性和相对性",imp:3,page:9,points:[
 {t:"绝对性：指真理主客观统一的确定性和发展的无限性——任何真理都标志着主观与客观相符合，与谬误有根本区别；人类能够正确认识世界，不断接近真理。",key:true},
 {t:"相对性：在一定条件下对客观事物及其本质和规律的正确认识总是有限度的、不完善的，只对客观世界的某一阶段、某一部分、一定方面、一定程度作出正确认识。",key:true},
 {t:"关系：辩证统一——相互依存、相互包含；认识永远处在由相对性走向绝对性的转化和发展过程中。",key:true},
 {t:"根源：人认识世界能力的无限性与有限性、绝对性与相对性的矛盾。",key:false}
]});
shortAnswer.push({id:"sa2-2-3",ch:"ch2",sec:"s22",n:3,title:"真理和谬误的关系",imp:2,page:9,points:[
 {t:"真理与谬误相互对立。",key:true},
 {t:"对立又是相对的，二者在一定条件下能够相互转化。",key:true},
 {t:"方法论：真理总是同谬误相比较而存在、相斗争而发展；要敢于坚持真理、勇于修正错误。",key:false}
]});
shortAnswer.push({id:"sa2-2-4",ch:"ch2",sec:"s22",n:4,title:"为什么实践是检验真理的唯一标准",imp:3,page:9,points:[
 {t:"由真理的本性和实践的特点决定。",key:true},
 {t:"真理是人们对客观事物及其发展规律的正确反映，其本性在于主观和客观相符合。",key:true},
 {t:"实践是人们改造世界的客观的物质性活动，具有直接现实性的特点。",key:true},
 {t:"逻辑证明可以起到探索真理、论证真理的补充作用，但不能取代实践作为检验真理的标准。",key:false}
]});
shortAnswer.push({id:"sa2-2-5",ch:"ch2",sec:"s22",n:5,title:"实践标准的确定性与不确定性",imp:2,page:10,points:[
 {t:"确定性（绝对性）：实践作为检验真理标准的唯一性、归根到底性、最终性。",key:true},
 {t:"不确定性（相对性）：实践作为检验真理标准的条件性——受主客观条件制约，是社会的、历史的实践，受历史条件限制。",key:true}
]});
shortAnswer.push({id:"sa2-2-6",ch:"ch2",sec:"s22",n:6,title:"价值",imp:2,page:10,points:[
 {t:"是什么：价值是在实践基础上形成的主体和客体之间的意义关系，是客体对个人、群体、社会具有的积极意义。",key:true},
 {t:"基本特性：主体性（始终以主体为中心）、客观性、多维性、社会历史性。",key:true}
]});
shortAnswer.push({id:"sa2-2-7",ch:"ch2",sec:"s22",n:7,title:"价值评价",imp:2,page:10,points:[
 {t:"是主体对客体的价值以及价值大小所作的评判或判断。",key:true},
 {t:"特点：以主客体的价值关系为认识对象；评价结果与评价主体直接相关；正确与否依赖于对客体状况和主体需要的认识；有科学与非科学之别。",key:false},
 {t:"价值评价要以真理为根据，有利于人类主体生存发展，与社会历史发展的客观规律相一致，以人民群众的需要和利益为根本。",key:true}
]});
shortAnswer.push({id:"sa2-2-8",ch:"ch2",sec:"s22",n:8,title:"价值观",imp:2,page:10,points:[
 {t:"价值观是人们关于应该做什么和不应该做什么的基本观点，对人的行为起规范和导向作用。",key:false},
 {t:"最持久、最深层的力量是全社会共同认可的核心价值观。",key:true},
 {t:"社会主义核心价值观：富强、民主、文明、和谐；自由、平等、公正、法治；爱国、敬业、诚信、友善。",key:true}
]});
shortAnswer.push({id:"sa2-2-9",ch:"ch2",sec:"s22",n:9,title:"真理与价值在实践中的辩证统一",imp:3,page:10,points:[
 {t:"实践受真理尺度和价值尺度的制约：真理尺度指必须遵循正确反映客观事物本质和规律的真理；价值尺度指按需要去认识世界和改造世界，体现活动的目的性。",key:true},
 {t:"成功的实践是真理尺度和价值尺度的统一，是合规律性和合目的性的统一。",key:true},
 {t:"价值尺度必须以真理为前提；人类需要推动发现新的真理；二者是否达到具体的历史的统一必须通过实践来验证。",key:true}
]});
/* ---------- 第二章 第三节 认识世界和改造世界 ---------- */
shortAnswer.push({id:"sa2-3-1",ch:"ch2",sec:"s23",n:1,title:"认识世界和改造世界及其辩证关系",imp:2,page:11,points:[
 {t:"二者是相互依赖、相互制约的辩证统一关系：正确认识世界是有效改造世界的必要前提，人们只有在改造世界的实践中才能深化对世界的认识。",key:true},
 {t:"是一个充满矛盾的过程：主观和客观的矛盾是人类认识和实践的基本矛盾、根本动力；认识世界和改造世界统一的基础是实践。",key:true}
]});
shortAnswer.push({id:"sa2-3-2",ch:"ch2",sec:"s23",n:2,title:"改造客观世界和改造主观世界及其辩证关系",imp:2,page:11,points:[
 {t:"客观世界是物质的、可以感知的世界；主观世界是人的意识、观念世界，是人的头脑反映和把握物质世界的精神活动的总和，是知情意的统一体。",key:false},
 {t:"客观世界与主观世界对立统一：存在方式不同、发展不完全同步；在反映与被反映的意义上具有同构性，运动规律具有同一性，可以相互转化。",key:false},
 {t:"改造客观世界与改造主观世界辩证统一、相辅相成、相互促进。",key:true}
]});
shortAnswer.push({id:"sa2-3-3",ch:"ch2",sec:"s23",n:3,title:"认识世界和改造世界的过程是从必然走向自由的过程",imp:3,page:11,points:[
 {t:"自由是表示人的活动状态的范畴，指人在活动中通过认识和利用必然所表现出的一种自觉自主的状态；必然性即规律性。",key:true},
 {t:"自由是有条件的：认识条件（对客观规律的正确认识）和实践条件（用规律性认识指导实践、实现改造世界的目的）。",key:true},
 {t:"认识必然和争取自由，是人类认识世界和改造世界的根本目标，是一个历史性的过程；必然与自由是人类存在和发展的永恒矛盾和动力。",key:false}
]});
shortAnswer.push({id:"sa2-3-4",ch:"ch2",sec:"s23",n:4,title:"一切从实际出发",imp:3,page:11,points:[
 {t:"一切从实际出发，就是要从发展变化的客观实际出发、从特定历史条件出发、从客观事物存在和发展的规律出发，在实践中按客观规律办事。",key:true},
 {t:"当前在我国，就是从中国特色社会主义进入新时代这个新的历史方位出发；坚持实事求是要一切从实际出发和解放思想。",key:true}
]});
shortAnswer.push({id:"sa2-3-5",ch:"ch2",sec:"s23",n:5,title:"坚持守正创新、理论创新与实践创新良性互动",imp:2,page:11,points:[
 {t:"坚持守正创新，要坚持守正不动摇、创新不停步。",key:true},
 {t:"实践创新为理论创新提供动力源泉，理论创新为实践创新提供科学的行动指南。",key:true}
]});
shortAnswer.push({id:"sa2-3-6",ch:"ch2",sec:"s23",n:6,title:"何谓实事求是",imp:2,page:11,points:[
 {t:"“实事”：客观存在的一切事物——唯物论；“求”：研究——意识能动作用/主观能动性；“是”：客观事物内部联系，即规律性——联系/规律。",key:true},
 {t:"把客观事物之“理”转化为人的认识之“理”，即真理。",key:false},
 {t:"中国共产党的正确思想路线：一切从实际出发，理论联系实际，实事求是，在实践中检验和发展真理。",key:true}
]});/* ---------- 第三章 第一节 ---------- */
shortAnswer.push({id:"sa3-1-1",ch:"ch3",sec:"s31",n:1,title:"物质生产方式是社会发展决定力量",imp:3,page:11,points:[
 {t:"物质生产活动及生产方式是人类社会存在和发展的基础。",key:true},
 {t:"决定社会的结构、性质、面貌。",key:true},
 {t:"其变化发展决定社会历史发展、社会形态更替。",key:true}
]});
shortAnswer.push({id:"sa3-1-2",ch:"ch3",sec:"s31",n:2,title:"社会存在与社会意识",imp:3,page:12,points:[
 {t:"社会存在也称社会物质生活条件，包括自然地理环境、人口因素和物质生产方式（最重要）。",key:true},
 {t:"社会意识是社会生活的精神方面，是社会存在的反映。",key:true}
]});
shortAnswer.push({id:"sa3-1-3",ch:"ch3",sec:"s31",n:3,title:"社会存在与社会意识的辩证关系",imp:3,page:12,points:[
 {t:"社会存在决定社会意识，社会意识依赖并反映社会存在、反作用于社会存在：社会意识的内容源于社会存在，是社会物质交往的产物，并随社会存在的发展而变化。",key:true},
 {t:"社会意识具有相对独立性：与社会存在发展的不完全同步性和不平衡性；内部各形式间相互影响及历史继承性；对社会存在能动的反作用（先进促进、落后阻碍）。",key:true}
]});
shortAnswer.push({id:"sa3-1-4",ch:"ch3",sec:"s31",n:4,title:"生产力",imp:3,page:12,points:[
 {t:"生产力是改造和影响自然使其适合社会需要的物质力量，具有客观现实性和社会历史性。",key:true},
 {t:"基本要素：劳动资料（最重要的是生产工具）、劳动对象、劳动者（最活跃的因素）。",key:true},
 {t:"科学技术是生产力中的重要因素。",key:false}
]});
shortAnswer.push({id:"sa3-1-5",ch:"ch3",sec:"s31",n:5,title:"生产关系",imp:2,page:12,points:[
 {t:"包括生产资料所有制关系（最基本）、生产中人与人的关系和产品分配关系。",key:true}
]});
shortAnswer.push({id:"sa3-1-6",ch:"ch3",sec:"s31",n:6,title:"人类社会基本矛盾",imp:3,page:12,points:[
 {t:"生产力与生产关系、经济基础与上层建筑之间的矛盾。",key:true}
]});
shortAnswer.push({id:"sa3-1-7",ch:"ch3",sec:"s31",n:7,title:"生产力与生产关系的相互关系",imp:3,page:12,points:[
 {t:"生产力决定生产关系，生产力状况决定生产关系的性质。",key:true},
 {t:"生产关系反作用于生产力：适合则推动，不适合则阻碍。",key:true},
 {t:"二者相互作用表现为矛盾运动；人类社会发展第一规律：生产关系一定要适合生产力状况的规律。",key:true}
]});
shortAnswer.push({id:"sa3-1-8",ch:"ch3",sec:"s31",n:8,title:"经济基础",imp:2,page:12,points:[
 {t:"社会一定发展阶段生产力决定的生产关系的总和。",key:true}
]});
shortAnswer.push({id:"sa3-1-9",ch:"ch3",sec:"s31",n:9,title:"上层建筑",imp:3,page:12,points:[
 {t:"由意识形态（观念上层建筑）以及政治法律制度及设施和政治组织（政治上层建筑）两部分构成。",key:true},
 {t:"政治上层建筑居主导地位，核心是国家政权。",key:true}
]});
shortAnswer.push({id:"sa3-1-10",ch:"ch3",sec:"s31",n:10,title:"国家",imp:2,page:12,points:[
 {t:"国家不是从来就有的，是社会发展到一定历史阶段的产物，是阶级矛盾不可调和的产物。",key:true},
 {t:"实质是阶级统治的工具，是经济上占支配地位的阶级为维护根本利益而建立的强制性暴力机关。",key:true}
]});
shortAnswer.push({id:"sa3-1-11",ch:"ch3",sec:"s31",n:11,title:"阶级的范畴",imp:1,page:12,points:[
 {t:"阶级既是经济范畴，也是历史范畴。",key:true}
]});
shortAnswer.push({id:"sa3-1-12",ch:"ch3",sec:"s31",n:12,title:"上层建筑一定要适合经济基础的规律",imp:3,page:12,points:[
 {t:"经济基础决定上层建筑：有什么样的经济基础，就有什么样的上层建筑。",key:true},
 {t:"上层建筑对经济基础具有反作用：为适合生产力发展要求的经济基础服务时推动社会发展，为落后经济基础服务时阻碍社会发展。",key:true},
 {t:"二者相互作用构成矛盾运动，其内在联系构成上层建筑一定要适合经济基础状况的规律。",key:true}
]});
shortAnswer.push({id:"sa3-1-13",ch:"ch3",sec:"s31",n:13,title:"人类普遍交往",imp:2,page:12,points:[
 {t:"生产力水平制约交往水平。",key:false},
 {t:"分类：物质交往是精神交往的基础和根源，精神交往是物质交往的产物，渗透于物质交往之中。",key:true},
 {t:"交往的作用：促进生产力发展、社会关系进步、文化发展与传播。",key:false}
]});
shortAnswer.push({id:"sa3-1-14",ch:"ch3",sec:"s31",n:14,title:"世界历史的形成和发展",imp:2,page:13,points:[
 {t:"生产方式的发展变革是世界历史形成和发展的基础。",key:true},
 {t:"普遍交往是世界历史的基本特征。",key:true},
 {t:"世界历史的形成与发展为共产主义的实现提供了条件和路径。",key:false}
]});
shortAnswer.push({id:"sa3-1-15",ch:"ch3",sec:"s31",n:15,title:"社会进步与人的发展",imp:1,page:13,points:[
 {t:"社会进步促进人的发展；社会进步推动人类解放。",key:true}
]});
shortAnswer.push({id:"sa3-1-16",ch:"ch3",sec:"s31",n:16,title:"社会形态",imp:2,page:13,points:[
 {t:"同生产力发展一定阶段相适应的经济基础与上层建筑的统一体，包括经济形态、政治形态和意识形态，是三者历史的、具体的统一。",key:true},
 {t:"人类社会的根本性变革和进步就是通过社会形态的更替实现的。",key:true}
]});
shortAnswer.push({id:"sa3-1-17",ch:"ch3",sec:"s31",n:17,title:"社会形态更替的统一性和多样性",imp:2,page:13,points:[
 {t:"统一性：依据生产关系的不同性质，社会历史可划分为原始社会、奴隶社会、封建社会、资本主义社会和共产主义社会五种社会形态。",key:true},
 {t:"多样性：不同国家或民族的社会形态更替各有其特点。",key:false}
]});
shortAnswer.push({id:"sa3-1-18",ch:"ch3",sec:"s31",n:18,title:"社会形态更替的客观必然性与人们的历史选择性",imp:2,page:13,points:[
 {t:"社会形态依次更替的过程和规律是客观的，基本趋势确定不移；归根到底是社会基本矛盾运动的结果，生产力发展具有最终的决定意义。",key:true},
 {t:"人们的历史选择性：客观必然性为历史选择提供基础、范围和可能性空间；是主观能动性与客观规律性相统一的过程；归根结底是人民群众的选择性。",key:true}
]});
shortAnswer.push({id:"sa3-1-19",ch:"ch3",sec:"s31",n:19,title:"社会形态更替的前进性与曲折性",imp:2,page:13,points:[
 {t:"前进性、顺序性指五种社会形态依次演进的基本趋势，其历史过程是一个“扬弃”的过程。",key:true},
 {t:"并不否认历史发展的曲折性和跨越性。",key:false}
]});
shortAnswer.push({id:"sa3-1-20",ch:"ch3",sec:"s31",n:20,title:"人类文明的多样性",imp:1,page:13,points:[
 {t:"人类文明具有多样性，世界各国要尊重、保护文明多样性，不同文明交流对话、和平共处、和谐共生。",key:false},
 {t:"以文明交流超越文明隔阂、文明互鉴超越文明冲突、文明共存超越文明优越。",key:true}
]});
/* ---------- 第三章 第二节 ---------- */
shortAnswer.push({id:"sa3-2-1",ch:"ch3",sec:"s32",n:1,title:"社会基本矛盾是社会发展的根本动力",imp:3,page:13,points:[
 {t:"生产力和生产关系、经济基础和上层建筑的矛盾是社会基本矛盾。",key:true},
 {t:"生产力是社会基本矛盾运动中最基本的动力因素，是人类社会发展和进步的最终决定力量。",key:true},
 {t:"社会基本矛盾特别是生产力和生产关系的矛盾，决定着社会中其他矛盾的存在和发展；从根本上影响和促进社会形态的变化和发展。",key:false},
 {t:"社会主要矛盾是社会基本矛盾的具体体现，规定或影响社会非主要矛盾，二者相互作用、在一定条件下相互转化。",key:false}
]});
shortAnswer.push({id:"sa3-2-2",ch:"ch3",sec:"s32",n:2,title:"阶级斗争、社会革命在社会发展中的作用",imp:3,page:13,points:[
 {t:"阶级斗争是社会基本矛盾在阶级社会中的直接表现，是阶级社会发展的直接动力，突出表现在社会形态的更替中。",key:true},
 {t:"社会革命既是社会基本矛盾运动的结果，又是推动社会发展特别是社会形态更替的重要动力：是实现社会形态更替的重要手段和决定性环节；能充分发挥人民群众创造历史的积极性；无产阶级革命为消除阶级对抗、促进社会全面进步创造条件。",key:true}
]});
shortAnswer.push({id:"sa3-2-3",ch:"ch3",sec:"s32",n:3,title:"改革在社会发展中的作用",imp:2,page:14,points:[
 {t:"通过改革实现社会制度的自我调整和完善。",key:true},
 {t:"改革是同一种社会形态发展过程中的量变和部分质变，是推动社会发展的又一重要动力，是缓和社会基本矛盾、促进生产力发展、推动社会进步的有效途径和手段。",key:true}
]});
shortAnswer.push({id:"sa3-2-4",ch:"ch3",sec:"s32",n:4,title:"科学技术在社会发展中的作用",imp:2,page:14,points:[
 {t:"对生产方式产生深刻影响：改变社会生产力的构成要素、人们的劳动形式、社会经济结构（特别是产业结构变革）。",key:true},
 {t:"对生活方式产生巨大影响：劳动生产率的提高为人自由而全面的发展创造更多条件。",key:false},
 {t:"促进思维方式的变革：人们获得新的知识理论结构，能运用新的理论工具和现代化技术手段。",key:false}
]});
shortAnswer.push({id:"sa3-2-5",ch:"ch3",sec:"s32",n:5,title:"文化在社会发展中的作用",imp:2,page:14,points:[
 {t:"文化为社会发展提供思想引领。",key:false},
 {t:"文化为社会发展提供精神动力。",key:false},
 {t:"文化为社会发展提供凝聚力量；文化的核心是价值观。",key:true}
]});
/* ---------- 第三章 第三节 ---------- */
shortAnswer.push({id:"sa3-3-1",ch:"ch3",sec:"s33",n:1,title:"唯物史观与唯心史观在历史创造者问题上的对立",imp:2,page:14,points:[
 {t:"表现为群众史观与英雄史观的对立。",key:true}
]});
shortAnswer.push({id:"sa3-3-2",ch:"ch3",sec:"s33",n:2,title:"唯心史观产生的原因",imp:2,page:14,points:[
 {t:"认识停留在历史现象表面。",key:false},
 {t:"社会生产力水平较低，少数人垄断精神文化生活。",key:false},
 {t:"维护剥削阶级利益，抹杀人民群众的历史作用。",key:true}
]});
shortAnswer.push({id:"sa3-3-3",ch:"ch3",sec:"s33",n:3,title:"唯心史观（英雄史观）的缺陷",imp:2,page:14,points:[
 {t:"没有考究人的思想动机背后的物质动因和经济根源。",key:true},
 {t:"只看到个人作用，忽视人民群众创造历史的决定作用。",key:true}
]});
shortAnswer.push({id:"sa3-3-4",ch:"ch3",sec:"s33",n:4,title:"唯物史观考察历史创造者的原则",imp:2,page:14,points:[
 {t:"立足于现实的人及其本质：人的本质属性是社会属性，表现在各种社会关系中，是变化发展的。",key:true},
 {t:"立足于整体的社会历史过程；从社会历史发展的必然性入手；从人与历史关系的不同层次上考察。",key:false}
]});
shortAnswer.push({id:"sa3-3-5",ch:"ch3",sec:"s33",n:5,title:"人民群众的内涵",imp:3,page:14,points:[
 {t:"人民群众是一个历史范畴：从质上看是对社会历史发展起推动作用的人，从量上看是社会人口中的绝大多数。",key:true},
 {t:"在不同历史时期有不同内容，最稳定的主体部分是从事物质资料生产的劳动群众。",key:true},
 {t:"当代中国，全体社会主义劳动者、建设者、爱国者都属于人民群众范畴。",key:false}
]});
shortAnswer.push({id:"sa3-3-6",ch:"ch3",sec:"s33",n:6,title:"人民群众在创造历史过程中的决定作用",imp:3,page:15,points:[
 {t:"人民群众是社会历史的主体，是历史的创造者。",key:true},
 {t:"是社会物质财富的创造者。",key:true},
 {t:"是社会精神财富的创造者。",key:true},
 {t:"是社会变革的决定力量；但创造历史的活动受到一定社会历史条件的制约。",key:true}
]});
shortAnswer.push({id:"sa3-3-7",ch:"ch3",sec:"s33",n:7,title:"群众观点的主要内容",imp:2,page:15,points:[
 {t:"坚信人民群众自己解放自己的观点，全心全意为人民服务的观点，一切向人民群众负责的观点，虚心向群众学习的观点。",key:true}
]});
shortAnswer.push({id:"sa3-3-8",ch:"ch3",sec:"s33",n:8,title:"群众路线",imp:3,page:15,points:[
 {t:"基本内容：一切为了群众，一切依靠群众，从群众中来，到群众中去。",key:true},
 {t:"群众路线是无产阶级政党的根本路线，也是党的根本领导方法和工作方法。",key:true}
]});
shortAnswer.push({id:"sa3-3-9",ch:"ch3",sec:"s33",n:9,title:"个人在历史上的作用",imp:2,page:15,points:[
 {t:"历史人物对历史发展有深刻影响，起作用的情况应作具体分析。",key:false},
 {t:"杰出人物是历史人物中对推动历史发展作出重要贡献或起重要作用的人。",key:true},
 {t:"历史人物都受社会发展客观规律制约，不能决定历史发展的总进程和改变历史总方向。",key:true}
]});
shortAnswer.push({id:"sa3-3-10",ch:"ch3",sec:"s33",n:10,title:"辩证地理解和评价个人的历史作用",imp:2,page:15,points:[
 {t:"任何历史人物的出现都体现必然性与偶然性的统一；时势造英雄，杰出人物的出现具有必然性。",key:true},
 {t:"评价历史人物应坚持历史分析方法和阶级分析方法。",key:true}
]});
shortAnswer.push({id:"sa3-3-11",ch:"ch3",sec:"s33",n:11,title:"群众、阶级、政党、领袖的关系",imp:2,page:15,points:[
 {t:"群众是划分为阶级的；阶级通常是由政党领导的；政党是由领袖来主持的。",key:true},
 {t:"群众、阶级、政党、领袖环环相扣、相互依存，构成一个有机整体，任何时候都不应该把它们割裂开来。",key:true}
]});/* ---------- 第四章 第一节 商品经济和价值规律 ---------- */
shortAnswer.push({id:"sa4-1-1",ch:"ch4",sec:"s41",n:1,title:"商品经济",imp:2,page:15,points:[
 {t:"商品经济是以交换为目的而进行生产的经济形式。",key:true}
]});
shortAnswer.push({id:"sa4-1-2",ch:"ch4",sec:"s41",n:2,title:"商品经济产生的历史条件",imp:2,page:15,points:[
 {t:"社会分工的存在。",key:true},
 {t:"生产资料和劳动产品属于不同的所有者。",key:true}
]});
shortAnswer.push({id:"sa4-1-3",ch:"ch4",sec:"s41",n:3,title:"商品的概念及其二因素",imp:3,page:15,points:[
 {t:"概念：商品是用来交换、能满足人们某种需要的劳动产品，具有使用价值和价值两个因素，是二者的矛盾统一体。",key:true},
 {t:"使用价值：满足人们某种需要的有用性，反映人与自然的关系，是商品的自然属性，是一切劳动产品共有的属性，构成社会财富的物质内容。",key:true},
 {t:"价值：凝结在商品中的无差别的一般人类劳动，是商品特有的社会属性；使用价值不同的商品能按一定比例交换，因为都有价值。",key:true}
]});
shortAnswer.push({id:"sa4-1-4",ch:"ch4",sec:"s41",n:4,title:"使用价值和价值的对立统一关系",imp:3,page:16,points:[
 {t:"对立性：二者相互排斥、不可兼得。",key:true},
 {t:"统一性：作为商品必须同时具有二因素；使用价值是价值的物质承担者，价值以使用价值为前提、寓于使用价值之中，有价值的一定有使用价值。",key:true},
 {t:"没有使用价值就没有价值；有使用价值但不是劳动产品，也没有价值。",key:false}
]});
shortAnswer.push({id:"sa4-1-5",ch:"ch4",sec:"s41",n:5,title:"生产商品的劳动二重性",imp:3,page:16,points:[
 {t:"具体劳动：生产一定使用价值的具体形式的劳动，即有用劳动。",key:false},
 {t:"抽象劳动：撇开一切具体形式的、无差别的一般人类劳动。",key:false},
 {t:"劳动二重性决定商品二因素：具体劳动形成使用价值，抽象劳动形成价值。",key:true},
 {t:"二者对立统一：在时空上是同一劳动过程的两个方面；具体劳动反映人与自然的关系（自然属性），抽象劳动反映商品生产者之间的社会关系（社会属性）。",key:true}
]});
shortAnswer.push({id:"sa4-1-6",ch:"ch4",sec:"s41",n:6,title:"商品价值量的决定",imp:3,page:16,points:[
 {t:"价值量由生产商品所耗费的劳动量决定，按社会必要劳动时间计量。",key:true},
 {t:"社会必要劳动时间随劳动生产率的变化而变化：价值量与生产商品所耗费的社会必要劳动时间成正比，与劳动生产率成反比。",key:true}
]});
shortAnswer.push({id:"sa4-1-7",ch:"ch4",sec:"s41",n:7,title:"商品价值量与劳动生产率的关系",imp:3,page:16,points:[
 {t:"社会劳动生产率提高：单位商品价值量减少，商品数量增多，商品价值总量不变。",key:true},
 {t:"个别劳动生产率提高：单位商品价值量不变，商品数量增多，商品价值总量增多。",key:true}
]});
shortAnswer.push({id:"sa4-1-8",ch:"ch4",sec:"s41",n:8,title:"影响劳动生产率的因素",imp:1,page:16,points:[
 {t:"劳动者的平均熟练程度。",key:false},
 {t:"科学技术的发展程度及其在生产中的应用。",key:false},
 {t:"生产过程的社会结合。",key:false},
 {t:"生产资料的规模和效能以及自然条件。",key:false}
]});
shortAnswer.push({id:"sa4-1-9",ch:"ch4",sec:"s41",n:9,title:"简单劳动与复杂劳动",imp:2,page:16,points:[
 {t:"简单劳动：不需要专门训练的一般劳动者都能从事的劳动；复杂劳动：需要专门训练和培养、有文化技术专长的劳动者从事的劳动。",key:false},
 {t:"商品价值量以简单劳动为尺度计量，复杂劳动等于自乘的或多倍的简单劳动；复杂劳动转化为简单劳动是在商品交换过程中自发实现的。",key:true}
]});
shortAnswer.push({id:"sa4-1-10",ch:"ch4",sec:"s41",n:10,title:"商品价值形式发展的四个阶段",imp:2,page:16,points:[
 {t:"简单的或偶然的价值形式。",key:false},
 {t:"总和的或扩大的价值形式。",key:false},
 {t:"一般的价值形式。",key:false},
 {t:"货币形式。",key:true}
]});
shortAnswer.push({id:"sa4-1-11",ch:"ch4",sec:"s41",n:11,title:"货币的概念",imp:2,page:16,points:[
 {t:"商品的交换以货币为媒介，货币是在长期交换过程中形成的固定充当一般等价物的商品。",key:true}
]});
shortAnswer.push({id:"sa4-1-12",ch:"ch4",sec:"s41",n:12,title:"货币的五种基本职能",imp:3,page:16,points:[
 {t:"价值尺度、流通手段、贮藏手段、支付手段和世界货币；其中价值尺度和流通手段是货币的两个最基本职能。",key:true},
 {t:"价值尺度：衡量其他商品的价值，货币本身也是商品；可用观念货币。流通手段：充当交易媒介，需现实的货币，可不足值，由此派生出纸币（纸币不能执行价值尺度）。",key:false},
 {t:"支付手段：清偿、偿付、结算，需现实的货币，与交换不同步。",key:false}
]});
shortAnswer.push({id:"sa4-1-13",ch:"ch4",sec:"s41",n:13,title:"货币产生后整个商品世界的变化",imp:2,page:17,points:[
 {t:"分化为两极：一极是各种具体商品（代表不同的使用价值），另一极是货币（只代表商品的价值）；商品内在的使用价值和价值的矛盾发展成为外在的商品和货币的矛盾。",key:true},
 {t:"货币有利于解决商品交换困难、促进商品经济发展，但没有从根本上消除商品经济的基本矛盾。",key:true}
]});
shortAnswer.push({id:"sa4-1-14",ch:"ch4",sec:"s41",n:14,title:"价值规律的主要内容",imp:3,page:17,points:[
 {t:"商品的价值量由生产商品的社会必要劳动时间决定，商品交换以价值量为基础、按等价交换原则进行。",key:true},
 {t:"价值规律贯穿于商品经济的全部过程，既支配商品生产，又支配商品流通。",key:false}
]});
shortAnswer.push({id:"sa4-1-15",ch:"ch4",sec:"s41",n:15,title:"价值规律的表现形式",imp:3,page:17,points:[
 {t:"商品的价格围绕商品的价值自发波动。",key:true},
 {t:"价值决定价格；供求关系影响价格；币值影响价格。",key:false}
]});
shortAnswer.push({id:"sa4-1-16",ch:"ch4",sec:"s41",n:16,title:"价值规律的作用",imp:2,page:17,points:[
 {t:"积极作用：自发调节生产资料和劳动力在社会各生产部门之间的分配比例；自发刺激社会生产力发展；自发调节社会收入分配。",key:true},
 {t:"消极作用：导致社会资源浪费、收入两极分化、阻碍技术进步。",key:false}
]});
shortAnswer.push({id:"sa4-1-17",ch:"ch4",sec:"s41",n:17,title:"私人劳动和社会劳动的矛盾",imp:3,page:17,points:[
 {t:"私人劳动和社会劳动的矛盾构成私有制商品经济的基本矛盾：社会劳动是社会总劳动的一部分，私人劳动按自己的利益和要求进行。",key:true},
 {t:"决定着商品经济的本质及其发展过程；是商品经济其他一切矛盾的基础；决定着商品生产者的命运。",key:true},
 {t:"解决这一矛盾的唯一途径是商品交换；在资本主义制度下进一步发展成资本主义基本矛盾。",key:true}
]});
shortAnswer.push({id:"sa4-1-18",ch:"ch4",sec:"s41",n:18,title:"商品拜物教性质产生的原因",imp:1,page:17,points:[
 {t:"劳动产品只能采取商品形式交换。",key:false},
 {t:"劳动量只能用价值量计算。",key:false},
 {t:"生产者劳动关系的社会性只能以物与物的交换间接表现。",key:false}
]});
shortAnswer.push({id:"sa4-1-19",ch:"ch4",sec:"s41",n:19,title:"马克思劳动价值论的理论与实践意义",imp:2,page:17,points:[
 {t:"扬弃了英国古典政治经济学的观点，创立劳动二重性理论，为剩余价值理论的创立奠定了基础。",key:true},
 {t:"揭示了私有制条件下商品经济的基本矛盾，为从物与物的关系背后揭示人与人的关系提供了理论依据。",key:false},
 {t:"揭示了商品经济的一般规律，对理解社会主义市场经济具有指导意义。",key:false}
]});
shortAnswer.push({id:"sa4-1-20",ch:"ch4",sec:"s41",n:20,title:"深化对马克思劳动价值论的认识",imp:1,page:18,points:[
 {t:"深化对创造价值的劳动的认识，对生产性劳动作出新的界定。",key:false},
 {t:"深化对科技人员、经营管理人员在社会生产和价值创造中所起作用的认识。",key:false},
 {t:"深化对价值创造与价值分配关系的认识。",key:false}
]});/* ---------- 第四章 第二节 资本主义经济制度 1-18 ---------- */
shortAnswer.push({id:"sa4-2-1",ch:"ch4",sec:"s42",n:1,title:"资本主义生产关系产生的途径",imp:2,page:18,points:[
 {t:"一是从小商品经济中分化出来。",key:true},
 {t:"二是从商人和高利贷者转化而来。",key:true}
]});
shortAnswer.push({id:"sa4-2-2",ch:"ch4",sec:"s42",n:2,title:"资本原始积累",imp:2,page:18,points:[
 {t:"概念：以暴力手段使生产者与生产资料相分离、资本迅速集中于少数人手中的历史过程。",key:true},
 {t:"途径：用暴力手段剥夺农民的土地（积累劳动力）；用暴力手段掠夺货币财富（积累资本家）。",key:true}
]});
shortAnswer.push({id:"sa4-2-3",ch:"ch4",sec:"s42",n:3,title:"资本主义生产方式经历的两次革命",imp:2,page:18,points:[
 {t:"资产阶级革命：推翻封建地主统治，资产阶级掌握政权。",key:false},
 {t:"产业革命：机器大工业代替工场手工业，生产力快速发展。",key:true}
]});
shortAnswer.push({id:"sa4-2-4",ch:"ch4",sec:"s42",n:4,title:"生产过程、商品流通过程与资本总公式",imp:2,page:18,ai:true,points:[
 {t:"生产过程：W—P—W。",key:false},
 {t:"商品流通过程：W—G—W。",key:false},
 {t:"增殖（资本）总公式：G—W—G′。",key:true}
]});
shortAnswer.push({id:"sa4-2-5",ch:"ch4",sec:"s42",n:5,title:"劳动力成为商品的两个基本条件",imp:3,page:18,points:[
 {t:"劳动者在法律上是自由人，能够把自己的劳动力当作商品来支配（人身自由）。",key:true},
 {t:"劳动者没有任何生产资料，除劳动力外没有别的商品可出卖，一无所有。",key:true}
]});
shortAnswer.push({id:"sa4-2-6",ch:"ch4",sec:"s42",n:6,title:"劳动力商品的特点",imp:3,page:18,points:[
 {t:"价值：由生产、发展、维持和延续劳动力所必需的生活必需品的价值决定，包括维持本人、家属生存的生活资料价值和教育训练费用三部分。",key:true},
 {t:"使用价值：是价值的源泉，消费过程中能创造新价值，且新价值比劳动力本身价值更大。",key:true},
 {t:"货币所有者买到这种特殊商品后能获得剩余价值，货币也就转化为资本。",key:true}
]});
shortAnswer.push({id:"sa4-2-7",ch:"ch4",sec:"s42",n:7,title:"资本主义生产过程具有二重性",imp:3,page:18,points:[
 {t:"一方面是生产物质资料的劳动过程（工人角度）。",key:false},
 {t:"另一方面是生产剩余价值的过程（资本家角度），即价值增殖过程。",key:true},
 {t:"资本主义生产过程是劳动过程和价值增殖过程的统一。",key:true}
]});
shortAnswer.push({id:"sa4-2-8",ch:"ch4",sec:"s42",n:8,title:"资本主义劳动过程的两个特点",imp:2,page:18,points:[
 {t:"工人在资本家的监督下劳动，劳动隶属于资本家。",key:true},
 {t:"劳动成果或劳动产品全部归资本家所有。",key:true}
]});
shortAnswer.push({id:"sa4-2-9",ch:"ch4",sec:"s42",n:9,title:"价值增殖过程",imp:3,page:18,points:[
 {t:"价值增殖过程是剩余价值的生产过程，是资本主义生产过程的主要方面。",key:true},
 {t:"它是超过劳动力价值的补偿这个一定点而延长了的价值形成过程；资本家购买的劳动力在生产中创造了超过补偿劳动力价值的价值，从而形成剩余价值。",key:true}
]});
shortAnswer.push({id:"sa4-2-10",ch:"ch4",sec:"s42",n:10,title:"剩余价值的实质",imp:3,page:19,points:[
 {t:"雇佣工人的劳动分为必要劳动（再生产劳动力价值）和剩余劳动（无偿为资本家生产剩余价值）。",key:true},
 {t:"剩余价值（m）是雇佣工人创造并被资本家无偿占有的超过劳动力价值的那部分价值，是雇佣工人剩余劳动的凝结，体现资本家与雇佣工人之间剥削与被剥削的关系。",key:true}
]});
shortAnswer.push({id:"sa4-2-11",ch:"ch4",sec:"s42",n:11,title:"不变资本和可变资本及其意义、剩余价值率",imp:3,page:19,points:[
 {t:"区分依据：资本不同部分在剩余价值生产中的不同作用，即资本价值是否增殖。",key:true},
 {t:"不变资本（c）：以生产资料形态存在，通过具体劳动转移到新产品中，转移的价值量不大于原有价值量；可变资本（v）：购买劳动力，由工人的劳动再生产出来。",key:true},
 {t:"意义：进一步揭示剩余价值产生的唯一源泉是雇佣劳动者的剩余劳动；剥削程度用剩余价值率 m′=m/v 表示。",key:true}
]});
shortAnswer.push({id:"sa4-2-12",ch:"ch4",sec:"s42",n:12,title:"绝对剩余价值、相对剩余价值和超额剩余价值",imp:3,page:19,points:[
 {t:"提高剥削程度最基本的方法有两种：绝对剩余价值生产和相对剩余价值生产。",key:true},
 {t:"绝对剩余价值：必要劳动时间不变，延长工作日长度或提高劳动强度而生产的剩余价值。",key:true},
 {t:"相对剩余价值：工作日长度不变，缩短必要劳动时间而相对延长剩余劳动时间。",key:true},
 {t:"超额剩余价值：企业个别劳动生产率提高（使个别价值低于社会价值）。",key:true}
]});
shortAnswer.push({id:"sa4-2-13",ch:"ch4",sec:"s42",n:13,title:"资本积累",imp:3,page:19,points:[
 {t:"把剩余价值转化为资本，即剩余价值的资本化。",key:true}
]});
shortAnswer.push({id:"sa4-2-14",ch:"ch4",sec:"s42",n:14,title:"资本主义简单再生产和扩大再生产",imp:2,page:19,points:[
 {t:"简单再生产：剩余价值全部用于个人消费，在原有规模上重复进行。",key:false},
 {t:"资本主义再生产的特点是扩大再生产：将剩余价值一部分转化为资本，在扩大的规模上重复进行。",key:true},
 {t:"资本积累是资本主义扩大再生产的源泉。",key:true}
]});
shortAnswer.push({id:"sa4-2-15",ch:"ch4",sec:"s42",n:15,title:"资本积累的本质、源泉和后果",imp:3,page:19,points:[
 {t:"本质：资本家不断利用无偿占有的剩余价值扩大资本规模，进一步扩大和加强对工人的剥削和统治。",key:true},
 {t:"规模取决于：剥削程度、劳动生产率高低、所用资本和所费资本的差额、预付资本的大小。",key:false},
 {t:"后果：是社会财富占有两极分化的重要原因，是资本主义失业现象产生的根源。",key:true},
 {t:"历史趋势：资本主义制度的必然灭亡和社会主义制度的必然胜利，根源是生产社会性与资本主义私人占有形式之间的矛盾。",key:false}
]});
shortAnswer.push({id:"sa4-2-16",ch:"ch4",sec:"s42",n:16,title:"资本有机构成",imp:3,page:20,points:[
 {t:"技术构成：由生产技术水平决定的生产资料和劳动力之间的比例。",key:false},
 {t:"价值构成：不变资本和可变资本这两部分资本价值之间的比例。",key:false},
 {t:"有机构成：由技术构成决定并反映技术构成变化的资本价值构成，通常用 c:v 表示。",key:true}
]});
shortAnswer.push({id:"sa4-2-17",ch:"ch4",sec:"s42",n:17,title:"相对过剩人口",imp:3,page:20,points:[
 {t:"定义：劳动力供给超过了资本的需要。",key:true},
 {t:"产生原因：资本有机构成不断提高（c↑:v↓），可变资本相对量减少，对劳动力的需求相对减少，造成大批工人失业。",key:true},
 {t:"三种形式：流动的过剩人口、潜在的过剩人口、停滞的过剩人口。",key:false}
]});
shortAnswer.push({id:"sa4-2-18",ch:"ch4",sec:"s42",n:18,title:"马克思资本积累理论的意义",imp:2,page:20,points:[
 {t:"是剩余价值学说的重要组成部分，揭露了资本主义制度下贫富两极分化的原因，揭示了资本主义失业现象的本质，阐明了资本主义制度必然走向灭亡的历史命运。",key:true}
]});/* ---------- 第四章 第二节 19-36 ---------- */
shortAnswer.push({id:"sa4-2-19",ch:"ch4",sec:"s42",n:19,title:"资本循环",imp:2,page:20,points:[
 {t:"资本从一种形式出发，经过一系列形式的变化，又回到原来出发点的运动。",key:true}
]});
shortAnswer.push({id:"sa4-2-20",ch:"ch4",sec:"s42",n:20,title:"产业资本循环的三个阶段和三种职能",imp:3,page:20,points:[
 {t:"购买阶段：产业资本执行货币资本的职能。",key:true},
 {t:"生产阶段：产业资本执行生产资本的职能。",key:true},
 {t:"售卖阶段：产业资本执行商品资本的职能。",key:true}
]});
shortAnswer.push({id:"sa4-2-21",ch:"ch4",sec:"s42",n:21,title:"产业资本运动的两个基本条件",imp:2,page:20,points:[
 {t:"三种职能形式必须在空间上并存。",key:true},
 {t:"三种职能形式必须在时间上继起。",key:true}
]});
shortAnswer.push({id:"sa4-2-22",ch:"ch4",sec:"s42",n:22,title:"资本周转及其速度",imp:2,page:20,points:[
 {t:"资本周转：资本周而复始、不断反复的循环；资本周转越快，一定时期内带来的剩余价值就越多。",key:true},
 {t:"影响资本周转快慢的关键因素：资本周转的时间；生产资本中固定资本（多次转移）和流动资本（一次全部转移）的构成——流动资本比例越大，资本周转越快。",key:true}
]});
shortAnswer.push({id:"sa4-2-23",ch:"ch4",sec:"s42",n:23,title:"固定资本、流动资本、不变资本、可变资本判断",imp:2,page:20,ai:true,points:[
 {t:"奶牛场的奶牛、养牛场的种牛：固定资本、生产资本、不变资本。",key:false},
 {t:"屠宰场的肉牛：流动资本、商品资本、不变资本。",key:false},
 {t:"劳动力：流动资本、生产资本、可变资本。",key:true}
]});
shortAnswer.push({id:"sa4-2-24",ch:"ch4",sec:"s42",n:24,title:"社会再生产的核心问题",imp:3,page:21,points:[
 {t:"社会总产品的实现问题，即社会总产品的价值补偿和实物补偿问题。",key:true}
]});
shortAnswer.push({id:"sa4-2-25",ch:"ch4",sec:"s42",n:25,title:"社会再生产的前提",imp:2,page:21,points:[
 {t:"社会总价值=生产资料的转移价值(c)+工人必要劳动创造的价值(v)+工人剩余劳动创造的价值(m)。",key:false},
 {t:"社会总产品在物质形态上划分为两大部类：第Ⅰ部类是生产生产资料的部门，第Ⅱ部类是生产消费资料的部门。",key:true}
]});
shortAnswer.push({id:"sa4-2-26",ch:"ch4",sec:"s42",n:26,title:"社会再生产顺利进行的条件",imp:2,page:21,points:[
 {t:"价值补偿与实物补偿：耗费的资本在价值上得到补偿，耗费的生产资料和消费资料得到实物替换。",key:true},
 {t:"要求两大部类内部各产业部门之间和两大部类之间保持一定的比例关系，失衡会引发经济危机。",key:true}
]});
shortAnswer.push({id:"sa4-2-27",ch:"ch4",sec:"s42",n:27,title:"资本主义工资的本质",imp:3,page:21,points:[
 {t:"工人的工资是劳动力的价值或价格，本质是必要劳动时间的报酬。",key:true},
 {t:"但它表现为“劳动的价格”或工人全部劳动的报酬，模糊了必要劳动和剩余劳动的界限，掩盖了资本主义的剥削关系。",key:true}
]});
shortAnswer.push({id:"sa4-2-28",ch:"ch4",sec:"s42",n:28,title:"利润的本质",imp:2,page:21,points:[
 {t:"剩余价值是利润的本质，利润是剩余价值的转化形式。",key:true}
]});
shortAnswer.push({id:"sa4-2-29",ch:"ch4",sec:"s42",n:29,title:"平均利润",imp:2,page:21,points:[
 {t:"不同部门的资本家按照等量资本获得等量利润的原则来瓜分剩余价值，按平均利润率来计算和获得的利润。",key:true}
]});
shortAnswer.push({id:"sa4-2-30",ch:"ch4",sec:"s42",n:30,title:"生产价格",imp:2,page:21,points:[
 {t:"生产价格是商品价值的转化形式，是生产成本（c+v）与平均利润之和。",key:true}
]});
shortAnswer.push({id:"sa4-2-31",ch:"ch4",sec:"s42",n:31,title:"生产成本",imp:1,page:21,points:[
 {t:"生产成本是由生产中实际耗费的不变资本和可变资本构成的。",key:true}
]});
shortAnswer.push({id:"sa4-2-32",ch:"ch4",sec:"s42",n:32,title:"生产价格形成后价值规律表现形式的变化",imp:2,page:21,points:[
 {t:"价值转化为生产价格后，价值规律作用的形式发生了变化：商品不再以价值而是以生产价格为基础进行交换，市场价格不再以价值为中心而是以生产价格为中心。",key:true}
]});
shortAnswer.push({id:"sa4-2-33",ch:"ch4",sec:"s42",n:33,title:"利润平均化规律",imp:2,page:21,points:[
 {t:"反映了在瓜分剩余价值上资本家之间存在竞争和矛盾，但在加强对工人阶级的剥削以榨取更大量剩余价值这一点上，资本家之间有着共同的阶级利益。",key:true}
]});
shortAnswer.push({id:"sa4-2-34",ch:"ch4",sec:"s42",n:34,title:"马克思剩余价值理论的意义",imp:3,page:21,points:[
 {t:"深刻揭露了资本主义生产关系的剥削本质，阐明了资产阶级与无产阶级阶级斗争的经济根源，指出了无产阶级革命的历史必然性。",key:true},
 {t:"是马克思经济学说的核心内容和基石，是无产阶级反对资产阶级、揭示资本主义制度剥削本质的锐利武器。",key:true},
 {t:"唯物史观和剩余价值理论的发现使社会主义从空想变成了科学。",key:true}
]});
shortAnswer.push({id:"sa4-2-35",ch:"ch4",sec:"s42",n:35,title:"资本主义的基本矛盾",imp:3,page:21,points:[
 {t:"生产社会化和生产资料资本主义私人占有之间的矛盾。",key:true}
]});
shortAnswer.push({id:"sa4-2-36",ch:"ch4",sec:"s42",n:36,title:"资本主义经济危机",imp:3,page:21,points:[
 {t:"本质特征：生产相对过剩——相对于劳动人民有支付能力的需求而言的相对过剩，不是绝对过剩。",key:true},
 {t:"可能性：由货币作为支付手段和流通手段引起。",key:false},
 {t:"根本原因：资本主义基本矛盾，表现为生产无限扩大趋势与劳动人民有支付能力的需求相对缩小的矛盾、单个企业内部生产的有组织性和整个社会生产的无政府状态的矛盾。",key:true},
 {t:"特点：周期性，包括危机（本质阶段）、萧条、复苏和高涨四个阶段。",key:false}
]});
/* ---------- 第四章 第三节 资本主义上层建筑 ---------- */
shortAnswer.push({id:"sa4-3-1",ch:"ch4",sec:"s43",n:1,title:"资本主义国家",imp:2,page:21,points:[
 {t:"职能：对内政治统治（主要职能）和社会管理；对外国际交往和维护国家安全和利益（对外职能是对内政治统治职能的延伸）。",key:false},
 {t:"本质：资本主义国家本质上是资产阶级进行阶级统治的工具。",key:true}
]});
shortAnswer.push({id:"sa4-3-2",ch:"ch4",sec:"s43",n:2,title:"资本主义民主制度",imp:2,page:22,points:[
 {t:"是与资本主义生产方式相适应而发展起来的，资本主义法制是重要内容，宪法是法律制度的核心。",key:false},
 {t:"政权组织形式：立法权、行政权、司法权分权制衡。",key:true},
 {t:"选举制度：形式上是公民参与国家事务，实质上是协调统治阶级内部利益关系和矛盾的重要措施；政党制度是特定阶级利益的集中代表。",key:false},
 {t:"局限性：金钱操纵下的民主；法律名义上的平等掩盖事实上的不平等；政党制是维护资产阶级统治的政治制度；政党恶斗相互掣肘、决策效率低下、激化社会矛盾。",key:true}
]});
shortAnswer.push({id:"sa4-3-3",ch:"ch4",sec:"s43",n:3,title:"我国的国体和政体",imp:3,page:22,points:[
 {t:"国体（国家性质）：人民民主专政。",key:true},
 {t:"政体（根本政治制度/政权组织形式）：人民代表大会制度。",key:true}
]});
shortAnswer.push({id:"sa4-3-4",ch:"ch4",sec:"s43",n:4,title:"资本主义国家意识形态的核心思想",imp:2,page:22,points:[
 {t:"私有制神圣不可侵犯，个人主义价值观。",key:true}
]});
shortAnswer.push({id:"sa4-3-5",ch:"ch4",sec:"s43",n:5,title:"资本主义国家意识形态的本质",imp:2,page:22,points:[
 {t:"是资本主义社会的观念上层建筑，为资本主义的经济基础服务。",key:true},
 {t:"是资产阶级的阶级意识的集中体现。",key:true}
]});/* ===== 选择题题库（依据《马原选择题.pdf》考点生成） ===== */
/* ---------- 导论 ---------- */
choice.push({id:"c0-1",ch:"ch0",sec:"s0",k:"k0-1",imp:3,page:1,stem:"马克思主义理论体系的三个基本组成部分是（　）。",options:["马克思主义哲学、马克思主义政治经济学、科学社会主义","马克思主义哲学、辩证唯物主义、历史唯物主义","马克思主义政治经济学、科学社会主义、共产主义","德国古典哲学、英国古典政治经济学、英法空想社会主义"],ans:0,exp:"马克思主义理论体系由哲学、政治经济学、科学社会主义三部分组成；D项是三大理论来源而非组成部分，B、C为干扰组合。"});
choice.push({id:"c0-2",ch:"ch0",sec:"s0",k:"k0-2",imp:2,page:1,stem:"马克思主义基本原理集中体现马克思主义的根本性质和整体特征，体现了（　）的统一。",options:["科学性与革命性","理论与实践","历史与逻辑","世界观与方法论"],ans:0,exp:"基本原理体现科学性与革命性的统一，这是对马克思主义基本特征的一句话概括；其余选项不是原文对“基本原理”的概括。"});
choice.push({id:"c0-3",ch:"ch0",sec:"s0",k:"k0-3",imp:2,page:1,stem:"马克思主义观察、分析、解决问题的根本立足点和出发点是（　）。",options:["基本立场","基本观点","基本方法","基本原理"],ans:0,exp:"根本立足点、出发点是“基本立场”；基本观点是科学认识，基本方法是思想方法和工作方法，三者含义不同。"});
choice.push({id:"c0-4",ch:"ch0",sec:"s0",k:"k0-4",imp:2,page:1,stem:"马克思主义基本观点是关于自然、社会发展规律、人类思想成果和社会实践的（　）的科学认识和总结。",options:["一般规律","特殊规律","根本规律","基本规律"],ans:0,exp:"原文为“一般规律的科学认识和总结”；其余选项偷换限定词。"});
choice.push({id:"c0-5",ch:"ch0",sec:"s0",k:"k0-5",imp:2,page:1,stem:"马克思主义基本方法基于（　）世界观方法论，指导人们正确认识世界和改造世界。",options:["辩证唯物主义和历史唯物主义","辩证法和唯物论","实践和认识","唯物主义和可知论"],ans:0,exp:"基本方法基于辩证唯物主义和历史唯物主义世界观方法论；其余为缩小或错误概括。"});
choice.push({id:"c0-6",ch:"ch0",sec:"s0",k:"k0-6",imp:3,page:1,stem:"标志着马克思主义诞生的是（　）。",options:["1848年2月《共产党宣言》的发表","《德意志意识形态》的写作","《反杜林论》的出版","三大工人运动的兴起"],ans:0,exp:"《共产党宣言》发表标志马克思主义诞生；《德意志意识形态》首次系统阐述历史唯物主义，《反杜林论》全面阐述理论体系，工人运动是阶级基础而非诞生标志。"});
choice.push({id:"c0-7",ch:"ch0",sec:"s0",k:"k0-7",imp:2,page:1,stem:"法、英、德三国工人运动的兴起标志着（　）。",options:["现代无产阶级作为独立的政治力量登上了历史舞台","马克思主义的诞生","无产阶级政党的建立","社会主义从空想变为科学"],ans:0,exp:"三大工人运动标志无产阶级作为独立政治力量登上历史舞台；马克思主义诞生以《共产党宣言》为标志。"});
choice.push({id:"c0-8",ch:"ch0",sec:"s0",k:"k0-8",imp:3,page:1,stem:"马克思主义的直接理论来源是（　）。",options:["德国古典哲学、英国古典政治经济学、英法空想社会主义","细胞学说、能量守恒与转化定律、生物进化论","德国古典哲学、法国启蒙思想、英国政治经济学","古典哲学、古典政治学、古典经济学"],ans:0,exp:"三大直接理论来源是德国古典哲学、英国古典政治经济学、英法空想社会主义；B是自然科学前提而非直接理论来源。"});
choice.push({id:"c0-9",ch:"ch0",sec:"s0",k:"k0-9",imp:2,page:1,stem:"首次系统阐述历史唯物主义基本观点的著作是（　）。",options:["《德意志意识形态》","《共产党宣言》","《反杜林论》","《关于费尔巴哈的提纲》"],ans:0,exp:"《德意志意识形态》首次系统阐述历史唯物主义；《共产党宣言》标志马克思主义诞生，《关于费尔巴哈的提纲》创立科学实践观。"});
choice.push({id:"c0-10",ch:"ch0",sec:"s0",k:"k0-10",imp:3,page:1,stem:"马克思一生的两个伟大发现是（　）。",options:["唯物史观和剩余价值学说","唯物论和辩证法","阶级斗争学说和无产阶级专政","劳动价值论和剩余价值论"],ans:0,exp:"两个伟大发现是唯物史观和剩余价值学说；D中劳动价值论并非两个伟大发现之一。"});
choice.push({id:"c0-11",ch:"ch0",sec:"s0",k:"k0-11",imp:2,page:1,stem:"全面阐述马克思主义理论体系的著作是（　）。",options:["恩格斯写的《反杜林论》","马克思写的《资本论》","《共产党宣言》","《德意志意识形态》"],ans:0,exp:"恩格斯《反杜林论》全面阐述马克思主义理论体系；其余著作各有侧重。"});
choice.push({id:"c0-12",ch:"ch0",sec:"s0",k:"k0-12",imp:3,page:1,stem:"马克思主义的基本特征包括（　）。",options:["科学性、人民性、实践性、发展性","科学性、革命性、阶级性、开放性","实践性、人民性、革命性、真理性","科学性、发展性、真理性、群众性"],ans:0,exp:"基本特征为科学性、人民性、实践性、发展性，一句话概括为科学性与革命性的统一；B、C、D混入了非基本特征表述。"});
choice.push({id:"c0-13",ch:"ch0",sec:"s0",k:"k0-13",imp:3,page:1,stem:"马克思主义首要和基本的观点是（　）。",options:["实践","物质","矛盾","发展"],ans:0,exp:"马克思主义首要和基本的观点是实践；物质观、矛盾观、发展观虽重要但非“首要和基本”的表述。"});
choice.push({id:"c0-14",ch:"ch0",sec:"s0",k:"k0-14",imp:2,page:1,stem:"为马克思主义的产生提供自然科学前提的是（　）。",options:["细胞学说、能量守恒与转化定律、生物进化论","牛顿力学、电磁学、化学","德国古典哲学、英国古典政治经济学、英法空想社会主义","工业革命与科技进步"],ans:0,exp:"三大科学发现（细胞学说、能量守恒与转化定律、生物进化论）提供自然科学前提；C是直接理论来源，D是社会根源。"});
choice.push({id:"c0-15",ch:"ch0",sec:"s0",k:"k0-15",imp:3,page:2,stem:"马克思主义中国化时代化的第一次历史性飞跃形成的理论成果是（　）。",options:["毛泽东思想","邓小平理论","“三个代表”重要思想","习近平新时代中国特色社会主义思想"],ans:0,exp:"毛泽东思想是第一次历史性飞跃；邓小平理论等属于新的飞跃，习近平新时代中国特色社会主义思想是新时代的新飞跃。"});
choice.push({id:"c0-16",ch:"ch0",sec:"s0",k:"k0-16",imp:2,page:2,stem:"马克思主义的当代价值不包括（　）。",options:["提供现成答案解决一切问题","观察当代世界变化的认识工具","指引当代中国发展的行动指南","引领人类社会进步的科学真理"],ans:0,exp:"当代价值是认识工具、行动指南、科学真理，而非提供现成答案解决一切问题；“不包括”类问法答案即该错误表述。"});
choice.push({id:"c0-17",ch:"ch0",sec:"s0",k:"k0-17",imp:1,page:2,stem:"青年学习运用马克思主义，下列做法不恰当的是（　）。",options:["只背诵结论、脱离实际","学习和掌握基本立场观点方法","坚持理论联系实际的学风","内化于心、外化于行"],ans:0,exp:"应坚持理论联系实际，反对脱离实际死背结论；“不恰当”即脱离实际的错误做法。"});/* ---------- 第一章 第一节 ---------- */
choice.push({id:"c1-1",ch:"ch1",sec:"s11",k:"k1-1",imp:2,page:2,stem:"哲学是（　）。",options:["系统化、理论化的世界观","关于自然知识的总汇","关于思维规律的学说","关于实践的科学"],ans:0,exp:"哲学是系统化、理论化的世界观；B、C、D缩小或偏离了哲学的定义。"});
choice.push({id:"c1-2",ch:"ch1",sec:"s11",k:"k1-2",imp:3,page:2,stem:"哲学基本问题是（　）。",options:["思维与存在的关系问题","物质与运动的关系问题","认识与实践的关系问题","社会存在与社会意识的关系问题"],ans:0,exp:"哲学基本问题是思维与存在的关系问题；D是社会历史观的基本问题，另两项是具体关系。"});
choice.push({id:"c1-3",ch:"ch1",sec:"s11",k:"k1-2",imp:3,page:2,stem:"划分唯物主义与唯心主义的依据是（　）。",options:["思维与存在何者为本原","思维与存在是否具有同一性","是否承认世界的可知性","是否承认矛盾"],ans:0,exp:"何者为本原划分唯物主义与唯心主义；是否具有同一性划分可知论与不可知论。"});
choice.push({id:"c1-4",ch:"ch1",sec:"s11",k:"k1-3",imp:3,page:2,stem:"把物质等同于具体的物质形态（如水、火、原子）的唯物主义形态是（　）。",options:["古代朴素唯物主义","近代形而上学唯物主义","辩证唯物主义","历史唯物主义"],ans:0,exp:"把物质等同于具体物质形态是古代朴素唯物主义；近代形而上学把物质等同于微观结构原子。"});
choice.push({id:"c1-5",ch:"ch1",sec:"s11",k:"k1-4",imp:3,page:2,stem:"列宁对物质范畴的界定是：物质是标志（　）的哲学范畴。",options:["客观实在","客观存在","具体事物","物质结构"],ans:0,exp:"物质标志客观实在；“客观存在”是易混项——思维也可以是存在的，但不能是实在的。"});
choice.push({id:"c1-6",ch:"ch1",sec:"s11",k:"k1-5",imp:2,page:2,stem:"旧唯物主义被称为“半截子唯物”，是因为它（　）。",options:["在社会历史观上陷入唯心主义","完全否认意识的作用","只承认运动否认静止","否认世界的可知性"],ans:0,exp:"旧唯物主义在自然观上唯物、在社会历史观上唯心，故称“半截子”；其余选项非其缺陷表述。"});
choice.push({id:"c1-7",ch:"ch1",sec:"s11",k:"k1-6",imp:3,page:2,stem:"物质的唯一特性是（　）。",options:["客观实在性","运动","可知性","广延性"],ans:0,exp:"物质的唯一特性是客观实在性；运动是根本属性和存在方式，不是“唯一特性”。"});
choice.push({id:"c1-8",ch:"ch1",sec:"s11",k:"k1-7",imp:3,page:2,stem:"物质的根本属性和存在方式是（　）。",options:["运动","客观实在性","时间和空间","矛盾"],ans:0,exp:"运动是物质的根本属性和存在方式；客观实在性是唯一特性，时空是基本存在形式。"});
choice.push({id:"c1-9",ch:"ch1",sec:"s11",k:"k1-7",imp:3,page:2,stem:"设想无物质的运动，会导致（　）。",options:["唯心主义","形而上学","相对主义","诡辩论"],ans:0,exp:"设想不运动的物质导致形而上学，设想无物质的运动导致唯心主义；注意两者对应关系。"});
choice.push({id:"c1-10",ch:"ch1",sec:"s11",k:"k1-8",imp:2,page:2,stem:"相对静止包括（　）。",options:["空间相对位置暂时不变和事物根本性质暂时不变","事物绝对不动","运动的中断和消失","时间上的绝对停止"],ans:0,exp:"相对静止是物质运动在一定条件下的稳定状态，包括空间位置和根本性质暂时不变两个方面。"});
choice.push({id:"c1-11",ch:"ch1",sec:"s11",k:"k1-9",imp:2,page:2,stem:"运动着的物质的基本存在形式是（　）。",options:["时间和空间","运动和静止","内容和形式","现象和本质"],ans:0,exp:"时间和空间是运动着的物质的基本存在形式；运动静止是存在方式而非“形式”的规范表述。"});
choice.push({id:"c1-12",ch:"ch1",sec:"s11",k:"k1-10",imp:2,page:2,stem:"时间的特性是（　），空间的特性是（　）。",options:["一维性；三维性","三维性；一维性","二维性；四维性","有限性；无限性"],ans:0,exp:"时间一维性、空间三维性；顺序颠倒的B是易错项。"});
choice.push({id:"c1-13",ch:"ch1",sec:"s11",k:"k1-11",imp:2,page:2,stem:"物质、运动、时间、空间内在统一的方法论要求是（　）。",options:["一切以时间、地点、条件为转移","一切从主观愿望出发","从书本和教条出发","从个别经验出发"],ans:0,exp:"内在统一要求一切以时间、地点、条件为转移；其余都是从主观或片面出发的错误做法。"});
choice.push({id:"c1-14",ch:"ch1",sec:"s11",k:"k1-12",imp:2,page:2,stem:"物质世界的二重化是指（　）。",options:["从自然界分化出人类社会、从客观世界分化出主观世界","物质和意识的对立","自然界和社会的绝对分离","客观世界和主观世界的完全等同"],ans:0,exp:"二重化指自然—社会、客观—主观两个分化；A为原文表述。"});
choice.push({id:"c1-15",ch:"ch1",sec:"s11",k:"k1-13",imp:1,page:2,stem:"最高级的物质存在形态是（　）。",options:["人类社会","自然界","动物界","精神世界"],ans:0,exp:"人类社会是最高级的物质存在形态；精神世界不属于物质存在形态。"});
choice.push({id:"c1-16",ch:"ch1",sec:"s11",k:"k1-14",imp:2,page:2,stem:"社会存在的基础是（　）。",options:["物质生产","自然地理环境","人口因素","意识形态"],ans:0,exp:"社会存在的基础是物质生产；地理环境、人口因素是条件，意识形态属于社会意识。"});
choice.push({id:"c1-17",ch:"ch1",sec:"s11",k:"k1-15",imp:3,page:2,stem:"自然界与人类社会、客观世界与主观世界分化与统一的关键是（　）。",options:["人的实践活动","人的意识活动","自然规律","社会规律"],ans:0,exp:"人的实践活动是分化与统一的关键；意识活动不能充当“关键”环节。"});
choice.push({id:"c1-18",ch:"ch1",sec:"s11",k:"k1-16",imp:3,page:2,stem:"意识是人脑的机能和属性，其内容是（　），形式是（　）。",options:["客观的；主观的","主观的；客观的","客观的；客观的","主观的；主观的"],ans:0,exp:"意识是客观世界的主观映像：内容客观、形式主观；B为常见颠倒错误。"});
choice.push({id:"c1-19",ch:"ch1",sec:"s11",k:"k1-17",imp:3,page:2,stem:"客观规律性与主观能动性统一的基础是（　）。",options:["实践","认识","意识","客观规律"],ans:0,exp:"实践是客观规律性与主观能动性统一的基础；其余不是“基础”的规范表述。"});
choice.push({id:"c1-20",ch:"ch1",sec:"s11",k:"k1-19",imp:3,page:2,stem:"正确发挥人的主观能动性的前提是（　）。",options:["从实际出发","依靠物质条件","勇于实践","解放思想"],ans:0,exp:"从实际出发是正确发挥主观能动性的前提；实践是根本途径，物质条件是依赖，注意区分“前提”与“途径”。"});
choice.push({id:"c1-21",ch:"ch1",sec:"s11",k:"k1-20",imp:3,page:2,stem:"正确发挥人的主观能动性的根本途径是（　）。",options:["实践","从实际出发","掌握物质条件","学习理论"],ans:0,exp:"实践是正确发挥主观能动性的根本途径；从实际出发是前提，两者不能混淆。"});
choice.push({id:"c1-22",ch:"ch1",sec:"s11",k:"k1-21",imp:3,page:2,stem:"辩证唯物主义最基本、最核心的观点，马克思主义的基石是（　）。",options:["世界的物质统一性原理","矛盾规律","实践观点","真理观"],ans:0,exp:"世界物质统一性原理是辩证唯物主义最基本最核心的观点、马克思主义的基石；实践观点是认识论首要的基本观点。"});/* ---------- 第一章 第二节、第三节 ---------- */
choice.push({id:"c1-23",ch:"ch1",sec:"s12",k:"k1-22",imp:3,page:2,stem:"唯物辩证法的总观点、总特征是（　）。",options:["联系和发展的观点","对立统一的观点","量变和质变的观点","否定之否定的观点"],ans:0,exp:"总观点、总特征是联系和发展；对立统一等是三大规律，不是“总特征”的表述。"});
choice.push({id:"c1-24",ch:"ch1",sec:"s12",k:"k1-23",imp:3,page:2,stem:"发展的实质是（　）。",options:["新事物的产生和旧事物的灭亡","事物数量的增减","场所的变更","位置的移动"],ans:0,exp:"发展是前进的、上升的运动，实质是新事物产生、旧事物灭亡；数量增减、场所变更不一定都是发展。"});
choice.push({id:"c1-25",ch:"ch1",sec:"s12",k:"k1-24",imp:3,page:2,stem:"唯物辩证法的根本规律是（　）。",options:["对立统一规律","量变质变规律","否定之否定规律","质量互变规律"],ans:0,exp:"对立统一规律是根本规律；量变质变规律、否定之否定规律分别是状态、趋势道路层面的规律。"});
choice.push({id:"c1-26",ch:"ch1",sec:"s12",k:"k1-25",imp:3,page:3,stem:"唯物辩证法的实质和核心是（　）。",options:["对立统一规律","联系的观点","发展的观点","矛盾分析方法"],ans:0,exp:"对立统一规律（矛盾规律）是实质和核心；矛盾分析方法是认识世界的根本方法，两者层次不同。"});
choice.push({id:"c1-27",ch:"ch1",sec:"s12",k:"k1-26",imp:3,page:3,stem:"认识世界和改造世界的根本方法是（　）。",options:["矛盾分析方法","归纳法","演绎法","观察法"],ans:0,exp:"矛盾分析方法是认识世界和改造世界的根本方法；归纳、演绎等是具体逻辑方法。"});
choice.push({id:"c1-28",ch:"ch1",sec:"s12",k:"k1-27",imp:3,page:3,stem:"关于矛盾同一性和斗争性的关系，正确的表述是（　）。",options:["斗争性寓于同一性之中","同一性寓于斗争性之中","二者可以相互分离而存在","斗争性是有条件的"],ans:0,exp:"斗争性寓于同一性之中；B颠倒了寓于关系，D错误——斗争性是无条件的、绝对的。"});
choice.push({id:"c1-29",ch:"ch1",sec:"s12",k:"k1-28",imp:3,page:3,stem:"矛盾同一性与斗争性的属性分别是（　）。",options:["同一性是有条件的、相对的；斗争性是无条件的、绝对的","同一性是无条件的、绝对的；斗争性是有条件的、相对的","二者都是有条件的、相对的","二者都是无条件的、绝对的"],ans:0,exp:"同一性有条件、相对，斗争性无条件、绝对；B为颠倒项。"});
choice.push({id:"c1-30",ch:"ch1",sec:"s12",k:"k1-29",imp:3,page:3,stem:"矛盾的特殊性决定（　）。",options:["事物不同的性质","事物发展的方向","事物存在的普遍性","矛盾的斗争性"],ans:0,exp:"矛盾的特殊性决定事物不同的性质；普遍性、斗争性均不能由特殊性“决定”性质。"});
choice.push({id:"c1-31",ch:"ch1",sec:"s12",k:"k1-30",imp:3,page:3,stem:"马克思主义基本原理同各国具体实际相结合的哲学基础是（　）。",options:["矛盾的普遍性和特殊性辩证关系原理","矛盾的同一性和斗争性原理","量变质变规律","否定之否定规律"],ans:0,exp:"普遍性与特殊性（共性与个性）辩证关系原理是相结合的哲学基础；其余原理无此地位。"});
choice.push({id:"c1-32",ch:"ch1",sec:"s12",k:"k1-31",imp:3,page:3,stem:"事物的性质是由（　）所规定的。",options:["主要矛盾的主要方面","矛盾的普遍性","矛盾的同一性","次要矛盾"],ans:0,exp:"事物的性质由主要矛盾的主要方面规定；普遍性、同一性不规定事物性质。"});
choice.push({id:"c1-33",ch:"ch1",sec:"s12",k:"k1-32",imp:2,page:3,stem:"事物质和量的统一在（　）中得到体现。",options:["度","质","量","关节点"],ans:0,exp:"质和量的统一在“度”中得到体现；关节点是度的两端，不是统一体本身。"});
choice.push({id:"c1-34",ch:"ch1",sec:"s12",k:"k1-33",imp:3,page:3,stem:"区分量变和质变的根本标志是（　）。",options:["事物的变化是否超出度的范围","事物数量的多少","事物变化速度的快慢","事物变化的剧烈程度"],ans:0,exp:"是否超出度的范围是区分量变与质变的根本标志；速度、剧烈程度不是根本标志。"});
choice.push({id:"c1-35",ch:"ch1",sec:"s12",k:"k1-34",imp:2,page:3,stem:"事物的发展是通过（　）实现的。",options:["内在矛盾运动以自我否定的方式","外部力量的推动","人为的安排","数量的简单累加"],ans:0,exp:"发展通过内在矛盾运动、以自我否定方式实现；外部力量、人为安排不是内在动力。"});
choice.push({id:"c1-36",ch:"ch1",sec:"s12",k:"k1-35",imp:2,page:3,stem:"促使现存事物灭亡的因素是（　）。",options:["否定因素","肯定因素","积极因素","消极因素"],ans:0,exp:"否定因素是促使现存事物灭亡的因素，肯定因素是维持现存事物存在的因素。"});
choice.push({id:"c1-37",ch:"ch1",sec:"s13",k:"k1-36",imp:3,page:3,stem:"唯物辩证法的本质是（　）。",options:["批判的和革命的","联系的和发展的","对立的和统一的","量变和质变的"],ans:0,exp:"唯物辩证法的本质是批判的、革命的；联系发展是总特征。"});
choice.push({id:"c1-38",ch:"ch1",sec:"s13",k:"k1-37",imp:2,page:3,stem:"矛盾分析方法的核心是（　）。",options:["分析矛盾的特殊性","分析矛盾的普遍性","分析矛盾的同一性","分析矛盾的斗争性"],ans:0,exp:"矛盾分析方法的核心是分析矛盾的特殊性；普遍性等不是核心。"});
choice.push({id:"c1-39",ch:"ch1",sec:"s13",k:"k1-38",imp:3,page:3,stem:"马克思主义活的灵魂是（　）。",options:["具体问题具体分析","实事求是","一切从实际出发","矛盾分析方法"],ans:0,exp:"马克思主义活的灵魂是具体问题具体分析；实事求是是党的思想路线核心。"});
choice.push({id:"c1-40",ch:"ch1",sec:"s13",k:"k1-40",imp:1,page:3,stem:"坚持问题导向是（　）的时代表达和时代升华。",options:["辩证唯物主义矛盾观点和矛盾分析方法","唯物主义反映论","真理观","价值观"],ans:0,exp:"坚持问题导向是矛盾观点和矛盾分析方法的时代表达和时代升华，与反映论、真理观无直接对应。"});/* ---------- 第二章 ---------- */
choice.push({id:"c2-1",ch:"ch2",sec:"s21",k:"k2-1",imp:3,page:3,stem:"马克思主义理论区别于其他理论的根本特征是（　）。",options:["实践性","阶级性","科学性","革命性"],ans:0,exp:"实践性是马克思主义区别于其他理论的根本特征；科学性、革命性、阶级性是基本特征但不是“根本特征”表述。"});
choice.push({id:"c2-2",ch:"ch2",sec:"s21",k:"k2-2",imp:3,page:3,stem:"马克思主义认识论首要的基本观点是（　）。",options:["实践","反映","能动","真理"],ans:0,exp:"实践是马克思主义认识论首要的基本观点；反映、能动是认识的特征，真理是认识结果。"});
choice.push({id:"c2-3",ch:"ch2",sec:"s21",k:"k2-3",imp:2,page:3,stem:"人与世界的关系主要包括（　）。",options:["认识世界和改造世界","认识自然和征服自然","思维和存在","实践和认识"],ans:0,exp:"人与世界关系主要是认识世界和改造世界两个方面；“征服自然”表述不当。"});
choice.push({id:"c2-4",ch:"ch2",sec:"s21",k:"k2-4",imp:2,page:3,stem:"马克思阐明人类实践的本质和作用、创立科学实践观的著作是（　）。",options:["《关于费尔巴哈的提纲》","《共产党宣言》","《反杜林论》","《德意志意识形态》"],ans:0,exp:"《关于费尔巴哈的提纲》创立科学实践观；《德意志意识形态》首次系统阐述历史唯物主义。"});
choice.push({id:"c2-5",ch:"ch2",sec:"s21",k:"k2-5",imp:2,page:3,stem:"提出“实践的观点应该是认识论的首要的和基本的观点”的是（　）。",options:["列宁","马克思","恩格斯","毛泽东"],ans:0,exp:"列宁提出实践的观点是认识论首要和基本的观点；注意与马克思、恩格斯的著作贡献区分。"});
choice.push({id:"c2-6",ch:"ch2",sec:"s21",k:"k2-6",imp:3,page:3,stem:"人类最基本的实践活动是（　）。",options:["物质生产实践","社会政治实践","科学文化实践","虚拟实践"],ans:0,exp:"物质生产实践是最基本的实践活动，决定社会基本性质和面貌；其余是其他类型。"});
choice.push({id:"c2-7",ch:"ch2",sec:"s21",k:"k2-7",imp:2,page:3,stem:"人们通过实践获得认识的最终目的是（　）。",options:["为实践服务、指导实践","认识世界的本质","获得真理","满足好奇心"],ans:0,exp:"认识的最终目的是为实践服务、指导实践，以满足生活生产需要；其余偏离这一目的。"});
choice.push({id:"c2-8",ch:"ch2",sec:"s21",k:"k2-8",imp:3,page:3,stem:"辩证唯物主义认识论与唯心主义、形而上学唯物主义认识论的根本区别是（　）。",options:["坚持以科学的社会实践为特征的实践观","坚持反映论","坚持可知论","承认意识的能动性"],ans:0,exp:"根本区别是坚持科学社会实践为特征的实践观；旧唯物主义也持反映论，故B不能构成根本区别。"});
choice.push({id:"c2-9",ch:"ch2",sec:"s21",k:"k2-9",imp:2,page:4,stem:"割裂感性认识与理性认识的辩证统一，走向唯理论会犯（　）。",options:["教条主义的错误","经验主义的错误","相对主义的错误","绝对主义的错误"],ans:0,exp:"走向唯理论犯教条主义错误，走向经验论导致经验主义；注意两者对应。"});
choice.push({id:"c2-10",ch:"ch2",sec:"s21",k:"k2-10",imp:3,page:4,stem:"认识过程的两次飞跃中，更重要的一次是（　）。",options:["从认识到实践的第二次飞跃","从实践到认识的第一次飞跃","从感性到理性的飞跃","从现象到本质的飞跃"],ans:0,exp:"第二次飞跃（认识到实践）更重要，因为认识世界的目的是改造世界。"});
choice.push({id:"c2-11",ch:"ch2",sec:"s22",k:"k2-11",imp:2,page:4,stem:"割裂真理的绝对性和相对性会走向（　）。",options:["形而上学的真理观，即绝对主义和相对主义","实用主义","怀疑论","经验主义"],ans:0,exp:"割裂绝对性与相对性走向形而上学真理观（绝对主义、相对主义）；实用主义是否定真理客观性。"});
choice.push({id:"c2-12",ch:"ch2",sec:"s21",k:"k2-12",imp:2,page:4,stem:"实践的直接现实性是（　）的具体表现。",options:["客观实在性","自觉能动性","社会历史性","主观性"],ans:0,exp:"直接现实性是客观实在性的具体表现；能动性、社会历史性是实践的其他特征。"});
choice.push({id:"c2-13",ch:"ch2",sec:"s22",k:"k2-13",imp:2,page:4,stem:"价值评价的最高标准是（　）。",options:["推动社会历史进步、符合社会发展趋势、满足最广大人民需要和根本利益","主体的主观愿望","客体的自然属性","个人的兴趣爱好"],ans:0,exp:"价值评价以真理为根据，最高标准是推动历史进步、符合发展趋势、满足人民根本利益；个人主观愿望不能作最高标准。"});
choice.push({id:"c2-14",ch:"ch2",sec:"s23",k:"k2-14",imp:2,page:4,stem:"改造主观世界的核心是（　）。",options:["改造世界观","提高认识能力","丰富情感世界","提升意志品质"],ans:0,exp:"改造主观世界包括提高认识能力、丰富情感、提升意志，但核心是改造世界观。"});
choice.push({id:"c2-15",ch:"ch2",sec:"s23",k:"k2-15",imp:2,page:4,stem:"认识世界的根本目的在于（　）。",options:["改造世界","解释世界","获得真理","满足好奇"],ans:0,exp:"认识世界的根本目的在于改造世界；解释世界、获得真理是环节而非根本目的。"});
choice.push({id:"c2-16",ch:"ch2",sec:"s23",k:"k2-16",imp:2,page:4,stem:"人类认识世界和改造世界的根本目标是（　）。",options:["认识必然和争取自由","摆脱一切规律","获得绝对自由","征服自然"],ans:0,exp:"根本目标是认识必然和争取自由；“摆脱规律”“绝对自由”违背必然与自由的辩证关系。"});
choice.push({id:"c2-17",ch:"ch2",sec:"s23",k:"k2-17",imp:3,page:4,stem:"马克思主义认识论的根本要求是（　）。",options:["一切从实际出发","理论联系实际","实事求是","在实践中检验真理"],ans:0,exp:"一切从实际出发是马克思主义认识论的根本要求；其余是思想路线内容。"});
choice.push({id:"c2-18",ch:"ch2",sec:"s23",k:"k2-18",imp:3,page:4,stem:"中国共产党思想路线的核心是（　）。",options:["实事求是","一切从实际出发","理论联系实际","实践是检验真理的标准"],ans:0,exp:"实事求是是党的思想路线的核心；其余是思想路线的内容而非核心。"});
choice.push({id:"c2-19",ch:"ch2",sec:"s23",k:"k2-19",imp:2,page:4,stem:"当前在我国，一切从实际出发就是（　）。",options:["从中国特色社会主义进入新时代这个新的历史方位出发","从书本出发","从过去的经验出发","从外国模式出发"],ans:0,exp:"当前一切从实际出发即从新时代历史方位出发；其余选项违背从实际出发的要求。"});/* ---------- 第三章 1-15 ---------- */
choice.push({id:"c3-1",ch:"ch3",sec:"s31",k:"k3-1",imp:3,page:4,stem:"社会存在和发展的基础及决定力量是（　）。",options:["物质生产方式","自然地理环境","人口因素","社会意识"],ans:0,exp:"物质生产方式是社会存在和发展的基础及决定力量；地理环境、人口因素是条件，社会意识是被决定方面。"});
choice.push({id:"c3-2",ch:"ch3",sec:"s31",k:"k3-2",imp:3,page:4,stem:"社会历史发展的决定力量是（　）。",options:["生产方式","地理环境","人口数量","英雄人物"],ans:0,exp:"生产方式是社会历史发展的决定力量；英雄人物在总进程中不起决定作用。"});
choice.push({id:"c3-3",ch:"ch3",sec:"s31",k:"k3-3",imp:2,page:4,stem:"社会意识可分为社会心理和（　）。",options:["社会意识形式","意识形态","思想上层建筑","政治上层建筑"],ans:0,exp:"社会意识分为社会心理和社会意识形式；社会意识形式又分为意识形态和非意识形态。"});
choice.push({id:"c3-4",ch:"ch3",sec:"s31",k:"k3-4",imp:2,page:4,stem:"阶级社会中，意识形态具有（　）。",options:["鲜明的阶级属性","超阶级的普遍性","永恒不变的内容","与阶级无关的特点"],ans:0,exp:"阶级社会中意识形态有鲜明的阶级属性；不存在超阶级的意识形态。"});
choice.push({id:"c3-5",ch:"ch3",sec:"s31",k:"k3-5",imp:3,page:4,stem:"社会意识相对独立性的突出表现是（　）。",options:["社会意识对社会存在能动的反作用","社会意识与社会存在同步发展","社会意识没有历史继承性","社会意识不能反作用于社会存在"],ans:0,exp:"能动反作用是相对独立性的突出表现；其余选项违背相对独立性的含义。"});
choice.push({id:"c3-6",ch:"ch3",sec:"s31",k:"k3-6",imp:3,page:4,stem:"社会历史观的基本问题是（　）。",options:["社会存在和社会意识的关系问题","思维和存在的关系问题","生产和消费的关系问题","个人和社会的关系问题"],ans:0,exp:"社会历史观的基本问题是社会存在与社会意识的关系问题；思维与存在是哲学基本问题。"});
choice.push({id:"c3-7",ch:"ch3",sec:"s31",k:"k3-7",imp:3,page:4,stem:"唯物史观与唯心史观的根本分歧在于（　）。",options:["社会存在与社会意识何者为第一性","历史是英雄还是人民创造","是否承认社会基本矛盾","是否承认人民群众的作用"],ans:0,exp:"根本分歧是社会存在与社会意识何者决定；英雄还是人民是分水岭，层次不同。"});
choice.push({id:"c3-8",ch:"ch3",sec:"s31",k:"k3-8",imp:3,page:4,stem:"唯物史观和唯心史观的分水岭是（　）。",options:["历史创造者是英雄还是人民","社会存在与社会意识谁决定谁","是否承认阶级斗争","是否承认社会形态更替"],ans:0,exp:"分水岭是英雄还是人民（群众史观与英雄史观）；谁决定谁是根本分歧。"});
choice.push({id:"c3-9",ch:"ch3",sec:"s31",k:"k3-9",imp:2,page:4,stem:"区分社会经济时代的客观依据是（　）。",options:["生产工具","劳动对象","劳动者","科学技术"],ans:0,exp:"生产工具是区分社会经济时代的客观依据；其余不是该判断的规范表述。"});
choice.push({id:"c3-10",ch:"ch3",sec:"s31",k:"k3-10",imp:3,page:4,stem:"人才资源和科学技术分别是（　）。",options:["第一资源；第一生产力","第一生产力；第一资源","第二资源；第二生产力","决定性力量；根本动力"],ans:0,exp:"人才资源是第一资源，科学技术是第一生产力；B颠倒了对应关系。"});
choice.push({id:"c3-11",ch:"ch3",sec:"s31",k:"k3-11",imp:3,page:4,stem:"生产关系中最基本、具有决定意义的方面是（　）。",options:["生产资料所有制关系","生产中人与人的关系","产品分配关系","消费关系"],ans:0,exp:"生产资料所有制关系是最基本、具有决定意义的方面，是区分生产方式、判定社会经济结构性质的客观依据。"});
choice.push({id:"c3-12",ch:"ch3",sec:"s31",k:"k3-12",imp:3,page:4,stem:"生产方式等于（　）。",options:["生产力加生产关系","生产资料加劳动者","劳动资料加劳动对象","经济基础加上层建筑"],ans:0,exp:"生产方式=生产力+生产关系；C是生产资料构成，D是社会形态构成。"});
choice.push({id:"c3-13",ch:"ch3",sec:"s31",k:"k3-13",imp:2,page:4,stem:"生产力的构成是（　）。",options:["生产资料加劳动者","劳动资料加劳动对象","劳动者加劳动工具","生产方式加劳动者"],ans:0,exp:"生产力=生产资料+劳动者；劳动资料+劳动对象是生产资料的构成。"});
choice.push({id:"c3-14",ch:"ch3",sec:"s31",k:"k3-14",imp:2,page:4,stem:"生产资料等于（　）。",options:["劳动资料加劳动对象","生产力加生产关系","劳动者加劳动工具","生产工具加劳动者"],ans:0,exp:"生产资料=劳动资料+劳动对象；B是生产方式。"});
choice.push({id:"c3-15",ch:"ch3",sec:"s31",k:"k3-15",imp:3,page:4,stem:"关于科技与生产力，正确的说法是（　）。",options:["生产力中包含科技，但科技不是生产力中独立的要素","科技是生产力中独立的要素","生产力中不包含科技","科技与生产力无关"],ans:0,exp:"生产力中包含科技（√），科技是独立要素（×）；A为正确判断。"});
choice.push({id:"c3-16",ch:"ch3",sec:"s31",k:"k3-16",imp:3,page:4,stem:"关于科技的作用，正确的判断是（　）。",options:["在社会历史发展中起重要影响作用，在生产劳动中起决定性作用","在社会历史发展中起决定性作用","在生产劳动中不起作用","无论何时都起决定性作用"],ans:0,exp:"科技是否起决定性作用要分情况：历史发展中重要影响、生产劳动中决定性；不能一概而论。"});/* ---------- 第三章 17-29 ---------- */
choice.push({id:"c3-17",ch:"ch3",sec:"s31",k:"k3-17",imp:3,page:4,stem:"整个上层建筑中居主导地位、且其核心是国家政权的是（　）。",options:["政治上层建筑","观念上层建筑","意识形态","社会心理"],ans:0,exp:"政治上层建筑居主导地位，国家政权是其核心；观念上层建筑（意识形态）不居主导地位。"});
choice.push({id:"c3-18",ch:"ch3",sec:"s31",k:"k3-18",imp:2,page:4,stem:"世界历史形成和发展的基础是（　）。",options:["生产方式的发展变革","普遍交往","资本输出","地理大发现"],ans:0,exp:"生产方式的发展变革是世界历史形成和发展的基础；普遍交往是世界历史的基本特征。"});
choice.push({id:"c3-19",ch:"ch3",sec:"s31",k:"k3-19",imp:2,page:4,stem:"社会的根本性变革和进步是通过（　）实现的。",options:["社会形态的更替","生产力的量变","生产关系不变","人口的增长"],ans:0,exp:"社会根本性变革和进步通过社会形态的更替实现；量变、人口增长不能实现根本性变革。"});
choice.push({id:"c3-20",ch:"ch3",sec:"s31",k:"k3-20",imp:3,page:4,stem:"社会形态更替统一性与多样性根源于（　）。",options:["社会发展的客观必然性与人们的历史选择性相统一","生产力水平的高低","生产关系性质的不同","人的主观意志"],ans:0,exp:"统一性与多样性根源于客观必然性与历史选择性的统一；生产关系性质不同只解释统一性的划分。"});
choice.push({id:"c3-21",ch:"ch3",sec:"s32",k:"k3-21",imp:3,page:4,stem:"社会主要矛盾与社会基本矛盾的关系是（　）。",options:["社会主要矛盾是社会基本矛盾的具体体现","二者完全相同","二者毫无关系","社会基本矛盾是主要矛盾的具体体现"],ans:0,exp:"社会主要矛盾是社会基本矛盾的具体体现；D颠倒了关系。"});
choice.push({id:"c3-22",ch:"ch3",sec:"s32",k:"k3-22",imp:3,page:4,stem:"实现社会形态变革的首要的、基本的标志是（　）。",options:["国家政权从反动阶级手里转移到革命阶级手里","生产力的发展","生产关系的调整","思想文化的变革"],ans:0,exp:"国家政权转移是实现社会形态变革的首要基本标志；其余不是该标志的规范表述。"});
choice.push({id:"c3-23",ch:"ch3",sec:"s32",k:"k3-23",imp:3,page:4,stem:"社会革命的实质是（　）。",options:["革命阶级推翻反动阶级的统治，用新制度代替旧制度，解放生产力","政权的和平移交","社会制度的量变","社会形态内的局部调整"],ans:0,exp:"社会革命的实质是革命阶级推翻反动阶级统治、解放生产力；和平移交、量变、局部调整都不是“革命”实质。"});
choice.push({id:"c3-24",ch:"ch3",sec:"s32",k:"k3-24",imp:3,page:4,stem:"文化的核心是（　）。",options:["价值观","知识体系","语言","制度"],ans:0,exp:"文化的核心是价值观；知识、语言、制度是文化的内容或形式。"});
choice.push({id:"c3-25",ch:"ch3",sec:"s33",k:"k3-25",imp:2,page:4,stem:"关于“人民群众”的范围，正确的说法是（　）。",options:["看是否推动历史发展，剥削阶级在一定时期也可以属于人民群众","任何时候都不包括剥削阶级","只包括劳动者","只包括无产阶级"],ans:0,exp:"是否属于人民群众看是否推动历史发展，与是否剥削无关；剥削阶级在一定时期也可推动历史发展。"});
choice.push({id:"c3-26",ch:"ch3",sec:"s33",k:"k3-26",imp:3,page:5,stem:"我们党的生命线和根本工作路线是（　）。",options:["群众路线","实事求是","统一战线","独立自主"],ans:0,exp:"群众路线是党的生命线和根本工作路线；实事求是是思想路线的核心。"});
choice.push({id:"c3-27",ch:"ch3",sec:"s33",k:"k3-27",imp:3,page:5,stem:"无产阶级政党的根本路线、根本领导方法和工作方法是（　）。",options:["群众路线","民主集中制","批评与自我批评","理论联系实际"],ans:0,exp:"群众路线是无产阶级政党的根本路线，也是根本领导方法和工作方法。"});
choice.push({id:"c3-28",ch:"ch3",sec:"s33",k:"k3-28",imp:3,page:5,stem:"关于历史人物的作用，正确的判断是（　）。",options:["在某个历史事件中可能起决定性作用，但在历史总进程中不起决定性作用","在历史总进程中起决定性作用","可以改变历史总方向","不受社会规律制约"],ans:0,exp:"历史人物在具体事件中可能起决定作用，但受规律制约，不能决定历史总进程和总方向。"});
choice.push({id:"c3-29",ch:"ch3",sec:"s33",k:"k3-29",imp:3,page:5,stem:"历史唯物主义认为，人的本质在其现实性上是（　）。",options:["一切社会关系的总和","自然属性","个体的孤立存在","抽象的精神"],ans:0,exp:"人的本质在其现实性上是一切社会关系的总和；自然属性、孤立个体、抽象精神都不是人的本质。"});/* ---------- 第四章 1-14 ---------- */
choice.push({id:"c4-1",ch:"ch4",sec:"s41",k:"k4-1",imp:2,page:5,stem:"商品经济是（　）。",options:["以交换为目的而进行生产的经济形式","自给自足的经济形式","以使用价值为目的的经济形式","自然经济"],ans:0,exp:"商品经济以交换为目的；自给自足、以使用价值为目的、自然经济均不是商品经济的定义。"});
choice.push({id:"c4-2",ch:"ch4",sec:"s41",k:"k4-2",imp:2,page:5,stem:"关于使用价值，正确的说法是（　）。",options:["是一切劳动产品所共有的属性","只是商品特有的属性","与劳动产品无关","等同于价值"],ans:0,exp:"使用价值是一切劳动产品共有的属性，商品只是用来交换而生产的一种；价值才是商品特有的社会属性。"});
choice.push({id:"c4-3",ch:"ch4",sec:"s41",k:"k4-3",imp:3,page:5,stem:"一种劳动产品要具有价值，必须（　）。",options:["是劳动产品并用于交换","只要是劳动产品即可","只要有使用价值即可","只要耗费劳动即可"],ans:0,exp:"必须劳动、必须交换才有价值；仅有使用价值或仅耗费劳动未必有价值。"});
choice.push({id:"c4-4",ch:"ch4",sec:"s41",k:"k4-4",imp:3,page:5,stem:"使用价值和价值的属性分别是（　）。",options:["自然属性；社会属性","社会属性；自然属性","都是自然属性","都是社会属性"],ans:0,exp:"使用价值是自然属性，价值是社会属性；B颠倒了对应关系。"});
choice.push({id:"c4-5",ch:"ch4",sec:"s41",k:"k4-5",imp:3,page:5,stem:"货币的本质体现（　）。",options:["一种社会关系","一种自然物","金银的使用价值","商品的数量关系"],ans:0,exp:"货币的本质体现一种社会关系，而非单纯的物或使用价值。"});
choice.push({id:"c4-6",ch:"ch4",sec:"s41",k:"k4-6",imp:3,page:5,stem:"货币产生后，商品内在的矛盾发展为（　）。",options:["外在的商品和货币的矛盾","商品与商品的矛盾","货币与货币的矛盾","价值与价格的矛盾"],ans:0,exp:"使用价值与价值的矛盾发展成外在的商品与货币的矛盾；A为原文。"});
choice.push({id:"c4-7",ch:"ch4",sec:"s41",k:"k4-7",imp:3,page:5,stem:"商品的本质因素是（　）。",options:["价值","使用价值","交换价值","价格"],ans:0,exp:"商品的本质因素是价值；使用价值是商品的自然属性，交换价值是价值的表现形式。"});
choice.push({id:"c4-8",ch:"ch4",sec:"s41",k:"k4-8",imp:3,page:5,stem:"私有制商品经济的基本矛盾是（　）。",options:["私人劳动和社会劳动的矛盾","使用价值和价值的矛盾","具体劳动和抽象劳动的矛盾","生产和消费的矛盾"],ans:0,exp:"私人劳动和社会劳动的矛盾构成私有制商品经济的基本矛盾；B、C是由它派生或由其决定的矛盾。"});
choice.push({id:"c4-9",ch:"ch4",sec:"s42",k:"k4-9",imp:3,page:5,stem:"资本主义生产过程是（　）。",options:["劳动过程和价值增殖过程的统一","使用价值和价值的统一","简单劳动和复杂劳动的统一","生产和消费的统一"],ans:0,exp:"资本主义生产过程是劳动过程和价值增殖过程的统一；使用价值与价值统一是商品二因素的统一。"});
choice.push({id:"c4-10",ch:"ch4",sec:"s42",k:"k4-10",imp:2,page:5,stem:"资本主义制度最终确立的标志是（　）。",options:["资产阶级政治统治的建立和资本主义生产方式支配地位的形成","产业革命的完成","资本原始积累的完成","工厂制度的确立"],ans:0,exp:"资本主义制度最终确立以资产阶级政治统治建立和资本主义生产方式支配地位形成为标志。"});
choice.push({id:"c4-11",ch:"ch4",sec:"s42",k:"k4-11",imp:3,page:5,stem:"资本在流通中创造了新价值，其原因是（　）。",options:["劳动力成为商品","商品等价交换","货币的产生","资本家的节约"],ans:0,exp:"劳动力成为商品是资本增殖的关键，因为劳动力使用价值能创造大于自身价值的价值。"});
choice.push({id:"c4-12",ch:"ch4",sec:"s42",k:"k4-12",imp:3,page:5,stem:"资本主义生产的直接目的和决定性动机是（　）。",options:["无休止地获得尽可能多的剩余价值","满足社会需要","发展生产力","提高人民生活水平"],ans:0,exp:"资本主义生产的直接目的和决定性动机是追求剩余价值；发展生产力只是客观结果。"});
choice.push({id:"c4-13",ch:"ch4",sec:"s42",k:"k4-13",imp:3,page:5,stem:"资本主义生产方式的绝对规律是（　）。",options:["生产剩余价值","价值规律","竞争规律","供求规律"],ans:0,exp:"生产剩余价值是资本主义生产方式的绝对规律；价值规律是商品经济一般规律。"});
choice.push({id:"c4-14",ch:"ch4",sec:"s42",k:"k4-14",imp:2,page:5,stem:"资本主义劳动过程的两个方面是（　）。",options:["生产使用价值的劳动过程和生产剩余价值的增殖过程","具体劳动和抽象劳动","必要劳动和剩余劳动","物质生产和精神生产"],ans:0,exp:"资本主义劳动过程是生产使用价值的劳动过程与生产剩余价值的增殖过程的统一。"});/* ---------- 第四章 15-28 ---------- */
choice.push({id:"c4-15",ch:"ch4",sec:"s42",k:"k4-15",imp:3,page:5,stem:"资本主义生产过程的主要方面是（　）。",options:["价值增殖过程","劳动过程","价值形成过程","具体劳动过程"],ans:0,exp:"价值增殖过程是剩余价值的生产过程，是资本主义生产过程的主要方面；劳动过程是另一方面。"});
choice.push({id:"c4-16",ch:"ch4",sec:"s42",k:"k4-16",imp:3,page:5,stem:"资本的本质是（　）。",options:["一定的历史社会形态下的生产关系","货币本身","机器厂房","一般等价物"],ans:0,exp:"资本的本质不是物，而是一定的历史社会形态下的生产关系；机器厂房货币只是资本的物质形态。"});
choice.push({id:"c4-17",ch:"ch4",sec:"s42",k:"k4-17",imp:3,page:5,stem:"把资本划分为不变资本和可变资本的依据是（　）。",options:["资本在剩余价值生产中起的不同作用","资本的物质形态","资本周转的快慢","资本价值转移方式"],ans:0,exp:"依据是资本在剩余价值生产中的不同作用（价值是否增殖）；物质形态、周转快慢、转移方式是其他划分依据。"});
choice.push({id:"c4-18",ch:"ch4",sec:"s42",k:"k4-18",imp:2,page:5,stem:"关于绝对与相对剩余价值生产，正确的说法是（　）。",options:["二者都延长了剩余劳动时间","二者都缩短了必要劳动时间","二者都伴随技术进步","二者都改变工作日长度"],ans:0,exp:"二者都延长剩余劳动时间；缩短必要劳动时间、技术进步仅属于相对剩余价值生产。"});
choice.push({id:"c4-19",ch:"ch4",sec:"s42",k:"k4-19",imp:3,page:5,stem:"关于必要劳动时间的变化，正确的说法是（　）。",options:["相对剩余价值生产缩短了必要劳动时间，绝对剩余价值生产没有","二者都缩短了必要劳动时间","二者都没有缩短必要劳动时间","绝对剩余价值生产缩短了必要劳动时间"],ans:0,exp:"相对剩余价值生产缩短必要劳动时间，绝对剩余价值生产靠延长工作日或提高强度，不缩短必要劳动时间。"});
choice.push({id:"c4-20",ch:"ch4",sec:"s42",k:"k4-20",imp:3,page:5,stem:"关于技术进步，正确的说法是（　）。",options:["相对剩余价值生产伴随技术进步，绝对剩余价值生产没有","二者都伴随技术进步","二者都不伴随技术进步","绝对剩余价值生产伴随技术进步"],ans:0,exp:"相对剩余价值生产靠技术进步提高效率，绝对剩余价值生产不依赖技术进步。"});
choice.push({id:"c4-21",ch:"ch4",sec:"s42",k:"k4-21",imp:2,page:5,stem:"资本主义发展初期，资本家提高剥削程度主要依靠（　）。",options:["绝对剩余价值生产","相对剩余价值生产","超额剩余价值生产","技术革新"],ans:0,exp:"初期主要依靠绝对剩余价值生产；随着技术改进和工人反抗，相对剩余价值生产作用日益突出。"});
choice.push({id:"c4-22",ch:"ch4",sec:"s42",k:"k4-22",imp:3,page:5,stem:"超额剩余价值是（　）。",options:["企业提高劳动生产率使个别价值低于社会价值的差额","社会劳动生产率提高带来的收益","延长工作日获得的剩余价值","全体资本家平均获得的利润"],ans:0,exp:"超额剩余价值源于个别企业劳动生产率提高使个别价值低于社会价值；延长工作日对应绝对剩余价值。"});
choice.push({id:"c4-23",ch:"ch4",sec:"s42",k:"k4-23",imp:3,page:5,stem:"关于超额剩余价值与相对剩余价值，正确的说法是（　）。",options:["超额剩余价值是因，相对剩余价值是果","相对剩余价值是因，超额剩余价值是果","二者毫无关系","二者是同一个东西"],ans:0,exp:"超额是原因、相对是结果：超额剩余价值导致社会劳动生产率普遍提高，从而普遍获得相对剩余价值。"});
choice.push({id:"c4-24",ch:"ch4",sec:"s42",k:"k4-24",imp:3,page:5,stem:"资本主义生产自动化条件下，剩余价值的唯一源泉是（　）。",options:["雇佣工人的剩余劳动","机器设备","自动化系统","资本家的管理劳动"],ans:0,exp:"生产自动化只是获取高额剩余价值的手段，雇佣工人的剩余劳动仍是剩余价值的唯一源泉。"});
choice.push({id:"c4-25",ch:"ch4",sec:"s42",k:"k4-25",imp:3,page:5,stem:"区分不变资本与可变资本的依据是（　）。",options:["资本价值是否发生增殖","物质形态是否变化","是否购买劳动力","周转速度"],ans:0,exp:"依据是资本价值是否增殖（不是物质形态是否变化）；是否购买劳动力是结果而非依据。"});
choice.push({id:"c4-26",ch:"ch4",sec:"s42",k:"k4-26",imp:2,page:5,stem:"关于资本主义生产，正确的说法是（　）。",options:["根本目的是追求剩余价值，但客观上促进生产力发展","根本目的是发展生产力","根本目的是满足社会需要","没有任何积极作用"],ans:0,exp:"根本目的追求剩余价值，客观上也促进生产力发展和社会进步；二者不能混淆。"});
choice.push({id:"c4-27",ch:"ch4",sec:"s42",k:"k4-27",imp:3,page:6,stem:"资本主义再生产的特点是（　）。",options:["扩大再生产","简单再生产","萎缩再生产","平均再生产"],ans:0,exp:"资本主义再生产的特点是扩大再生产；资本积累是扩大再生产的源泉。"});
choice.push({id:"c4-28",ch:"ch4",sec:"s42",k:"k4-28",imp:3,page:6,stem:"资本积累的源泉是（　）。",options:["剩余价值","利润","利息","地租"],ans:0,exp:"资本积累是把剩余价值转化为资本，其源泉是剩余价值；利润、利息、地租都是剩余价值的转化形式。"});/* ---------- 第四章 29-41 ---------- */
choice.push({id:"c4-29",ch:"ch4",sec:"s42",k:"k4-29",imp:3,page:6,stem:"关于资本有机构成的变化，正确的说法是（　）。",options:["技术变、价值变，有机构成也变；技术不变、价值变，有机构成不变","技术不变、价值变，有机构成也变","技术变、价值不变，有机构成不变","有机构成与技术和价值无关"],ans:0,exp:"有机构成由技术构成决定并反映技术构成变化：技术变则有机变，技术不变仅价值变则有机不变。"});
choice.push({id:"c4-30",ch:"ch4",sec:"s42",k:"k4-30",imp:2,page:6,stem:"资本积聚是（　）。",options:["资本积累的直接结果","资本集中的直接结果","剩余价值的源泉","资本周转的结果"],ans:0,exp:"资本积聚是资本积累的直接结果；资本集中通过结合个别资本实现。"});
choice.push({id:"c4-31",ch:"ch4",sec:"s42",k:"k4-31",imp:3,page:6,stem:"资本集中最有力的杠杆是（　）。",options:["竞争和信用","生产和销售","垄断和竞争","技术和创新"],ans:0,exp:"竞争和信用是资本集中最有力的杠杆；资本集中是个别资本结合形成较大资本。"});
choice.push({id:"c4-32",ch:"ch4",sec:"s42",k:"k4-32",imp:2,page:6,stem:"关于资本主义失业问题，正确的说法是（　）。",options:["政府干预能缓解但不可能彻底消灭失业","政府干预能彻底消灭失业","失业是偶然现象","失业与资本有机构成无关"],ans:0,exp:"经常性庞大失业是资本主义痼疾，政府干预只能缓解不能彻底消灭；失业与资本有机构成提高有关。"});
choice.push({id:"c4-33",ch:"ch4",sec:"s42",k:"k4-33",imp:3,page:6,stem:"在产业资本循环中，生产阶段执行的是（　）的职能。",options:["生产资本","货币资本","商品资本","商业资本"],ans:0,exp:"购买阶段—货币资本，生产阶段—生产资本，售卖阶段—商品资本；三者对应不同阶段。"});
choice.push({id:"c4-34",ch:"ch4",sec:"s42",k:"k4-34",imp:3,page:6,stem:"产业资本划分为货币资本、生产资本、商品资本的依据是（　）。",options:["资本各个部分在循环中的职能不同","资本的物质形态","资本的价值构成","资本的周转速度"],ans:0,exp:"依据是资本各组成部分在循环中的职能不同；物质形态、价值构成是其他划分维度。"});
choice.push({id:"c4-35",ch:"ch4",sec:"s42",k:"k4-35",imp:3,page:6,stem:"社会再生产的核心问题是（　）。",options:["社会总产品的实现问题","资本的循环问题","剩余价值的分配问题","劳动力的再生产问题"],ans:0,exp:"核心问题是社会总产品的实现（价值补偿和实物补偿）问题；其余不是核心问题。"});
choice.push({id:"c4-36",ch:"ch4",sec:"s42",k:"k4-36",imp:2,page:6,stem:"经济危机是资本主义条件下（　）。",options:["以强制方式解决社会再生产实现问题的途径","生产绝对过剩的表现","偶然发生的现象","可以彻底避免的"],ans:0,exp:"经济危机以强制方式解决再生产实现问题，代价是经济混乱和资源财富浪费；是生产相对过剩而非绝对过剩。"});
choice.push({id:"c4-37",ch:"ch4",sec:"s42",k:"k4-37",imp:3,page:6,stem:"生产价格等于（　）。",options:["成本价格加平均利润","成本价格加剩余价值","价值加平均利润","成本价格加垄断利润"],ans:0,exp:"生产价格=成本价格+平均利润；垄断价格=成本价格+平均利润+垄断利润。"});
choice.push({id:"c4-38",ch:"ch4",sec:"s42",k:"k4-38",imp:3,page:6,stem:"自由竞争资本主义时期，价值规律的表现形式是（　）。",options:["价格围绕生产价格波动","价格围绕价值波动","价格围绕垄断价格波动","价格等于价值"],ans:0,exp:"简单商品经济时期围绕价值波动，自由竞争资本主义时期围绕生产价格波动，垄断时期围绕垄断价格波动。"});
choice.push({id:"c4-39",ch:"ch4",sec:"s42",k:"k4-39",imp:3,page:6,stem:"使社会主义从空想变成科学的是（　）。",options:["唯物史观和剩余价值理论的发现","三大工人运动","《共产党宣言》的发表","科学技术的进步"],ans:0,exp:"唯物史观和剩余价值理论两大发现使社会主义从空想变成科学；工人运动是阶级基础。"});
choice.push({id:"c4-40",ch:"ch4",sec:"s42",k:"k4-40",imp:3,page:6,stem:"马克思主义的基石是（　）。",options:["世界物质统一性原理","剩余价值理论","矛盾规律","实践观点"],ans:0,exp:"世界物质统一性原理是马克思主义的基石；剩余价值理论是马克思经济学说的核心和基石。"});
choice.push({id:"c4-41",ch:"ch4",sec:"s42",k:"k4-41",imp:3,page:6,stem:"马克思经济学说的核心内容和基石是（　）。",options:["剩余价值理论","劳动价值论","资本积累理论","社会再生产理论"],ans:0,exp:"剩余价值理论是马克思经济学说的核心内容和基石；劳动价值论是剩余价值理论的基础。"});/* ---------- 第五章 第一节（垄断资本主义） ---------- */
choice.push({id:"c5-1",ch:"ch5",sec:"s51",k:"k5-1",imp:3,page:6,stem:"资本主义发展的两个阶段是（　）。",options:["自由竞争资本主义和垄断资本主义","私人垄断和国家垄断","简单商品经济和发达商品经济","工场手工业和机器大工业"],ans:0,exp:"资本主义发展分自由竞争和垄断两个阶段；私人垄断、国家垄断是垄断资本主义的两种形式。"});
choice.push({id:"c5-2",ch:"ch5",sec:"s51",k:"k5-2",imp:3,page:6,stem:"垄断资本主义的两种形式是（　）。",options:["私人垄断资本主义和国家垄断资本主义","工业垄断和银行垄断","自由竞争和垄断","国内垄断和国际垄断"],ans:0,exp:"垄断资本主义分私人垄断和国家垄断两种形式；工业、银行垄断是金融资本的两个来源。"});
choice.push({id:"c5-3",ch:"ch5",sec:"s51",k:"k5-3",imp:3,page:6,stem:"垄断形成的途径是（　）。",options:["生产集中与资本集中","自由竞争与联合","技术垄断与专利","国家干预与计划"],ans:0,exp:"垄断通过生产集中和资本集中形成；其余不是垄断形成的规范途径。"});
choice.push({id:"c5-4",ch:"ch5",sec:"s51",k:"k5-4",imp:3,page:6,stem:"垄断是指少数资本主义大企业为了（　），通过协议或联合，对商品生产、销售和价格进行操纵控制。",options:["获得高额利润","满足社会需要","发展生产力","扩大就业"],ans:0,exp:"垄断的目的是获得高额利润；其余不是垄断的目的。"});
choice.push({id:"c5-5",ch:"ch5",sec:"s51",k:"k5-5",imp:3,page:6,stem:"垄断产生的原因不包括（　）。",options:["国家政权的直接安排","生产集中发展到相当高的程度","激烈竞争为避免两败俱伤而联合","企业规模巨大形成对竞争的限制"],ans:0,exp:"垄断产生的原因有三条（生产集中、避免两败俱伤、规模限制竞争），国家安排不是其原因。"});
choice.push({id:"c5-6",ch:"ch5",sec:"s51",k:"k5-6",imp:3,page:6,stem:"最简单的、初级的垄断组织形式是（　）。",options:["短期价格协定","托拉斯","辛迪加","卡特尔"],ans:0,exp:"最简单的、初级的垄断组织形式是短期价格协定；托拉斯、辛迪加、卡特尔是更高级形式。"});
choice.push({id:"c5-7",ch:"ch5",sec:"s51",k:"k5-7",imp:3,page:7,stem:"垄断资本主义阶段仍然存在竞争，其原因不包括（　）。",options:["垄断消除了私有制","垄断没有消除产生竞争的经济条件——私有制","垄断必须通过竞争来维持","任何垄断组织都不可能把全部社会生产包下来"],ans:0,exp:"垄断没有消除私有制，故竞争仍存在；“垄断消除了私有制”是错误说法。"});
choice.push({id:"c5-8",ch:"ch5",sec:"s51",k:"k5-8",imp:3,page:7,stem:"垄断条件下竞争同自由竞争相比，其新特点可概括为（　）。",options:["更残酷、更激烈、更广泛","更温和、更有序、更规范","只在经济领域、只在国内","只靠经济手段"],ans:0,exp:"垄断竞争更残酷、更激烈、更广泛，手段更多样、范围扩展到国外；B、C、D与原文相反。"});
choice.push({id:"c5-9",ch:"ch5",sec:"s51",k:"k5-9",imp:3,page:7,stem:"金融资本是由（　）融合而成的垄断资本。",options:["工业垄断资本和银行垄断资本","商业资本和银行资本","产业资本和商业资本","国家资本和私人资本"],ans:0,exp:"金融资本由工业垄断资本和银行垄断资本融合而成，形成途径是金融联系、资本参与和人事参与。"});
choice.push({id:"c5-10",ch:"ch5",sec:"s51",k:"k5-10",imp:3,page:7,stem:"操纵国民经济命脉、实际上控制国家政权的少数垄断资本家集团是（　）。",options:["金融寡头","工业资本家","商业资本家","农业资本家"],ans:0,exp:"金融寡头操纵国民经济命脉并实际控制国家政权；其余不具此地位。"});
choice.push({id:"c5-11",ch:"ch5",sec:"s51",k:"k5-11",imp:3,page:7,stem:"金融寡头在经济中的统治主要通过（　）实现。",options:["“参与制”","“个人联合”","选举制","暴力革命"],ans:0,exp:"经济上通过“参与制”（层层控制企业），政治上通过同政府的“个人联合”；注意区分。"});
choice.push({id:"c5-12",ch:"ch5",sec:"s51",k:"k5-12",imp:3,page:7,stem:"垄断利润是垄断资本家凭借垄断地位获得的（　）。",options:["超过平均利润的高额利润","等于平均利润的利润","低于平均利润的利润","固定不变的利润"],ans:0,exp:"垄断利润是超过平均利润的高额利润，凭借生产和流通中的垄断地位获得。"});
choice.push({id:"c5-13",ch:"ch5",sec:"s51",k:"k5-13",imp:3,page:7,stem:"垄断利润归根到底来自（　）。",options:["无产阶级和其他劳动人民创造的剩余价值","垄断资本家的节约","流通领域的贱买贵卖","货币的自行增殖"],ans:0,exp:"垄断利润归根到底来自无产阶级和其他劳动人民创造的剩余价值；贱买贵卖只是再分配。"});
choice.push({id:"c5-14",ch:"ch5",sec:"s51",k:"k5-14",imp:3,page:7,stem:"垄断利润主要是通过（　）实现的。",options:["垄断组织制定的垄断价格","国家财政补贴","垄断低价","提高劳动生产率"],ans:0,exp:"垄断利润主要通过垄断组织制定的垄断价格实现；其余是辅助途径或非主要途径。"});
choice.push({id:"c5-15",ch:"ch5",sec:"s51",k:"k5-15",imp:3,page:7,stem:"垄断价格的构成是（　）。",options:["成本价格+平均利润+垄断利润","成本价格+平均利润","生产价格+剩余价值","价值+平均利润"],ans:0,exp:"垄断价格=成本价格+平均利润+垄断利润；生产价格=成本价格+平均利润，注意区分。"});
choice.push({id:"c5-16",ch:"ch5",sec:"s51",k:"k5-16",imp:2,page:7,stem:"垄断价格还可以表示为（　）。",options:["生产价格+垄断利润","成本价格+垄断利润","价值+垄断利润","平均利润+垄断利润"],ans:0,exp:"垄断价格=生产价格+垄断利润（因为生产价格=成本价格+平均利润）。"});
choice.push({id:"c5-17",ch:"ch5",sec:"s51",k:"k5-17",imp:3,page:7,stem:"关于垄断价格与价值规律的关系，正确的说法是（　）。",options:["垄断价格没有否定价值规律，是其在垄断阶段作用的具体表现","垄断价格否定了价值规律","垄断价格与价值规律无关","垄断价格使价值规律失效"],ans:0,exp:"垄断价格并没有否定价值规律，而是价值规律在垄断阶段作用的具体表现。"});/* ---------- 第五章 19-32 ---------- */
choice.push({id:"c5-19",ch:"ch5",sec:"s51",k:"k5-19",imp:3,page:8,stem:"国家垄断资本主义是（　）。",options:["国家政权和私人垄断资本融合在一起的垄断资本主义","国家所有制的资本主义","私人垄断的简单相加","社会资本主义"],ans:0,exp:"国家垄断资本主义是国家政权与私人垄断资本融合的垄断资本主义；不是简单相加或单纯国有制。"});
choice.push({id:"c5-20",ch:"ch5",sec:"s51",k:"k5-20",imp:3,page:8,stem:"国家垄断资本主义形成的根本原因是（　）。",options:["社会生产力的发展","经济危机的深化","缓和社会矛盾的需求","国家的政策选择"],ans:0,exp:"社会生产力的发展是国家垄断资本主义形成的根本原因；经济危机深化、缓和矛盾是其他原因。"});
choice.push({id:"c5-21",ch:"ch5",sec:"s51",k:"k5-21",imp:3,page:8,stem:"国家垄断资本主义的主要形式不包括（　）。",options:["国家完全退出经济生活","国家所有并直接经营的企业","国家与私人共有、合营企业","宏观调节和微观规制"],ans:0,exp:"主要形式有五种（国有直营、公私合营、参与再生产、宏观调节、微观规制），“国家完全退出经济生活”与之相反。"});
choice.push({id:"c5-22",ch:"ch5",sec:"s51",k:"k5-22",imp:3,page:8,stem:"关于国家垄断资本主义，正确的评价是（　）。",options:["没有从根本上消除资本主义的基本矛盾","从根本上消除了资本主义基本矛盾","改变了资本主义私有制的本质","是社会主义性质的经济"],ans:0,exp:"国家垄断资本主义是制度内的经济关系调整，没有从根本上消除基本矛盾，实质是私人垄断资本利用国家机器。"});
choice.push({id:"c5-23",ch:"ch5",sec:"s51",k:"k5-23",imp:2,page:8,stem:"金融垄断资本得以形成和壮大的重要制度条件是（　）。",options:["金融自由化与金融创新","国家干预与管制","产业资本与银行资本分离","资本输出的减少"],ans:0,exp:"金融自由化与金融创新是金融垄断资本形成壮大的重要制度条件；其余与原文相反。"});
choice.push({id:"c5-24",ch:"ch5",sec:"s51",k:"k5-24",imp:2,page:8,stem:"金融垄断资本扩张的后果是（　）。",options:["虚拟经济越来越脱离实体经济","实体经济更加繁荣","制造业人数增加","金融资本萎缩"],ans:0,exp:"金融垄断资本扩张导致虚拟经济脱离实体经济、制造业人数减少、经济泡沫化；B、C、D与原文相反。"});
choice.push({id:"c5-25",ch:"ch5",sec:"s51",k:"k5-25",imp:2,page:8,stem:"垄断资本向世界范围扩展的经济动因不包括（　）。",options:["输出先进技术帮助他国发展","输出过剩资本谋取高额利润","争夺商品销售市场","确保原材料和能源来源"],ans:0,exp:"动因是输出过剩资本、转移非要害技术获取垄断优势、争夺市场、确保原料能源，并非帮助他国发展。"});
choice.push({id:"c5-26",ch:"ch5",sec:"s51",k:"k5-26",imp:3,page:8,stem:"垄断资本向世界范围扩展的基本形式有（　）。",options:["借贷资本输出、生产资本输出、商品资本输出","货币资本输出、银行资本输出、工业资本输出","资本输入、商品输入、劳务输入","国家援助、国际贷款、技术合作"],ans:0,exp:"三种基本形式是借贷资本输出、生产资本输出、商品资本输出；其余为干扰组合。"});
choice.push({id:"c5-27",ch:"ch5",sec:"s51",k:"k5-27",imp:2,page:8,stem:"资本输入对发展中国家的影响是（　）。",options:["既有积极作用，也有不利影响","只有积极作用","只有不利影响","没有任何影响"],ans:0,exp:"资本输入对发展中国家有积极作用（吸收资金、引进技术、增加就业外贸）也有不利影响（经济资源代价、冲击民族工业、债务加重）。"});
choice.push({id:"c5-28",ch:"ch5",sec:"s51",k:"k5-28",imp:2,page:8,stem:"国际垄断组织和国际经济协调机构从根本上说是（　）。",options:["为资产阶级利益、为攫取高额垄断利润服务的","为全人类利益服务的","超阶级的中立组织","发展中国家主导的组织"],ans:0,exp:"国际垄断组织虽然促进全球化发展，但根本上为资产阶级攫取高额垄断利润服务。"});
choice.push({id:"c5-29",ch:"ch5",sec:"s51",k:"k5-29",imp:2,page:9,stem:"下列属于国际性协调组织的是（　）。",options:["国际货币基金组织、世界银行、世界贸易组织","联合国、欧盟、北约","金砖国家组织","二十国集团"],ans:0,exp:"三大国际协调组织是国际货币基金组织、世界银行、世界贸易组织；其余不是原文所列。"});
choice.push({id:"c5-30",ch:"ch5",sec:"s51",k:"k5-30",imp:3,page:9,stem:"经济全球化的表现是（　）。",options:["生产全球化、贸易全球化、金融全球化","政治全球化、文化全球化、军事全球化","资本全球化、技术全球化、人才全球化","市场全球化、生产全球化、区域一体化"],ans:0,exp:"经济全球化表现为生产、贸易、金融三大全球化；政治、军事全球化不属于经济全球化表现。"});
choice.push({id:"c5-31",ch:"ch5",sec:"s51",k:"k5-31",imp:3,page:9,stem:"经济全球化发展的根本原因（根本推动力）是（　）。",options:["科学技术的进步和生产力的发展","跨国公司的发展","各国经济体制的变革","国际经济组织的发展"],ans:0,exp:"科技进步和生产力发展是根本原因；跨国公司是企业组织形式，体制变革与国际组织是体制组织保障。"});
choice.push({id:"c5-32",ch:"ch5",sec:"s51",k:"k5-32",imp:3,page:9,stem:"经济全球化对发展中国家的消极作用不包括（　）。",options:["使发展中国家地位和收益绝对平等","地位和收益不平等、不平衡","加剧资源短缺和环境污染","一定程度上增加经济风险"],ans:0,exp:"消极作用是地位收益不平等、资源环境压力、经济风险增加；“绝对平等”是错误说法。"});
choice.push({id:"c1-41",ch:"ch1",sec:"s11",k:"k1-18",imp:1,page:2,stem:"坚持自信自立强调的是（　）。",options:["把尊重客观规律和激发创新创造活力贯通起来","脱离客观规律地大胆冒险","只要自信不要规律","照搬照抄外国经验"],ans:0,exp:"坚持自信自立强调尊重客观规律与激发创新创造活力相贯通；脱离规律、不要规律、照搬外国均违背其要求。"});
choice.push({id:"c1-42",ch:"ch1",sec:"s13",k:"k1-39",imp:2,page:3,stem:"我们认识事物的根本方法是（　）。",options:["矛盾分析方法","归纳方法","演绎方法","观察方法"],ans:0,exp:"矛盾分析方法是我们认识事物的根本方法；归纳、演绎、观察是具体逻辑或经验方法。"});

return {meta:meta, chapters:chapters, sections:sections, knowledge:knowledge, shortAnswer:shortAnswer, choice:choice};
})();