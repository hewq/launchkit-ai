import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "更新日志",
  description: "查看 LaunchKit AI 的版本更新记录。",
};

const changelog = [
  {
    version: "v0.3.0",
    date: "2026-05-07",
    title: "新增博客、文档和更新日志页面",
    changes: [
      "新增博客列表页和博客详情页",
      "新增使用文档页面",
      "新增版本更新记录页面",
      "优化 Footer 链接结构",
    ],
  },
  {
    version: "v0.2.0",
    date: "2026-05-06",
    title: "完善营销首页核心模块",
    changes: [
      "新增功能亮点区",
      "新增适用场景区",
      "新增价格方案区",
      "新增 FAQ 手风琴组件",
      "新增 CTA 和 Footer 收尾区",
    ],
  },
  {
    version: "v0.1.0",
    date: "2026-05-05",
    title: "完成模板首个 MVP",
    changes: [
      "初始化 Next.js 项目",
      "接入 Tailwind CSS 和 shadcn/ui",
      "完成 Navbar 和 Hero 首屏",
      "完成基础首页结构",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-4xl px-6 py-10">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          返回首页
        </Link>

        <section className="py-16">
          <p className="text-sm font-medium text-primary">更新日志</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
            持续记录模板的每一次改进。
          </h1>
          <p className="mt-5 text-muted-foreground">
            更新日志可以增强用户对产品维护状态的信任。对于模板产品来说，
            它也能帮助买家判断后续是否会持续获得改进。
          </p>
        </section>

        <section className="space-y-6">
          {changelog.map((release) => (
            <div
              key={release.version}
              className="rounded-2xl border bg-background p-6 shadow-sm"
            >
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-primary px-3 py-1 text-sm font-medium text-primary-foreground">
                  {release.version}
                </span>
                <span className="text-sm text-muted-foreground">
                  {release.date}
                </span>
              </div>

              <h2 className="text-xl font-semibold tracking-tight">
                {release.title}
              </h2>

              <ul className="mt-5 space-y-3">
                {release.changes.map((change) => (
                  <li
                    key={change}
                    className="flex gap-3 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {change}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
