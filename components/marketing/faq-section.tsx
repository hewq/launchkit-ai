import { faqs } from "@/data/landing";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FAQSection() {
  return (
    <section id="faq" className="bg-muted/30 py-24">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-sm font-medium text-primary">常见问题</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
            购买前，你可能想先了解这些问题。
          </h2>
          <p className="mt-5 text-muted-foreground">
            这里整理了关于功能范围、授权方式、后续更新和部署交付的常见问题。
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`faq-${index}`}
              className="rounded-2xl border bg-background px-6 shadow-sm"
            >
              <AccordionTrigger className="text-left text-base font-semibold hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-6 text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
