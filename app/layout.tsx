import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "LaunchKit AI - AI 产品官网模板",
    template: "%s | LaunchKit AI",
  },
  description:
    "一个专为 AI 工具、SaaS 产品和独立开发者设计的 Next.js 官网模板，帮助你快速上线产品官网。",
  keywords: [
    "AI 官网模板",
    "SaaS 官网模板",
    "Next.js 模板",
    "独立开发者",
    "Tailwind CSS",
    "shadcn/ui",
  ],
  authors: [
    {
      name: "LaunchKit AI",
    },
  ],
  creator: "LaunchKit AI",
  openGraph: {
    title: "LaunchKit AI - AI 产品官网模板",
    description:
      "一个专为 AI 工具、SaaS 产品和独立开发者设计的 Next.js 官网模板。",
    url: "https://launchkit-ai-ruby.vercel.app/",
    siteName: "LaunchKit AI",
    locale: "zh_CN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LaunchKit AI - AI 产品官网模板",
    description:
      "一个专为 AI 工具、SaaS 产品和独立开发者设计的 Next.js 官网模板。",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
