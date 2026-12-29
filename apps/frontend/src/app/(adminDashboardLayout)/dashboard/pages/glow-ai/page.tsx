"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { CmsStatsRow, CmsToggle } from "../_components/WebPageUi";

interface QuizQuestion {
  id: string;
  code: string;
  type: "Single Select" | "Multi Select · up to 3";
  question: string;
  subtitle: string;
  options: string[];
}

const INITIAL_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    code: "Q1",
    type: "Single Select",
    question: "How would you describe your skin?",
    subtitle: "Think about how your face feels a couple of hours after washing it.",
    options: [
      "Normal",
      "Oily",
      "Dry",
      "Damaged",
      "Sensitive",
      "Combination",
      "Acne-Prone",
      "Mature",
      "Chemically Treated",
      "Dehydrated",
    ],
  },
  {
    id: "q2",
    code: "Q2",
    type: "Multi Select · up to 3",
    question: "What would you like to work on?",
    subtitle: "Pick up to 3 — we build the routine around these.",
    options: [
      "Hydration",
      "Acne/Pimples Treatment",
      "Anti Aging/ Wrinkle Care",
      "Blackheads & Whiteheads Care",
      "Brightening Solution",
      "Dark Circles Treatment",
      "Dullness & Dehydration Solution",
      "Large Pores/Scars Solution",
      "Oil & Sebum Control",
      "Pigmentation/Melasma Solution",
      "Redness/Rashes Solution",
    ],
  },
  {
    id: "q3",
    code: "Q3",
    type: "Single Select",
    question: "Does your skin react easily?",
    subtitle: "Stinging, redness or breakouts when you try something new.",
    options: ["Rarely", "Sometimes", "Often"],
  },
  {
    id: "q4",
    code: "Q4",
    type: "Single Select",
    question: "Which age group are you in?",
    subtitle: "This helps us weigh anti-ageing steps appropriately.",
    options: ["Under 20", "20 - 29", "30 - 39", "40 - 49", "50 and above"],
  },
  {
    id: "q5",
    code: "Q5",
    type: "Single Select",
    question: "What kind of routine do you prefer?",
    subtitle: "Choose how many daily steps fit your schedule.",
    options: ["Just the essentials (4 steps)", "Full routine (6 steps)"],
  },
  {
    id: "q6",
    code: "Q6",
    type: "Single Select",
    question: "What's your budget per product?",
    subtitle: "We'll prioritise picks that fit, not force them.",
    options: ["Under ৳1000", "৳1000 - ৳2000", "৳3000 - ৳4000", "No limit"],
  },
];

export default function AdminGlowAiPage() {
  const [questions, setQuestions] =
    useState<QuizQuestion[]>(INITIAL_QUESTIONS);
  const [collectLead, setCollectLead] = useState(true);
  const [showRecommendations, setShowRecommendations] = useState(true);
  const [sendSms, setSendSms] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const totalOptions = questions.reduce((sum, q) => sum + q.options.length, 0);

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const handleAddQuestion = () => {
    const nextNum = questions.length + 1;
    setQuestions((prev) => [
      ...prev,
      {
        id: `q-${Date.now()}`,
        code: `Q${nextNum}`,
        type: "Single Select",
        question: "New skin quiz question",
        subtitle: "Add a short helper sentence for customers.",
        options: ["Option 1", "Option 2"],
      },
    ]);
    showNotice(`Question Q${nextNum} added.`);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[22px] font-semibold leading-normal text-[#292129] sm:text-[24px]">
            Glow Ai
          </h1>
          <p className="text-[13px] font-normal text-[#6B616B] sm:text-[14px]">
            Manage the skin quiz — questions, answers and result settings
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddQuestion}
          className="inline-flex h-[40px] cursor-pointer items-center gap-2 self-start rounded-[8px] bg-[#FF0080] px-[18px] text-[13.5px] font-semibold text-white hover:bg-[#E00070] sm:self-auto"
        >
          <Plus className="size-4" />
          Add Question
        </button>
      </header>

      <CmsStatsRow
        items={[
          { label: "Total Questions", value: String(questions.length) },
          { label: "Answer Options", value: String(totalOptions) },
          { label: "Quiz Completed", value: "1,240" },
        ]}
      />

      {toast && (
        <div
          role="status"
          className="rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-2.5 text-[13px] font-medium text-[#15803D]"
        >
          {toast}
        </div>
      )}

      {/* Question Cards */}
      <div className="flex flex-col gap-[16px]">
        {questions.map((q) => {
          const isMulti = q.type.startsWith("Multi");
          return (
            <section
              key={q.id}
              className="flex flex-col gap-[12px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-[10px]">
                  <span className="inline-flex h-[26px] min-w-[36px] items-center justify-center rounded-[6px] bg-[#FF0080] px-2 text-[12px] font-semibold text-white">
                    {q.code}
                  </span>
                  <span className="rounded-full bg-[#FFE6F2] px-3 py-1 text-[11.5px] font-semibold text-[#FF0080]">
                    {q.type}
                  </span>
                </div>

                <div className="flex items-center gap-[8px]">
                  <button
                    type="button"
                    onClick={() => showNotice(`Editing ${q.code}`)}
                    className="inline-flex h-[32px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[#C7B8C1] bg-white px-3 text-[12.5px] font-medium text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                  >
                    <Pencil className="size-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setQuestions((prev) =>
                        prev.filter((item) => item.id !== q.id),
                      )
                    }
                    aria-label={`Delete ${q.code}`}
                    className="flex size-[32px] cursor-pointer items-center justify-center rounded-[8px] border border-[#FECACA] bg-white text-[#F04438] hover:bg-[#FEF2F2]"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>

              <div>
                <h2 className="text-[16px] font-semibold text-[#292129]">
                  {q.question}
                </h2>
                <p className="mt-0.5 text-[12.5px] text-[#6B616B]">
                  {q.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-[10px] pt-1 sm:grid-cols-2 lg:grid-cols-4">
                {q.options.map((opt) => (
                  <div
                    key={opt}
                    className="flex items-center gap-[10px] rounded-[8px] border border-[#E7DEE3] bg-[#FCF8FA] px-[12px] py-[10px] text-[12.5px] text-[#292129]"
                  >
                    <span
                      className={`size-[14px] shrink-0 border border-[#C7B8C1] bg-white ${
                        isMulti ? "rounded-[4px]" : "rounded-full"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{opt}</span>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Result Settings Card */}
      <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
        <h2 className="text-[16px] font-semibold text-[#292129]">
          Result Settings
        </h2>

        {[
          {
            label: "Collect name & mobile number before the quiz",
            checked: collectLead,
            onChange: setCollectLead,
          },
          {
            label: "Show product recommendations in the result",
            checked: showRecommendations,
            onChange: setShowRecommendations,
          },
          {
            label: "Send the routine by SMS",
            checked: sendSms,
            onChange: setSendSms,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-4 border-t border-[#F0E7EC] pt-3 first:border-t-0 first:pt-0 text-[13.5px] text-[#292129]"
          >
            <span>{item.label}</span>
            <CmsToggle
              checked={item.checked}
              onChange={item.onChange}
              label={item.label}
            />
          </div>
        ))}
      </section>
    </div>
  );
}
