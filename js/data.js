// ========================================
// Data Module - All project, member, and timeline data
// ========================================

export const projectsData = [
    {
        id: 1,
        title: 'SmartCampus AI 助手',
        description: '基于大语言模型的校园智能助手，支持课程查询、图书馆预约、校园导航等功能，集成RAG技术接入校园知识库。',
        fullDescription: 'SmartCampus AI 助手是我们社团的旗舰项目，旨在为全校师生提供一个智能化的校园服务入口。项目基于大语言模型技术，结合RAG（检索增强生成）架构，将学校的课程信息、图书馆资源、校园地图等数据接入AI系统，实现精准的校园问答服务。',
        tags: ['ai'],
        icon: '🤖',
        date: '2026-03',
        timestamp: 1741996800000,
        likes: 256,
        status: 'active',
        tech: ['Python', 'LangChain', 'React', 'FastAPI', 'ChromaDB'],
        features: ['课程智能推荐', '图书馆座位预约', '校园AR导航', '学术论文检索', '多轮对话支持']
    },
    {
        id: 2,
        title: 'CodeArena 在线评测平台',
        description: '面向高校的程序设计在线评测系统，支持多语言提交、实时排名、比赛管理，采用容器化判题保障安全。',
        fullDescription: 'CodeArena 是一个完全由社团成员自主研发的在线评测（OJ）平台，专为高校程序设计竞赛和日常训练设计。系统支持C/C++、Java、Python等多种编程语言，采用Docker容器化判题确保安全隔离，实现了实时排名、比赛管理、题目难度分级等核心功能。',
        tags: ['web'],
        icon: '🏆',
        date: '2026-01',
        timestamp: 1736553600000,
        likes: 342,
        status: 'active',
        tech: ['Vue 3', 'Go', 'Docker', 'PostgreSQL', 'Redis', 'WebSocket'],
        features: ['多语言支持', 'Docker安全判题', '实时排行榜', '比赛模式', '题目难度分级', '代码查重']
    },
    {
        id: 3,
        title: 'PixelQuest 像素冒险游戏',
        description: '使用Unity开发的2D像素风格Roguelike冒险游戏，支持双人合作模式，包含程序化地图生成系统。',
        fullDescription: 'PixelQuest 是一款2D像素风格的Roguelike冒险游戏，采用Unity引擎开发。游戏特色包括程序化地图生成、丰富的道具系统、多种敌人AI行为模式，以及双人本地合作模式。项目从策划到美术全部由社团成员独立完成。',
        tags: ['game'],
        icon: '🎮',
        date: '2025-11',
        timestamp: 1731283200000,
        likes: 189,
        status: 'completed',
        tech: ['Unity', 'C#', 'Aseprite', 'FMOD'],
        features: ['程序化地图生成', '双人合作模式', '多种角色技能', 'Boss战系统', '成就系统']
    },
    {
        id: 4,
        title: 'DataViz 数据可视化大屏',
        description: '校园数据可视化平台，实时展示校园网络流量、图书馆使用率、食堂人流等数据，支持自定义仪表盘。',
        fullDescription: 'DataViz 是一个面向校园管理的数据可视化平台，通过对接学校各类信息系统的数据接口，实时展示校园运行状态。支持自定义仪表盘布局，提供多种图表类型，可拖拽配置，帮助管理者直观了解校园运营情况。',
        tags: ['data', 'web'],
        icon: '📊',
        date: '2025-09',
        timestamp: 1726272000000,
        likes: 178,
        status: 'completed',
        tech: ['React', 'D3.js', 'ECharts', 'Node.js', 'MongoDB'],
        features: ['实时数据更新', '自定义仪表盘', '多图表类型', '数据导出', '响应式布局']
    },
    {
        id: 5,
        title: 'MedScan 医学图像分析',
        description: '基于深度学习的医学影像辅助分析系统，支持X光和CT图像的病灶检测，准确率达到92%以上。',
        fullDescription: 'MedScan 是社团与医学院合作的交叉学科项目，利用深度学习技术对医学影像进行辅助分析。系统基于改进的U-Net和ResNet架构，能够自动检测X光和CT图像中的可疑病灶区域，标注病灶位置并提供初步诊断建议，经测试准确率达到92%以上。',
        tags: ['ai', 'data'],
        icon: '🏥',
        date: '2025-06',
        timestamp: 1718323200000,
        likes: 298,
        status: 'completed',
        tech: ['Python', 'PyTorch', 'OpenCV', 'Flask', 'DICOM'],
        features: ['病灶自动检测', '多模态影像支持', '热力图可视化', '诊断报告生成', '批量处理']
    },
    {
        id: 6,
        title: 'CampusBuddy 微信小程序',
        description: '校园生活服务小程序，整合课表查询、成绩查看、空教室查询、二手交易等实用功能。',
        fullDescription: 'CampusBuddy 是一款专为在校大学生设计的微信小程序，整合了学生日常所需的各项校园服务。通过对接学校教务系统，实现课表导入、成绩查询、空教室实时查询等功能，同时提供二手交易、失物招领等社区服务。',
        tags: ['web'],
        icon: '📱',
        date: '2025-04',
        timestamp: 1712793600000,
        likes: 421,
        status: 'active',
        tech: ['微信小程序', 'Taro', 'Node.js', 'MySQL'],
        features: ['课表导入', '成绩查询', '空教室查询', '二手交易市场', '失物招领', '校园资讯']
    },
    {
        id: 7,
        title: 'NeuralStyle 风格迁移工具',
        description: '基于神经网络的艺术风格迁移Web应用，用户上传照片即可生成各种艺术风格的图片。',
        fullDescription: 'NeuralStyle 是一个基于卷积神经网络的艺术风格迁移应用。用户只需上传一张照片，选择喜欢的艺术风格（如梵高星空、毕加索立体主义等），系统即可在数秒内生成对应的艺术风格图片。项目采用改进的实时风格迁移算法，支持移动端访问。',
        tags: ['ai', 'web'],
        icon: '🎨',
        date: '2026-04',
        timestamp: 1744502400000,
        likes: 167,
        status: 'active',
        tech: ['Python', 'TensorFlow', 'React', 'Flask', 'ONNX'],
        features: ['多种艺术风格', '实时预览', '高清输出', '批量处理', '自定义风格训练']
    },
    {
        id: 8,
        title: 'DungeonEscape 3D地牢逃脱',
        description: '基于Three.js的WebGL 3D地牢逃脱游戏，支持迷宫随机生成、怪物AI、道具系统。',
        fullDescription: 'DungeonEscape 是一款完全基于Web技术的3D地牢逃脱游戏，使用Three.js实现渲染。游戏特色包括随机生成的3D迷宫、具有寻路AI的怪物、丰富的道具和谜题系统。纯前端实现，无需安装，打开浏览器即可游玩。',
        tags: ['game', 'web'],
        icon: '🏰',
        date: '2026-05',
        timestamp: 1747353600000,
        likes: 134,
        status: 'active',
        tech: ['Three.js', 'JavaScript', 'WebGL', 'Blender'],
        features: ['随机3D迷宫', '怪物寻路AI', '道具系统', '谜题机关', '第一人称视角']
    }
];

export const membersData = [
    {
        id: 1,
        name: '张明远',
        role: '社长 / 全栈开发',
        avatar: '张',
        bio: '热爱开源，专注于Web全栈开发和系统架构设计，曾获ACM区域赛银牌。',
        skills: ['React', 'Node.js', 'Go', 'Docker', 'PostgreSQL'],
        contributions: ['主导CodeArena平台开发', '社团官网架构设计', '组织3次技术分享会']
    },
    {
        id: 2,
        name: '李思涵',
        role: '副社长 / AI研究员',
        avatar: '李',
        bio: '人工智能方向研究生，专注NLP和大模型应用，有多篇论文发表。',
        skills: ['Python', 'PyTorch', 'LangChain', 'Transformers', 'CUDA'],
        contributions: ['SmartCampus AI核心算法', '发表EI论文2篇', '带领AI学习小组']
    },
    {
        id: 3,
        name: '王浩宇',
        role: '技术部长 / 游戏开发',
        avatar: '王',
        bio: 'Unity和Unreal双修的游戏开发爱好者，独立游戏作品曾获GameJam最佳创意奖。',
        skills: ['Unity', 'C#', 'C++', 'Unreal', 'Blender'],
        contributions: ['PixelQuest主程序开发', 'DungeonEscape技术负责人', '组织GameJam活动']
    },
    {
        id: 4,
        name: '陈雨萱',
        role: '设计部长 / 前端开发',
        avatar: '陈',
        bio: '热衷于UI/UX设计与前端开发的交叉领域，追求代码与美学的完美结合。',
        skills: ['Figma', 'Vue', 'CSS', 'Three.js', 'Motion'],
        contributions: ['社团视觉VI设计', 'DataViz前端开发', 'CampusBuddy UI设计']
    },
    {
        id: 5,
        name: '刘子轩',
        role: '数据组长 / 数据工程师',
        avatar: '刘',
        bio: '数据科学与大数据技术专业，擅长数据挖掘与可视化，Kaggle竞赛爱好者。',
        skills: ['Python', 'SQL', 'Spark', 'Tableau', 'D3.js'],
        contributions: ['DataViz数据管道搭建', 'MedScan数据预处理', 'Kaggle竞赛铜牌']
    },
    {
        id: 6,
        name: '赵天宇',
        role: '竞赛队长 / 算法工程师',
        avatar: '赵',
        bio: '算法竞赛老手，Codeforces Master，致力于社团竞赛培训和算法教学。',
        skills: ['C++', '算法', '数据结构', '数学建模', 'Java'],
        contributions: ['ACM区域赛银牌', '蓝桥杯全国一等奖', '培训新成员50+人']
    },
    {
        id: 7,
        name: '孙晓婷',
        role: '运营部长 / 产品策划',
        avatar: '孙',
        bio: '负责社团活动运营和项目策划，擅长将技术转化为有温度的产品体验。',
        skills: ['产品设计', '项目管理', 'Python', '数据分析', '文案策划'],
        contributions: ['策划50+社团活动', 'CampusBuddy产品经理', '校企合作对接']
    },
    {
        id: 8,
        name: '周子豪',
        role: '后端开发 / DevOps',
        avatar: '周',
        bio: '基础设施狂人，负责社团所有项目的部署运维，对K8s和CI/CD有深入研究。',
        skills: ['Linux', 'Kubernetes', 'CI/CD', 'Nginx', 'Shell'],
        contributions: ['CodeArena运维部署', '社团云服务器管理', '自动化流水线搭建']
    }
];

export const timelineData = [
    {
        id: 1,
        date: '2026年5月',
        title: '🎮 校园GameJam 48小时开发挑战',
        description: '为期48小时的游戏开发马拉松，20支队伍参赛，诞生多款创意游戏作品。',
        detail: '本次GameJam以"时间"为主题，吸引了来自计算机、数字媒体等多个专业的80余名同学参与。最终《时光回溯》获得最佳游戏奖，《影子追逐者》获得最佳创意奖。'
    },
    {
        id: 2,
        date: '2026年4月',
        title: '🎨 NeuralStyle 风格迁移工具上线',
        description: '社团AI组最新作品上线，支持10+种艺术风格实时迁移。',
        detail: '该项目历时3个月开发，收集了超过5000张艺术作品用于风格特征提取，优化后的模型在手机端也能在3秒内完成风格迁移。'
    },
    {
        id: 3,
        date: '2026年3月',
        title: '🤖 SmartCampus AI助手发布',
        description: '社团旗舰AI项目正式发布，覆盖校园生活多个场景。',
        detail: 'SmartCampus AI助手整合了学校教务系统、图书馆系统等多个数据源，上线首周即有500+用户使用，日均问答量超过1000次。'
    },
    {
        id: 4,
        date: '2026年1月',
        title: '🏆 CodeArena v2.0 重大更新',
        description: '在线评测平台完成架构重构，支持并发判题，性能提升300%。',
        detail: 'v2.0版本采用Go语言重写了判题核心，引入任务队列和容器池技术，将平均判题时间从8秒降低到2秒，同时支持500人同时在线比赛。'
    },
    {
        id: 5,
        date: '2025年12月',
        title: '🎄 年度技术分享大会',
        description: '社团年度技术盛会，涵盖AI、Web3、云原生等前沿话题。',
        detail: '大会设置了3个分会场，共18位分享者带来精彩演讲，覆盖200+参会者。会后视频在B站获得5万+播放量。'
    },
    {
        id: 6,
        date: '2025年11月',
        title: '🎮 PixelQuest 正式发布',
        description: '社团游戏组首款完整游戏作品上架itch.io平台。',
        detail: 'PixelQuest历时4个月开发，包含5个关卡、20+种敌人、50+种道具。上架首月下载量突破2000次，获得玩家好评率92%。'
    },
    {
        id: 7,
        date: '2025年9月',
        title: '🎉 新学期招新',
        description: '秋季招新吸引300+新生报名，创历史新高。',
        detail: '通过线上宣传+线下体验的方式，本次招新共收到327份报名表。新增设的AI方向和数据方向最受欢迎，分别有120人和80人选择。'
    },
    {
        id: 8,
        date: '2025年6月',
        title: '🏥 MedScan 项目启动',
        description: '与医学院合作启动医学图像分析项目，开启交叉学科探索。',
        detail: '该项目是社团首次跨学院合作项目，集合了AI组和数据组的核心成员，医学院提供标注数据集和专业指导。'
    },
    {
        id: 9,
        date: '2025年4月',
        title: '📱 CampusBuddy 用户破万',
        description: '校园服务小程序注册用户突破10000人，成为校内最受欢迎的小程序之一。',
        detail: 'CampusBuddy自上线以来持续迭代，新增了二手交易、失物招领等功能，日活跃用户稳定在2000+，成为校园生活必备工具。'
    },
    {
        id: 10,
        date: '2025年3月',
        title: '🏅 ACM区域赛再创佳绩',
        description: '社团竞赛队在全国程序设计竞赛区域赛中获得2金3银的优异成绩。',
        detail: '由赵天宇带领的5支参赛队伍，在5个赛站中斩获2金3银。其中张明远、李思涵组合以赛区第3名的成绩晋级全国决赛。'
    }
];
