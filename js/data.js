// 项目数据
export const projects = [
  {
    id: 1,
    name: "NeuroVision",
    tags: ["AI"],
    desc: "基于深度学习的实时图像识别系统，支持 200+ 物体类别检测",
    detail: "NeuroVision 是一个高性能的计算机视觉系统，采用 YOLOv8 架构，在自建数据集上微调训练。支持实时视频流处理，检测延迟低于 30ms。已在校园安防、图书馆智能管理等多个场景中部署应用。",
    stars: 328,
    date: "2026-04",
    cover: "https://picsum.photos/seed/neuro/640/360",
    author: "张明远"
  },
  {
    id: 2,
    name: "PixelCraft",
    tags: ["Game"],
    desc: "2D 像素风沙盒游戏引擎，支持自定义地图和物理模拟",
    detail: "PixelCraft 使用 TypeScript + Canvas 构建，内置地图编辑器、粒子系统、物理引擎和对话系统。支持热重载开发，社区已创建超过 500 个自定义地图。曾在 Global Game Jam 2026 中获得最佳创意奖。",
    stars: 256,
    date: "2026-03",
    cover: "https://picsum.photos/seed/pixel/640/360",
    author: "李思琪"
  },
  {
    id: 3,
    name: "FlowDash",
    tags: ["Web", "Data"],
    desc: "低代码数据可视化仪表盘，拖拽式配置实时数据面板",
    detail: "FlowDash 基于 React + D3.js 构建，支持 30+ 图表类型，可对接多种数据源（REST API、WebSocket、CSV）。拖拽式布局编辑器让非技术人员也能快速搭建数据看板。已在校园运营、实验室数据监控等场景使用。",
    stars: 189,
    date: "2026-02",
    cover: "https://picsum.photos/seed/flow/640/360",
    author: "王子轩"
  },
  {
    id: 4,
    name: "ChatLLM",
    tags: ["AI"],
    desc: "本地化部署的大语言模型对话系统，保护数据隐私",
    detail: "ChatLLM 支持本地部署开源大模型（Qwen、ChatGLM、Llama 等），提供类 ChatGPT 的对话体验。内置知识库 RAG 功能，支持文档上传和检索增强生成。所有数据本地存储，适合对隐私敏感的场景。",
    stars: 412,
    date: "2026-05",
    cover: "https://picsum.photos/seed/chatllm/640/360",
    author: "陈佳怡"
  },
  {
    id: 5,
    name: "EcoTracker",
    tags: ["Web", "Data"],
    desc: "校园碳足迹追踪平台，可视化展示环保数据",
    detail: "EcoTracker 采集校园水电能耗数据，通过可视化图表展示碳排放趋势。支持宿舍楼、教学楼等分区域统计，提供节能建议推送。已在本校 12 栋楼宇部署传感器，日均处理 10 万+ 数据点。",
    stars: 145,
    date: "2026-01",
    cover: "https://picsum.photos/seed/eco/640/360",
    author: "刘雨桐"
  },
  {
    id: 6,
    name: "SpaceDrift",
    tags: ["Game"],
    desc: "3D 太空生存游戏，Unity 开发，支持多人联机",
    detail: "SpaceDrift 是一款 3D 太空生存游戏，玩家在随机生成的星系中探索、采集、建造。使用 Unity + Netcode 实现 4 人联机，程序化星球生成、物理驱动的飞船控制系统。Alpha 测试版已上线 itch.io。",
    stars: 203,
    date: "2026-04",
    cover: "https://picsum.photos/seed/space/640/360",
    author: "赵天宇"
  },
  {
    id: 7,
    name: "DataForge",
    tags: ["Data"],
    desc: "Python 数据清洗工具包，一行代码完成常见预处理",
    detail: "DataForge 提供声明式 API 处理缺失值、异常值、格式转换等常见数据清洗任务。支持 Pandas DataFrame 和 Polars，内置 50+ 预处理流水线模板。 pip install 即用，已在多个 Kaggle 比赛中被采用。",
    stars: 167,
    date: "2025-12",
    cover: "https://picsum.photos/seed/data/640/360",
    author: "孙逸飞"
  },
  {
    id: 8,
    name: "VoiceNote",
    tags: ["AI", "Web"],
    desc: "语音转笔记 Web 应用，支持多语言实时转录和摘要",
    detail: "VoiceNote 使用 Web Speech API + Whisper 模型实现实时语音转文字，AI 自动生成会议纪要、待办事项和思维导图。支持中英日韩四种语言，可导出 Markdown 和 PDF。Chrome 插件版本已上架。",
    stars: 234,
    date: "2026-03",
    cover: "https://picsum.photos/seed/voice/640/360",
    author: "周雅琪"
  }
];

// 成员数据
export const members = [
  {
    id: 1,
    name: "张明远",
    role: "社长",
    avatar: "ZM",
    bio: "AI 方向狂热者，连续三年带领社团拿下国赛金奖",
    skills: ["PyTorch", "CV", "MLOps", "Docker"],
    contribution: "主导 <strong>NeuroVision</strong> 和 <strong>ChatLLM</strong> 项目，社团技术选型核心决策者，组织 20+ 场技术分享"
  },
  {
    id: 2,
    name: "李思琪",
    role: "技术副社长",
    avatar: "LS",
    bio: "全栈开发 & 游戏开发双修，PixelCraft 作者",
    skills: ["TypeScript", "React", "Unity", "Canvas"],
    contribution: "创建 <strong>PixelCraft</strong> 游戏引擎，负责社团技术基础设施和 CI/CD 流水线"
  },
  {
    id: 3,
    name: "陈佳怡",
    role: "AI 部长",
    avatar: "CJ",
    bio: "NLP 研究者，开源社区活跃贡献者",
    skills: ["NLP", "LLM", "RAG", "LangChain"],
    contribution: "搭建 <strong>ChatLLM</strong> 本地化对话系统，负责 AI 组项目管理和技术评审"
  },
  {
    id: 4,
    name: "王子轩",
    role: "Web 部长",
    avatar: "WZ",
    bio: "前端架构师，对 React 生态有深入研究",
    skills: ["React", "Next.js", "D3.js", "Node.js"],
    contribution: "设计 <strong>FlowDash</strong> 数据可视化系统架构，主导前端技术选型和代码规范制定"
  },
  {
    id: 5,
    name: "赵天宇",
    role: "Game 部长",
    avatar: "ZT",
    bio: "独立游戏开发者，热爱程序化生成和物理模拟",
    skills: ["Unity", "C#", "Shader", "Netcode"],
    contribution: "开发 <strong>SpaceDrift</strong> 多人太空游戏，组织社团 Game Jam 活动"
  },
  {
    id: 6,
    name: "刘雨桐",
    role: "Data 部长",
    avatar: "LY",
    bio: "数据科学爱好者，专注于数据可视化与环保科技",
    skills: ["Python", "Pandas", "Plotly", "IoT"],
    contribution: "创建 <strong>EcoTracker</strong> 碳足迹追踪平台，推动社团数据驱动决策文化"
  },
  {
    id: 7,
    name: "孙逸飞",
    role: "核心成员",
    avatar: "SY",
    bio: "Python 工具链爱好者，DataForge 维护者",
    skills: ["Python", "Polars", "scikit-learn", "PyPI"],
    contribution: "开发和维护 <strong>DataForge</strong> 数据清洗工具包， PyPI 下载量突破 5000+"
  },
  {
    id: 8,
    name: "周雅琪",
    role: "核心成员",
    avatar: "ZY",
    bio: "前端 & AI 交叉领域探索者",
    skills: ["Vue.js", "Web Speech", "Whisper", "PWA"],
    contribution: "开发 <strong>VoiceNote</strong> 语音笔记应用，推动社团前端与 AI 跨方向协作"
  }
];

// 活动时间轴数据
export const events = [
  {
    id: 1,
    date: "2026-05",
    title: "AI 黑客松",
    desc: "48 小时 AI 应用开发马拉松，20 支队伍参赛",
    isHistory: false
  },
  {
    id: 2,
    date: "2026-04",
    title: "开源之春",
    desc: "社团开源项目展示日，对外发布 4 个新项目",
    isHistory: false
  },
  {
    id: 3,
    date: "2026-03",
    title: "Global Game Jam",
    desc: "48 小时游戏开发挑战，社团 3 支队伍参赛，获最佳创意奖",
    isHistory: false
  },
  {
    id: 4,
    date: "2026-02",
    title: "春季招新",
    desc: "新学期招新活动，吸纳 30+ 新成员加入社团",
    isHistory: false
  },
  {
    id: 5,
    date: "2025-12",
    title: "年终技术回顾",
    desc: "年度技术分享与总结，发布社团年度报告",
    isHistory: true
  },
  {
    id: 6,
    date: "2025-10",
    title: "全国编程大赛",
    desc: "社团 3 支队伍参赛，斩获 1 金 2 银佳绩",
    isHistory: true
  },
  {
    id: 7,
    date: "2025-09",
    title: "秋季招新",
    desc: "新学年招新，新增 25 名成员",
    isHistory: true
  },
  {
    id: 8,
    date: "2025-06",
    title: "夏令营",
    desc: "为期一周的技术集训营，涵盖 AI / Web / Game 三大方向",
    isHistory: true
  }
];
