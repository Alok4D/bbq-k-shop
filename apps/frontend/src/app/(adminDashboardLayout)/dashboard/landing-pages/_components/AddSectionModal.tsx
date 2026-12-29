"use client";

import { useEffect, useState } from "react";
import {
  Check,
  Image as ImageIcon,
  List,
  Plus,
  Quote,
  Sparkles,
  Star,
  Type,
  X,
} from "lucide-react";
import {
  LP_SECTION_TYPES,
  type LpSectionIcon,
  type LpSectionItem,
} from "./landingPagesData";

interface AddSectionModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (section: LpSectionItem) => void;
}

export function SectionIconBadge({ icon }: { icon: LpSectionIcon }) {
  const cls = "size-[15px] text-[#FF0080]";
  const el = (() => {
    switch (icon) {
      case "image":
        return <ImageIcon className={cls} />;
      case "type":
        return <Type className={cls} />;
      case "list":
        return <List className={cls} />;
      case "sparkles":
        return <Sparkles className={cls} />;
      case "quote":
        return <Quote className={cls} />;
      case "check":
        return <Check className={cls} />;
      case "star":
        return <Star className={cls} />;
    }
  })();

  return (
    <span className="flex size-[34px] shrink-0 items-center justify-center rounded-[8px] bg-[#FDEFF6]">
      {el}
    </span>
  );
}

export default function AddSectionModal({
  open,
  onClose,
  onAdd,
}: AddSectionModalProps) {
  const [selectedType, setSelectedType] = useState("gallery");
  const [sectionName, setSectionName] = useState("Image Gallery");

  useEffect(() => {
    if (open) {
      setSelectedType("gallery");
      setSectionName("Image Gallery");
    }
  }, [open]);

  if (!open) return null;

  const chosen =
    LP_SECTION_TYPES.find((t) => t.type === selectedType) ??
    LP_SECTION_TYPES[4]!;

  const handleConfirm = () => {
    onAdd({
      id: `sec-${Date.now()}`,
      type: chosen.type,
      title: sectionName.trim() || chosen.label,
      subtitle: chosen.subtitle,
      icon: chosen.icon,
      enabled: true,
      eyebrow: chosen.label.toUpperCase(),
      heading: sectionName.trim() || chosen.label,
      description: "Customize this section content to match your campaign.",
      benefits: [
        "Fast nationwide delivery",
        "100% authentic Korean product",
        "Cash on delivery available",
      ],
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Add Section"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[640px] rounded-[16px] bg-white p-[22px] shadow-2xl sm:p-[24px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-[19px] font-semibold leading-normal text-[#292129]">
              Add Section
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[#6B616B]">
              Pick a section type — you can edit its content next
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

        {/* 2x4 Grid */}
        <div className="mt-[18px] grid grid-cols-1 gap-[10px] sm:grid-cols-2">
          {LP_SECTION_TYPES.map((opt) => {
            const active = selectedType === opt.type;
            return (
              <button
                key={opt.type}
                type="button"
                onClick={() => {
                  setSelectedType(opt.type);
                  setSectionName(opt.label);
                }}
                className={`flex cursor-pointer items-center gap-[10px] rounded-[10px] border p-[12px] text-left transition-colors ${
                  active
                    ? "border-[#FF0080] bg-[#FFF8FB]"
                    : "border-[#E7DEE3] bg-white hover:border-[#C7B8C1]"
                }`}
              >
                <SectionIconBadge icon={opt.icon} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-semibold text-[#292129]">
                    {opt.label}
                  </p>
                  <p className="truncate text-[11.5px] text-[#9E8C99]">
                    {opt.subtitle}
                  </p>
                </div>
                {active && (
                  <span className="flex size-[20px] shrink-0 items-center justify-center rounded-full bg-[#FF0080] text-white">
                    <Check className="size-3 stroke-[3]" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Section Name Input */}
        <label className="mt-[18px] flex flex-col gap-[8px]">
          <span className="text-[12.5px] font-medium text-[#292129]">
            Section name
          </span>
          <input
            type="text"
            value={sectionName}
            onChange={(e) => setSectionName(e.target.value)}
            className="h-[42px] w-full rounded-[8px] border border-[#C7B8C1] px-[13px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
          />
        </label>

        {/* Footer */}
        <div className="mt-[20px] flex items-center justify-end gap-[10px]">
          <button
            type="button"
            onClick={onClose}
            className="h-[40px] cursor-pointer rounded-[8px] border border-[#C7B8C1] bg-white px-[18px] text-[13px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="inline-flex h-[40px] cursor-pointer items-center gap-1.5 rounded-[8px] bg-[#FF0080] px-[18px] text-[13px] font-semibold text-white hover:bg-[#E00070]"
          >
            <Plus className="size-4" />
            Add Section
          </button>
        </div>
      </div>
    </div>
  );
}
