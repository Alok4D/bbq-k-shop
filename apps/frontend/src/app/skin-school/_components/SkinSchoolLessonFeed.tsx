"use client";

import Link from "next/link";
import type {
  LanguageCode,
  SkinSchoolChapter,
} from "./skinSchoolData";

interface SkinSchoolLessonFeedProps {
  chapters: SkinSchoolChapter[];
  language: LanguageCode;
  activeChapterId: string;
  activeLessonId: string;
  onBackToContents: () => void;
}

export default function SkinSchoolLessonFeed({
  chapters,
  language,
  activeChapterId,
  activeLessonId,
  onBackToContents,
}: SkinSchoolLessonFeedProps) {
  const isBn = language === "bn";

  // Show active chapter first (or all chapters cleanly ordered starting from active / 01)
  const activeChapter =
    chapters.find((c) => c.id === activeChapterId) ?? chapters[0]!;
  const orderedChapters = [
    activeChapter,
    ...chapters.filter((c) => c.id !== activeChapter.id).slice(0, 1),
  ];

  return (
    <div id="skin-school-chapters" className="flex min-w-0 flex-1 flex-col gap-[36px]">
      {orderedChapters.map((chapter) => (
        <section
          key={chapter.id}
          id={chapter.id}
          className="flex flex-col gap-[24px]"
        >
          {/* Chapter Header Banner */}
          <div className="relative overflow-hidden rounded-[12px] bg-[#FFF9FB] p-[20px]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-[20px] top-[2px] select-none text-[58px] font-bold leading-none text-[#FBE3EE]"
            >
              {chapter.number}
            </span>

            <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="flex max-w-[572px] flex-col gap-[6px]">
                <div className="flex items-center gap-[6px]">
                  <span className="h-[15px] w-[2px] rounded-r-[20px] bg-[#FF0080]" />
                  <span className="text-[18px] font-medium leading-[1.3] text-[#FF0080]">
                    Chapter {chapter.number}
                  </span>
                </div>

                <h3 className="text-[22px] font-medium leading-[1.3] text-[#333333] sm:text-[24px]">
                  {isBn ? chapter.titleBn : chapter.title}
                </h3>

                <p className="text-[14px] font-normal text-[#736B73]">
                  {isBn ? chapter.descriptionBn : chapter.description}
                </p>
              </div>

              <span className="inline-flex w-fit shrink-0 items-center justify-center rounded-[15px] border border-[#FF0080] bg-white px-[28px] py-[6px] text-[14px] font-medium text-[#FF0080]">
                {chapter.lessonCount} lessons
              </span>
            </div>
          </div>

          {/* Lessons inside Chapter */}
          <div className="flex flex-col gap-[24px]">
            {chapter.lessons.map((lesson) => {
              const isSelected = lesson.id === activeLessonId;
              const rememberItems = isBn ? lesson.rememberBn : lesson.remember;

              return (
                <article
                  key={lesson.id}
                  id={lesson.id}
                  className={`rounded-[16px] border bg-white p-[20px] shadow-[0_5px_8px_rgba(217,51,115,0.08)] transition-colors sm:p-[24px] ${
                    isSelected ? "border-[#FF0080]/50" : "border-[#F1E2EA]"
                  }`}
                >
                  <div className="flex flex-col gap-[16px] border-b border-dashed border-[#333333]/20 pb-[20px]">
                    {/* Top Lesson Meta + Title */}
                    <div className="relative flex flex-col gap-[10px]">
                      <div className="flex items-start justify-between gap-4">
                        <span className="inline-flex items-center justify-center rounded-[42px] bg-[#FDEEF3] px-[16px] py-[7px] text-[13px] font-normal text-[#FF0080] sm:text-[14px]">
                          LESSON {lesson.number}
                        </span>
                        <span className="select-none text-[26px] font-bold leading-none text-[#FBE3EE]">
                          {lesson.number}
                        </span>
                      </div>

                      <h4 className="text-[18px] font-medium leading-[1.36] text-[#333333] sm:text-[20px]">
                        {isBn ? lesson.titleBn : lesson.title}
                      </h4>

                      <p className="text-[14px] font-normal leading-[1.6] text-[#333333]/80">
                        <span className="font-medium text-[#333333]">
                          {isBn ? lesson.leadBn : lesson.lead}{" "}
                        </span>
                        <span>{isBn ? lesson.bodyBn : lesson.body}</span>
                      </p>
                    </div>

                    {/* Remember Box */}
                    <div className="rounded-[12px] bg-[#FFF9FB] p-[16px]">
                      <p className="text-[14px] font-semibold text-[#FF0080]">
                        {isBn ? "মনে রাখুন" : "Remember"}
                      </p>
                      <ul className="mt-[8px] flex flex-col gap-[10px]">
                        {rememberItems.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-[10px] text-[14px] font-normal leading-[1.4] text-[#524A52]"
                          >
                            <img
                              src="/images/skin-school/dot-pink.svg"
                              alt=""
                              width={5}
                              height={5}
                              className="mt-[7px] size-[5px] shrink-0"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* GOOD TO KNOW Callout */}
                    <div className="rounded-[12px] border border-[#FF0080]/60 bg-[#FDF1F4] p-[16px]">
                      <div className="flex flex-col gap-[8px]">
                        <div className="flex items-center gap-[6px]">
                          <img
                            src="/images/skin-school/danger-circle.svg"
                            alt=""
                            width={18}
                            height={18}
                            className="size-[18px] shrink-0"
                          />
                          <span className="text-[14px] font-medium text-[#FF0080]">
                            {isBn ? "জেনে রাখা ভালো" : "GOOD TO KNOW"}
                          </span>
                        </div>
                        <p className="text-[14px] font-normal leading-[1.45] text-[#524A52]">
                          {isBn ? lesson.goodToKnowBn : lesson.goodToKnow}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Links */}
                  <div className="mt-[12px] flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={lesson.exploreHref}
                      className="inline-flex items-center gap-[8px] text-[14px] font-medium text-[#FF0080] hover:underline"
                    >
                      <span>{isBn ? lesson.exploreLabelBn : lesson.exploreLabel}</span>
                      <span className="inline-flex size-[20px] items-center justify-center">
                        <img
                          src="/images/skin-school/arrow-pink.svg"
                          alt=""
                          width={12}
                          height={14}
                          className="h-[14px] w-[11.54px] -rotate-90"
                        />
                      </span>
                    </Link>

                    <button
                      type="button"
                      onClick={onBackToContents}
                      className="text-[14px] font-normal text-[#736B73] transition-colors hover:text-[#FF0080]"
                    >
                      {isBn ? "সূচিপত্রে ফিরুন" : "Back to contents"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
