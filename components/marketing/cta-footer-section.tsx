import Link from "next/link";
import { ArrowRight, Bot, ExternalLink, Mail } from "lucide-react";

import { navItems, siteConfig } from "@/data/landing";
import { Button } from "@/components/ui/button";

export function CTAFooterSection() {
  return (
    <>
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,_hsl(var(--primary)/0.16),_transparent_35%)]" />

        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-3xl border bg-background/80 px-6 py-16 text-center shadow-sm backdrop-blur md:px-12">
            <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <Bot className="h-6 w-6" />
            </div>

            <h2 className="mx-auto max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
              准备好更快上线你的 AI 产品官网了吗？
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">
              使用 LaunchKit AI，从一套清晰、现代、可扩展的前端模板开始，
              把更多时间花在产品本身，而不是重复搭建官网页面。
            </p>

            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <a href="#pricing">
                  查看价格方案
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>

              <Button size="lg" variant="outline" asChild>
                <a href="#features">查看功能亮点</a>
              </Button>
            </div>

            <p className="mt-6 text-sm text-muted-foreground">
              早鸟价示例：适合前 20 位种子用户验证需求。
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t bg-muted/30">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
            <div>
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Bot className="h-4 w-4" />
                </div>
                <span className="font-semibold tracking-tight">
                  {siteConfig.name}
                </span>
              </Link>

              <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
                一个专为 AI 工具、SaaS 产品和独立开发者设计的 Next.js 官网模板，
                帮助你更快发布产品、验证想法和展示价值。
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold">页面导航</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="transition hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>
                <a
                  href="mailto:hello@example.com"
                  className="inline-flex items-center gap-2 transition hover:text-foreground"
                >
                  <Mail className="h-4 w-4" />
                  邮件联系
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 transition hover:text-foreground"
                >
                  <ExternalLink className="h-4 w-4" />
                  GitHub 仓库
                </a>
              </li>
              <li>
                <Link href="/docs" className="transition hover:text-foreground">
                  使用文档
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition hover:text-foreground">
                  博客文章
                </Link>
              </li>
              <li>
                <Link
                  href="/changelog"
                  className="transition hover:text-foreground"
                >
                  更新日志
                </Link>
              </li>
            </ul>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t pt-6 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
            <p>© 2026 LaunchKit AI. All rights reserved.</p>

            <div className="flex gap-4">
              <a href="#" className="transition hover:text-foreground">
                隐私政策
              </a>
              <a href="#" className="transition hover:text-foreground">
                服务条款
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
