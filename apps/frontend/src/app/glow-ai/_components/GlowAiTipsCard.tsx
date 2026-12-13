import React from "react";
import { GLOW_AI_TIPS } from "./glowAiData";

export function GlowAiTipsCard() {
  return (
    <section className="w-full rounded-[12px] bg-[#FDEFF6] p-5 sm:p-[22px]">
      <div className="flex flex-col gap-4">
        <h2 className="text-[17px] font-medium leading-[1.35] text-[#292129] sm:text-[18px]">
          Getting the most out of this
        </h2>

        <ul className="flex flex-col gap-3 text-[14px] leading-[1.55] text-[#52454D]">
          {GLOW_AI_TIPS.map((tip) => (
            <li key={tip} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-[7px] size-[5px] shrink-0 rounded-full bg-[#52454D]"
              />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
