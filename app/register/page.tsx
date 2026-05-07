import Link from "next/link";
import { Bot } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "注册",
  description: "创建 LaunchKit AI 示例账户页面。",
};

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/30 px-6 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 flex items-center justify-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Bot className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold tracking-tight">
            LaunchKit AI
          </span>
        </Link>

        <div className="rounded-2xl border bg-background p-8 shadow-sm">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold tracking-tight">创建账户</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              开始使用 LaunchKit AI，更快搭建你的产品官网。
            </p>
          </div>

          <form className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium">你的名字</label>
              <Input type="text" placeholder="例如：Max" />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">邮箱地址</label>
              <Input type="email" placeholder="you@example.com" />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">密码</label>
              <Input type="password" placeholder="至少 8 位字符" />
            </div>

            <Button className="w-full" type="button">
              创建账户
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            已经有账户？{" "}
            <Link href="/login" className="font-medium text-primary">
              去登录
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          这是静态注册页面示例，适合作为后续接入认证系统的 UI 起点。
        </p>
      </div>
    </main>
  );
}
