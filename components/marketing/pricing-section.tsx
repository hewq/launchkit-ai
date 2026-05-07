import { Check, Sparkles } from "lucide-react";

import { pricingPlans } from "@/data/landing";
import { Button } from "@/components/ui/button";

export function PricingSection() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mx-auto mb-14 max-w-2xl text-center">
        <p className="text-sm font-medium text-primary">价格方案</p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
          先用一个合理价格，卖出你的第一个前端模板。
        </h2>
        <p className="mt-5 text-muted-foreground">
          价格不需要一开始就很高。先用早鸟价验证需求，再根据功能完整度和购买反馈逐步涨价。
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <div
            key={plan.name}
            className={`relative flex rounded-2xl border bg-background p-6 shadow-sm ${
              plan.highlighted
                ? "border-primary shadow-lg ring-1 ring-primary"
                : ""
            }`}
          >
            {plan.highlighted && (
              <div className="absolute -top-4 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-primary px-4 py-1 text-xs font-medium text-primary-foreground shadow-sm">
                <Sparkles className="h-3.5 w-3.5" />
                最推荐
              </div>
            )}

            <div className="flex w-full flex-col">
              <div className="mb-6">
                <div className="mb-3 inline-flex rounded-full border px-3 py-1 text-xs text-muted-foreground">
                  {plan.badge}
                </div>

                <h3 className="text-xl font-semibold tracking-tight">
                  {plan.name}
                </h3>

                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {plan.description}
                </p>

                <div className="mt-6 flex items-end gap-1">
                  <span className="text-4xl font-bold tracking-tight">
                    {plan.price}
                  </span>
                  <span className="pb-1 text-sm text-muted-foreground">
                    / 一次性购买
                  </span>
                </div>
              </div>

              <Button
                className="w-full"
                variant={plan.highlighted ? "default" : "outline"}
              >
                {plan.cta}
              </Button>

              <div className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex gap-3 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              {plan.highlighted && (
                <div className="mt-8 rounded-xl bg-primary/10 p-4 text-sm leading-6 text-primary">
                  推荐大多数独立开发者选择
                  Pro：页面更完整，后面也更容易扩展成真正的产品官网。
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-10 max-w-3xl rounded-2xl border bg-muted/40 p-6 text-center text-sm leading-6 text-muted-foreground">
        这是早鸟定价示例。正式销售前，你可以先用较低价格卖给前 20 位用户，
        收集反馈后再逐步提高价格。
      </div>
    </section>
  );
}
