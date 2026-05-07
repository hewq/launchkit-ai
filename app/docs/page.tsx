import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Code2,
  Rocket,
  Settings,
  Terminal,
} from "lucide-react";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "使用文档",
  description: "LaunchKit AI 的安装、配置和部署文档。",
};

const docSections = [
  {
    title: "快速开始",
    description: "克隆项目、安装依赖并在本地启动开发环境。",
    icon: Rocket,
    items: ["安装依赖", "启动开发服务器", "查看首页效果"],
  },
  {
    title: "项目结构",
    description: "了解页面、组件、数据和样式文件的组织方式。",
    icon: BookOpen,
    items: ["app 路由结构", "marketing 组件", "data 内容配置"],
  },
  {
    title: "自定义配置",
    description: "修改品牌名称、导航链接、价格方案、FAQ 和页面文案。",
    icon: Settings,
    items: ["修改站点信息", "调整价格方案", "替换 FAQ 内容"],
  },
  {
    title: "部署上线",
    description: "将模板部署到 Vercel 或其他支持 Next.js 的平台。",
    icon: Terminal,
    items: ["连接 Git 仓库", "配置构建命令", "绑定自定义域名"],
  },
];

export default function DocsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          返回首页
        </Link>

        <section className="py-16">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-primary">使用文档</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
              从安装到上线，快速掌握 LaunchKit AI。
            </h1>
            <p className="mt-5 text-muted-foreground">
              这里展示模板内置的文档页面结构。正式销售时，你可以把它扩展成完整的安装指南、
              组件说明、部署教程和授权说明。
            </p>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          {docSections.map((section) => {
            const Icon = section.icon;

            return (
              <div
                key={section.title}
                className="rounded-2xl border bg-background p-6 shadow-sm"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>

                <h2 className="text-xl font-semibold tracking-tight">
                  {section.title}
                </h2>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {section.description}
                </p>

                <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Code2 className="h-4 w-4 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </section>

        <section className="mt-10 rounded-2xl border bg-muted/40 p-6">
          <h2 className="text-lg font-semibold tracking-tight">本地运行示例</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            用户购买模板后，最常见的第一步就是在本地启动项目。
          </p>

          <pre className="mt-5 overflow-x-auto rounded-xl bg-background p-4 text-sm">
            <code>{`npm install
npm run dev`}</code>
          </pre>
        </section>
      </div>
    </main>
  );
}
