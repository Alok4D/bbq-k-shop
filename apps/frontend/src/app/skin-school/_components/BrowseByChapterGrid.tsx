"use client";

import type { LanguageCode, SkinSchoolChapter } from "./skinSchoolData";

interface BrowseByChapterGridProps {
  chapters: SkinSchoolChapter[];
  language: LanguageCode;
  activeChapterId: string;
  onSelectChapter: (chapterId: string) => void;
}

export default function BrowseByChapterGrid({
  chapters,
  language,
  activeChapterId,
  onSelectChapter,
}: BrowseByChapterGridProps) {
  const isBn = language === "bn";

  return (
    <section className="flex flex-col gap-[20px]">
      <div className="flex flex-col gap-[6px]">
        <h2 className="text-[22px] font-medium leading-[1.3] text-[#333333] sm:text-[24px]">
          {isBn ? "অধ্যায় অনুযায়ী দেখুন" : "Browse by chapter"}
        </h2>
        <p className="text-[14px] font-normal leading-[1.4] text-[#736B73] sm:text-[16px]">
          {isBn
            ? "ত্বক বোঝা থেকে শুরু করে রুটিন তৈরি পর্যন্ত সাতটি অধ্যায়।"
            : "Seven chapters, from understanding your skin to building a routine."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[20px]">
        {chapters.map((chapter) => {
          const isActive = chapter.id === activeChapterId;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onSelectChapter(chapter.id)}
              className={`group flex items-center justify-between gap-4 rounded-[12px] border bg-white px-[17px] py-[16px] text-left shadow-[0_4px_7px_rgba(217,51,115,0.07)] transition-all hover:-translate-y-0.5 hover:border-[#FF0080] ${
                isActive ? "border-[#FF0080]" : "border-[#F1E2EA]"
              }`}
            >
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-normal text-[#FF0080] sm:text-[14px]">
                  CHAPTER {chapter.number} · {chapter.lessonCount} LESSONS
                </p>
                <p className="mt-[8px] line-clamp-2 text-[15px] font-medium leading-[1.25] text-[#333333] group-hover:text-[#FF0080] sm:text-[16px]">
                  {isBn ? chapter.titleBn : chapter.title}
                </p>
              </div>

              <span className="flex size-[28px] shrink-0 items-center justify-center rounded-full bg-[#FDEEF3] transition-colors group-hover:bg-[#FF0080]/15">
                <img
                  src="/images/skin-school/arrow-pink.svg"
                  alt=""
                  width={12}
                  height={14}
                  className="h-[14px] w-[11.54px] -rotate-90"
                />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
