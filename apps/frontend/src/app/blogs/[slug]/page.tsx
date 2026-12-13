import Image from "next/image";
import TopHeader from "../../(landing)/_components/TopHeader";
import MainHeader from "../../(landing)/_components/MainHeader";
import CategoryNavbar from "../../(landing)/_components/CategoryHeader";
import Footer from "../../(landing)/_components/Footer";
import { BLOG_POSTS, resolveBlogBySlug } from "../_components/blogsData";
import BlogDetailHeader from "./_components/BlogDetailHeader";
import BlogSummaryCallout from "./_components/BlogSummaryCallout";
import BlogArticleBody from "./_components/BlogArticleBody";
import RelatedPostsSidebar from "./_components/RelatedPostsSidebar";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = resolveBlogBySlug(slug);
  const relatedPosts = [
    ...BLOG_POSTS.filter((p) => p.slug !== post.slug),
    ...BLOG_POSTS,
  ].slice(0, 8);

  return (
    <div className="min-h-screen bg-white">
      <TopHeader />
      <MainHeader />
      <CategoryNavbar />

      <main className="w-full bg-white py-6 sm:py-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="flex flex-col gap-[24px] sm:gap-[32px]">
            {/* Breadcrumb, Title, Author & Share (Figma 226:1371) */}
            <BlogDetailHeader
              category={post.category}
              title={post.title}
              author={post.author}
              authorInitial={post.authorInitial}
              date={post.date}
            />

            {/* Hero Banner Image (Figma 226:1387) */}
            <div className="relative aspect-[1279/569] w-full overflow-hidden rounded-[16px] bg-[#BFBFBF]">
              <Image
                src={post.heroImage}
                alt={post.title}
                fill
                sizes="(max-width: 1440px) 100vw, 1280px"
                className="object-cover"
                priority
              />
            </div>

            {/* Highlight Summary Callout (Figma 226:1389) */}
            <BlogSummaryCallout summary={post.summary} />

            {/* Two-Column Article Body + Related Posts Sidebar (Figma 226:1392 + 226:1738) */}
            <div className="flex flex-col items-start gap-[28px] lg:flex-row lg:gap-[40px]">
              <BlogArticleBody />
              <RelatedPostsSidebar posts={relatedPosts} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
