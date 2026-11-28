import Image from "next/image";
import { client } from "@/lib/microcms";

export default async function Home() {

  const list = await client.getList({
    endpoint: "blogs"
  });

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        Hello Blog
        {list.contents.map((blog) => (
          <div key={blog.id}>
            <h2>{blog.title}</h2>
            <p>{blog.body}</p>
          </div>
        ))}
      </main>
    </div>
  );
}
