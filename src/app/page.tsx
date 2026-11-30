import Image from "next/image";
import { BlogCard } from "@/components/BlogCard";
import { getBlogs } from "@/lib/microcms";
import { PageLayout, Main, Sidebar, Hero } from "../components/layout/PageLayout";
import { cacheLife } from "next/cache";
import { BaseImage } from "@/components/ui/BaseImage";

export default async function Home() {

  const list = await getBlogs();

  return (
    <PageLayout>

      <Hero>
        <div className="flex flex-col sm:flex-row">
          <div className="w-full flex flex-col gap-4">
            <p className="text-accent font-mono">$ welcome_to_tech_blog</p>
            <h1>A Tech & Programming Blog for Developers</h1>
            <p className="text-text-soft">プログラミングと技術の学習記録。</p>
          </div>
          <BaseImage
            src="/images/hero.png"
            alt="hero"
            shape="movie"
            loading="eager"
          />
        </div>
        
                  
      </Hero>

      <Main>
        {/* 最新記事 */}
        <div className="flex items-center justify-between border-b border-border pb-1">
          <h2>
            <span className="text-accent">// </span>
            <span>Latest Posts</span>
          </h2>
          <p className="text-text-soft">View All Posts</p>
        </div>
        
        <div className="py-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {list.contents.map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
              direction="vertical"
            />
          ))}
        </div>


      </Main>

      <Sidebar>
        <div className="p-4 bg-surface border border-border">
          サイドバー
        </div>
      </Sidebar>

    </PageLayout>
  );
}
