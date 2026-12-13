"use client";

import React, { useEffect, useState } from "react";
import {
  AGE_GROUP_OPTIONS,
  BUDGET_OPTIONS,
  CONCERN_OPTIONS,
  REACTIVITY_OPTIONS,
  ROUTINE_SIZE_OPTIONS,
  SKIN_TYPE_OPTIONS,
  type AgeGroupOption,
  type BudgetOption,
  type GlowAiAnswers,
  type ReactivityOption,
  type RoutineSizeOption,
  type SkinTypeOption,
} from "./glowAiData";

interface GlowAiQuizStepProps {
  step: 1 | 2 | 3 | 4 | 5 | 6;
  answers: GlowAiAnswers;
  onUpdateAnswers: (patch: Partial<GlowAiAnswers>) => void;
  onBack: () => void;
  onNext: () => void;
}

const QUESTION_META: Record<
  1 | 2 | 3 | 4 | 5 | 6,
  { title: string; subtitle: string }
> = {
  1: {
    title: "How would you describe your skin?",
    subtitle: "Think about how your face feels a couple of hours after washing it.",
  },
  2: {
    title: "What would you like to work on?",
    subtitle: "Pick up to 3 — we build the routine around these.",
  },
  3: {
    title: "Does your skin react easily?",
    subtitle: "Stinging, redness or breakouts when you try something new.",
  },
  4: {
    title: "Which age group are you in?",
    subtitle: "This helps us weigh anti-ageing steps appropriately.",
  },
  5: {
    title: "How many steps do you prefer?",
    subtitle: "Choose a streamlined routine or a complete multi-step routine.",
  },
  6: {
    title: "What's your budget per product?",
    subtitle: "We'll prioritise picks that fit, not force them.",
  },
};

export function GlowAiQuizStep({
  step,
  answers,
  onUpdateAnswers,
  onBack,
  onNext,
}: GlowAiQuizStepProps) {
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const meta = QUESTION_META[step];

  function speakText(text: string) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    window.speechSynthesis.cancel();
    if (!soundEnabled) {
      setIsSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.98;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [step]);

  function handleListen() {
    if (!soundEnabled) {
      setSoundEnabled(true);
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(
        `Question ${step} of 6. ${meta.title} ${meta.subtitle}`,
      );
      utterance.rate = 0.98;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    }
  }

  function handleReplay() {
    speakText(`${meta.title}. ${meta.subtitle}`);
  }

  function handleToggleSound() {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (!next && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }

  function handleToggleConcern(concern: string) {
    const exists = answers.concerns.includes(concern);
    if (exists) {
      onUpdateAnswers({
        concerns: answers.concerns.filter((item) => item !== concern),
      });
      return;
    }
    if (answers.concerns.length >= 3) {
      onUpdateAnswers({
        concerns: [...answers.concerns.slice(1), concern],
      });
      return;
    }
    onUpdateAnswers({ concerns: [...answers.concerns, concern] });
  }

  const wrapperWidthClass = step === 1 ? "max-w-[1282px]" : "max-w-[1000px]";

  return (
    <section className="mx-auto w-full px-4 py-8 sm:py-12">
      <div className={`mx-auto flex w-full flex-col gap-6 ${wrapperWidthClass}`}>
        <div className="flex w-full flex-col gap-6 border-b border-[#333333]/20 pb-6 sm:gap-7">
          {/* Header, Audio Controls, Progress Bar & Heading (centered at max 1000px on Q1 like Figma) */}
          <div className="mx-auto flex w-full max-w-[1000px] flex-col gap-6 sm:gap-7">
            <div className="flex w-full flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[14px] text-[#FF0080]">
                  <span>Question </span>
                  <span className="font-medium">{step}</span>
                  <span> of 6</span>
                </p>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={handleListen}
                    className={`flex cursor-pointer items-center gap-1 rounded-[16px] border px-3 py-1.5 text-[12px] transition sm:px-3.5 ${
                      isSpeaking
                        ? "border-[#FF0080]/50 bg-[#FF0080]/[0.05] text-[#FF0080]"
                        : "border-[#333333]/20 bg-white text-[#52454D] hover:border-[#FF0080]/40"
                    }`}
                  >
                    <img
                      src="/images/glow-ai/voice-listen.svg"
                      alt=""
                      className="size-[16px] shrink-0 object-contain sm:size-[18px]"
                    />
                    <span>Listen</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReplay}
                    className="flex cursor-pointer items-center gap-1 rounded-[16px] border border-[#333333]/20 bg-white px-3 py-1.5 text-[12px] text-[#52454D] transition hover:border-[#FF0080]/40 sm:px-3.5"
                  >
                    <img
                      src="/images/glow-ai/voice-replay.svg"
                      alt=""
                      className="size-[16px] shrink-0 object-contain sm:size-[18px]"
                    />
                    <span>Replay</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleSound}
                    className={`flex cursor-pointer items-center gap-1 rounded-[16px] border px-3 py-1.5 text-[12px] transition sm:px-3.5 ${
                      soundEnabled
                        ? "border-[#333333]/20 bg-white text-[#52454D] hover:border-[#FF0080]/40"
                        : "border-[#333333]/15 bg-[#F5F5F5] text-[#7A6F77]"
                    }`}
                  >
                    <img
                      src="/images/glow-ai/voice-sound.svg"
                      alt=""
                      className="size-[16px] shrink-0 object-contain sm:size-[18px]"
                    />
                    <span>{soundEnabled ? "Sound on" : "Sound off"}</span>
                  </button>
                </div>
              </div>

              <div className="flex w-full gap-[5px]" aria-label={`Step ${step} of 6`}>
                {[1, 2, 3, 4, 5, 6].map((segment) => (
                  <div
                    key={segment}
                    className={`h-[6px] flex-1 rounded-[3px] transition-colors ${
                      segment <= step ? "bg-[#FF0080]" : "bg-[#FF0080]/12"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <h1 className="text-[22px] font-semibold leading-[1.35] text-[#292129] sm:text-[28px] sm:leading-[1.4]">
                {meta.title}
              </h1>
              <p className="text-[14px] leading-[1.5] text-[#6B616B] sm:text-[16px]">
                {meta.subtitle}
              </p>
            </div>
          </div>

          {/* Options Body */}
          {step === 1 && (
            <div className="grid grid-cols-2 gap-3 sm:gap-[18px] md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {SKIN_TYPE_OPTIONS.map((option) => {
                const selected = answers.skinType === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() =>
                      onUpdateAnswers({ skinType: option.value as SkinTypeOption })
                    }
                    className={`group flex h-[250px] cursor-pointer flex-col overflow-hidden rounded-[12px] border text-left transition sm:h-[309px] ${
                      selected
                        ? "border-[#FF0080] bg-[#F2E5EB] shadow-[0_6px_18px_rgba(255,0,128,0.12)]"
                        : "border-[#333333]/20 bg-[#F2E5EB] hover:border-[#FF0080]/60"
                    }`}
                  >
                    <div className="relative flex-1 overflow-hidden">
                      <img
                        src={option.image}
                        alt={option.label}
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex h-[46px] shrink-0 items-center gap-2 bg-white px-3.5 sm:h-[49px]">
                      <img
                        src={
                          selected
                            ? "/images/glow-ai/radio-selected.svg"
                            : "/images/glow-ai/radio-unselected.svg"
                        }
                        alt=""
                        className="size-[14px] shrink-0"
                      />
                      <span className="truncate text-[14px] font-medium text-[#333333] sm:text-[16px]">
                        {option.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5">
              {CONCERN_OPTIONS.map((concern) => {
                const selected = answers.concerns.includes(concern);
                return (
                  <button
                    key={concern}
                    type="button"
                    onClick={() => handleToggleConcern(concern)}
                    className={`flex min-h-[52px] cursor-pointer items-center gap-3.5 rounded-[8px] border px-4 py-3 text-left transition ${
                      selected
                        ? "border-[#FF0080]/60 bg-[#FF0080]/[0.04]"
                        : "border-[#333333]/20 bg-white hover:border-[#FF0080]/40"
                    }`}
                  >
                    <span
                      className={`flex size-[18px] shrink-0 items-center justify-center rounded-[2px] border transition ${
                        selected
                          ? "border-[#FF0080] bg-[#FF0080]"
                          : "border-[#333333]/35 bg-white"
                      }`}
                    >
                      {selected ? (
                        <img
                          src="/images/glow-ai/check-white.svg"
                          alt=""
                          className="size-[14px]"
                        />
                      ) : null}
                    </span>
                    <span className="text-[15px] leading-[1.4] text-[#333333] sm:text-[16px]">
                      {concern}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {step === 3 && (
            <div className="flex flex-col gap-4 sm:gap-6">
              {REACTIVITY_OPTIONS.map((option) => {
                const selected = answers.reactivity === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      onUpdateAnswers({ reactivity: option as ReactivityOption })
                    }
                    className={`flex min-h-[52px] w-full cursor-pointer items-center gap-3.5 rounded-[8px] border px-4 py-3 text-left transition ${
                      selected
                        ? "border-[#FF0080]/60 bg-[#FF0080]/[0.04]"
                        : "border-[#333333]/20 bg-white hover:border-[#FF0080]/40"
                    }`}
                  >
                    <span
                      className={`flex size-[18px] shrink-0 items-center justify-center rounded-full border transition ${
                        selected
                          ? "border-[#FF0080] bg-[#FF0080]"
                          : "border-[#333333]/35 bg-white"
                      }`}
                    >
                      {selected ? (
                        <img
                          src="/images/glow-ai/check-white.svg"
                          alt=""
                          className="size-[14px]"
                        />
                      ) : null}
                    </span>
                    <span className="text-[15px] leading-[1.4] text-[#333333] sm:text-[16px]">
                      {option}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {step === 4 && (
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5">
              {AGE_GROUP_OPTIONS.map((option) => {
                const selected = answers.ageGroup === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() =>
                      onUpdateAnswers({ ageGroup: option as AgeGroupOption })
                    }
                    className={`flex min-h-[52px] cursor-pointer items-center gap-3.5 rounded-[8px] border px-4 py-3 text-left transition ${
                      selected
                        ? "border-[#FF0080]/60 bg-[#FF0080]/[0.04]"
                        : "border-[#333333]/20 bg-white hover:border-[#FF0080]/40"
                    }`}
                  >
                    <span
                      className={`flex size-[18px] shrink-0 items-center justify-center rounded-full border transition ${
                        selected
                          ? "border-[#FF0080] bg-[#FF0080]"
                          : "border-[#333333]/35 bg-white"
                      }`}
                    >
                      {selected ? (
                        <img
                          src="/images/glow-ai/check-white.svg"
                          alt=""
                          className="size-[14px]"
                        />
                      ) : null}
                    </span>
                    <span className="text-[15px] leading-[1.4] text-[#333333] sm:text-[16px]">
                      {option}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {step === 5 && (
            <div className="flex flex-col gap-4 sm:gap-6">
              {ROUTINE_SIZE_OPTIONS.map((option) => {
                const selected = answers.routineSize === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() =>
                      onUpdateAnswers({
                        routineSize: option.value as RoutineSizeOption,
                      })
                    }
                    className={`flex min-h-[52px] w-full cursor-pointer items-center gap-3.5 rounded-[8px] border px-4 py-3 text-left transition ${
                      selected
                        ? "border-[#FF0080]/60 bg-[#FF0080]/[0.04]"
                        : "border-[#333333]/20 bg-white hover:border-[#FF0080]/40"
                    }`}
                  >
                    <span
                      className={`flex size-[18px] shrink-0 items-center justify-center rounded-full border transition ${
                        selected
                          ? "border-[#FF0080] bg-[#FF0080]"
                          : "border-[#333333]/35 bg-white"
                      }`}
                    >
                      {selected ? (
                        <img
                          src="/images/glow-ai/check-white.svg"
                          alt=""
                          className="size-[14px]"
                        />
                      ) : null}
                    </span>
                    <span className="text-[15px] leading-[1.4] text-[#333333] sm:text-[16px]">
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {step === 6 && (
            <div className="flex flex-col gap-4 sm:gap-6">
              {BUDGET_OPTIONS.map((option) => {
                const selected = answers.budget === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() =>
                      onUpdateAnswers({ budget: option.value as BudgetOption })
                    }
                    className={`flex min-h-[52px] w-full cursor-pointer items-center gap-3.5 rounded-[8px] border px-4 py-3 text-left transition ${
                      selected
                        ? "border-[#FF0080]/60 bg-[#FF0080]/[0.04]"
                        : "border-[#333333]/20 bg-white hover:border-[#FF0080]/40"
                    }`}
                  >
                    <span
                      className={`flex size-[18px] shrink-0 items-center justify-center rounded-full border transition ${
                        selected
                          ? "border-[#FF0080] bg-[#FF0080]"
                          : "border-[#333333]/35 bg-white"
                      }`}
                    >
                      {selected ? (
                        <img
                          src="/images/glow-ai/check-white.svg"
                          alt=""
                          className="size-[14px]"
                        />
                      ) : null}
                    </span>
                    <span className="text-[15px] leading-[1.4] text-[#333333] sm:text-[16px]">
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Navigation Row */}
          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              onClick={onBack}
              className="flex cursor-pointer items-center gap-1.5 rounded-[60px] border border-[#333333]/20 bg-[#333333]/[0.04] px-5 py-2.5 text-[15px] font-medium text-[#333333]/80 transition hover:bg-[#333333]/[0.08] sm:text-[16px]"
            >
              <span className="flex size-[20px] items-center justify-center">
                <img
                  src="/images/glow-ai/arrow-left.svg"
                  alt=""
                  className="h-[14px] w-[11.5px] rotate-90 object-contain"
                />
              </span>
              <span>Back</span>
            </button>

            <button
              type="button"
              onClick={onNext}
              className="flex cursor-pointer items-center gap-1.5 rounded-[60px] border border-[#FF0080] bg-[#FF0080] px-5 py-2.5 text-[15px] font-medium text-white transition hover:bg-[#e50073] sm:text-[16px]"
            >
              <span>{step === 6 ? "See routine" : "Next"}</span>
              <span className="flex size-[20px] items-center justify-center">
                <img
                  src="/images/glow-ai/arrow-next.svg"
                  alt=""
                  className="h-[14px] w-[11.5px] -rotate-90 object-contain"
                />
              </span>
            </button>
          </div>
        </div>

        <p className="text-center text-[13px] leading-[1.5] text-[#333333] sm:text-[16px]">
          Suggestions are based on product tags in our catalogue and are not medical
          advice. See a dermatologist for persistent skin conditions.
        </p>
      </div>
    </section>
  );
}
