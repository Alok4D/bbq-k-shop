"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  formatBudgetLabel,
  type GlowAiAnswers,
  type GlowAiUserInfo,
} from "./glowAiData";

interface GlowAiResultBannerProps {
  userInfo: GlowAiUserInfo;
  answers: GlowAiAnswers;
  stepCount: number;
  productCount: number;
  onStartOver: () => void;
}

export function GlowAiResultBanner({
  userInfo,
  answers,
  stepCount,
  productCount,
  onStartOver,
}: GlowAiResultBannerProps) {
  const [copied, setCopied] = useState(false);

  const selectedConcerns =
    answers.concerns.length > 0 ? answers.concerns : ["Hydration", "Barrier Care"];

  const tags = [
    answers.skinType,
    ...selectedConcerns,
    answers.ageGroup,
    formatBudgetLabel(answers.budget),
  ];

  async function handleShare() {
    const summaryText = `${
      userInfo.name ? `${userInfo.name}'s ` : ""
    }Glow AI Routine (${stepCount} steps): ${answers.skinType} skin, focusing on ${selectedConcerns.join(
      ", ",
    )}.`;
    const shareUrl =
      typeof window !== "undefined" ? window.location.href : "";

    try {
      if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: "My Glow AI Skincare Routine — BBQ K Shop",
          text: summaryText,
          url: shareUrl,
        });
        return;
      }
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(`${summaryText}\n${shareUrl}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // User dismissed native share dialog
    }
  }

  return (
    <div className="relative w-full overflow-hidden rounded-[20px] sm:rounded-[24px]">
      <img
        src="/images/glow-ai/routine-banner-bg.png"
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      <div className="relative z-10 flex flex-col gap-6 px-5 py-7 sm:gap-8 sm:px-8 sm:py-9 md:px-10 md:py-10">
        <div className="flex max-w-[780px] flex-col gap-5 sm:gap-6">
          <div className="flex flex-col gap-2 sm:gap-2.5">
            <p className="text-[14px] leading-[1.3] text-[#FF0080] sm:text-[16px]">
              {userInfo.name ? `${userInfo.name}’s Routine` : "Your Routine"}
            </p>
            <h1 className="text-[20px] font-medium leading-[1.3] text-[#333333] sm:text-[26px]">
              For {answers.skinType.toLowerCase()} skin working on{" "}
              {selectedConcerns.join(", ")}
            </h1>
            <p className="text-[14px] leading-[1.45] text-[#52454D] sm:text-[16px]">
              {productCount} products across {stepCount} steps, picked from our
              catalogue to match your answers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-[10px]">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-[42px] bg-white px-4 py-1.5 text-[12px] leading-[1.4] text-[#FF0080]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onStartOver}
            className="flex cursor-pointer items-center gap-2 rounded-[42px] bg-white px-5 py-3 text-[14px] text-[#FF0080] transition hover:bg-[#FFF5FA]"
          >
            <img
              src="/images/glow-ai/refresh.svg"
              alt=""
              className="size-[18px] shrink-0"
            />
            <span>Start over</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="flex cursor-pointer items-center gap-2 rounded-[42px] bg-[#FF0080] px-5 py-3 text-[14px] text-white transition hover:bg-[#e50073]"
          >
            <img
              src="/images/glow-ai/share.svg"
              alt=""
              className="size-[18px] shrink-0"
            />
            <span>{copied ? "Link copied!" : "Share routine"}</span>
          </button>

          <Link
            href="/products"
            className="flex items-center justify-center rounded-[42px] bg-white px-5 py-3 text-[14px] text-[#333333] transition hover:bg-[#FFF5FA]"
          >
            Browse everything
          </Link>
        </div>
      </div>
    </div>
  );
}
