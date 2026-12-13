import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "../../_components/blogsData";

interface RelatedPostsSidebarProps {
  posts: BlogPost[];
}

export default function RelatedPostsSidebar({
  posts,
}: RelatedPostsSidebarProps) {
  return (
    <aside className="w-full rounded-[16px] border border-[#333333]/16 bg-white p-[20px] lg:w-[414px] lg:shrink-0">
      <div className="flex flex-col gap-[16px]">
        {/* Header */}
        <div className="flex flex-col gap-[8px]">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[20px] font-medium text-[#333333]">
              Related Posts
            </h2>
            <Link
              href="/blogs"
              className="text-[16px] font-medium text-[#FF0080] hover:underline"
            >
              See all
            </Link>
          </div>
          <div className="h-px w-full rounded-[20px] bg-[#333333]/16" />
        </div>

        {/* Post List */}
        <div className="flex flex-col gap-[12px]">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blogs/${post.slug}`}
              className="group flex items-start gap-[14px] rounded-[8px] bg-[#333333]/6 p-[12px] transition-colors hover:bg-[#FDEEF3]"
            >
              <div className="relative h-[71px] w-[92px] shrink-0 overflow-hidden rounded-[8px] bg-white">
                <Image
                  src={post.thumbImage}
                  alt={post.title}
                  fill
                  sizes="92px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="line-clamp-2 text-[15px] font-normal leading-[1.5] text-[#333333] transition-colors group-hover:text-[#FF0080]">
                  {post.title}
                </h3>
                <p className="mt-[4px] text-[14px] font-normal text-[#333333]/80">
                  {post.date}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
