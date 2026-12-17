"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, CheckCircle2, Copy } from "lucide-react";
import {
  POLICY_MERCHANT_NUMBER,
  type AppointmentFormState,
} from "./appointmentData";

interface AppointmentSuccessViewProps {
  formData: AppointmentFormState;
  bookingId: string;
  onReset: () => void;
}

export function AppointmentSuccessView({
  formData,
  bookingId,
  onReset,
}: AppointmentSuccessViewProps) {
  const [copied, setCopied] = useState(false);

  function handleCopyNumber() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(POLICY_MERCHANT_NUMBER.replace(/-/g, ""))
        .catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-[12px] border border-[#E7DEE3] bg-white px-5 py-7 text-center sm:px-[28px]">
        <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-[#FFE6F2] text-[#FF0080]">
          <CheckCircle2 className="h-8 w-8" />
        </div>

        <h1 className="text-[22px] font-semibold text-[#292129] sm:text-[26px]">
          Consultation Request Submitted!
        </h1>
        <p className="mt-1.5 text-[14px] text-[#52454D] sm:text-[15px]">
          ধন্যবাদ, <strong className="text-[#292129]">{formData.name}</strong>!
          আপনার কনসালটেশন ফর্মটি সফলভাবে জমা হয়েছে।
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#FF0080]/25 bg-[#FFF5FA] px-4 py-1.5 text-[13px]">
          <span className="text-[#6B616B]">Booking ID:</span>
          <span className="font-semibold text-[#FF0080]">{bookingId}</span>
        </div>
      </div>

      {/* Advance Booking Fee Instruction Card */}
      <div className="rounded-[12px] border border-[#E7DEE3] bg-white px-5 py-5 sm:px-[28px] sm:py-[24px]">
        <h2 className="text-[16px] font-semibold text-[#292129]">
          ৳৩০০ অ্যাডভান্স পেমেন্ট নির্দেশনা
        </h2>
        <p className="mt-1 text-[13.5px] leading-relaxed text-[#52454D]">
          আপনার স্কিন কনসালটেশন স্লট কনফার্ম করতে নিচের bKash মার্চেন্ট
          নাম্বারে ৳৩০০ পেমেন্ট করে স্ক্রিনশট আমাদের WhatsApp-এ পাঠিয়ে দিন।
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-[#FF0080]/25 bg-[#FDEFF6] px-4 py-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-[#6B616B]">
              bKash Merchant Number
            </p>
            <p className="mt-0.5 text-[18px] font-bold text-[#292129]">
              {POLICY_MERCHANT_NUMBER}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyNumber}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] border border-[#E7DEE3] bg-white px-3.5 py-2 text-[13px] font-medium text-[#292129] transition hover:border-[#FF0080] hover:text-[#FF0080]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#22A06B]" />
                <span className="text-[#22A06B]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 rounded-[10px] bg-[#FFF9FC] p-3.5 text-[13px] border border-[#E7DEE3]">
          <div>
            <span className="text-[#6B616B]">নাম:</span>{" "}
            <span className="font-medium text-[#292129]">{formData.name}</span>
          </div>
          <div>
            <span className="text-[#6B616B]">মোবাইল:</span>{" "}
            <span className="font-medium text-[#292129]">
              {formData.mobile}
            </span>
          </div>
          <div>
            <span className="text-[#6B616B]">বয়স:</span>{" "}
            <span className="font-medium text-[#292129]">{formData.age}</span>
          </div>
          <div>
            <span className="text-[#6B616B]">ত্বকের ধরন:</span>{" "}
            <span className="font-medium text-[#292129]">
              {formData.skinType || "Not specified"}
            </span>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={`https://wa.me/8801723914141?text=${encodeURIComponent(
              `Hello BBQ K Shop, I submitted Skincare Consultation (${bookingId}) for ${formData.name} (${formData.mobile}).`,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-[8px] bg-[#FF0080] px-6 py-2.5 text-[14px] font-semibold text-white transition hover:bg-[#e50073]"
          >
            Send Screenshot on WhatsApp
          </a>

          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-[8px] border border-[#E7DEE3] bg-white px-5 py-2.5 text-[14px] font-semibold text-[#292129] transition hover:border-[#FF0080] hover:text-[#FF0080]"
          >
            Explore Products
          </Link>

          <button
            type="button"
            onClick={onReset}
            className="cursor-pointer px-2 py-2 text-[13.5px] font-medium text-[#FF0080] hover:underline"
          >
            Submit another response
          </button>
        </div>
      </div>
    </div>
  );
}
