"use client";

import { useState, type FormEvent } from "react";
import { Check, Sparkles } from "lucide-react";
import UserPageHeader from "../../_components/UserPageHeader";

const SKIN_TYPES = [
  "Oily",
  "Dry",
  "Combination",
  "Normal",
  "Sensitive",
] as const;

const SKIN_CONCERNS = [
  "Acne & Blemishes",
  "Dark Spots & Hyperpigmentation",
  "Dryness & Dehydration",
  "Fine Lines & Aging",
  "Enlarged Pores",
  "Redness & Sensitivity",
  "Dullness & Uneven Tone",
] as const;

const SENSITIVITY_LEVELS = ["Low", "Moderate", "High"] as const;

export default function UserSkinProfilePage() {
  const [skinType, setSkinType] = useState<string>("Combination");
  const [concerns, setConcerns] = useState<string[]>([
    "Acne & Blemishes",
    "Enlarged Pores",
  ]);
  const [sensitivity, setSensitivity] = useState<string>("Moderate");
  const [routineGoal, setRoutineGoal] = useState(
    "Glass skin hydration with lightweight non-comedogenic SPF and gentle BHA exfoliation.",
  );
  const [toast, setToast] = useState<string | null>(null);

  const toggleConcern = (concern: string) => {
    setConcerns((prev) =>
      prev.includes(concern)
        ? prev.filter((c) => c !== concern)
        : [...prev, concern],
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setToast("Your K-Beauty skin profile has been saved.");
    setTimeout(() => setToast(null), 2600);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <UserPageHeader
        title="Skin Profile"
        subtitle="Personalize your skin type, concerns, and routine preferences for tailored K-Beauty picks."
      />

      {toast && (
        <div className="flex w-full items-center gap-2 rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]">
          <Check className="size-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex w-full flex-col gap-[20px] rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]"
      >
        <div className="flex items-center gap-2.5 border-b border-[#E7DEE3] pb-4">
          <span className="flex size-9 items-center justify-center rounded-[8px] bg-[#FFE6F2] text-[#FF0080]">
            <Sparkles className="size-4" />
          </span>
          <div>
            <h2 className="text-[15.5px] font-semibold text-[#292129]">
              My Skin Assessment
            </h2>
            <p className="text-[12.5px] text-[#6B616B]">
              Used by Glow AI and our skincare advisors to match products.
            </p>
          </div>
        </div>

        {/* Skin Type */}
        <div className="flex flex-col gap-[10px]">
          <label className="text-[13.5px] font-medium text-[#292129]">
            Primary Skin Type
          </label>
          <div className="flex flex-wrap gap-[10px]">
            {SKIN_TYPES.map((type) => {
              const active = skinType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSkinType(type)}
                  className={`h-[38px] cursor-pointer rounded-[8px] border px-4 text-[13px] font-medium transition-colors ${
                    active
                      ? "border-[#FF0080] bg-[#FF0080] text-white"
                      : "border-[#E7DEE3] bg-white text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skin Concerns */}
        <div className="flex flex-col gap-[10px]">
          <label className="text-[13.5px] font-medium text-[#292129]">
            Skin Concerns (Select all that apply)
          </label>
          <div className="flex flex-wrap gap-[10px]">
            {SKIN_CONCERNS.map((concern) => {
              const active = concerns.includes(concern);
              return (
                <button
                  key={concern}
                  type="button"
                  onClick={() => toggleConcern(concern)}
                  className={`h-[36px] cursor-pointer rounded-full border px-4 text-[12.5px] font-medium transition-colors ${
                    active
                      ? "border-[#FF0080] bg-[#FFE6F2] text-[#FF0080]"
                      : "border-[#E7DEE3] bg-white text-[#6B616B] hover:border-[#FF0080] hover:text-[#292129]"
                  }`}
                >
                  {concern}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sensitivity */}
        <div className="flex flex-col gap-[10px]">
          <label className="text-[13.5px] font-medium text-[#292129]">
            Sensitivity Level
          </label>
          <div className="flex flex-wrap gap-[10px]">
            {SENSITIVITY_LEVELS.map((level) => {
              const active = sensitivity === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSensitivity(level)}
                  className={`h-[38px] cursor-pointer rounded-[8px] border px-4 text-[13px] font-medium transition-colors ${
                    active
                      ? "border-[#FF0080] bg-[#FF0080] text-white"
                      : "border-[#E7DEE3] bg-white text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                  }`}
                >
                  {level}
                </button>
              );
            })}
          </div>
        </div>

        {/* Routine Goal */}
        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor="routine-goal"
            className="text-[13.5px] font-medium text-[#292129]"
          >
            Skincare Routine Goal
          </label>
          <textarea
            id="routine-goal"
            rows={3}
            value={routineGoal}
            onChange={(e) => setRoutineGoal(e.target.value)}
            className="rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] py-[10px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
          />
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="submit"
            className="inline-flex h-[42px] cursor-pointer items-center justify-center rounded-[8px] bg-[#FF0080] px-[22px] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#e00070]"
          >
            Save Skin Profile
          </button>
        </div>
      </form>
    </div>
  );
}
