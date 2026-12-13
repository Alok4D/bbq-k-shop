"use client";

import React, { useState } from "react";
import type { GlowAiUserInfo } from "./glowAiData";

interface GlowAiIntroCardProps {
  initialValue: GlowAiUserInfo;
  onStart: (userInfo: GlowAiUserInfo) => void;
}

export function GlowAiIntroCard({ initialValue, onStart }: GlowAiIntroCardProps) {
  const [name, setName] = useState(initialValue.name);
  const [mobile, setMobile] = useState(initialValue.mobile);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim();
    const digitsOnly = mobile.replace(/\D/g, "");

    if (!trimmedName) {
      setError("Please enter your name so we can personalize your routine.");
      return;
    }

    if (digitsOnly.length !== 11 || !digitsOnly.startsWith("01")) {
      setError("Please enter a valid 11-digit mobile number starting with 01.");
      return;
    }

    setError("");
    onStart({ name: trimmedName, mobile: digitsOnly });
  }

  return (
    <section className="mx-auto w-full max-w-[1286px] px-4 py-10 sm:py-16">
      <div className="mx-auto flex w-full max-w-[640px] flex-col items-center gap-8 sm:gap-10">
        <div className="flex w-full flex-col items-center gap-2.5 text-center">
          <p className="text-[12px] tracking-[0.06em] text-[#FF0080] sm:text-[14px]">
            GLOW AI · YOUR PERSONAL SKIN ADVISOR
          </p>
          <h1 className="text-[28px] font-medium leading-[1.15] text-[#333333] sm:text-[38px] md:text-[44px] md:leading-[1.12]">
            First, who are we building this for?
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-full rounded-[20px] border border-[#333333]/20 bg-white p-5 shadow-[0_8px_11px_0_rgba(217,51,115,0.06)] sm:p-7"
          noValidate
        >
          <div className="flex flex-col gap-6 sm:gap-7">
            <div className="flex flex-col gap-5 sm:gap-6">
              <div className="flex flex-col gap-2">
                <h2 className="text-[18px] font-medium leading-[1.3] text-[#292129] sm:text-[20px]">
                  First, who are we building this for?
                </h2>
                <p className="text-[14px] leading-[1.45] text-[#52454D] sm:text-[16px]">
                  Glow AI needs a name and a mobile number before starting — that way
                  we can send your routine over if you lose the page.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="glow-ai-name"
                    className="text-[13px] font-medium text-[#292129]"
                  >
                    Your name
                  </label>
                  <input
                    id="glow-ai-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="e.g. Rina Akter"
                    className="h-[48px] w-full rounded-[8px] border border-[#333333]/20 bg-white px-4 text-[14px] text-[#333333] outline-none transition placeholder:text-[#52454D]/65 focus:border-[#FF0080] sm:text-[15px]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="glow-ai-mobile"
                    className="text-[13px] font-medium text-[#292129]"
                  >
                    Mobile number
                  </label>
                  <input
                    id="glow-ai-mobile"
                    type="tel"
                    inputMode="numeric"
                    maxLength={11}
                    value={mobile}
                    onChange={(e) => {
                      const next = e.target.value.replace(/[^\d]/g, "");
                      setMobile(next);
                      if (error) setError("");
                    }}
                    placeholder="01712345678"
                    className="h-[48px] w-full rounded-[8px] border border-[#333333]/20 bg-white px-4 text-[14px] text-[#333333] outline-none transition placeholder:text-[#52454D]/65 focus:border-[#FF0080] sm:text-[15px]"
                  />
                  <p className="text-[12px] text-[#52454D]">
                    11 digits, starting 01 — e.g. 01712345678
                  </p>
                </div>

                {error ? (
                  <p className="rounded-[8px] bg-[#FF0080]/8 px-3 py-2 text-[13px] font-medium text-[#D9006C]">
                    {error}
                  </p>
                ) : null}

                <p className="text-[12px] text-[#52454D]">
                  We use this only to send your routine and skincare help.
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="flex h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[27px] bg-[#FF0080] px-6 text-[16px] font-medium text-white transition hover:bg-[#e50073] active:scale-[0.99]"
            >
              <span>Start the quiz</span>
              <span className="flex size-[18px] items-center justify-center">
                <img
                  src="/images/glow-ai/start-arrow.svg"
                  alt=""
                  className="h-[14px] w-[11.5px] -rotate-90 object-contain"
                />
              </span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
