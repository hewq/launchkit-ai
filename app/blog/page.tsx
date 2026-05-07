import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { blogPosts } from "@/data/blog";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "博客",
  description: "关于产品发布、官网转化和独立开发的文章。",
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          返回首页
        </Link>

        <section className="py-16">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-primary">博客</p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
              关于产品发布、官网转化和独立开发的文章。
            </h1>
            <p className="mt-5 text-muted-foreground">
              这里展示模板内置的博客结构。正式使用时，你可以把它改成产品更新、教程、SEO
              内容或客户案例。
            </p>
          </div>
        </section>

        <section className="grid gap-6">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group rounded-2xl border bg-background p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">
                  {post.category}
                </span>
                <span>{post.date}</span>
              </div>

              <h2 className="text-2xl font-semibold tracking-tight group-hover:text-primary">
                {post.title}
              </h2>

              <p className="mt-3 leading-7 text-muted-foreground">
                {post.description}
              </p>

              <div className="mt-6 inline-flex items-center text-sm font-medium text-primary">
                阅读文章
                <ArrowRight className="ml-2 h-4 w-4" />
              </div>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}
