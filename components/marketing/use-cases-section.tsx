import {
  Bot,
  Braces,
  FileText,
  MessageCircle,
  Rocket,
  Zap,
} from "lucide-react";

import { useCases } from "@/data/landing";

const useCaseIcons = [FileText, MessageCircle, Braces, Rocket, Zap, Bot];

export function UseCasesSection() {
  return (
    <section id="use-cases" className="bg-muted/30 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 max-w-2xl">
          <p className="text-sm font-medium text-primary">适用场景</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            适合正在发布 AI 工具和 SaaS 产品的开发者。
          </h2>
          <p className="mt-5 text-muted-foreground">
            无论你是在做一个 AI 写作产品、开发者工具，还是一个小型订阅制 SaaS，
            都可以基于这套模板快速搭建官网。
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {useCases.map((item, index) => {
            const Icon = useCaseIcons[index];

            return (
              <div
                key={item.title}
                className="group rounded-2xl border bg-background p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="text-lg font-semibold tracking-tight">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>

                <div className="mt-6 text-sm font-medium text-primary">
                  查看适配方式 →
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
