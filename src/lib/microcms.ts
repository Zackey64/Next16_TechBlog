import { createClient } from "microcms-js-sdk";
import { cacheLife } from "next/cache";


export const client = createClient({
  serviceDomain: process.env.NEXT_PUBLIC_MICROCMS_SERVICE_DOMAIN || "",
  apiKey: process.env.NEXT_PUBLIC_MICROCMS_API_KEY || "",
});

export async function getBlogs() {
  "use cache";
  cacheLife("minutes");

  return client.getList({
    endpoint: "blogs",
  });
}