import Link from "next/link";
import type { LanguageCode } from "./skinSchoolData";

interface SkinSchoolCtaBannerProps {
  language: LanguageCode;
}

export default function SkinSchoolCtaBanner({
  language,
}: SkinSchoolCtaBannerProps) {
  const isBn = language === "bn";

  return (
    <section className="flex flex-col items-center gap-[22px]">
      <div className="w-full rounded-[24px] bg-[#FF0080] px-[24px] py-[28px] sm:px-[32px] sm:py-[30px]">
        <div className="flex max-w-[760px] flex-col items-start gap-[24px]">
          <div className="flex flex-col gap-[9px]">
            <h2 className="text-[22px] font-medium leading-normal text-white sm:text-[24px]">
              {isBn
                ? "এবার বাস্তবে প্রয়োগ করতে প্রস্তুত?"
                : "Ready to put it into practice?"}
            </h2>
            <p className="text-[15px] font-normal leading-[1.5] text-[#FFEBF2] sm:text-[16px]">
              {isBn
                ? "আপনার ত্বকের উপযোগী রুটিন পেতে ২ মিনিটের স্কিন কুইজ নিন, অথবা কেনাকাটার সময় Glow AI-কে প্রশ্ন করুন।"
                : "Take the two-minute skin quiz for a routine matched to your skin, or ask Glow AI any question while you shop."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-[16px]">
            <Link
              href="/skin-quiz"
              className="inline-flex h-[44px] items-center justify-center rounded-[22px] bg-white px-[32px] py-[12px] text-[14px] font-medium text-[#FF0080] transition-opacity hover:opacity-90 sm:px-[37px]"
            >
              {isBn ? "স্কিন কুইজ নিন" : "Take the skin quiz"}
            </Link>

            <Link
              href="/products"
              className="inline-flex h-[44px] items-center justify-center rounded-[22px] border border-white bg-white/16 px-[28px] py-[12px] text-[13.5px] font-medium text-white transition-colors hover:bg-white/25 sm:px-[31px]"
            >
              {isBn ? "প্রোডাক্ট দেখুন" : "Browse products"}
            </Link>
          </div>
        </div>
      </div>

      <p className="text-center text-[13px] font-normal leading-[1.5] text-[#736B73] sm:text-[14px]">
        {isBn
          ? "BBQ K Shop Skin School শুধুমাত্র সাধারণ শিক্ষামূলক তথ্যের জন্য, চিকিৎসা পরামর্শ নয়। তীব্র বা দীর্ঘস্থায়ী সমস্যায় অনুগ্রহ করে একজন চর্মরোগ বিশেষজ্ঞের পরামর্শ নিন।"
          : "BBQ K Shop Skin School is general education, not medical advice. Skin is personal — for painful, persistent or spreading problems, please see a qualified dermatologist."}
      </p>
    </section>
  );
}
