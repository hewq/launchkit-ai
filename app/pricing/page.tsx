import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { PricingSection } from "@/components/marketing/pricing-section";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "价格方案",
  description: "查看 LaunchKit AI 的模板授权和早鸟价格方案。",
};

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          ← 返回首页
        </Link>

        <Button asChild>
          <Link href="/login">登录</Link>
        </Button>
      </div>

      <section className="mx-auto max-w-3xl px-6 pt-12 text-center">
        <div className="mb-4 inline-flex rounded-full border px-4 py-1 text-sm text-muted-foreground">
          早鸟价格示例
        </div>

        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          选择适合你的模板授权方案
        </h1>

        <p className="mt-5 text-muted-foreground">
          从个人项目到客户交付，LaunchKit AI 提供不同授权方案，
          让你根据自己的使用场景选择合适版本。
        </p>
      </section>

      <PricingSection />

      <div className="mx-auto max-w-3xl px-6 pb-24 text-center text-sm text-muted-foreground">
        购买按钮目前是占位状态。正式销售时可以接入 Lemon Squeezy、Gumroad、
        小报童、淘宝虚拟商品或你自己的支付页面。
      </div>
    </main>
  );
}
