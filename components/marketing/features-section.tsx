import {
  Code2,
  Gauge,
  LayoutTemplate,
  Rocket,
  Search,
  WandSparkles,
} from "lucide-react";

import { features } from "@/data/landing";

const featureIcons = [
  WandSparkles,
  Code2,
  Search,
  Gauge,
  LayoutTemplate,
  Rocket,
];

export function FeaturesSection() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <p className="text-sm font-medium text-primary">功能亮点</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          不只是页面模板，而是一套适合产品发布的前端启动方案。
        </h2>
        <p className="mt-5 text-muted-foreground">
          从首页结构、价格展示、SEO 布局到 Dashboard 空壳，LaunchKit AI
          帮你省掉重复搭建官网的时间。
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = featureIcons[index];

          return (
            <div
              key={feature.title}
              className={`group rounded-2xl border bg-background p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="text-lg font-semibold tracking-tight">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {feature.description}
              </p>

              {index === 0 && (
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  <MiniFeature label="Hero 首屏" />
                  <MiniFeature label="价格模块" />
                  <MiniFeature label="FAQ 模块" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function MiniFeature({ label }: { label: string }) {
  return (
    <div className="rounded-lg border bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
      {label}
    </div>
  );
}
