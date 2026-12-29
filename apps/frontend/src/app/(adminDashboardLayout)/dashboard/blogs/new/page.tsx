"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Image as ImageIcon, X } from "lucide-react";
import AdminPageHeader from "../../../_components/AdminPageHeader";
import { CmsToggle } from "../../pages/_components/WebPageUi";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export default function AddNewBlogPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [range, setRange] = useState("Last 30 Days");

  const [title, setTitle] = useState(
    "ড্যামেজড চুলের যত্নে ২০২৬ সালের সেরা কন্ডিশনার ও সম্পূর্ণ গাইড",
  );
  const [slug, setSlug] = useState("damaged-hair-care-guide-2026");
  const [category, setCategory] = useState("Hair Care");
  const [author, setAuthor] = useState("Nusrat Jahan");
  const [excerpt, setExcerpt] = useState(
    "এই ব্লগটি মূলত শুষ্ক ও ড্যামেজড চুলের যত্নে সেরা কন্ডিশনার নির্বাচন এবং সঠিক ব্যবহারের গাইড নিয়ে লেখা হয়েছে। বাংলাদেশের আবহাওয়া, ধুলাবালি, দূষণ ও হিট স্টাইলিংয়ের কারণে চুল সহজেই ক্ষতিগ্রস্ত হয়...",
  );
  const [content, setContent] = useState(
    "কেন Conditioner ব্যবহার করা জরুরি?\n\n১. Deep Moisturizing Conditioner\nএই ধরনের conditioner শুষ্ক চুলে গভীরভাবে আর্দ্রতা যোগ করে\n\n২. Keratin Repair Conditioner\nক্ষতিগ্রস্ত চুল পুনরুদ্ধারে keratin খুবই কার্যকর\n\n৩. Argan Oil Conditioner\nArgan oil হলো \"liquid gold\" for hair care!",
  );

  const [articleImages, setArticleImages] = useState<string[]>([
    "/images/articles/article-2.png",
    "/images/articles/article-1.png",
  ]);
  const [faqs, setFaqs] = useState<FaqItem[]>([
    {
      id: "f1",
      question: "Dry hair-এর জন্য কোন conditioner best?",
      answer: "Deep moisturizing এবং keratin based conditioner সবচেয়ে ভালো",
    },
  ]);

  const [status, setStatus] = useState("Published");
  const [publishDate, setPublishDate] = useState("2026-05-17");
  const [featured, setFeatured] = useState(true);
  const [allowComments, setAllowComments] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string, goBack = false) => {
    setToast(msg);
    setTimeout(() => {
      setToast(null);
      if (goBack) router.push("/dashboard/blogs");
    }, 1100);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Add New Blog"
        subtitle="Create a new blog post"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search blogs..."
        range={range}
        onRangeChange={setRange}
      />

      {toast && (
        <div
          role="status"
          className="rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]"
        >
          {toast}
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-[20px] xl:grid-cols-[minmax(0,764fr)_minmax(300px,340fr)]">
        {/* Left Main Content */}
        <div className="flex flex-col gap-[20px]">
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Blog Information
            </h2>

            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Blog Title <span className="text-[#F04438]">*</span>
              </span>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="h-[46px] rounded-[8px] border border-[#E7DEE3] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Slug
              </span>
              <input
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="h-[44px] rounded-[8px] border border-[#E7DEE3] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
              <label className="flex flex-col gap-[7px]">
                <span className="text-[12.5px] font-medium text-[#292129]">
                  Category
                </span>
                <div className="relative">
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="h-[44px] w-full cursor-pointer appearance-none rounded-[8px] border border-[#E7DEE3] bg-white pl-[14px] pr-9 text-[13.5px] focus:border-[#FF0080] focus:outline-none"
                  >
                    {[
                      "Hair Care",
                      "Skin Care",
                      "Makeup",
                      "Bath & Body",
                      "Mom & Baby",
                      "Health & Wellness",
                    ].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#9E8C99]" />
                </div>
              </label>

              <label className="flex flex-col gap-[7px]">
                <span className="text-[12.5px] font-medium text-[#292129]">
                  Author
                </span>
                <div className="relative">
                  <select
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="h-[44px] w-full cursor-pointer appearance-none rounded-[8px] border border-[#E7DEE3] bg-white pl-[14px] pr-9 text-[13.5px] focus:border-[#FF0080] focus:outline-none"
                  >
                    {[
                      "Nusrat Jahan",
                      "Tanisha Rahman",
                      "Farhana Ahmed",
                      "Sharmin Akter",
                    ].map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#9E8C99]" />
                </div>
              </label>
            </div>

            {/* Cover Image */}
            <div className="flex flex-col gap-[8px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Cover Image
              </span>
              <div className="overflow-hidden rounded-[10px] border border-[#E7DEE3]">
                <img
                  src="/images/articles/article-2.png"
                  alt="Blog cover"
                  className="h-[260px] w-full object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => notify("Cover image picker opened.")}
                  className="inline-flex h-[34px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[#C7B8C1] bg-white px-3.5 text-[12.5px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                >
                  <ImageIcon className="size-3.5" />
                  Change Image
                </button>
                <span className="text-[11.5px] text-[#9E8C99]">
                  Recommended size: 1200 × 630 px
                </span>
              </div>
            </div>

            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Excerpt (Intro)
              </span>
              <textarea
                rows={3}
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                className="w-full resize-none rounded-[8px] border border-[#E7DEE3] px-[14px] py-[12px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Content
              </span>
              <textarea
                rows={8}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full resize-none rounded-[8px] border border-[#E7DEE3] px-[14px] py-[12px] text-[13.5px] leading-relaxed focus:border-[#FF0080] focus:outline-none"
              />
            </label>

            {/* Article Images */}
            <div className="flex flex-col gap-[8px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Article Images
              </span>
              <div className="flex flex-wrap items-center gap-[12px]">
                {articleImages.map((src, idx) => (
                  <div
                    key={`${src}-${idx}`}
                    className="relative h-[86px] w-[116px] overflow-hidden rounded-[10px] border border-[#E7DEE3]"
                  >
                    <img
                      src={src}
                      alt={`Article ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setArticleImages((prev) =>
                          prev.filter((_, i) => i !== idx),
                        )
                      }
                      aria-label="Remove image"
                      className="absolute right-1.5 top-1.5 flex size-[20px] cursor-pointer items-center justify-center rounded-full bg-white text-[#292129] shadow"
                    >
                      <X className="size-3" />
                    </button>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() =>
                    setArticleImages((prev) => [
                      ...prev,
                      "/images/articles/article-center.png",
                    ])
                  }
                  className="flex h-[86px] w-[116px] cursor-pointer flex-col items-center justify-center gap-1 rounded-[10px] border border-dashed border-[#F2B8D3] bg-[#FFF5F9] text-[11.5px] font-medium text-[#9E8C99] hover:border-[#FF0080] hover:text-[#FF0080]"
                >
                  <ImageIcon className="size-4" />
                  Add Image
                </button>
              </div>
              <p className="text-[11.5px] text-[#9E8C99]">
                Images can be placed anywhere inside the article — you can add
                multiple images.
              </p>
            </div>
          </section>

          {/* FAQ Card */}
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
            <div className="flex items-center gap-[10px]">
              <span className="h-[20px] w-[4px] shrink-0 rounded-full bg-[#FF0080]" />
              <h2 className="text-[17px] font-semibold text-[#292129]">FAQ</h2>
            </div>

            {faqs.map((faq, idx) => (
              <div key={faq.id} className="flex flex-col gap-3">
                <label className="flex flex-col gap-1.5">
                  <span className="text-[12.5px] font-medium text-[#292129]">
                    Question {idx + 1}
                  </span>
                  <input
                    value={faq.question}
                    onChange={(e) =>
                      setFaqs((prev) =>
                        prev.map((row) =>
                          row.id === faq.id
                            ? { ...row, question: e.target.value }
                            : row,
                        ),
                      )
                    }
                    className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3 text-[13.5px] focus:border-[#FF0080] focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-[12.5px] font-medium text-[#292129]">
                    Answer {idx + 1}
                  </span>
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) =>
                      setFaqs((prev) =>
                        prev.map((row) =>
                          row.id === faq.id
                            ? { ...row, answer: e.target.value }
                            : row,
                        ),
                      )
                    }
                    className="w-full resize-none rounded-[8px] border border-[#E7DEE3] px-3 py-2.5 text-[13.5px] focus:border-[#FF0080] focus:outline-none"
                  />
                </label>
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                setFaqs((prev) => [
                  ...prev,
                  { id: `f-${Date.now()}`, question: "", answer: "" },
                ])
              }
              className="cursor-pointer self-start text-[12.5px] font-semibold text-[#FF0080] hover:underline"
            >
              + Add Another FAQ
            </button>
          </section>
        </div>

        {/* Right Rail */}
        <div className="flex flex-col gap-[16px] xl:sticky xl:top-[28px]">
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Status &amp; Visibility
            </h2>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-medium text-[#6B616B]">
                Status
              </span>
              <div className="relative">
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="h-[42px] w-full cursor-pointer appearance-none rounded-[8px] border border-[#E7DEE3] bg-white pl-3 pr-9 text-[13.5px] focus:border-[#FF0080] focus:outline-none"
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#9E8C99]" />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-medium text-[#6B616B]">
                Publish Date
              </span>
              <input
                type="date"
                value={publishDate}
                onChange={(e) => setPublishDate(e.target.value)}
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3 text-[13.5px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>

            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[#292129]">Featured Post</span>
              <CmsToggle
                checked={featured}
                onChange={setFeatured}
                label="Featured Post"
              />
            </div>

            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[#292129]">Allow Comments</span>
              <CmsToggle
                checked={allowComments}
                onChange={setAllowComments}
                label="Allow Comments"
              />
            </div>
          </section>

          <button
            type="button"
            onClick={() => notify("Blog post published successfully!", true)}
            className="h-[44px] w-full cursor-pointer rounded-[10px] bg-[#FF0080] text-[14px] font-semibold text-white hover:bg-[#E00070]"
          >
            Publish
          </button>

          <button
            type="button"
            onClick={() => notify("Blog post saved as draft.", true)}
            className="h-[44px] w-full cursor-pointer rounded-[10px] border border-[#C7B8C1] bg-white text-[14px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
          >
            Save as Draft
          </button>
        </div>
      </div>
    </div>
  );
}
