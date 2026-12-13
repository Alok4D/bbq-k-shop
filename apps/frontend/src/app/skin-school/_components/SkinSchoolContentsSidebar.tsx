"use client";

import { useState } from "react";
import type {
  LanguageCode,
  SkinSchoolChapter,
} from "./skinSchoolData";

interface SkinSchoolContentsSidebarProps {
  chapters: SkinSchoolChapter[];
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  activeChapterId: string;
  activeLessonId: string;
  onSelectLesson: (chapterId: string, lessonId: string) => void;
}

export default function SkinSchoolContentsSidebar({
  chapters,
  language,
  onLanguageChange,
  activeChapterId,
  activeLessonId,
  onSelectLesson,
}: SkinSchoolContentsSidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedChapterId, setExpandedChapterId] =
    useState<string>(activeChapterId);
  const isBn = language === "bn";

  // Calculate active lesson index out of 74 for progress bar
  let currentLessonOrdinal = 1;
  let runningCount = 0;
  for (const ch of chapters) {
    const idx = ch.lessons.findIndex((l) => l.id === activeLessonId);
    if (idx !== -1) {
      currentLessonOrdinal = runningCount + idx + 1;
      break;
    }
    runningCount += ch.lessonCount;
  }
  const progressPct = Math.min(100, Math.max(4, (currentLessonOrdinal / 74) * 100));

  const query = searchQuery.trim().toLowerCase();

  return (
    <aside
      id="skin-school-contents"
      className="w-full shrink-0 lg:sticky lg:top-6 lg:w-[368px]"
    >
      <div className="flex flex-col gap-[10px]">
        <h2 className="text-[20px] font-medium leading-[1.4] text-[#333333]">
          {isBn ? "সূচিপত্র" : "Contents"}
        </h2>

        <div className="rounded-[16px] border border-[#333333]/20 bg-white px-[20px] py-[16px] shadow-[0_4px_7px_rgba(217,51,115,0.07)] sm:px-[24px]">
          <div className="flex flex-col gap-[16px]">
            {/* Progress & Language & Search Header */}
            <div className="flex flex-col gap-[16px] border-b border-[#333333]/20 pb-[16px]">
              <div className="flex flex-col gap-[8px]">
                <p className="text-[14px] font-medium text-[#333333]">
                  Lesson {String(currentLessonOrdinal).padStart(2, "0")} of 74
                </p>
                <div className="h-[6px] w-full overflow-hidden rounded-[3px] bg-[#F6E5EC]">
                  <div
                    className="h-full rounded-[3px] bg-[#FF0080] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {/* Language Pill */}
              <div className="inline-flex h-[38px] w-[176px] items-center rounded-[19px] border border-[#FF0080] bg-white p-[2px]">
                <button
                  type="button"
                  onClick={() => onLanguageChange("en")}
                  className={`flex h-[32px] flex-1 items-center justify-center rounded-[16px] text-[14px] font-medium transition-colors ${
                    language === "en"
                      ? "bg-[#FF0080] text-white"
                      : "text-[#FF0080]"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => onLanguageChange("bn")}
                  className={`flex h-[32px] flex-1 items-center justify-center rounded-[16px] text-[14px] font-medium transition-colors ${
                    language === "bn"
                      ? "bg-[#FF0080] text-white"
                      : "text-[#FF0080]"
                  }`}
                >
                  বাংলা
                </button>
              </div>

              {/* Search Input */}
              <div className="flex h-[44px] items-center gap-[8px] rounded-[10px] border border-[#333333]/20 bg-white px-[13px] transition-colors focus-within:border-[#FF0080]">
                <img
                  src="/images/skin-school/search.svg"
                  alt=""
                  width={17}
                  height={18}
                  className="h-[17.52px] w-[17.14px] shrink-0"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isBn ? "পাঠ খুঁজুন..." : "Search lessons..."
                  }
                  aria-label="Search lessons"
                  className="w-full bg-transparent text-[14px] font-normal text-[#333333] placeholder:text-[#333333]/80 outline-none"
                />
              </div>

              <p className="text-[14px] font-normal leading-[1.5] text-[#736B73]">
                {isBn
                  ? "সরাসরি যেকোনো পাঠে যান — অধ্যায় ০১ থেকে ধারাবাহিকভাবে সাজানো।"
                  : "Jump straight to any lesson — chapters open in order, starting with Chapter 01."}
              </p>
            </div>

            {/* Chapter Accordions */}
            <div className="flex flex-col gap-[16px]">
              {chapters.map((chapter) => {
                const matchingLessons = query
                  ? chapter.lessons.filter(
                      (l) =>
                        l.title.toLowerCase().includes(query) ||
                        l.titleBn.toLowerCase().includes(query),
                    )
                  : chapter.lessons;

                if (query && matchingLessons.length === 0) return null;

                const isExpanded =
                  Boolean(query) ||
                  expandedChapterId === chapter.id ||
                  activeChapterId === chapter.id;

                return (
                  <div key={chapter.id} className="flex flex-col gap-[14px]">
                    <button
                      type="button"
                      onClick={() => {
                        setExpandedChapterId((prev) =>
                          prev === chapter.id ? "" : chapter.id,
                        );
                        if (chapter.lessons[0]) {
                          onSelectLesson(chapter.id, chapter.lessons[0].id);
                        }
                      }}
                      className="flex w-full items-center justify-between gap-3 text-left"
                    >
                      <div className="flex min-w-0 items-center gap-[12px]">
                        <span className="flex size-[26px] shrink-0 items-center justify-center rounded-[7px] bg-[#FDEEF3] text-[11.5px] font-medium text-[#FF0080]">
                          {chapter.number}
                        </span>
                        <span className="text-[15px] font-medium leading-[1.3] text-[#333333] sm:text-[16px]">
                          {isBn ? chapter.titleBn : chapter.title}
                        </span>
                      </div>

                      <span className="shrink-0 text-[13px] font-normal text-[#736B73] sm:text-[14px]">
                        {chapter.lessonCount} lessons
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="flex flex-col gap-[12px] pl-1">
                        {matchingLessons.map((lesson) => {
                          const isActiveLesson = lesson.id === activeLessonId;
                          return (
                            <button
                              key={lesson.id}
                              type="button"
                              onClick={() =>
                                onSelectLesson(chapter.id, lesson.id)
                              }
                              className="flex items-start gap-[8px] text-left transition-colors hover:text-[#FF0080]"
                            >
                              <div className="mt-[2px] flex w-[25px] shrink-0 items-center gap-[6px]">
                                {isActiveLesson ? (
                                  <span className="h-[17px] w-[3px] shrink-0 rounded-r-[8px] bg-[#FF0080]" />
                                ) : (
                                  <span className="w-[3px] shrink-0" />
                                )}
                                <span className="text-[11px] font-medium text-[#736B73]">
                                  {lesson.number}
                                </span>
                              </div>
                              <span
                                className={`text-[14px] leading-[1.35] ${
                                  isActiveLesson
                                    ? "font-medium text-[#333333]"
                                    : "font-normal text-[#736B73]"
                                }`}
                              >
                                {isBn ? lesson.titleBn : lesson.title}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
