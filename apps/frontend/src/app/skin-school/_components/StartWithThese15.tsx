"use client";

import { STARTER_15_ITEMS, type LanguageCode } from "./skinSchoolData";

interface StartWithThese15Props {
  language: LanguageCode;
  onSelectLesson: (chapterId: string, lessonId: string) => void;
}

export default function StartWithThese15({
  language,
  onSelectLesson,
}: StartWithThese15Props) {
  const isBn = language === "bn";

  // Sort sequentially 1..15 while displaying in 3 columns on desktop (column-major in Figma)
  const columns = [
    STARTER_15_ITEMS.slice(0, 5),
    STARTER_15_ITEMS.slice(5, 10),
    STARTER_15_ITEMS.slice(10, 15),
  ];

  return (
    <section className="flex flex-col gap-[19px]">
      <div className="flex flex-col gap-[6px]">
        <h2 className="text-[22px] font-medium leading-[1.3] text-[#333333] sm:text-[24px]">
          {isBn ? "নতুন শুরু করছেন? এই ১৫টি দিয়ে শুরু করুন" : "New here? Start with these 15"}
        </h2>
        <p className="text-[14px] font-normal leading-[1.4] text-[#736B73] sm:text-[16px]">
          {isBn
            ? "এই ক্রম অনুযায়ী পড়ুন: প্রথমে ত্বক বুঝুন, তারপর উপাদান, এরপর রুটিন।"
            : "Read in this order: understand your skin first, then the ingredients, then the routine."}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-[14px] md:grid-cols-3 md:gap-[16px]">
        {columns.map((col, colIdx) => (
          <div key={colIdx} className="flex flex-col gap-[18px] sm:gap-[20px]">
            {col.map((item) => (
              <button
                key={item.num}
                type="button"
                onClick={() => onSelectLesson(item.chapterId, item.lessonId)}
                className="group flex items-center gap-[12px] text-left"
              >
                <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full bg-[#FDEEF3] text-[12px] font-medium text-[#FF0080] transition-colors group-hover:bg-[#FF0080] group-hover:text-white">
                  {item.num}
                </span>
                <span className="text-[14px] font-normal leading-[1.35] text-[#333333] transition-colors group-hover:text-[#FF0080]">
                  {item.title}
                </span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
