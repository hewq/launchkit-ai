import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";

import { siteConfig } from "@/data/landing";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_hsl(var(--primary)/0.18),_transparent_35%),linear-gradient(to_bottom,_hsl(var(--background)),_hsl(var(--muted)/0.35))]" />

      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/70 px-4 py-2 text-sm text-muted-foreground shadow-sm backdrop-blur">
            <Sparkles className="h-4 w-4 text-primary" />
            专为 AI 工具、SaaS 产品和独立开发者设计
          </div>

          <h1 className="max-w-4xl text-4xl font-bold tracking-tight md:text-6xl">
            {siteConfig.tagline}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            {siteConfig.description}
            内置高质量营销页面、价格模块、登录注册页和 Dashboard
            空壳，让你不用从零开始搭建产品官网。
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <a href="/pricing">
                查看价格
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>

            <Button size="lg" variant="outline" asChild>
              <a href="#features">查看功能</a>
            </Button>
          </div>

          <div className="mt-8 flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              Next.js + Tailwind
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              SEO 友好页面
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              支持 Vercel 部署
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-primary/10 blur-3xl" />

          <div className="rounded-2xl border bg-background/80 p-3 shadow-2xl backdrop-blur">
            <div className="rounded-xl border bg-muted/40 p-4">
              <div className="mb-4 flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-400" />
                <div className="h-3 w-3 rounded-full bg-yellow-400" />
                <div className="h-3 w-3 rounded-full bg-green-400" />
              </div>

              <div className="rounded-xl bg-background p-5 shadow-sm">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">发布控制台</p>
                    <p className="text-xs text-muted-foreground">
                      产品官网概览
                    </p>
                  </div>
                  <div className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">
                    已上线
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <PreviewStat label="访问量" value="12.8k" />
                  <PreviewStat label="试用用户" value="842" />
                  <PreviewStat label="收入" value="¥46k" />
                </div>

                <div className="mt-6 space-y-3">
                  <PreviewBar label="首屏转化" value="78%" width="w-[78%]" />
                  <PreviewBar label="价格页点击" value="52%" width="w-[52%]" />
                  <PreviewBar label="CTA 互动" value="66%" width="w-[66%]" />
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-background p-4 shadow-sm">
                  <p className="text-sm font-medium">上线清单</p>
                  <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                    <li>✓ 营销首页</li>
                    <li>✓ 价格页面</li>
                    <li>✓ 博客结构</li>
                    <li>✓ Dashboard 空壳</li>
                  </ul>
                </div>

                <div className="rounded-xl bg-background p-4 shadow-sm">
                  <p className="text-sm font-medium">模板技术栈</p>
                  <ul className="mt-3 space-y-2 text-xs text-muted-foreground">
                    <li>Next.js</li>
                    <li>TypeScript</li>
                    <li>Tailwind CSS</li>
                    <li>shadcn/ui</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PreviewStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-background p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 text-lg font-semibold">{value}</p>
    </div>
  );
}

function PreviewBar({
  label,
  value,
  width,
}: {
  label: string;
  value: string;
  width: string;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span>{value}</span>
      </div>
      <div className="h-2 rounded-full bg-muted">
        <div className={`h-2 rounded-full bg-primary ${width}`} />
      </div>
    </div>
  );
}
