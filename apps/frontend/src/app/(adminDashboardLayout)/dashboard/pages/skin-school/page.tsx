"use client";

import { useState } from "react";
import Link from "next/link";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { CmsStatsRow, CmsToggle } from "../_components/WebPageUi";

interface ChapterItem {
  id: string;
  title: string;
  lessons: number;
  status: "Published" | "Draft";
}

const INITIAL_CHAPTERS: ChapterItem[] = [
  { id: "c1", title: "Skin concerns 101", lessons: 10, status: "Published" },
  {
    id: "c2",
    title: "Skin types & skin conditions",
    lessons: 10,
    status: "Published",
  },
  {
    id: "c3",
    title: "Skin texture, pigmentation & ageing",
    lessons: 12,
    status: "Published",
  },
  {
    id: "c4",
    title: "Ingredients & skincare science",
    lessons: 12,
    status: "Published",
  },
  {
    id: "c5",
    title: "Everyday skincare problems",
    lessons: 10,
    status: "Published",
  },
  {
    id: "c6",
    title: "Seasonal & lifestyle skin concerns",
    lessons: 10,
    status: "Published",
  },
  {
    id: "c7",
    title: "Korean & Japanese skincare",
    lessons: 10,
    status: "Published",
  },
];

const INITIAL_LESSONS = [
  "What is acne, why does it happen and how can we manage it?",
  "What are pores and why do they become more visible?",
  "What are blackheads and whiteheads? What's the difference?",
  "What is comedonal acne?",
  "What are fungal acne-like breakouts?",
  "What is hormonal acne and where does it appear?",
  "Why do we get pimples on the forehead, cheeks and chin?",
  "What are acne scars vs acne marks?",
  "What are sebaceous filaments? Are they normal?",
  "Why does skin become oily even after washing?",
];

const STARTER_15 = [
  "What is acne, why does it happen and how can we manage it?",
  "What are pores and why do they become more visible?",
  "What are blackheads and whiteheads? What's the difference?",
  "Why does skin become oily even after washing?",
  "Oily skin vs dehydrated skin: what is the difference?",
  "What is a damaged skin barrier?",
  "What is hyperpigmentation?",
  "What are acne scars vs acne marks?",
  "What is skin purging vs a skin breakout?",
  "What is niacinamide and who should use it?",
  "What are ceramides and why does your skin need them?",
  "What happens when you skip moisturizer?",
  "How do you choose a moisturizer for your skin type?",
  "Why is sunscreen important even on cloudy days?",
  "Korean skincare vs Japanese skincare: what is the difference?",
];

export default function AdminSkinSchoolPage() {
  const [eyebrow, setEyebrow] = useState("BBQ K SHOP SKIN SCHOOL");
  const [title, setTitle] = useState("Understand your skin. Learn. Glow.");
  const [description, setDescription] = useState(
    "A free handbook on skin: what acne, pores, pigmentation and dryness really are, what the ingredients on the label do, and how to build a routine that works — in short lessons you can read in a minute.",
  );

  const [chapters, setChapters] = useState<ChapterItem[]>(INITIAL_CHAPTERS);
  const [lessons, setLessons] = useState<string[]>(INITIAL_LESSONS);

  const [ctaTitle, setCtaTitle] = useState("Ready to put it into practice?");
  const [ctaDesc, setCtaDesc] = useState(
    "Take the two-minute skin quiz for a routine matched to your skin, or ask Glow Ai any question while you shop.",
  );
  const [btn1, setBtn1] = useState("Take the skin quiz");
  const [btn2, setBtn2] = useState("Browse products");
  const [disclaimer, setDisclaimer] = useState(
    "BBQ K Shop Skin School is general education, not medical advice. Skin is personal — for painful, persistent or spreading problems, please see a qualified dermatologist.",
  );

  const [showOnWebsite, setShowOnWebsite] = useState(true);
  const [langEn, setLangEn] = useState(true);
  const [langBn, setLangBn] = useState(true);
  const [metaTitle, setMetaTitle] = useState(
    "Skin School — Learn Skincare | BBQ K Shop",
  );
  const [urlSlug, setUrlSlug] = useState("/skin-school");
  const [metaDesc, setMetaDesc] = useState(
    "Learn skincare in short lessons: 7 chapters, 74 lessons on acne, pores, ingredients and routines — in English and Bangla.",
  );
  const [toast, setToast] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const addChapter = () => {
    setChapters((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}`,
        title: `New Chapter ${prev.length + 1}`,
        lessons: 0,
        status: "Draft",
      },
    ]);
    showNotice("New chapter added.");
  };

  const addLesson = () => {
    setLessons((prev) => [
      ...prev,
      `New lesson ${prev.length + 1} — edit title`,
    ]);
    showNotice("New lesson added.");
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[22px] font-semibold leading-normal text-[#292129] sm:text-[24px]">
            Skin School
          </h1>
          <p className="text-[13px] font-normal text-[#6B616B] sm:text-[14px]">
            Manage chapters, lessons and the Skin School page content
          </p>
        </div>

        <button
          type="button"
          onClick={addChapter}
          className="inline-flex h-[40px] cursor-pointer items-center gap-2 self-start rounded-[8px] bg-[#FF0080] px-[18px] text-[13.5px] font-semibold text-white hover:bg-[#E00070] sm:self-auto"
        >
          <Plus className="size-4" />
          Add Chapter
        </button>
      </header>

      <CmsStatsRow
        items={[
          { label: "Total Chapters", value: String(chapters.length) },
          {
            label: "Total Lessons",
            value: String(
              chapters.reduce((sum, ch) => sum + ch.lessons, 0),
            ),
          },
          {
            label: "Languages",
            value: String((langEn ? 1 : 0) + (langBn ? 1 : 0)),
          },
        ]}
      />

      {toast && (
        <div
          role="status"
          className="rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-2.5 text-[13px] font-medium text-[#15803D]"
        >
          {toast}
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-[20px] xl:grid-cols-[minmax(0,764fr)_minmax(300px,340fr)]">
        {/* Left Main Content */}
        <div className="flex flex-col gap-[20px]">
          {/* Hero Section */}
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Hero Section
            </h2>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-medium text-[#292129]">
                Eyebrow
              </span>
              <input
                value={eyebrow}
                onChange={(e) => setEyebrow(e.target.value)}
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-medium text-[#292129]">
                Title
              </span>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-medium text-[#292129]">
                Description
              </span>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full resize-none rounded-[8px] border border-[#E7DEE3] px-3 py-2.5 text-[13px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <img
                src="/images/categories/make-up.jpg"
                alt="Skin School hero"
                width={140}
                height={72}
                className="h-[72px] w-[140px] rounded-[8px] border border-[#E7DEE3] object-cover"
              />
              <button
                type="button"
                onClick={() => showNotice("Hero image picker opened.")}
                className="h-[34px] cursor-pointer rounded-[8px] border border-[#C7B8C1] bg-white px-3.5 text-[12px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
              >
                Change Image
              </button>
              <span className="text-[11.5px] text-[#9E8C99]">
                skin-school-hero.jpg
              </span>
            </div>
          </section>

          {/* Chapters */}
          <section className="flex flex-col gap-[12px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Chapters
            </h2>
            {chapters.map((ch, idx) => (
              <div
                key={ch.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[#F0E7EC] px-3.5 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-[28px] shrink-0 items-center justify-center rounded-[7px] bg-[#FFE6F2] text-[12px] font-semibold text-[#FF0080]">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-semibold text-[#292129]">
                      {ch.title}
                    </p>
                    <p className="text-[11.5px] text-[#9E8C99]">
                      {ch.lessons} lessons
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#ECFDF3] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
                    {ch.status}
                  </span>
                  <button
                    type="button"
                    aria-label={`Edit ${ch.title}`}
                    onClick={() => showNotice(`Editing "${ch.title}"`)}
                    className="flex size-7 cursor-pointer items-center justify-center rounded-md border border-[#E7DEE3] text-[#6B616B] hover:border-[#FF0080] hover:text-[#FF0080]"
                  >
                    <Pencil className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${ch.title}`}
                    onClick={() =>
                      setChapters((prev) =>
                        prev.filter((item) => item.id !== ch.id),
                      )
                    }
                    className="flex size-7 cursor-pointer items-center justify-center rounded-md border border-[#FECACA] text-[#F04438] hover:bg-[#FEF2F2]"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addChapter}
              className="flex h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border border-dashed border-[#F5B8D5] bg-[#FFF5F9] text-[12.5px] font-semibold text-[#FF0080] hover:bg-[#FFEBF3]"
            >
              <Plus className="size-4" />
              Add Chapter
            </button>
          </section>

          {/* Lessons */}
          <section className="flex flex-col gap-[10px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Lessons — Chapter 1: Skin concerns 101
            </h2>
            {lessons.map((lesson, idx) => (
              <div
                key={`${lesson}-${idx}`}
                className="flex items-center justify-between gap-3 rounded-[8px] border border-[#F0E7EC] px-3 py-2 text-[13px]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="w-5 shrink-0 text-[12px] font-semibold text-[#FF0080]">
                    {idx + 1}
                  </span>
                  <span className="truncate text-[#292129]">{lesson}</span>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Edit lesson"
                    onClick={() => showNotice("Editing lesson title.")}
                    className="flex size-7 cursor-pointer items-center justify-center rounded-md border border-[#E7DEE3] text-[#6B616B] hover:text-[#FF0080]"
                  >
                    <Pencil className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Delete lesson"
                    onClick={() =>
                      setLessons((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="flex size-7 cursor-pointer items-center justify-center rounded-md border border-[#FECACA] text-[#F04438]"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={addLesson}
              className="mt-1 flex h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border border-dashed border-[#F5B8D5] bg-[#FFF5F9] text-[12.5px] font-semibold text-[#FF0080] hover:bg-[#FFEBF3]"
            >
              <Plus className="size-4" />
              Add Lesson
            </button>
          </section>

          {/* Start with these 15 */}
          <section className="flex flex-col gap-[10px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <div>
              <h2 className="text-[16px] font-semibold text-[#292129]">
                Start with these 15
              </h2>
              <p className="text-[12px] text-[#9E8C99]">
                The starter lesson list shown on the page, in order
              </p>
            </div>
            <ol className="flex flex-col gap-2 text-[12.5px] text-[#292129]">
              {STARTER_15.map((item, idx) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="w-5 shrink-0 font-semibold text-[#FF0080]">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Bottom CTA */}
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Bottom CTA
            </h2>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-medium text-[#292129]">
                Title
              </span>
              <input
                value={ctaTitle}
                onChange={(e) => setCtaTitle(e.target.value)}
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-medium text-[#292129]">
                Description
              </span>
              <textarea
                rows={2}
                value={ctaDesc}
                onChange={(e) => setCtaDesc(e.target.value)}
                className="w-full resize-none rounded-[8px] border border-[#E7DEE3] px-3 py-2 text-[13px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5">
                <span className="text-[12px] font-medium text-[#292129]">
                  Button 1 Text
                </span>
                <input
                  value={btn1}
                  onChange={(e) => setBtn1(e.target.value)}
                  className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[12px] font-medium text-[#292129]">
                  Button 2 Text
                </span>
                <input
                  value={btn2}
                  onChange={(e) => setBtn2(e.target.value)}
                  className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                />
              </label>
            </div>
          </section>

          {/* Disclaimer */}
          <section className="flex flex-col gap-[10px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Disclaimer
            </h2>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-medium text-[#292129]">
                Disclaimer Text
              </span>
              <textarea
                rows={2}
                value={disclaimer}
                onChange={(e) => setDisclaimer(e.target.value)}
                className="w-full resize-none rounded-[8px] border border-[#E7DEE3] px-3 py-2 text-[13px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
          </section>
        </div>

        {/* Right Sticky Rail */}
        <div className="flex flex-col gap-[18px] xl:sticky xl:top-[28px]">
          <section className="flex flex-col gap-[12px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Status &amp; Visibility
            </h2>
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[#6B616B]">Page Status</span>
              <span className="rounded-full bg-[#ECFDF3] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#15803D]">
                Published
              </span>
            </div>
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[#292129]">Show on Website</span>
              <CmsToggle
                checked={showOnWebsite}
                onChange={setShowOnWebsite}
                label="Show on Website"
              />
            </div>
            <p className="text-[11.5px] text-[#9E8C99]">
              Last updated: 13 Nov 2026
            </p>
            <button
              type="button"
              onClick={() => showNotice("Skin School page changes saved!")}
              className="h-[42px] w-full cursor-pointer rounded-[8px] bg-[#FF0080] text-[13.5px] font-semibold text-white hover:bg-[#E00070]"
            >
              Save Changes
            </button>
            <Link
              href="/skin-school"
              target="_blank"
              className="inline-flex h-[42px] w-full items-center justify-center rounded-[8px] border border-[#C7B8C1] bg-white text-[13.5px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
            >
              Preview Page
            </Link>
          </section>

          <section className="flex flex-col gap-[12px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Languages
            </h2>
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[#292129]">English</span>
              <CmsToggle
                checked={langEn}
                onChange={setLangEn}
                label="Toggle English"
              />
            </div>
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-[#292129]">বাংলা (Bangla)</span>
              <CmsToggle
                checked={langBn}
                onChange={setLangBn}
                label="Toggle Bangla"
              />
            </div>
          </section>

          <section className="flex flex-col gap-[12px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              SEO Settings
            </h2>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-medium text-[#292129]">
                Meta Title
              </span>
              <input
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                className="h-[40px] rounded-[8px] border border-[#E7DEE3] px-3 text-[12.5px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-medium text-[#292129]">
                URL Slug
              </span>
              <input
                value={urlSlug}
                onChange={(e) => setUrlSlug(e.target.value)}
                className="h-[40px] rounded-[8px] border border-[#E7DEE3] px-3 text-[12.5px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-[12px] font-medium text-[#292129]">
                Meta Description
              </span>
              <textarea
                rows={3}
                value={metaDesc}
                onChange={(e) => setMetaDesc(e.target.value)}
                className="w-full resize-none rounded-[8px] border border-[#E7DEE3] px-3 py-2 text-[12.5px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
          </section>
        </div>
      </div>
    </div>
  );
}
