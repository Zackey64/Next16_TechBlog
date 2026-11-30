import { client } from "@/lib/microcms";
import { PageLayout, Hero, Main, Sidebar } from "@/components/layout/PageLayout";
import { BlogContent } from "@/components/BlogContent";
import { BaseImage } from "@/components/ui/BaseImage";
import { BaseFrame } from "@/components/ui/BaseFrame";
import { getBlog } from "@/lib/microcms";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const blog = await getBlog(id);

  return (
    <PageLayout>
      <Hero>
        <div className="flex flex-col gap-4">
          <p className="text-accent">
            {blog.category?.name}
          </p>
          <h1>{blog.title}</h1>
          <p className="text-text-soft">
            {blog.description}
          </p>
        </div>
      </Hero>

      <Main>
        <BaseFrame className="overflow-hidden">
          <BaseImage
            src={blog.image?.url ?? "/images/no-image.png"}
            shape="video"
            loading="eager"
          />

          <div className="p-6">
            <BlogContent content={blog.content} />
          </div>
        </BaseFrame>
      </Main>

      <Sidebar>
        <BaseFrame className="p-4">
          <h3>目次</h3>
        </BaseFrame>
      </Sidebar>
    </PageLayout>
  );
}