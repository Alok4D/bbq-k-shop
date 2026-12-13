"use client";

import { useState } from "react";
import BrowseByChapterGrid from "./BrowseByChapterGrid";
import SkinSchoolContentsSidebar from "./SkinSchoolContentsSidebar";
import SkinSchoolCtaBanner from "./SkinSchoolCtaBanner";
import SkinSchoolHero from "./SkinSchoolHero";
import SkinSchoolLessonFeed from "./SkinSchoolLessonFeed";
import StartWithThese15 from "./StartWithThese15";
import {
  SKIN_SCHOOL_CHAPTERS,
  type LanguageCode,
} from "./skinSchoolData";

export default function SkinSchoolView() {
  const [language, setLanguage] = useState<LanguageCode>("en");
  const [activeChapterId, setActiveChapterId] = useState("ch-01");
  const [activeLessonId, setActiveLessonId] = useState("ch1-l1");

  const scrollToId = (elementId: string) => {
    if (typeof document === "undefined") return;
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectChapter = (chapterId: string) => {
    setActiveChapterId(chapterId);
    const ch = SKIN_SCHOOL_CHAPTERS.find((c) => c.id === chapterId);
    if (ch?.lessons[0]) {
      setActiveLessonId(ch.lessons[0].id);
    }
    setTimeout(() => scrollToId("skin-school-chapters"), 60);
  };

  const handleSelectLesson = (chapterId: string, lessonId: string) => {
    setActiveChapterId(chapterId);
    setActiveLessonId(lessonId);
    setTimeout(() => scrollToId(lessonId), 80);
  };

  return (
    <section className="w-full bg-white py-6 sm:py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="flex flex-col gap-[36px] sm:gap-[48px]">
          <SkinSchoolHero
            language={language}
            onLanguageChange={setLanguage}
            onStartReading={() => scrollToId("skin-school-chapters")}
          />

          <BrowseByChapterGrid
            chapters={SKIN_SCHOOL_CHAPTERS}
            language={language}
            activeChapterId={activeChapterId}
            onSelectChapter={handleSelectChapter}
          />

          <StartWithThese15
            language={language}
            onSelectLesson={handleSelectLesson}
          />

          {/* Main Reading Area: Sticky Sidebar + Lessons Feed */}
          <div className="flex flex-col items-start gap-[28px] lg:flex-row lg:gap-[32px]">
            <SkinSchoolContentsSidebar
              chapters={SKIN_SCHOOL_CHAPTERS}
              language={language}
              onLanguageChange={setLanguage}
              activeChapterId={activeChapterId}
              activeLessonId={activeLessonId}
              onSelectLesson={handleSelectLesson}
            />

            <SkinSchoolLessonFeed
              chapters={SKIN_SCHOOL_CHAPTERS}
              language={language}
              activeChapterId={activeChapterId}
              activeLessonId={activeLessonId}
              onBackToContents={() => scrollToId("skin-school-contents")}
            />
          </div>

          <SkinSchoolCtaBanner language={language} />
        </div>
      </div>
    </section>
  );
}
