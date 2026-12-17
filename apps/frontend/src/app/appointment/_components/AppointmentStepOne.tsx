"use client";

import React, { useState } from "react";
import type { AppointmentFormState } from "./appointmentData";
import { ConsultationPolicyCard } from "./ConsultationPolicyCard";

interface AppointmentStepOneProps {
  formData: AppointmentFormState;
  onUpdate: (patch: Partial<AppointmentFormState>) => void;
  onNext: () => void;
  onClear: () => void;
}

export function AppointmentStepOne({
  formData,
  onUpdate,
  onNext,
  onClear,
}: AppointmentStepOneProps) {
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError("অনুগ্রহ করে আপনার নাম লিখুন।");
      return;
    }

    const mobileDigits = formData.mobile.replace(/\D/g, "");
    if (mobileDigits.length < 11) {
      setError("অনুগ্রহ করে সঠিক ১১ ডিজিটের মোবাইল নাম্বার দিন।");
      return;
    }

    if (!formData.age.trim()) {
      setError("অনুগ্রহ করে আপনার বয়স উল্লেখ করুন।");
      return;
    }

    setError("");
    onNext();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <ConsultationPolicyCard />

      {/* Name Field Card */}
      <div className="rounded-[12px] border border-[#E7DEE3] bg-white px-5 py-5 sm:px-[28px] sm:py-[24px]">
        <label
          htmlFor="appt-name"
          className="flex items-center gap-1 text-[15px] text-[#292129] sm:text-[16px]"
        >
          <span>আপনার নাম কি</span>
          <span className="text-[#F04438]">*</span>
        </label>
        <div className="mt-2 py-1.5">
          <input
            id="appt-name"
            type="text"
            value={formData.name}
            onChange={(e) => {
              onUpdate({ name: e.target.value });
              if (error) setError("");
            }}
            placeholder="Your answer"
            className="w-full border-b border-[#E7DEE3] bg-transparent pb-2 text-[14px] text-[#292129] placeholder-[#9E8C99] outline-none transition-colors focus:border-[#FF0080]"
          />
        </div>
      </div>

      {/* Mobile Number Field Card */}
      <div className="rounded-[12px] border border-[#E7DEE3] bg-white px-5 py-5 sm:px-[28px] sm:py-[24px]">
        <label
          htmlFor="appt-mobile"
          className="flex items-center gap-1 text-[15px] text-[#292129] sm:text-[16px]"
        >
          <span>মোবাইল নাম্বারটি দিন</span>
          <span className="text-[#F04438]">*</span>
        </label>
        <div className="mt-2 py-1.5">
          <input
            id="appt-mobile"
            type="tel"
            inputMode="numeric"
            value={formData.mobile}
            onChange={(e) => {
              onUpdate({ mobile: e.target.value });
              if (error) setError("");
            }}
            placeholder="Your answer"
            className="w-full border-b border-[#E7DEE3] bg-transparent pb-2 text-[14px] text-[#292129] placeholder-[#9E8C99] outline-none transition-colors focus:border-[#FF0080]"
          />
        </div>
      </div>

      {/* Age Field Card */}
      <div className="rounded-[12px] border border-[#E7DEE3] bg-white px-5 py-5 sm:px-[28px] sm:py-[24px]">
        <label
          htmlFor="appt-age"
          className="flex items-center gap-1 text-[15px] text-[#292129] sm:text-[16px]"
        >
          <span>আপনার বয়স কত?</span>
          <span className="text-[#F04438]">*</span>
        </label>
        <div className="mt-2 py-1.5">
          <input
            id="appt-age"
            type="text"
            value={formData.age}
            onChange={(e) => {
              onUpdate({ age: e.target.value });
              if (error) setError("");
            }}
            placeholder="Your answer"
            className="w-full border-b border-[#E7DEE3] bg-transparent pb-2 text-[14px] text-[#292129] placeholder-[#9E8C99] outline-none transition-colors focus:border-[#FF0080]"
          />
        </div>
      </div>

      {error ? (
        <p className="rounded-[8px] border border-[#F04438]/25 bg-[#FEF3F2] px-4 py-2.5 text-[13.5px] font-medium text-[#D92D20]">
          {error}
        </p>
      ) : null}

      {/* Footer Actions matching Figma 434:1969 */}
      <div className="flex items-center justify-between py-2">
        <button
          type="submit"
          className="cursor-pointer rounded-[8px] bg-[#FF0080] px-9 py-3 text-[15px] font-semibold text-white transition hover:bg-[#e50073] active:scale-[0.99]"
        >
          Next
        </button>

        <button
          type="button"
          onClick={() => {
            setError("");
            onClear();
          }}
          className="cursor-pointer text-[14px] font-medium text-[#FF0080] hover:underline"
        >
          Clear form
        </button>
      </div>
    </form>
  );
}
