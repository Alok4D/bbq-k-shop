"use client";

import React, { useRef, useState } from "react";
import { X } from "lucide-react";
import {
  NIGHT_CREAM_CHOICES,
  SKIN_TYPE_CHOICES,
  type AppointmentFormState,
  type UploadedSkinFile,
} from "./appointmentData";

interface AppointmentStepTwoProps {
  formData: AppointmentFormState;
  onUpdate: (patch: Partial<AppointmentFormState>) => void;
  onBack: () => void;
  onSubmit: () => void;
  onClear: () => void;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function AppointmentStepTwo({
  formData,
  onUpdate,
  onBack,
  onSubmit,
  onClear,
}: AppointmentStepTwoProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");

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
    setError("");
    e.target.value = "";
  }

  function handleRemoveFile(index: number) {
    onUpdate({
      files: formData.files.filter((_, idx) => idx !== index),
    });
  }

  function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (formData.files.length === 0) {
      setError("অনুগ্রহ করে আপনার ত্বকের অন্তত ১টি পরিষ্কার ছবি আপলোড করুন।");
      return;
    }
    setError("");
    onSubmit();
  }

  return (
    <form onSubmit={handleFormSubmit} className="flex flex-col gap-4" noValidate>
      {/* Question 1: Skin Type Radio Card */}
      <div className="rounded-[12px] border border-[#E7DEE3] bg-white px-5 py-5 sm:px-[28px] sm:py-[24px]">
        <p className="text-[15px] leading-[26px] text-[#292129] sm:text-[16px]">
          আপনার ত্বকের ধরন কোনটি?
        </p>

        <div className="mt-3 flex flex-col gap-3">
          {SKIN_TYPE_CHOICES.map((option) => {
            const selected = formData.skinType === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => onUpdate({ skinType: option })}
                className="flex w-fit cursor-pointer items-center gap-3 text-left"
              >
                {selected ? (
                  <span className="flex size-[20px] shrink-0 items-center justify-center rounded-full border-2 border-[#FF0080]">
                    <span className="size-[10px] rounded-full bg-[#FF0080]" />
                  </span>
                ) : (
                  <img
                    src="/images/appointment/radio-circle.svg"
                    alt=""
                    className="size-[20px] shrink-0"
                  />
                )}
                <span className="text-[15px] text-[#333333]">{option}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Question 2: Night Cream Usage */}
      <div className="rounded-[12px] border border-[#E7DEE3] bg-white px-5 py-5 sm:px-[28px] sm:py-[24px]">
        <p className="text-[15px] leading-[26px] text-[#292129] sm:text-[16px]">
          আপনি কি এখন কোনো নাইট ক্রিম ব্যবহার করছেন বা এর আগে ব্যবহার করেছেন?
        </p>

        <div className="mt-3 flex flex-col gap-3">
          {NIGHT_CREAM_CHOICES.map((option) => {
            const selected = formData.nightCreamUsed === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => onUpdate({ nightCreamUsed: option })}
                className="flex w-fit cursor-pointer items-center gap-3 text-left"
              >
                {selected ? (
                  <span className="flex size-[20px] shrink-0 items-center justify-center rounded-full border-2 border-[#FF0080]">
                    <span className="size-[10px] rounded-full bg-[#FF0080]" />
                  </span>
                ) : (
                  <img
                    src="/images/appointment/radio-circle.svg"
                    alt=""
                    className="size-[20px] shrink-0"
                  />
                )}
                <span className="text-[15px] text-[#333333]">{option}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Question 3: Current Skincare Products */}
      <div className="rounded-[12px] border border-[#E7DEE3] bg-white px-5 py-5 sm:px-[28px] sm:py-[24px]">
        <label
          htmlFor="appt-products"
          className="block text-[15px] leading-[26px] text-[#292129] sm:text-[16px]"
        >
          বর্তমানে স্কিন-এ কী কী প্রোডাক্ট ব্যবহার করছেন? দয়া করে উল্লেখ করুন-
        </label>
        <div className="mt-2 pb-4 pt-2">
          <input
            id="appt-products"
            type="text"
            value={formData.currentProducts}
            onChange={(e) => onUpdate({ currentProducts: e.target.value })}
            placeholder="Your answer"
            className="w-full border-b border-[#E7DEE3] bg-transparent pb-2 text-[14px] text-[#292129] placeholder-[#9E8C99] outline-none transition-colors focus:border-[#FF0080]"
          />
        </div>
      </div>

      {/* Question 4: Skin Photo Upload Box matching Figma 434:2004 */}
      <div className="rounded-[12px] border border-[#E7DEE3] bg-white px-5 py-5 sm:px-[28px] sm:py-[24px]">
        <div className="flex items-start gap-1 text-[15px] leading-[26px] sm:text-[16px]">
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
      </div>

      {/* Contact Helper Card matching Figma 434:2014 */}
      <div className="rounded-[12px] border border-[#E7DEE3] bg-white px-5 py-5 text-[15px] sm:px-[28px] sm:py-[24px]">
        <p className="leading-[26px] text-[#333333]">
          যে কোন সময় যে কোন প্রয়োজনে কন্টাক্ট করুন আমাদের সাথে;
        </p>
        <div className="mt-2 flex flex-col gap-2 font-medium text-[#FF0080]">
          <a
            href="https://m.me/bbqkshop"
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit underline underline-offset-4 hover:text-[#d9006c]"
          >
            Messenger
          </a>
          <a
            href="https://wa.me/8801723914141"
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit underline underline-offset-4 hover:text-[#d9006c]"
          >
            WhatsApp
          </a>
        </div>
      </div>

      {error ? (
        <p className="rounded-[8px] border border-[#F04438]/25 bg-[#FEF3F2] px-4 py-2.5 text-[13.5px] font-medium text-[#D92D20]">
          {error}
        </p>
      ) : null}

      {/* Footer Actions matching Figma 434:2018 */}
      <div className="flex flex-wrap items-center justify-between gap-3 py-2">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="cursor-pointer rounded-[8px] border border-[#E7DEE3] bg-white px-7 py-3 text-[15px] font-semibold text-[#FF0080] transition hover:border-[#FF0080]/40 sm:px-8"
          >
            Back
          </button>

          <button
            type="submit"
            className="cursor-pointer rounded-[8px] bg-[#FF0080] px-7 py-3 text-[15px] font-semibold text-white transition hover:bg-[#e50073] sm:px-8"
          >
            Submit
          </button>
        </div>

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
