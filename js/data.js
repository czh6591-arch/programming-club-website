/* ============================================
   DATA MODULE — 项目 / 成员 / 时间轴数据
   ============================================ */
var AppData = (function () {
  var projects = [
    {
      id: 1,
      title: "NeuraChat — AI 智能对话平台",
      desc: "基于大语言模型的多轮对话系统，支持上下文理解、知识库检索和多模态交互，已在校园内服务超过 2000 名师生。",
      tags: ["AI"],
      cover: "linear-gradient(135deg, #6366f1, #8b5cf6)",
      icon: "🤖",
      date: "2025-12",
      stars: 342,
      tech: ["Python", "FastAPI", "React", "LangChain", "Vector DB"],
      members: ["张明", "李薇", "王浩"],
      status: "已上线",
      link: "#"
    },
    {
      id: 2,
      title: "CloudBoard — 在线协作白板",
      desc: "实时多人协作白板应用，支持画笔、文本、图形绘制，WebSocket 实现毫秒级同步，已用于社团内部技术讨论。",
      tags: ["Web"],
      cover: "linear-gradient(135deg, #06b6d4, #3b82f6)",
      icon: "🖌️",
      date: "2025-10",
      stars: 218,
      tech: ["TypeScript", "Next.js", "WebSocket", "Canvas API", "Redis"],
      members: ["赵雪", "孙磊"],
      status: "已上线",
      link: "#"
    },
    {
      id: 3,
      title: "PixelQuest — 像素冒险游戏",
      desc: "2D 像素风 Roguelike 冒险游戏，随机关卡生成、丰富的技能系统和 Boss 战斗机制，已发布到 itch.io。",
      tags: ["Game"],
      cover: "linear-gradient(135deg, #f43f5e, #ec4899)",
      icon: "🎮",
      date: "2025-09",
      stars: 186,
      tech: ["Unity", "C#", "Aseprite", "Shader Graph"],
      members: ["陈宇", "黄晓", "刘洋"],
      status: "已发布",
      link: "#"
    },
    {
      id: 4,
      title: "DataLens — 数据可视化平台",
      desc: "交互式数据分析与可视化平台，支持 CSV/JSON/SQL 数据源接入，提供 20+ 图表类型和自动化报告生成。",
      tags: ["Data"],
      cover: "linear-gradient(135deg, #eab308, #f97316)",
      icon: "📊",
      date: "2025-08",
      stars: 156,
      tech: ["Python", "Streamlit", "Plotly", "Pandas", "PostgreSQL"],
      members: ["周芳", "吴强"],
      status: "已上线",
      link: "#"
    },
    {
      id: 5,
      title: "GreenGuard — 校园碳足迹追踪",
      desc: "基于 IoT 传感器数据的校园碳排放监测与预测系统，结合机器学习模型提供减排建议，获校级创新创业大赛一等奖。",
      tags: ["AI", "Data"],
      cover: "linear-gradient(135deg, #10b981, #06b6d4)",
      icon: "🌿",
      date: "2025-06",
      stars: 278,
      tech: ["Python", "TensorFlow", "Vue.js", "MQTT", "InfluxDB"],
      members: ["张明", "周芳", "赵雪"],
      status: "已上线",
      link: "#"
    },
    {
      id: 6,
      title: "DevHub — 社团管理系统",
      desc: "面向编程社团的综合管理平台，包含成员管理、项目看板、活动报名、积分系统和学习路径推荐等功能模块。",
      tags: ["Web"],
      cover: "linear-gradient(135deg, #8b5cf6, #6366f1)",
      icon: "⚡",
      date: "2025-11",
      stars: 124,
      tech: ["Node.js", "Express", "React", "MongoDB", "JWT"],
      members: ["孙磊", "李薇", "黄晓"],
      status: "开发中",
      link: "#"
    },
    {
      id: 7,
      title: "MindForge — AI 思维导图",
      desc: "利用 AI 自动生成和扩展思维导图，支持语音输入、团队协作编辑和一键导出，帮助高效整理知识体系。",
      tags: ["AI", "Web"],
      cover: "linear-gradient(135deg, #a855f7, #ec4899)",
      icon: "🧠",
      date: "2026-01",
      stars: 410,
      tech: ["TypeScript", "React", "D3.js", "OpenAI API", "Supabase"],
      members: ["张明", "赵雪", "陈宇"],
      status: "已上线",
      link: "#"
    },
    {
      id: 8,
      title: "BattleArena — 在线真人对战平台",
      desc: "多人在线实时对战游戏平台，支持自定义角色、排位匹配系统，采用状态同步架构实现流畅的网络对战体验。",
      tags: ["Game", "Web"],
      cover: "linear-gradient(135deg, #f43f5e, #f97316)",
      icon: "⚔️",
      date: "2025-07",
      stars: 197,
      tech: ["Go", "WebSocket", "Phaser.js", "Redis", "Docker"],
      members: ["刘洋", "吴强", "孙磊"],
      status: "公测中",
      link: "#"
    },
    {
      id: 9,
      title: "StockSense — 量化分析工具",
      desc: "面向教学的量化交易策略回测平台，内置多种经典策略模板、实时行情接入和可视化绩效分析面板。",
      tags: ["Data", "AI"],
      cover: "linear-gradient(135deg, #06b6d4, #10b981)",
      icon: "📈",
      date: "2025-05",
      stars: 165,
      tech: ["Python", "NumPy", "Backtrader", "Flask", "Echarts"],
      members: ["周芳", "王浩"],
      status: "已上线",
      link: "#"
    }
  ];

  var members = [
    {
      id: 1, name: "张明", role: "社长 · AI 方向负责人", avatar: "ZM",
      color: "linear-gradient(135deg, #6366f1, #8b5cf6)",
      bio: "大三计算机科学专业，热衷于大语言模型应用开发",
      skills: ["Python", "PyTorch", "LangChain", "React", "FastAPI"],
      contributions: ["主导 NeuraChat 项目架构设计", "组织 10+ 场 AI 技术分享", "带队获 ACM 区域赛银奖"]
    },
    {
      id: 2, name: "李薇", role: "副社长 · 运营负责人", avatar: "LW",
      color: "linear-gradient(135deg, #ec4899, #a855f7)",
      bio: "大三软件工程专业，擅长全栈开发与项目管理",
      skills: ["JavaScript", "Vue.js", "Node.js", "Figma", "项目管理"],
      contributions: ["DevHub 系统前端开发", "策划社团招新与品牌宣传", "维护社团公众号与文档库"]
    },
    {
      id: 3, name: "赵雪", role: "技术部长 · Web 方向负责人", avatar: "ZX",
      color: "linear-gradient(135deg, #06b6d4, #3b82f6)",
      bio: "大二计算机专业，全栈开发爱好者，开源贡献者",
      skills: ["TypeScript", "Next.js", "Tailwind", "PostgreSQL", "Docker"],
      contributions: ["CloudBoard 项目核心开发", "建立社团 CI/CD 流水线", "编写新成员入门教程"]
    },
    {
      id: 4, name: "陈宇", role: "游戏开发组长", avatar: "CY",
      color: "linear-gradient(135deg, #f43f5e, #ec4899)",
      bio: "大三数字媒体专业，独立游戏开发者",
      skills: ["Unity", "C#", "Shader", "Blender", "像素美术"],
      contributions: ["PixelQuest 游戏策划与开发", "组织 Game Jam 活动", "游戏引擎技术分享"]
    },
    {
      id: 5, name: "周芳", role: "数据科学组长", avatar: "ZF",
      color: "linear-gradient(135deg, #eab308, #f97316)",
      bio: "大三统计学专业，数据分析与可视化方向",
      skills: ["Python", "R", "SQL", "Tableau", "机器学习"],
      contributions: ["DataLens 平台核心开发", "数据分析培训课程讲师", "带队获数学建模省一等奖"]
    },
    {
      id: 6, name: "孙磊", role: "后端架构师", avatar: "SL",
      color: "linear-gradient(135deg, #10b981, #06b6d4)",
      bio: "大四计算机专业，擅长高并发系统设计",
      skills: ["Go", "Rust", "gRPC", "Kubernetes", "分布式系统"],
      contributions: ["社团服务器基础设施运维", "BattleArena 后端架构", "后端技术选型指导"]
    },
    {
      id: 7, name: "王浩", role: "算法竞赛教练", avatar: "WH",
      color: "linear-gradient(135deg, #8b5cf6, #6366f1)",
      bio: "大三计算机专业，ACM 金牌选手",
      skills: ["C++", "算法设计", "数据结构", "动态规划", "图论"],
      contributions: ["ACM 集训队日常训练组织", "编写算法题解与教程", "指导新生参加省赛"]
    },
    {
      id: 8, name: "黄晓", role: "UI/UX 设计师", avatar: "HX",
      color: "linear-gradient(135deg, #a855f7, #f43f5e)",
      bio: "大二设计学专业，专注于用户体验与交互设计",
      skills: ["Figma", "Adobe XD", "CSS", "Motion Design", "用户研究"],
      contributions: ["社团项目 UI 设计统一规范", "PixelQuest 游戏美术指导", "设计社团 Logo 与海报"]
    }
  ];

  var timelineEvents = [
    { date: "2026-03", title: "春季技术开放日", desc: "面向全校展示社团项目成果，举办 Workshop 体验活动，吸引超 300 名同学参观。", type: "event", isHistory: false },
    { date: "2026-01", title: "MindForge 项目正式上线", desc: "AI 思维导图工具发布，一周内注册用户突破 500，获校园创新应用评选金奖。", type: "milestone", isHistory: false },
    { date: "2025-12", title: "年度总结暨表彰大会", desc: "评选年度最佳项目、最佳贡献成员，回顾一年成果并发布新年技术路线图。", type: "event", isHistory: false },
    { date: "2025-11", title: "Hackathon 48h 极客马拉松", desc: "社团主办的 48 小时全校黑客松，20 支队伍参赛，涌现 12 个创意原型项目。", type: "competition", isHistory: false },
    { date: "2025-09", title: "秋季招新大会", desc: "新学年招募新成员 40+，覆盖 AI、Web、Game、Data 四大方向，组建新一届核心团队。", type: "event", isHistory: false },
    { date: "2025-06", title: "GreenGuard 获校级一等奖", desc: "碳足迹追踪项目在校级创新创业大赛中斩获一等奖，受邀参加省级决赛。", type: "award", isHistory: true },
    { date: "2025-05", title: "ACM 区域赛银奖", desc: "社团竞赛队在 ACM-ICPC 亚洲区域赛中获银奖，创社团历史最好成绩。", type: "award", isHistory: true },
    { date: "2025-03", title: "首届技术开放日", desc: "社团首次对外举办技术展示活动，展出 8 个项目，获院系领导高度评价。", type: "event", isHistory: true },
    { date: "2024-09", title: "社团品牌升级为 CodeX", desc: "社团正式更名为 CodeX，启用全新 Logo 和视觉体系，确立四大技术方向布局。", type: "milestone", isHistory: true },
    { date: "2024-03", title: "第一个开源项目发布", desc: "社团首个开源项目 DevHelper CLI 工具发布到 GitHub，获得 50+ Star。", type: "milestone", isHistory: true },
    { date: "2023-09", title: "社团成立", desc: "由 12 名计算机专业学生发起成立编程技术社团，确立「用代码创造价值」的宗旨。", type: "milestone", isHistory: true }
  ];

  return {
    projects: projects,
    members: members,
    timelineEvents: timelineEvents
  };
})();
