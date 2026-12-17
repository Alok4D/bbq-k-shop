import React from "react";

export function ConsultationPolicyCard() {
  return (
    <div className="flex flex-col gap-4">
      {/* Main Form Title & Policy Card matching Figma 434:1930 */}
      <div className="rounded-[12px] border border-[#E7DEE3] bg-white px-5 py-5 sm:px-[28px] sm:py-[24px]">
        <h1 className="text-[22px] font-semibold leading-[1.3] text-[#292129] sm:text-[28px]">
          Skincare Consultation Form
        </h1>

        <h2 className="mt-2.5 text-[15px] font-semibold text-[#333333] sm:text-[16px]">
          Consultation Booking &amp; Payment Policy
        </h2>

        <ul className="mt-2.5 flex flex-col gap-2 py-1 text-[14px] leading-[24px] text-[#333333] sm:text-[15px]">
          <li className="flex items-start gap-2">
            <span aria-hidden="true" className="shrink-0">
              •
            </span>
            <span>
              স্কিন কেয়ার কনসালটেশনের জন্য বুকিং নিশ্চিত করতে{" "}
              <strong className="font-bold">৳৩০০ অ্যাডভান্স পেমেন্ট</strong>{" "}
              করতে হবে।
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span aria-hidden="true" className="shrink-0">
              •
            </span>
            <span>
              এই ৩০০ টাকা পরবর্তীতে আপনার অর্ডারের মোট বিল থেকে সমন্বয় (adjust)
              করা হবে।
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span aria-hidden="true" className="shrink-0">
              •
            </span>
            <span>
              তবে অনুগ্রহ করে মনে রাখবেন, এই অ্যাডভান্স পেমেন্টটি{" "}
              <strong className="font-bold">
                নন-রিফান্ডেবল (ফেরতযোগ্য নয়)
              </strong>
              ।
            </span>
          </li>
        </ul>
      </div>

      {/* Section Header Banner Card matching Figma 434:1943 */}
      <div className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white">
        <div className="bg-[#FF0080] px-5 py-3.5 sm:px-[24px] sm:py-[16px]">
          <h2 className="text-[16px] font-semibold text-white sm:text-[18px]">
            Skin Analysis &amp; Consultation Details
          </h2>
        </div>

        <div className="px-5 py-4 sm:px-[28px] sm:py-[20px]">
          <p className="text-[14px] leading-[24px] text-[#333333] sm:text-[15px] sm:leading-[26px]">
            আপনার ত্বকের সব ধরনের সমস্যার সঠিক সমাধানের জন্য আমাদের স্কিন কেয়ার
            এক্সপার্ট দ্বারা ব্যক্তিগত পরামর্শ প্রদান করা হয়। অনুগ্রহ করে আপনার
            ত্বকের অবস্থা অনুযায়ী প্রশ্নগুলোর উত্তর দিন।
          </p>
        </div>
      </div>
    </div>
  );
}
