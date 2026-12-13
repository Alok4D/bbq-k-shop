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
    <div className="relative overflow-hidden rounded-[24px] bg-[#F8D8E0]">
      {/* Exact Figma Hero Background Image (no blur or overlay) */}
      <Image
        src="/images/skin-school/hero-bg.png"
        alt="BBQ K Shop Skin School"
        fill
        sizes="(max-width: 1440px) 100vw, 1280px"
        className="hidden object-cover object-center sm:block"
        priority
        draggable={false}
      />

      {/* Mobile top banner crop so text stays crisp below without overlaying the face */}
      <div className="relative h-[190px] w-full overflow-hidden sm:hidden">
        <Image
          src="/images/skin-school/hero-bg.png"
          alt="BBQ K Shop Skin School"
          fill
          sizes="100vw"
          className="object-cover object-right"
          priority
          draggable={false}
        />
      </div>

      <div className="relative z-10 flex max-w-[600px] flex-col gap-[20px] px-5 py-6 sm:px-[40px] sm:py-[44px]">
        <div className="flex flex-col gap-[14px]">
          <div className="flex flex-col items-start gap-[10px]">
            <span className="inline-flex items-center justify-center rounded-[44px] bg-white px-[20px] py-[10px] text-[13px] font-normal text-[#FF0080] sm:text-[14px]">
              BBQ K Shop SKIN SCHOOL
            </span>

            <h1 className="text-[28px] font-medium leading-[1.3] text-[#333333] sm:text-[36px]">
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

            <p className="text-[14px] font-normal leading-[1.6] text-[#333333]/80 sm:text-[16px]">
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

        {/* CTA & Language Switcher */}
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

        {/* Stats */}
        <div className="flex flex-wrap items-center gap-6 pt-1 sm:gap-[40px]">
          <div className="flex items-center gap-[12px] sm:gap-[16px]">
            <span className="text-[22px] font-bold text-[#FF0080] sm:text-[26px]">
              07
            </span>
            <span className="text-[13px] font-normal text-[#333333]/80 sm:text-[14px]">
              {isBn ? "অধ্যায়" : "CHAPTERS"}
            </span>
          </div>
          <div className="flex items-center gap-[12px] sm:gap-[16px]">
            <span className="text-[22px] font-bold text-[#FF0080] sm:text-[26px]">
              74
            </span>
            <span className="text-[13px] font-normal text-[#333333]/80 sm:text-[14px]">
              {isBn ? "পাঠ" : "LESSONS"}
            </span>
          </div>
          <div className="flex items-center gap-[12px] sm:gap-[16px]">
            <span className="text-[22px] font-bold text-[#FF0080] sm:text-[26px]">
              02
            </span>
            <span className="text-[13px] font-normal text-[#333333]/80 sm:text-[14px]">
              {isBn ? "ভাষা" : "LANGUAGES"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
