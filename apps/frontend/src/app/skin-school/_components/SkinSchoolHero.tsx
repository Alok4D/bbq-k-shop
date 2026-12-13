"use client";

import Image from "next/image";
import type { LanguageCode } from "./skinSchoolData";

interface SkinSchoolHeroProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onStartReading: () => void;
}

export default function SkinSchoolHero({
  language,
  onLanguageChange,
  onStartReading,
}: SkinSchoolHeroProps) {
  const isBn = language === "bn";

  return (
    <div>
      {/* Mobile Layout (Figma nodes 263:874 + 263:875) */}
      <div className="flex flex-col gap-3 sm:hidden">
        <div className="relative aspect-[353/220] w-full overflow-hidden rounded-[12px] bg-[#FDEFF6]">
          <Image
            src="/images/skin-school/hero-mobile.png"
            alt="BBQ K Shop Skin School"
            fill
            sizes="100vw"
            className="object-cover"
            priority
            draggable={false}
          />
        </div>

        <div className="flex flex-col items-start gap-[10px] rounded-[16px] bg-white p-[20px]">
          <span className="inline-flex items-center rounded-[11px] bg-[#FF0080]/12 px-[10px] py-[5px] text-[9.5px] font-semibold text-[#FF0080]">
            BBQ K Shop SKIN SCHOOL
          </span>

          <h1 className="text-[25px] font-semibold leading-[1.12] text-[#292129]">
            {isBn ? (
              <>
                আপনার ত্বককে জানুন।
                <br />
                শিখুন ও উজ্জ্বল থাকুন।
              </>
            ) : (
              <>
                Understand your skin.
                <br />
                Learn. Glow.
              </>
            )}
          </h1>

          <p className="text-[13px] font-normal leading-[1.5] text-[#52454D]">
            {isBn
              ? "ত্বকের যত্নের ফ্রি হ্যান্ডবুক: ব্রণ, পোরস, দাগ ও শুষ্কতা কেন হয়, উপাদানগুলো কীভাবে কাজ করে এবং মাত্র এক মিনিটে পড়ার মতো ছোট ছোট পাঠে সঠিক রুটিন।"
              : "A free handbook on skin: what acne, pores, pigmentation and dryness really are, what the ingredients on the label do, and how to build a routine that works — in short lessons you can read in a minute."}
          </p>

          <p className="text-[11.5px] font-normal leading-[1.4] text-[#6B616B]">
            {isBn ? "লিখেছে " : "Written by the "}
            <span className="font-medium text-[#FF0080]">BBQ K Shop team</span>
            {isBn ? " · আপডেট ১৩ নভেম্বর ২০২৬" : " · Updated 13 November 2026"}
          </p>

          <div className="flex w-full flex-wrap items-center gap-[10px] pt-1">
            <button
              type="button"
              onClick={onStartReading}
              className="inline-flex items-center justify-center gap-[5px] rounded-[70px] bg-[#FF0080] px-[22px] py-[11px] text-[14px] font-medium leading-[1.3] text-white transition-colors hover:bg-[#E00874]"
            >
              <span>{isBn ? "পড়া শুরু করুন" : "Start reading"}</span>
              <span className="inline-flex size-[18px] items-center justify-center">
                <img
                  src="/images/skin-school/arrow-white.svg"
                  alt=""
                  width={12}
                  height={14}
                  className="h-[14px] w-[11.5px] -rotate-90"
                />
              </span>
            </button>

            <div className="inline-flex h-[38px] w-[162px] items-center rounded-[19px] border border-[#FF0080] bg-white p-[2px]">
              <button
                type="button"
                onClick={() => onLanguageChange("en")}
                className={`flex h-[32px] flex-1 items-center justify-center rounded-[16px] text-[12px] font-medium transition-colors ${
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
                className={`flex h-[32px] flex-1 items-center justify-center rounded-[16px] text-[13px] font-medium transition-colors ${
                  language === "bn"
                    ? "bg-[#FF0080] text-white"
                    : "text-[#FF0080]"
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>

          <div className="flex w-full items-center justify-between pt-[6px]">
            <div className="flex items-center gap-[6px]">
              <span className="text-[22px] font-bold leading-none text-[#FF0080]">
                7
              </span>
              <span className="text-[8.5px] font-semibold tracking-wide text-[#6B616B]">
                {isBn ? "অধ্যায়" : "CHAPTERS"}
              </span>
            </div>
            <div className="flex items-center gap-[6px]">
              <span className="text-[22px] font-bold leading-none text-[#FF0080]">
                74
              </span>
              <span className="text-[8.5px] font-semibold tracking-wide text-[#6B616B]">
                {isBn ? "পাঠ" : "LESSONS"}
              </span>
            </div>
            <div className="flex items-center gap-[6px]">
              <span className="text-[22px] font-bold leading-none text-[#FF0080]">
                2
              </span>
              <span className="text-[8.5px] font-semibold tracking-wide text-[#6B616B]">
                {isBn ? "ভাষা" : "LANGUAGES"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop/Tablet Layout (Figma node 259:692 — zero overlay/blur) */}
      <div className="relative hidden overflow-hidden rounded-[24px] bg-[#F8D8E0] sm:block">
        <Image
          src="/images/skin-school/hero-bg.png"
          alt="BBQ K Shop Skin School"
          fill
          sizes="(max-width: 1440px) 100vw, 1280px"
          className="object-cover object-center"
          priority
          draggable={false}
        />

        <div className="relative z-10 flex max-w-[600px] flex-col gap-[20px] px-[40px] py-[44px]">
          <div className="flex flex-col gap-[14px]">
            <div className="flex flex-col items-start gap-[10px]">
              <span className="inline-flex items-center justify-center rounded-[44px] bg-white px-[20px] py-[10px] text-[14px] font-normal text-[#FF0080]">
                BBQ K Shop SKIN SCHOOL
              </span>

              <h1 className="text-[36px] font-medium leading-[1.3] text-[#333333]">
                {isBn ? (
                  <>
                    আপনার ত্বককে জানুন।
                    <br />
                    শিখুন ও উজ্জ্বল থাকুন।
                  </>
                ) : (
                  <>
                    Understand your skin.
                    <br />
                    Learn. Glow.
                  </>
                )}
              </h1>

              <p className="text-[16px] font-normal leading-[1.6] text-[#333333]/80">
                {isBn
                  ? "ত্বকের যত্নের ফ্রি হ্যান্ডবুক: ব্রণ, পোরস, দাগ ও শুষ্কতা কেন হয়, উপাদানগুলো কীভাবে কাজ করে এবং মাত্র এক মিনিটে পড়ার মতো ছোট ছোট পাঠে সঠিক রুটিন।"
                  : "A free handbook on skin: what acne, pores, pigmentation and dryness really are, what the ingredients on the label do, and how to build a routine that works in short lessons you can read in a minute."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-[10px] gap-y-1 text-[12.5px]">
              <span className="text-[#6B616B]">
                {isBn ? "লিখেছে" : "Written by the"}
              </span>
              <span className="font-medium text-[#FF0080]">BBQ K Shop team</span>
              <span className="text-[#6B616B]">
                {isBn ? "আপডেট ১৩ নভেম্বর ২০২৬" : "Updated 13 November 2026"}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-[16px]">
            <button
              type="button"
              onClick={onStartReading}
              className="inline-flex items-center gap-[6px] rounded-[70px] bg-[#FF0080] px-[24px] py-[12px] text-[16px] font-medium leading-[1.3] text-white transition-colors hover:bg-[#E00874]"
            >
              <span>{isBn ? "পড়া শুরু করুন" : "Start reading"}</span>
              <span className="inline-flex size-[20px] items-center justify-center">
                <img
                  src="/images/skin-school/arrow-white.svg"
                  alt=""
                  width={14}
                  height={17}
                  className="h-[16.5px] w-[13.55px] -rotate-90"
                />
              </span>
            </button>

            <div className="inline-flex h-[46px] items-center rounded-[23px] bg-white p-[4px]">
              <button
                type="button"
                onClick={() => onLanguageChange("en")}
                className={`h-[38px] rounded-[19px] px-[22px] text-[14px] font-medium transition-colors ${
                  language === "en"
                    ? "bg-[#FF0080] text-white"
                    : "text-[#FF0080] hover:bg-[#FDEEF3]"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange("bn")}
                className={`h-[38px] rounded-[19px] px-[22px] text-[14px] font-semibold transition-colors ${
                  language === "bn"
                    ? "bg-[#FF0080] text-white"
                    : "text-[#FF0080] hover:bg-[#FDEEF3]"
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-[40px] pt-1">
            <div className="flex items-center gap-[16px]">
              <span className="text-[26px] font-bold text-[#FF0080]">07</span>
              <span className="text-[14px] font-normal text-[#333333]/80">
                {isBn ? "অধ্যায়" : "CHAPTERS"}
              </span>
            </div>
            <div className="flex items-center gap-[16px]">
              <span className="text-[26px] font-bold text-[#FF0080]">74</span>
              <span className="text-[14px] font-normal text-[#333333]/80">
                {isBn ? "পাঠ" : "LESSONS"}
              </span>
            </div>
            <div className="flex items-center gap-[16px]">
              <span className="text-[26px] font-bold text-[#FF0080]">02</span>
              <span className="text-[14px] font-normal text-[#333333]/80">
                {isBn ? "ভাষা" : "LANGUAGES"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
