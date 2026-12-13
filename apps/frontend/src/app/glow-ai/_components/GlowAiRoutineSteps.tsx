import React from "react";
import type { RoutineStepGroup } from "./glowAiData";
import { GlowAiRoutineProductCard } from "./GlowAiRoutineProductCard";

interface GlowAiRoutineStepsProps {
  steps: RoutineStepGroup[];
}

export function GlowAiRoutineSteps({ steps }: GlowAiRoutineStepsProps) {
  return (
    <div className="flex flex-col gap-12 sm:gap-16">
      {steps.map((step) => (
        <section key={step.id} className="flex flex-col gap-6 sm:gap-7">
          <div className="flex flex-col gap-2.5 sm:gap-3">
            <div className="flex flex-wrap items-center gap-3 sm:gap-5">
              <h2 className="text-[28px] font-medium leading-[1.2] text-[#333333] sm:text-[40px]">
                {step.title}
              </h2>
              <span className="inline-flex items-center justify-center rounded-[160px] border border-[#FF0080]/60 bg-white px-4 py-1.5 text-[13px] text-[#333333]/80 sm:py-2 sm:text-[14px]">
                {step.scheduleLabel}
              </span>
            </div>

            <p className="max-w-[700px] text-[15px] leading-[1.45] text-[#333333] sm:text-[18px]">
              {step.description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {step.products.map((match) => (
              <GlowAiRoutineProductCard
                key={`${step.id}-${match.product.id}`}
                item={match}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
