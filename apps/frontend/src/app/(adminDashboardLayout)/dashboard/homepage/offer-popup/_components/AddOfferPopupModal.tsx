"use client";

import { useEffect, useState } from "react";
import { Check, ChevronDown, UploadCloud, X } from "lucide-react";

export interface OfferPopupItem {
  id: string;
  title: string;
  showOn: string;
  howOften: string;
  delay: number;
  order: number;
  starts: string;
  active: boolean;
  image: string;
}

interface AddOfferPopupModalProps {
  open: boolean;
  initial?: OfferPopupItem | null;
  onClose: () => void;
  onSave: (item: OfferPopupItem) => void;
}

export default function AddOfferPopupModal({
  open,
  initial,
  onClose,
  onSave,
}: AddOfferPopupModalProps) {
  const [title, setTitle] = useState("");
  const [altText, setAltText] = useState("");
  const [clickUrl, setClickUrl] = useState("");
  const [showOn, setShowOn] = useState("Homepage only");
  const [howOften, setHowOften] = useState("Once per visit");
  const [delay, setDelay] = useState("1");
  const [order, setOrder] = useState("0");
  const [starts, setStarts] = useState("");
  const [ends, setEnds] = useState("");
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (open) {
      setTitle(initial?.title ?? "");
      setAltText("");
      setClickUrl("/products");
      setShowOn(initial?.showOn ?? "Homepage only");
      setHowOften(initial?.howOften ?? "Once per visit");
      setDelay(String(initial?.delay ?? 1));
      setOrder(String(initial?.order ?? 0));
      setStarts("");
      setEnds("");
      setActive(initial ? initial.active : true);
    }
  }, [open, initial]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: initial?.id ?? `pop-${Date.now()}`,
      title: title.trim() || "Festival Sale",
      showOn,
      howOften,
      delay: Number(delay) || 1,
      order: Number(order) || 0,
      starts: starts ? starts.slice(0, 10) : "Not set",
      active,
      image: initial?.image ?? "/images/banner-img/right-top-banner.png",
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={initial ? "Edit Offer Popup" : "Add Offer Popup"}
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-[700px] overflow-y-auto rounded-[16px] bg-white p-[24px] shadow-2xl sm:p-[28px]"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#FF0080]">
              New Popup
            </p>
            <h2 className="mt-0.5 text-[20px] font-semibold text-[#292129]">
              {initial ? "Edit Offer Popup" : "Add Offer Popup"}
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[#6B616B]">
              Shoppers see this overlay when they open the store.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#E7DEE3] text-[#6B616B] hover:text-[#292129]"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="mt-[20px] flex flex-col gap-[16px]">
          <div className="flex flex-col gap-2">
            <div>
              <p className="text-[13px] font-semibold text-[#292129]">
                Popup image
              </p>
              <p className="text-[11.5px] text-[#9E8C99]">
                1600 × 900 px · Max 800 KB
              </p>
            </div>
            <button
              type="button"
              className="h-[34px] cursor-pointer self-start rounded-[8px] border border-[#C7B8C1] bg-white px-3.5 text-[12px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
            >
              Choose From Existing Media
            </button>
            <div className="flex flex-col items-center justify-center gap-1.5 rounded-[10px] border border-dashed border-[#F2B8D3] bg-[#FFF5F9] px-4 py-8 text-center">
              <UploadCloud className="size-6 text-[#9E8C99]" />
              <p className="text-[12.5px] text-[#6B616B]">
                Drag &amp; Drop or Click to Upload
              </p>
            </div>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Title
            </span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Festival Sale"
              className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3.5 text-[13px] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Image alt
            </span>
            <input
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="Festival sale 30% off"
              className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3.5 text-[13px] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Click URL
            </span>
            <input
              value={clickUrl}
              onChange={(e) => setClickUrl(e.target.value)}
              placeholder="/products or https://..."
              className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3.5 text-[13px] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Show on
              </span>
              <div className="relative">
                <select
                  value={showOn}
                  onChange={(e) => setShowOn(e.target.value)}
                  className="h-[42px] w-full cursor-pointer appearance-none rounded-[8px] border border-[#E7DEE3] bg-white pl-3.5 pr-9 text-[13px] focus:border-[#FF0080] focus:outline-none"
                >
                  <option value="Homepage only">Homepage only</option>
                  <option value="All pages">All pages</option>
                  <option value="Product pages">Product pages</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#9E8C99]" />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12.5px] font-medium text-[#292129]">
                How often
              </span>
              <div className="relative">
                <select
                  value={howOften}
                  onChange={(e) => setHowOften(e.target.value)}
                  className="h-[42px] w-full cursor-pointer appearance-none rounded-[8px] border border-[#E7DEE3] bg-white pl-3.5 pr-9 text-[13px] focus:border-[#FF0080] focus:outline-none"
                >
                  <option value="Once per visit">Once per visit</option>
                  <option value="Once per day">Once per day</option>
                  <option value="Always">Always</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#9E8C99]" />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Delay (seconds)
              </span>
              <input
                type="number"
                min={0}
                value={delay}
                onChange={(e) => setDelay(e.target.value)}
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3.5 text-[13px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Order
              </span>
              <input
                type="number"
                min={0}
                value={order}
                onChange={(e) => setOrder(e.target.value)}
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3.5 text-[13px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Starts
              </span>
              <input
                type="datetime-local"
                value={starts}
                onChange={(e) => setStarts(e.target.value)}
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Ends
              </span>
              <input
                type="datetime-local"
                value={ends}
                onChange={(e) => setEnds(e.target.value)}
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={() => setActive((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-2.5 self-start pt-1 text-[13px] font-medium text-[#292129]"
          >
            <span
              className={`flex size-[18px] items-center justify-center rounded-[5px] border transition-colors ${
                active
                  ? "border-[#FF0080] bg-[#FF0080] text-white"
                  : "border-[#C7B8C1] bg-white"
              }`}
            >
              {active && <Check className="size-3 stroke-[3]" />}
            </span>
            Active on storefront
          </button>
        </div>

        <div className="mt-[22px] flex flex-wrap items-center justify-end gap-[10px] border-t border-[#F0E7EC] pt-[16px]">
          <button
            type="button"
            onClick={onClose}
            className="h-[40px] cursor-pointer rounded-[8px] border border-[#C7B8C1] bg-white px-[18px] text-[13px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
          >
            Cancel
          </button>
          <button
            type="button"
            className="h-[40px] cursor-pointer rounded-[8px] border border-[#E7DEE3] bg-[#FAF4F7] px-[18px] text-[13px] font-semibold text-[#6B616B] hover:text-[#292129]"
          >
            Preview
          </button>
          <button
            type="submit"
            className="h-[40px] cursor-pointer rounded-[8px] bg-[#FF0080] px-[18px] text-[13px] font-semibold text-white hover:bg-[#E00070]"
          >
            Save popup
          </button>
        </div>
      </form>
    </div>
  );
}
