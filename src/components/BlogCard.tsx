import { tv, type VariantProps } from "tailwind-variants";
import Link from "next/link";
import { BaseFrame } from "@/components/ui/BaseFrame";
import { BaseImage } from "@/components/ui/BaseImage";
import type { Blog } from "@/types/blog";

// [1] スタイル定義
const styleVariants = tv({
  slots: {
    base: "flex overflow-hidden",
    image: "bg-secondary shrink-0",
    body: "flex flex-col flex-1 min-w-0 gap-1 p-4",
  },

  variants: {
    direction: {
      vertical: {
        base: "flex-col",
        image: "w-full",
      },
      horizontal: {
        base: "flex-row",
        image: "w-2/5",
      },
    },
  },

  defaultVariants: {
    direction: "vertical",
  },
});

// [2] 型定義
type BlogCardProps = VariantProps<typeof styleVariants> & {
  blog: Blog;
};

// [3] コンポーネント
export function BlogCard({ blog, direction }: BlogCardProps) {
  const styles = styleVariants({ direction });

  return (
    <Link href={`/blogs/${blog.id}`} className="block">
      <BaseFrame className={styles.base()}>

        {/* 画像領域 */}
        <div className={styles.image()}>
          <BaseImage
            src={blog.image?.url ?? "/images/no-image.png"}
            alt={blog.title}
            shape="video"
          />
        </div>

{/* テキスト領域 */}
<div className={styles.body()}>

  {/* カテゴリ */}
  <small className="text-accent font-bold">
    {blog.category?.name}
  </small>

  {/* タイトル */}
  <h3 className="line-clamp-2">
    {blog.title}
  </h3>

  {/* 説明文 */}
  <p className="text-sm text-text-soft line-clamp-2">
    {blog.description}
  </p>

  {/* タグ */}
  <div className="flex flex-wrap gap-1">
    {blog.tags?.map((tag) => (
      <span
        key={tag.id}
        className="bg-secondary text-text-soft text-xs rounded px-2 py-1"
      >
        #{tag.name}
      </span>
    ))}
  </div>

  {/* 投稿日 */}
  <small className="">
    {blog.publishedAt?.slice(0, 10)}
  </small>

</div>

      </BaseFrame>
    </Link>
  );
}