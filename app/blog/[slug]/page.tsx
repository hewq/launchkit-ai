import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { blogPosts } from "@/data/blog";

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <article className="mx-auto max-w-3xl px-6 py-10">
        <Link
          href="/blog"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          返回博客列表
        </Link>

        <header className="py-14">
          <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">
              {post.category}
            </span>
            <span>{post.date}</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            {post.title}
          </h1>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            {post.description}
          </p>
        </header>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>为什么这个页面重要？</h2>
          <p>
            对于 AI 工具和 SaaS
            产品来说，官网不仅是展示页面，更是用户理解产品价值、
            决定是否试用和是否购买的重要入口。
          </p>

          <h2>一个好的产品官网应该回答什么？</h2>
          <p>
            它应该清楚回答：这个产品给谁用、解决什么问题、为什么值得信任、
            如何开始使用，以及购买或注册需要付出多少成本。
          </p>

          <h2>如何使用这套模板？</h2>
          <p>
            你可以先替换首页文案、价格方案和
            FAQ，再根据自己的产品类型调整功能模块。
            如果你的产品还在早期阶段，不需要一开始就接入复杂后端。
          </p>

          <h2>下一步建议</h2>
          <p>
            先把页面上线，然后通过内容、社群和早期用户反馈验证需求。
            当你发现很多用户反复询问同一类功能时，再考虑把它产品化。
          </p>
        </div>
      </article>
    </main>
  );
}
