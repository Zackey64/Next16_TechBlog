import { createClient } from "microcms-js-sdk";
import { cacheLife } from "next/cache";
import type { Blog } from "@/types/blog";

export const client = createClient({
  serviceDomain: process.env.NEXT_PUBLIC_MICROCMS_SERVICE_DOMAIN || "",
  apiKey: process.env.NEXT_PUBLIC_MICROCMS_API_KEY || "",
});

// ブログ一覧取得
export async function getBlogs() {
  "use cache";
  cacheLife("minutes");

  return client.getList<Blog>({
    endpoint: "blogs",
  });
}

// ブログ詳細取得
export async function getBlog(id: string) {
  "use cache";
  cacheLife("minutes");

  return client.getListDetail<Blog>({
    endpoint: "blogs",
    contentId: id,
  });
}