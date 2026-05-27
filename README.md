# CodeX - 大学计算机编程技术社团宣传网站

一个具有科技感深色主题的大学编程社团宣传网站，包含丰富的交互动效和模块化代码架构。

## 项目结构

```
programming-club-website/
├── index.html              # 主页面
├── css/
│   ├── variables.css       # 主题变量（深色/浅色模式）
│   ├── base.css            # 基础样式 + 组件样式
│   ├── components.css      # 附加组件样式
│   └── animations.css      # 动画和过渡效果
├── js/
│   ├── app.js              # 入口文件，初始化所有模块
│   ├── data.js             # 数据层（项目、成员、时间轴数据）
│   ├── theme.js            # 主题切换模块
│   ├── navbar.js           # 导航栏模块（滚动高亮、移动菜单）
│   ├── projects.js         # 项目展示模块（筛选、排序、弹窗）
│   ├── members.js          # 成员卡片模块（3D倾斜、翻转）
│   ├── timeline.js         # 时间轴模块（滚动动画、展开/折叠）
│   ├── search.js           # 搜索模块（实时过滤项目/成员）
│   └── scroll-animations.js # 滚动动画 + 粒子效果 + 计数器
└── README.md
```

## 功能特性

### 页面结构
- 顶部导航栏（滚动高亮当前section）
- 首页展示（粒子背景 + 数字滚动动画）
- 社团介绍（卡片式布局 + 入场动画）
- 项目展示（标签筛选 + 排序 + 详情弹窗）
- 成员展示（3D倾斜 + 翻转卡片）
- 活动时间轴（滚动触发动画 + 展开/折叠）
- 联系我们
- 页脚

### 核心交互
1. **动态项目展示** - JSON数据加载，支持按标签(AI/Web/Game/Data)筛选，支持按最新/热度排序，点击弹出详情
2. **成员3D卡片** - 鼠标hover产生3D倾斜效果，点击翻转显示技能/贡献信息
3. **时间轴动画** - 滚动触发逐个动画，支持展开/折叠历史活动
4. **滚动驱动动画** - 各section入场动画，导航栏自动高亮当前区域
5. **主题切换** - 深色/浅色模式，localStorage持久化
6. **全局搜索** - 实时搜索项目和成员，点击结果自动定位并高亮

### 技术特点
- ES6 Module 模块化架构
- CSS Variables 主题系统
- Intersection Observer 驱动滚动动画
- 响应式设计（移动端适配）
- 纯前端实现，无需后端

## 启动方式

由于使用了 ES6 Module，需要通过本地服务器访问：

```bash
# 方式1：Python
cd programming-club-website
python -m http.server 8080

# 方式2：Node.js (需要先安装 http-server)
npx http-server -p 8080

# 方式3：VS Code Live Server 插件
# 右键 index.html -> Open with Live Server
```

然后访问 `http://localhost:8080`

## 浏览器兼容

支持所有现代浏览器（Chrome 61+, Firefox 60+, Safari 11+, Edge 16+）。
