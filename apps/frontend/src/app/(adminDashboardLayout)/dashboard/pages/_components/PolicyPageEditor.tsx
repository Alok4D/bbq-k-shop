"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Check, ExternalLink, FileText, Plus, Trash2 } from "lucide-react";
import AdminPageHeader from "../../../_components/AdminPageHeader";

export interface PolicySectionItem {
  id: string;
  heading: string;
  content: string;
}

interface PolicyPageEditorProps {
  pageTitle: string;
  pageSubtitle: string;
  publicHref: string;
  initialHeroTitle: string;
  initialLastUpdated: string;
  initialSections: PolicySectionItem[];
}

export default function PolicyPageEditor({
  pageTitle,
  pageSubtitle,
  publicHref,
  initialHeroTitle,
  initialLastUpdated,
  initialSections,
}: PolicyPageEditorProps) {
  const [heroTitle, setHeroTitle] = useState(initialHeroTitle);
  const [lastUpdated, setLastUpdated] = useState(initialLastUpdated);
  const [sections, setSections] =
    useState<PolicySectionItem[]>(initialSections);
  const [toast, setToast] = useState<string | null>(null);

  const handleUpdateSection = (
    id: string,
    field: "heading" | "content",
    value: string,
  ) => {
    setSections((prev) =>
      prev.map((sec) => (sec.id === id ? { ...sec, [field]: value } : sec)),
    );
  };

  const handleAddSection = () => {
    setSections((prev) => [
      ...prev,
      {
        id: `sec-${Date.now()}`,
        heading: "",
        content: "",
      },
    ]);
  };

  const handleRemoveSection = (id: string) => {
    setSections((prev) => prev.filter((sec) => sec.id !== id));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setToast(`${pageTitle} updated successfully.`);
    setTimeout(() => setToast(null), 2600);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <AdminPageHeader
          title={pageTitle}
          subtitle={pageSubtitle}
          showControls={false}
        />

        <Link
          href={publicHref}
          target="_blank"
          className="inline-flex h-[40px] shrink-0 items-center justify-center gap-2 rounded-[8px] border border-[#E7DEE3] bg-white px-4 text-[13px] font-medium text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
        >
          <span>View Live Page</span>
          <ExternalLink className="size-3.5" />
        </Link>
      </div>

      {toast && (
        <div className="flex w-full items-center gap-2 rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]">
          <Check className="size-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex w-full flex-col gap-[20px]">
        {/* Page Header Info */}
        <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]">
          <div className="flex items-center gap-2.5 border-b border-[#E7DEE3] pb-4">
            <span className="flex size-9 items-center justify-center rounded-[8px] bg-[#FAF4F7] text-[#FF0080]">
              <FileText className="size-4" />
            </span>
            <div>
              <h2 className="text-[15.5px] font-semibold text-[#292129]">
                Page Header &amp; Metadata
              </h2>
              <p className="text-[12.5px] text-[#6B616B]">
                Displayed at the top of the public storefront page.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
            <div className="flex flex-col gap-[6px]">
              <label className="text-[13px] font-medium text-[#292129]">
                Page Heading
              </label>
              <input
                type="text"
                value={heroTitle}
                onChange={(e) => setHeroTitle(e.target.value)}
                required
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-[6px]">
              <label className="text-[13px] font-medium text-[#292129]">
                Last Updated Label
              </label>
              <input
                type="text"
                value={lastUpdated}
                onChange={(e) => setLastUpdated(e.target.value)}
                required
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Policy Sections */}
        <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]">
          <div className="flex items-center justify-between gap-4 border-b border-[#E7DEE3] pb-4">
            <div>
              <h2 className="text-[15.5px] font-semibold text-[#292129]">
                Content Sections
              </h2>
              <p className="text-[12.5px] text-[#6B616B]">
                Add, edit, or remove policy clauses shown to customers.
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddSection}
              className="inline-flex h-[36px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[#FF0080] bg-[#FF0080]/10 px-3.5 text-[12.5px] font-semibold text-[#FF0080] transition-colors hover:bg-[#FF0080] hover:text-white"
            >
              <Plus className="size-3.5" />
              <span>Add Section</span>
            </button>
          </div>

          <div className="flex flex-col gap-[16px]">
            {sections.map((section, idx) => (
              <div
                key={section.id}
                className="flex flex-col gap-[12px] rounded-[10px] border border-[#E7DEE3] bg-[#FAF4F7]/40 p-[16px]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[12px] font-semibold uppercase tracking-wide text-[#9E8C99]">
                    Section {idx + 1}
                  </span>
                  {sections.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSection(section.id)}
                      aria-label={`Remove section ${idx + 1}`}
                      className="inline-flex cursor-pointer items-center gap-1 text-[12px] font-medium text-[#DC2626] hover:underline"
                    >
                      <Trash2 className="size-3.5" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>

                <input
                  type="text"
                  value={section.heading}
                  onChange={(e) =>
                    handleUpdateSection(section.id, "heading", e.target.value)
                  }
                  placeholder="Section heading"
                  required
                  className="h-[40px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] font-medium text-[#292129] focus:border-[#FF0080] focus:outline-none"
                />

                <textarea
                  rows={3}
                  value={section.content}
                  onChange={(e) =>
                    handleUpdateSection(section.id, "content", e.target.value)
                  }
                  placeholder="Write section details..."
                  required
                  className="rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] py-[10px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
                />
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex h-[42px] cursor-pointer items-center justify-center rounded-[8px] bg-[#FF0080] px-[22px] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#e00070]"
            >
              Save Changes
            </button>
          </div>
        </section>
      </form>
    </div>
  );
}
