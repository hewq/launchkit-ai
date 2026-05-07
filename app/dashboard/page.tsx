import Link from "next/link";
import {
  BarChart3,
  Bot,
  ExternalLink,
  FileText,
  LayoutDashboard,
  MousePointerClick,
  Settings,
  Sparkles,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "控制台",
  description: "LaunchKit AI Dashboard 空壳页面示例。",
};

const stats = [
  {
    label: "本月访问量",
    value: "12,842",
    change: "+18.2%",
    icon: BarChart3,
  },
  {
    label: "试用用户",
    value: "842",
    change: "+9.6%",
    icon: Users,
  },
  {
    label: "价格页点击",
    value: "1,284",
    change: "+21.4%",
    icon: MousePointerClick,
  },
];

const checklist = [
  "替换品牌 Logo 和产品名称",
  "修改首页 Hero 文案",
  "配置价格方案",
  "添加博客文章",
  "部署到 Vercel",
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-muted/30">
      <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r bg-background p-6 lg:block">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Bot className="h-5 w-5" />
          </div>
          <span className="font-semibold tracking-tight">LaunchKit AI</span>
        </Link>

        <nav className="mt-10 space-y-2">
          <SidebarItem icon={LayoutDashboard} label="控制台" active />
          <SidebarItem icon={FileText} label="页面管理" />
          <SidebarItem icon={Sparkles} label="模板配置" />
          <SidebarItem icon={Settings} label="设置" />
        </nav>
      </aside>

      <section className="lg:pl-64">
        <header className="border-b bg-background">
          <div className="flex h-16 items-center justify-between px-6">
            <div>
              <h1 className="font-semibold tracking-tight">控制台</h1>
              <p className="text-sm text-muted-foreground">
                管理你的产品官网和发布进度。
              </p>
            </div>

            <Button asChild>
              <Link href="/" target="_blank">
                预览官网
                <ExternalLink className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </header>

        <div className="mx-auto max-w-6xl space-y-8 p-6">
          <section className="grid gap-6 md:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="rounded-2xl border bg-background p-6 shadow-sm"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>

                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <div className="mt-2 flex items-end justify-between">
                    <p className="text-3xl font-bold tracking-tight">
                      {stat.value}
                    </p>
                    <span className="text-sm font-medium text-primary">
                      {stat.change}
                    </span>
                  </div>
                </div>
              );
            })}
          </section>

          <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-2xl border bg-background p-6 shadow-sm">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold tracking-tight">
                    官网表现概览
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    这里是静态数据展示，后续可以接入真实分析服务。
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <ProgressItem label="首屏转化率" value="78%" width="w-[78%]" />
                <ProgressItem
                  label="价格页点击率"
                  value="52%"
                  width="w-[52%]"
                />
                <ProgressItem
                  label="注册按钮点击率"
                  value="36%"
                  width="w-[36%]"
                />
                <ProgressItem
                  label="博客入口点击率"
                  value="24%"
                  width="w-[24%]"
                />
              </div>
            </div>

            <div className="rounded-2xl border bg-background p-6 shadow-sm">
              <h2 className="text-lg font-semibold tracking-tight">上线清单</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                按照下面步骤替换内容，就可以快速发布你的产品官网。
              </p>

              <div className="mt-6 space-y-4">
                {checklist.map((item, index) => (
                  <div key={item} className="flex items-center gap-3 text-sm">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
                      {index + 1}
                    </div>
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

function SidebarItem({
  icon: Icon,
  label,
  active,
}: {
  icon: React.ElementType;
  label: string;
  active?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm ${
        active
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:bg-muted"
      }`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </div>
  );
}

function ProgressItem({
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
      <div className="mb-2 flex justify-between text-sm">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium">{value}</span>
      </div>
      <div className="h-2 rounded-full bg-muted">
        <div className={`h-2 rounded-full bg-primary ${width}`} />
      </div>
    </div>
  );
}
