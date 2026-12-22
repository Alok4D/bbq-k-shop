import { AlertCircle, CheckCircle2, RefreshCw, Video } from "lucide-react";

const ELIGIBLE_REASONS = [
  "You received a wrong product, shade, or size.",
  "Item arrived damaged, broken, or leaking in transit.",
  "Missing product from a multi-item or combo order.",
  "Factory-sealed safety seal arrived broken or expired.",
];

const NON_RETURNABLE = [
  "Opened, swatched, or used skincare & cosmetic products (for hygiene protection).",
  "Claims submitted after 7 working days from the delivery date.",
  "Products damaged due to improper personal storage after delivery.",
  "Change of mind without a shipping defect or wrong dispatch.",
];

const CLAIM_STEPS = [
  {
    step: "1",
    title: "Record an Unboxing Video",
    text: "Take a clear unboxing video or photos showing the shipping label and damaged/wrong item.",
  },
  {
    step: "2",
    title: "Report Within 7 Working Days",
    text: "Message us on WhatsApp or via Contact Us with your Order ID and unboxing proof.",
  },
  {
    step: "3",
    title: "Fast Exchange or Refund",
    text: "Once verified within 24 hours, we dispatch a free replacement or refund via bKash/Nagad/Card within 3–5 working days.",
  },
];

export default function ReturnPolicyView() {
  return (
    <div className="flex flex-col gap-6 sm:gap-8">
      {/* 3-Step Claim Process */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {CLAIM_STEPS.map((item) => (
          <div
            key={item.step}
            className="flex flex-col gap-3 rounded-[16px] border border-[#E7DEE3] bg-white p-5 sm:p-6"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-[#FF0080] text-[14px] font-semibold text-white">
              {item.step}
            </span>
            <h2 className="text-[17px] font-semibold text-[#292129]">
              {item.title}
            </h2>
            <p className="text-[13.5px] leading-[1.6] text-[#52454D]">
              {item.text}
            </p>
          </div>
        ))}
      </section>

      {/* Eligible vs Non-Eligible */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-[16px] border border-[#16A34A]/25 bg-white p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2.5 text-[#16A34A]">
            <CheckCircle2 className="size-5 shrink-0" />
            <h2 className="text-[18px] font-semibold text-[#292129]">
              Eligible for Return / Replacement
            </h2>
          </div>
          <ul className="flex flex-col gap-2.5 text-[14px] text-[#52454D]">
            {ELIGIBLE_REASONS.map((reason) => (
              <li key={reason} className="flex items-start gap-2.5">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#16A34A]" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[16px] border border-[#E7DEE3] bg-white p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2.5 text-[#FF0080]">
            <AlertCircle className="size-5 shrink-0" />
            <h2 className="text-[18px] font-semibold text-[#292129]">
              Not Eligible for Return
            </h2>
          </div>
          <ul className="flex flex-col gap-2.5 text-[14px] text-[#52454D]">
            {NON_RETURNABLE.map((reason) => (
              <li key={reason} className="flex items-start gap-2.5">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#FF0080]" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Unboxing Tip Bar */}
      <section className="flex flex-col gap-3 rounded-[16px] border border-[#FF0080]/20 bg-[#FFF5FA] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-white text-[#FF0080]">
            <Video className="size-5" />
          </span>
          <div>
            <h3 className="text-[15.5px] font-semibold text-[#292129]">
              Pro Tip: Always Film a Quick Unboxing Video
            </h3>
            <p className="mt-0.5 text-[13.5px] text-[#52454D]">
              Showing the intact courier sticker helps us approve instant
              replacements with zero extra delivery fee.
            </p>
          </div>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-[#FF0080]">
          <RefreshCw className="size-3.5" />
          <span>7 Working Days Guarantee</span>
        </span>
      </section>
    </div>
  );
}
