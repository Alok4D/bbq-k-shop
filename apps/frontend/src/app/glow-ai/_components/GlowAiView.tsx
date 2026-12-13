"use client";

import React, { useMemo, useState } from "react";
import {
  DEFAULT_GLOW_AI_ANSWERS,
  buildRoutineRecommendations,
  type GlowAiAnswers,
  type GlowAiStep,
  type GlowAiUserInfo,
} from "./glowAiData";
import { GlowAiIntroCard } from "./GlowAiIntroCard";
import { GlowAiQuizStep } from "./GlowAiQuizStep";
import { GlowAiResultBanner } from "./GlowAiResultBanner";
import { GlowAiRoutineSteps } from "./GlowAiRoutineSteps";
import { GlowAiTipsCard } from "./GlowAiTipsCard";

export default function GlowAiView() {
  const [step, setStep] = useState<GlowAiStep>(0);
  const [userInfo, setUserInfo] = useState<GlowAiUserInfo>({
    name: "",
    mobile: "",
  });
  const [answers, setAnswers] = useState<GlowAiAnswers>(DEFAULT_GLOW_AI_ANSWERS);

  const routineSteps = useMemo(
    () => buildRoutineRecommendations(answers),
    [answers],
  );

  const totalProducts = useMemo(
    () => routineSteps.reduce((sum, group) => sum + group.products.length, 0),
    [routineSteps],
  );

  function goToStep(nextStep: GlowAiStep) {
    setStep(nextStep);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleStartQuiz(info: GlowAiUserInfo) {
    setUserInfo(info);
    goToStep(1);
  }

  function handleUpdateAnswers(patch: Partial<GlowAiAnswers>) {
    setAnswers((prev) => ({ ...prev, ...patch }));
  }

  function handleStartOver() {
    setAnswers(DEFAULT_GLOW_AI_ANSWERS);
    goToStep(0);
  }

  if (step === 0) {
    return (
      <div className="bg-white">
        <GlowAiIntroCard initialValue={userInfo} onStart={handleStartQuiz} />
      </div>
    );
  }

  if (step >= 1 && step <= 6) {
    return (
      <div className="bg-white">
        <GlowAiQuizStep
          step={step as 1 | 2 | 3 | 4 | 5 | 6}
          answers={answers}
          onUpdateAnswers={handleUpdateAnswers}
          onBack={() => goToStep((step - 1) as GlowAiStep)}
          onNext={() => goToStep((step + 1) as GlowAiStep)}
        />
      </div>
    );
  }

  return (
    <div className="bg-white">
      <div className="mx-auto flex w-full max-w-[1286px] flex-col gap-10 px-4 py-8 sm:gap-12 sm:py-12">
        <GlowAiResultBanner
          userInfo={userInfo}
          answers={answers}
          stepCount={routineSteps.length}
          productCount={totalProducts}
          onStartOver={handleStartOver}
        />

        <GlowAiRoutineSteps steps={routineSteps} />

        <GlowAiTipsCard />
      </div>
    </div>
  );
}
