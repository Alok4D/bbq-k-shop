"use client";

import React, { useRef, useState } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import {
  NIGHT_CREAM_CHOICES,
  SKIN_TYPE_CHOICES,
  type AppointmentFormState,
  type UploadedSkinFile,
} from "./appointmentData";
import { ConsultationPolicyCard } from "./ConsultationPolicyCard";

interface AppointmentFormProps {
  formData: AppointmentFormState;
  onUpdate: (patch: Partial<AppointmentFormState>) => void;
  onSubmit: () => void;
  onClear: () => void;
}

type FieldErrors = {
  name?: string;
  mobile?: string;
  age?: string;
  files?: string;
};

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AppointmentForm({
  formData,
  onUpdate,
  onSubmit,
  onClear,
}: AppointmentFormProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});

  function clearFieldError(field: keyof FieldErrors) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleFilesSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? []);
    if (picked.length === 0) return;

    const nextFiles: UploadedSkinFile[] = [
      ...formData.files,
      ...picked.map((file) => ({
        name: file.name,
        sizeLabel: formatFileSize(file.size),
      })),
    ].slice(0, 10);

    onUpdate({ files: nextFiles });
    clearFieldError("files");
    e.target.value = "";
  }

  function handleRemoveFile(index: number) {
    onUpdate({
      files: formData.files.filter((_, idx) => idx !== index),
    });
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors: FieldErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = "অনুগ্রহ করে আপনার নাম লিখুন।";
    }

    const mobileDigits = formData.mobile.replace(/\D/g, "");
    if (mobileDigits.length < 11) {
      nextErrors.mobile = "অনুগ্রহ করে সঠিক ১১ ডিজিটের মোবাইল নাম্বার দিন।";
    }

    if (!formData.age.trim()) {
      nextErrors.age = "অনুগ্রহ করে আপনার বয়স উল্লেখ করুন।";
    }

    if (formData.files.length === 0) {
      nextErrors.files =
        "অনুগ্রহ করে আপনার ত্বকের অন্তত ১টি পরিষ্কার ছবি আপলোড করুন।";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstErrorKey = Object.keys(nextErrors)[0] as keyof FieldErrors;
      const targetId =
        firstErrorKey === "files"
          ? "appt-files-card"
          : `appt-${firstErrorKey}`;
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        if ("focus" in el && firstErrorKey !== "files") {
          el.focus({ preventScroll: true });
        }
      }
      return;
    }

    setErrors({});
    onSubmit();
  }

  const firstErrorMessage =
    errors.name || errors.mobile || errors.age || errors.files;

  return (
    <form onSubmit={handleFormSubmit} className="flex flex-col gap-4" noValidate>
      <ConsultationPolicyCard />

      {/* Personal Information Card (Name, Mobile, Age together) */}
      <div className="rounded-[12px] border border-[#E7DEE3] bg-white px-5 py-5 sm:px-[28px] sm:py-[24px]">
        <div className="mb-4 flex items-center gap-2 border-b border-[#F3ECF0] pb-3">
          <span
            className="h-2 w-2 rounded-full bg-[#FF0080]"
            aria-hidden="true"
          />
          <h3 className="text-[15px] font-semibold text-[#292129] sm:text-[16px]">
            ব্যক্তিগত তথ্য
          </h3>
        </div>

        <div className="flex flex-col gap-5">
          {/* Name */}
          <div>
            <label
              htmlFor="appt-name"
              className="flex items-center gap-1 text-[14.5px] font-medium text-[#292129] sm:text-[15px]"
            >
              <span>আপনার নাম কি</span>
              <span className="text-[#F04438]">*</span>
            </label>
            <input
              id="appt-name"
              type="text"
              value={formData.name}
              onChange={(e) => {
                onUpdate({ name: e.target.value });
                clearFieldError("name");
              }}
              placeholder="Your answer"
              className={`mt-2 w-full border-b bg-transparent pb-2 text-[14px] text-[#292129] placeholder-[#9E8C99] outline-none transition-colors ${
                errors.name
                  ? "border-[#F04438] focus:border-[#F04438]"
                  : "border-[#E7DEE3] focus:border-[#FF0080]"
              }`}
            />
            {errors.name && (
              <p className="mt-1.5 text-[12px] text-[#D92D20]">{errors.name}</p>
            )}
          </div>

          {/* Mobile */}
          <div>
            <label
              htmlFor="appt-mobile"
              className="flex items-center gap-1 text-[14.5px] font-medium text-[#292129] sm:text-[15px]"
            >
              <span>মোবাইল নাম্বারটি দিন</span>
              <span className="text-[#F04438]">*</span>
            </label>
            <input
              id="appt-mobile"
              type="tel"
              inputMode="numeric"
              value={formData.mobile}
              onChange={(e) => {
                onUpdate({ mobile: e.target.value });
                clearFieldError("mobile");
              }}
              placeholder="01XXXXXXXXX"
              className={`mt-2 w-full border-b bg-transparent pb-2 text-[14px] text-[#292129] placeholder-[#9E8C99] outline-none transition-colors ${
                errors.mobile
                  ? "border-[#F04438] focus:border-[#F04438]"
                  : "border-[#E7DEE3] focus:border-[#FF0080]"
              }`}
            />
            {errors.mobile && (
              <p className="mt-1.5 text-[12px] text-[#D92D20]">
                {errors.mobile}
              </p>
            )}
          </div>

          {/* Age */}
          <div>
            <label
              htmlFor="appt-age"
              className="flex items-center gap-1 text-[14.5px] font-medium text-[#292129] sm:text-[15px]"
            >
              <span>আপনার বয়স কত?</span>
              <span className="text-[#F04438]">*</span>
            </label>
            <input
              id="appt-age"
              type="text"
              inputMode="numeric"
              value={formData.age}
              onChange={(e) => {
                onUpdate({ age: e.target.value });
                clearFieldError("age");
              }}
              placeholder="Your answer"
              className={`mt-2 w-full border-b bg-transparent pb-2 text-[14px] text-[#292129] placeholder-[#9E8C99] outline-none transition-colors ${
                errors.age
                  ? "border-[#F04438] focus:border-[#F04438]"
                  : "border-[#E7DEE3] focus:border-[#FF0080]"
              }`}
            />
            {errors.age && (
              <p className="mt-1.5 text-[12px] text-[#D92D20]">{errors.age}</p>
            )}
          </div>
        </div>
      </div>

      {/* Skin Assessment Card */}
      <div className="rounded-[12px] border border-[#E7DEE3] bg-white px-5 py-5 sm:px-[28px] sm:py-[24px]">
        <div className="mb-4 flex items-center gap-2 border-b border-[#F3ECF0] pb-3">
          <span
            className="h-2 w-2 rounded-full bg-[#FF0080]"
            aria-hidden="true"
          />
          <h3 className="text-[15px] font-semibold text-[#292129] sm:text-[16px]">
            ত্বকের তথ্য
          </h3>
        </div>

        <div className="flex flex-col gap-6">
          {/* Skin Type */}
          <div>
            <p className="text-[14.5px] font-medium leading-[24px] text-[#292129] sm:text-[15px]">
              আপনার ত্বকের ধরন কোনটি?
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {SKIN_TYPE_CHOICES.map((option) => {
                const selected = formData.skinType === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => onUpdate({ skinType: option })}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[14px] transition ${
                      selected
                        ? "border-[#FF0080] bg-[#FFF5FA] font-medium text-[#FF0080]"
                        : "border-[#E7DEE3] bg-white text-[#333333] hover:border-[#FF0080]/40"
                    }`}
                  >
                    {selected ? (
                      <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full border-2 border-[#FF0080]">
                        <span className="size-[9px] rounded-full bg-[#FF0080]" />
                      </span>
                    ) : (
                      <img
                        src="/images/appointment/radio-circle.svg"
                        alt=""
                        className="size-[18px] shrink-0"
                      />
                    )}
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Night Cream Usage */}
          <div>
            <p className="text-[14.5px] font-medium leading-[24px] text-[#292129] sm:text-[15px]">
              আপনি কি এখন কোনো নাইট ক্রিম ব্যবহার করছেন বা এর আগে ব্যবহার
              করেছেন?
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {NIGHT_CREAM_CHOICES.map((option) => {
                const selected = formData.nightCreamUsed === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => onUpdate({ nightCreamUsed: option })}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[14px] transition ${
                      selected
                        ? "border-[#FF0080] bg-[#FFF5FA] font-medium text-[#FF0080]"
                        : "border-[#E7DEE3] bg-white text-[#333333] hover:border-[#FF0080]/40"
                    }`}
                  >
                    {selected ? (
                      <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full border-2 border-[#FF0080]">
                        <span className="size-[9px] rounded-full bg-[#FF0080]" />
                      </span>
                    ) : (
                      <img
                        src="/images/appointment/radio-circle.svg"
                        alt=""
                        className="size-[18px] shrink-0"
                      />
                    )}
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Current Skincare Products */}
        <div className="mt-6 border-t border-[#F3ECF0] pt-5">
          <label
            htmlFor="appt-products"
            className="block text-[14.5px] font-medium leading-[24px] text-[#292129] sm:text-[15px]"
          >
            বর্তমানে স্কিন-এ কী কী প্রোডাক্ট ব্যবহার করছেন? দয়া করে উল্লেখ করুন-
          </label>
          <input
            id="appt-products"
            type="text"
            value={formData.currentProducts}
            onChange={(e) => onUpdate({ currentProducts: e.target.value })}
            placeholder="Your answer"
            className="mt-2 w-full border-b border-[#E7DEE3] bg-transparent pb-2 text-[14px] text-[#292129] placeholder-[#9E8C99] outline-none transition-colors focus:border-[#FF0080]"
          />
        </div>
      </div>

      {/* Skin Photo Upload Card */}
      <div
        id="appt-files-card"
        className={`rounded-[12px] border bg-white px-5 py-5 sm:px-[28px] sm:py-[24px] ${
          errors.files ? "border-[#F04438]" : "border-[#E7DEE3]"
        }`}
      >
        <div className="flex items-start gap-1 text-[14.5px] font-medium leading-[24px] sm:text-[15.5px]">
          <p className="text-[#292129]">
            আপনার ত্বকের ছবি পরিষ্কারভাবে তুলে দিন, যেন স্কিন কনসার্নটি
            ভালোভাবে বোঝা যায়।
          </p>
          <span className="text-[#F04438]">*</span>
        </div>
        <p className="mt-1 text-[13px] leading-[22px] text-[#6B616B]">
          এতে আমরা আপনার সমস্যাটি দেখে সঠিক সমাধান দিতে পারব।
        </p>

        <div className="mt-3 flex flex-col items-center gap-2.5 rounded-[8px] border border-[#E7DEE3] bg-[#FDEFF6] px-5 py-5 text-center sm:px-6">
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*,video/*,.pdf"
            onChange={handleFilesSelected}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[8px] border border-[#E7DEE3] bg-white px-5 py-2.5 text-[14px] font-medium text-[#FF0080] transition hover:border-[#FF0080]/50 hover:bg-[#FFF9FC]"
          >
            <img
              src="/images/appointment/upload-arrow.svg"
              alt=""
              className="h-[11.5px] w-[11px] shrink-0 object-contain"
            />
            <span>Add file</span>
          </button>

          <p className="text-[12px] text-[#9E8C99]">
            Upload up to 10 supported files: document, image, or video. Max 100
            MB per file.
          </p>

          {formData.files.length > 0 && (
            <div className="mt-2 flex w-full flex-wrap justify-center gap-2">
              {formData.files.map((file, idx) => (
                <div
                  key={`${file.name}-${idx}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#FF0080]/25 bg-white px-3 py-1 text-[12px] text-[#292129]"
                >
                  <span className="max-w-[180px] truncate font-medium">
                    {file.name}
                  </span>
                  <span className="text-[#8A8A8A]">({file.sizeLabel})</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveFile(idx)}
                    aria-label={`Remove ${file.name}`}
                    className="cursor-pointer text-[#6B616B] hover:text-[#FF0080]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {errors.files && (
          <p className="mt-2 text-[12.5px] text-[#D92D20]">{errors.files}</p>
        )}
      </div>

      {/* Contact Helper Card */}
      <div className="flex flex-col gap-3 rounded-[12px] border border-[#E7DEE3] bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-[28px] sm:py-[18px]">
        <p className="text-[13.5px] leading-[22px] text-[#333333] sm:text-[14px]">
          যে কোন সময় যে কোন প্রয়োজনে কন্টাক্ট করুন আমাদের সাথে:
        </p>
        <div className="flex shrink-0 items-center gap-2.5">
          <a
            href="https://m.me/bbqkshop"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#FF0080]/25 bg-[#FFF5FA] px-3.5 py-2 text-[13px] font-medium text-[#FF0080] transition hover:border-[#FF0080] hover:bg-[#FFE6F2]"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            <span>Messenger</span>
          </a>
          <a
            href="https://wa.me/8801723914141"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#FF0080]/25 bg-[#FFF5FA] px-3.5 py-2 text-[13px] font-medium text-[#FF0080] transition hover:border-[#FF0080] hover:bg-[#FFE6F2]"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {firstErrorMessage ? (
        <p className="rounded-[8px] border border-[#F04438]/25 bg-[#FEF3F2] px-4 py-2.5 text-[13.5px] font-medium text-[#D92D20]">
          {firstErrorMessage}
        </p>
      ) : null}

      {/* Footer Actions */}
      <div className="flex items-center justify-between gap-3 py-2">
        <button
          type="submit"
          className="cursor-pointer rounded-[8px] bg-[#FF0080] px-10 py-3 text-[15px] font-semibold text-white transition hover:bg-[#e50073] active:scale-[0.99]"
        >
          Submit
        </button>

        <button
          type="button"
          onClick={() => {
            setErrors({});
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
