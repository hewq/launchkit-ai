export const siteConfig = {
  name: "LaunchKit AI",
  description:
    "一个专为 AI 工具、SaaS 产品和独立开发者设计的 Next.js 官网模板。",
  tagline: "用几个小时上线你的 AI 产品官网，而不是花几周从零搭建。",
};

export const navItems = [
  { label: "功能亮点", href: "/#features" },
  { label: "适用场景", href: "/#use-cases" },
  { label: "价格方案", href: "/pricing" },
  { label: "使用文档", href: "/docs" },
  { label: "常见问题", href: "/#faq" },
];

export const features = [
  {
    title: "专为 AI 产品设计",
    description:
      "内置适合 AI 工具、SaaS 产品、API 服务和效率工具的页面结构与内容模块。",
  },
  {
    title: "现代前端技术栈",
    description:
      "基于 Next.js、TypeScript、Tailwind CSS 和 shadcn/ui 构建，代码结构清晰，方便二次开发。",
  },
  {
    title: "SEO 友好结构",
    description:
      "内置 metadata、博客结构、语义化布局和适合搜索引擎收录的营销页面模块。",
  },
  {
    title: "面向转化设计",
    description:
      "包含首屏、价格、客户评价、FAQ、使用场景和行动按钮，帮助用户更快理解并购买你的产品。",
  },
  {
    title: "容易定制修改",
    description:
      "你可以快速修改文案、颜色、模块顺序和页面布局，不需要在复杂代码里反复寻找入口。",
  },
  {
    title: "快速部署上线",
    description:
      "适配 Vercel 等现代部署平台，适合独立开发者快速上线、测试想法和发布产品。",
  },
];

export const useCases = [
  {
    title: "AI 写作工具",
    description: "适合展示内容生成、文章改写、营销文案、SEO 写作等 AI 产品。",
  },
  {
    title: "智能客服 / 聊天机器人",
    description: "适合展示机器人能力、接入渠道、企业案例和自动化客服价值。",
  },
  {
    title: "开发者工具",
    description: "适合 API 服务、代码生成、调试工具、自动化脚本和技术型 SaaS。",
  },
  {
    title: "Micro-SaaS 产品",
    description: "适合独立开发者发布小而美的订阅制工具，快速验证市场需求。",
  },
  {
    title: "效率工具",
    description: "适合任务管理、知识库、会议总结、团队协作和个人生产力产品。",
  },
  {
    title: "API 服务",
    description: "适合展示接口能力、调用方式、价格方案、文档入口和开发者案例。",
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: "¥99",
    description: "适合想快速上线一个产品官网的独立开发者。",
    badge: "入门版",
    features: [
      "营销首页",
      "价格页面",
      "适用场景区块",
      "FAQ 区块",
      "基础 SEO 配置",
      "个人项目可用",
    ],
    cta: "购买 Starter",
  },
  {
    name: "Pro",
    price: "¥299",
    description: "适合想要完整发布体验的开发者和小团队。",
    badge: "推荐",
    features: [
      "包含 Starter 全部内容",
      "登录 / 注册页面",
      "Dashboard 空壳",
      "博客列表和详情页",
      "文档 / 更新日志页面",
      "深色模式结构",
      "后续小版本更新",
    ],
    cta: "购买 Pro",
    highlighted: true,
  },
  {
    name: "Team",
    price: "¥699",
    description: "适合工作室、小团队或需要用于客户项目的场景。",
    badge: "商业授权",
    features: [
      "包含 Pro 全部内容",
      "商业项目授权",
      "客户项目可用",
      "团队内部使用",
      "优先获取更新",
      "一次购买长期使用",
    ],
    cta: "购买 Team",
  },
];

export const faqs = [
  {
    question: "这是一个完整的 SaaS 系统吗？",
    answer:
      "不是。LaunchKit AI 主要聚焦在产品官网、营销页面、UI 结构和启动页面，适合你快速上线一个看起来专业的产品网站。它不是包含后端、数据库、支付和完整业务逻辑的 SaaS Boilerplate。",
  },
  {
    question: "模板包含真实登录、支付和数据库吗？",
    answer:
      "第一个版本会包含静态登录页、注册页和 Dashboard 空壳，用来帮助你快速搭建产品外观和页面结构。真实登录、支付、数据库、权限系统等功能可以根据你的项目需求后续接入。",
  },
  {
    question: "我可以用于商业项目吗？",
    answer:
      "可以。个人项目和自己的产品可以使用 Starter 或 Pro。如果你想用于客户项目、工作室交付或团队内部多个项目，建议选择 Team 授权。",
  },
  {
    question: "我可以修改源码和设计风格吗？",
    answer:
      "可以。模板基于 Next.js、TypeScript、Tailwind CSS 和组件化结构构建，你可以自由修改文案、颜色、排版、模块顺序和页面样式。",
  },
  {
    question: "购买后如何交付？",
    answer:
      "购买后会提供源码仓库访问方式、安装说明、部署说明和基础使用文档。你可以按照文档在本地运行，也可以部署到 Vercel 等平台。",
  },
  {
    question: "后续版本会更新吗？",
    answer:
      "会。早期版本会根据购买用户的反馈持续补充页面、组件和文档。Pro 和 Team 用户可以获得后续小版本更新。",
  },
  {
    question: "不会部署怎么办？",
    answer:
      "模板会提供基础部署文档。如果你希望有人帮你完成部署、品牌替换和页面调整，后续可以购买额外的定制服务。",
  },
  {
    question: "这个模板适合哪些人？",
    answer:
      "它适合正在做 AI 工具、Micro-SaaS、开发者工具、API 服务、效率工具或小型订阅制产品的独立开发者和小团队。",
  },
];
