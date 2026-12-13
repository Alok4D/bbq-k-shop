import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import TopHeader from "../(landing)/_components/TopHeader";
import MainHeader from "../(landing)/_components/MainHeader";
import CategoryNavbar from "../(landing)/_components/CategoryHeader";
import Footer from "../(landing)/_components/Footer";
import { BLOG_POSTS } from "./_components/blogsData";

export const metadata: Metadata = {
  title: "Blogs & Beauty Guides | BBQ K Shop",
  description:
    "Read Korean skincare, hair care, and ingredient guides curated for Bangladeshi skin at BBQ K Shop.",
};

export default function BlogsIndexPage() {
  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />

      <main className="w-full bg-white py-8 sm:py-12">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="mb-8 flex flex-col gap-2">
            <h1 className="text-[26px] font-medium text-[#333333] sm:text-[36px]">
              BBQ K Shop <span className="text-[#FF0080]">Articles</span>
            </h1>
            <p className="text-[14px] font-normal text-[#6B616B] sm:text-[16px]">
              Skincare, hair care, and ingredient guides tailored for
              Bangladesh.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blogs/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-[16px] border border-[#333333]/16 bg-white p-[14px] transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-[#F2E5EB]">
                  <Image
                    src={post.heroImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-4 flex flex-1 flex-col gap-2 px-1 pb-2">
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="font-medium text-[#FF0080]">
                      {post.category}
                    </span>
                    <span className="text-[#6B616B]">{post.date}</span>
                  </div>
                  <h2 className="line-clamp-2 text-[18px] font-medium leading-[1.4] text-[#333333] transition-colors group-hover:text-[#FF0080]">
                    {post.title}
                  </h2>
                  <p className="line-clamp-2 text-[14px] font-normal leading-[1.5] text-[#333333]/75">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
