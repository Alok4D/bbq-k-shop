import Link from "next/link";
import Image from "next/image";

interface ArticleItem {
  id: string;
  date: string;
  title: string;
  excerpt?: string;
  image: string;
  href: string;
  hideOnMobile?: boolean;
}

const LEFT_ARTICLES: ArticleItem[] = [
  {
    id: "article-1",
    date: "13 Jun 2026",
    title: "Niacinamide Serum কীভাবে ব্যবহার করবেন?",
    image: "/images/articles/article-1.png",
    href: "/blogs/how-to-use-niacinamide-serum",
  },
  {
    id: "article-2",
    date: "13 Jun 2026",
    title: "Glowmeko — Authentic Global Beauty & Skincare Products in...",
    image: "/images/articles/article-2.png",
    href: "/blogs/authentic-global-beauty",
  },
];

const CENTER_ARTICLE: ArticleItem = {
  id: "article-center",
  date: "07 May 2026",
  title: "ব্রণের জন্য সেরা ১০টি কোরিয়ান স্কিনকেয়ার প্রোডাক্ট (বাংলাদেশ গাইড)",
  excerpt:
    "বাংলাদেশে ব্রণের সমস্যায় ভুগছেন এমন অনেকেই এখন Korean skincare-এর দিকে ঝুঁকছেন, কারণ এটি শুধু সাময়িকভাবে ব্রণ কমায় না—ত্বকের barrier repair, oil...",
  image: "/images/articles/article-center.png",
  href: "/blogs/best-korean-skincare-for-acne",
};

const RIGHT_ARTICLES: ArticleItem[] = [
  {
    id: "article-3",
    date: "13 Jun 2026",
    title: "Glowmeko — Authentic Global Beauty & Skincare Products in...",
    image: "/images/articles/article-2.png",
    href: "/blogs/authentic-global-beauty-guide",
  },
  {
    id: "article-4",
    date: "13 Jun 2026",
    title: "Niacinamide Serum কীভাবে ব্যবহার করবেন?",
    image: "/images/articles/article-4.png",
    href: "/blogs/niacinamide-serum-tips",
    hideOnMobile: true,
  },
];

function CompactArticleCard({ article }: { article: ArticleItem }) {
  return (
    <Link
      href={article.href}
      className={`group flex h-[110px] flex-row overflow-hidden rounded-[12px] border border-[#333333]/16 bg-white transition-shadow hover:shadow-md lg:h-auto lg:flex-col lg:rounded-[16px] ${
        article.hideOnMobile ? "hidden lg:flex" : ""
      }`}
    >
      <div className="relative h-full w-[130px] shrink-0 overflow-hidden rounded-l-[8px] bg-[#F2E5EB] lg:h-[159px] lg:w-full lg:rounded-none">
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 1024px) 130px, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-[7px] px-3 py-2 lg:gap-[8px] lg:p-[16px]">
        <span className="text-[14px] font-normal text-[#FF0080] lg:text-[13px] lg:text-[#333333]/65">
          {article.date}
        </span>
        <h3 className="line-clamp-2 text-[16px] font-medium leading-[1.4] text-[#333333] transition-colors group-hover:text-[#FF0080] lg:text-[18px] lg:leading-[1.35]">
          {article.title}
        </h3>
      </div>
    </Link>
  );
}

export default function ArticlesSection() {
  return (
    <section className="w-full bg-white py-6 sm:py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        {/* Header Row */}
        <div className="mb-4 flex items-center justify-between gap-4 sm:mb-[30px]">
          <h2 className="text-[20px] font-medium leading-[1.3] tracking-normal text-[#333333] sm:text-[32px] sm:leading-normal lg:text-[40px]">
            <span>BBQ K Shop </span>
            <span className="text-[#FF0080]">Articles</span>
          </h2>

          <Link
            href="/blogs"
            className="inline-flex shrink-0 items-center justify-center gap-[6px] rounded-[50px] border border-[#FF0080] bg-[#FF0080]/16 px-[16px] py-[8px] text-[14px] font-medium text-[#FF0080] transition-colors hover:bg-[#FF0080]/25 sm:px-[24px] sm:py-[12px] sm:text-[16px]"
          >
            <span>View all</span>
            <span className="inline-flex size-[18px] items-center justify-center sm:size-[24px]">
              <img
                src="/images/best-seller/arrow-right.svg"
                alt=""
                width={14}
                height={17}
                className="-rotate-90"
              />
            </span>
          </Link>
        </div>

        {/* 3-Column Bento Grid on Desktop, Featured First + Horizontal Cards on Mobile */}
        <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-3 lg:gap-[20px]">
          {/* Left Column: 2 Compact Cards */}
          <div className="order-2 flex flex-col gap-[16px] lg:order-none lg:gap-[20px]">
            {LEFT_ARTICLES.map((article) => (
              <CompactArticleCard key={article.id} article={article} />
            ))}
          </div>

          {/* Center Column: Featured Tall Card (First on Mobile) */}
          <Link
            href={CENTER_ARTICLE.href}
            className="group order-1 flex flex-col justify-between overflow-hidden rounded-[16px] border border-[#333333]/16 bg-white p-[13px] transition-shadow hover:shadow-md lg:order-none lg:p-[14px]"
          >
            <div className="relative h-[260px] w-full overflow-hidden rounded-[12px] bg-[#EDC7C1] sm:h-[310px] lg:h-[330px]">
              <Image
                src={CENTER_ARTICLE.image}
                alt={CENTER_ARTICLE.title}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>

            <div className="mt-[14px] flex flex-1 flex-col justify-center gap-[10px] px-[2px] pb-[4px] lg:mt-[16px] lg:px-[4px] lg:pb-[6px]">
              <span className="text-[14px] font-normal text-[#FF0080] lg:text-[13px] lg:text-[#333333]/65">
                {CENTER_ARTICLE.date}
              </span>
              <h3 className="text-[20px] font-medium leading-[1.44] text-[#333333] transition-colors group-hover:text-[#FF0080]">
                {CENTER_ARTICLE.title}
              </h3>
              {CENTER_ARTICLE.excerpt && (
                <p className="line-clamp-3 text-[14px] font-normal leading-[1.44] text-[#333333]/80 lg:text-[13.5px] lg:leading-[1.55] lg:text-[#333333]/75">
                  {CENTER_ARTICLE.excerpt}
                </p>
              )}
            </div>
          </Link>

          {/* Right Column: Compact Cards */}
          <div className="order-3 flex flex-col gap-[16px] lg:order-none lg:gap-[20px]">
            {RIGHT_ARTICLES.map((article) => (
              <CompactArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
