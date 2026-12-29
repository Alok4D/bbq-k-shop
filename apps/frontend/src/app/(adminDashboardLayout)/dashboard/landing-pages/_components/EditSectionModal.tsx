"use client";

import { useEffect, useState } from "react";
import { Image as ImageIcon, X } from "lucide-react";
import type { LpSectionItem } from "./landingPagesData";

interface EditSectionModalProps {
  section: LpSectionItem | null;
  onClose: () => void;
  onSave: (updated: LpSectionItem) => void;
  onDelete: (id: string) => void;
}

export default function EditSectionModal({
  section,
  onClose,
  onSave,
  onDelete,
}: EditSectionModalProps) {
  const [eyebrow, setEyebrow] = useState("");
  const [heading, setHeading] = useState("");
  const [description, setDescription] = useState("");
  const [benefits, setBenefits] = useState<string[]>(["", "", ""]);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    if (section) {
      setEyebrow(section.eyebrow);
      setHeading(section.heading);
      setDescription(section.description);
      const padded = [...section.benefits];
      while (padded.length < 3) padded.push("");
      setBenefits(padded.slice(0, 3));
      setEnabled(section.enabled);
    }
  }, [section]);

  if (!section) return null;

  const handleSave = () => {
    onSave({
      ...section,
      eyebrow,
      heading,
      description,
      benefits: benefits.map((b) => b.trim()).filter(Boolean),
      enabled,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Edit Section — ${section.title}`}
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-[640px] overflow-y-auto rounded-[16px] bg-white p-[22px] shadow-2xl sm:p-[24px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-[19px] font-semibold leading-normal text-[#292129]">
              Edit Section — {section.title}
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[#6B616B]">
              This content shows only on this landing page
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex size-[32px] cursor-pointer items-center justify-center rounded-full bg-[#FAF0F5] text-[#6B616B] hover:text-[#292129]"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="mt-[18px] flex flex-col gap-[16px]">
          <label className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Eyebrow
            </span>
            <input
              type="text"
              value={eyebrow}
              onChange={(e) => setEyebrow(e.target.value)}
              className="h-[42px] w-full rounded-[8px] border border-[#C7B8C1] px-[13px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Title
            </span>
            <input
              type="text"
              value={heading}
              onChange={(e) => setHeading(e.target.value)}
              className="h-[42px] w-full rounded-[8px] border border-[#C7B8C1] px-[13px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Description
            </span>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full resize-none rounded-[8px] border border-[#C7B8C1] px-[13px] py-[10px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          {/* Image Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-[12px]">
              <img
                src="/images/admin/product-thumb.png"
                alt="Section preview"
                width={72}
                height={72}
                className="size-[72px] shrink-0 rounded-[10px] object-cover"
              />
              <div>
                <p className="text-[13.5px] font-semibold text-[#292129]">
                  Section image
                </p>
                <p className="text-[12px] text-[#9E8C99]">
                  about-kundal.jpg · shown beside the text
                </p>
              </div>
            </div>

            <button
              type="button"
              className="inline-flex h-[34px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[#FF0080] bg-white px-[14px] text-[12.5px] font-semibold text-[#FF0080] hover:bg-[#FFF8FB]"
            >
              <ImageIcon className="size-3.5" />
              Change Image
            </button>
          </div>

          {/* Benefit Cards */}
          <div className="flex flex-col gap-[8px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Benefit cards
            </span>
            <div className="flex flex-col gap-[8px]">
              {benefits.map((val, idx) => (
                <input
                  key={idx}
                  type="text"
                  value={val}
                  onChange={(e) =>
                    setBenefits((prev) =>
                      prev.map((item, i) => (i === idx ? e.target.value : item)),
                    )
                  }
                  placeholder={`Benefit ${idx + 1}`}
                  className="h-[42px] w-full rounded-[8px] border border-[#C7B8C1] px-[13px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
                />
              ))}
            </div>
          </div>

          {/* Visibility Row */}
          <div className="flex items-center justify-between gap-4 pt-1">
            <div>
              <p className="text-[13.5px] font-semibold text-[#292129]">
                Show this section
              </p>
              <p className="text-[12px] text-[#9E8C99]">
                Hidden sections stay saved as draft content
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={enabled}
              aria-label="Show this section"
              onClick={() => setEnabled((prev) => !prev)}
              className={`relative h-[22px] w-[38px] shrink-0 cursor-pointer rounded-full transition-colors ${
                enabled ? "bg-[#FF0080]" : "bg-[#D9C7D1]"
              }`}
            >
              <span
                className={`absolute top-[3px] size-[16px] rounded-full bg-white shadow-sm transition-transform ${
                  enabled ? "left-[19px]" : "left-[3px]"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-[22px] flex flex-wrap items-center justify-between gap-3 border-t border-[#F0E7EC] pt-[16px]">
          <button
            type="button"
            onClick={() => {
              onDelete(section.id);
              onClose();
            }}
            className="cursor-pointer text-[13px] font-semibold text-[#F04438] hover:underline"
          >
            Delete section
          </button>

          <div className="flex items-center gap-[10px]">
            <button
              type="button"
              onClick={onClose}
              className="h-[40px] cursor-pointer rounded-[8px] border border-[#C7B8C1] bg-white px-[18px] text-[13px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="h-[40px] cursor-pointer rounded-[8px] bg-[#FF0080] px-[18px] text-[13px] font-semibold text-white hover:bg-[#E00070]"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
