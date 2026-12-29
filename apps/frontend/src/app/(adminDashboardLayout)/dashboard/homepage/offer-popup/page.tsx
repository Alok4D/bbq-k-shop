"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import AddOfferPopupModal, {
  type OfferPopupItem,
} from "./_components/AddOfferPopupModal";

const INITIAL_POPUPS: OfferPopupItem[] = [
  {
    id: "p1",
    title: "Winter Mega Sale — Up to 50% OFF",
    showOn: "Homepage only",
    howOften: "Once per visit",
    delay: 1,
    order: 0,
    starts: "1 Dec 2026",
    active: true,
    image: "/images/banner-img/right-top-banner.png",
  },
  {
    id: "p2",
    title: "Consult with Beauty Expert",
    showOn: "All pages",
    howOften: "Once per day",
    delay: 3,
    order: 1,
    starts: "Not set",
    active: false,
    image: "/images/articles/article-center.png",
  },
];

export default function AdminOfferPopupPage() {
  const [popups, setPopups] = useState<OfferPopupItem[]>(INITIAL_POPUPS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<OfferPopupItem | null>(null);

  const handleSave = (item: OfferPopupItem) => {
    setPopups((prev) => {
      const exists = prev.some((p) => p.id === item.id);
      return exists
        ? prev.map((p) => (p.id === item.id ? item : p))
        : [...prev, item];
    });
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[22px]">
      <header>
        <h1 className="text-[22px] font-semibold leading-normal text-[#292129] sm:text-[24px]">
          Offer Popup
        </h1>
        <p className="text-[13px] font-normal text-[#6B616B] sm:text-[14px]">
          Manage the offer popup shown on your storefront
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h2 className="text-[17px] font-semibold text-[#292129]">
            Offer Popups
          </h2>
          <span className="inline-flex h-[22px] min-w-[26px] items-center justify-center rounded-full bg-[#FFE6F2] px-2 text-[12px] font-semibold text-[#FF0080]">
            {popups.length}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
          className="inline-flex h-[40px] cursor-pointer items-center gap-2 rounded-[8px] bg-[#FF0080] px-[18px] text-[13.5px] font-semibold text-white hover:bg-[#E00070]"
        >
          <Plus className="size-4" />
          Add Offer Popup
        </button>
      </div>

      <section className="grid grid-cols-1 gap-[22px] lg:grid-cols-2">
        {popups.map((popup) => (
          <article
            key={popup.id}
            className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white"
          >
            <div className="relative h-[240px] w-full overflow-hidden bg-[#FAF0F5]">
              <img
                src={popup.image}
                alt={popup.title}
                className="h-full w-full object-cover"
              />
              <span
                className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-sm ${
                  popup.active
                    ? "bg-white text-[#15803D]"
                    : "bg-white text-[#6B616B]"
                }`}
              >
                <span
                  className={`size-[6px] rounded-full ${
                    popup.active ? "bg-[#22C55E]" : "bg-[#9E8C99]"
                  }`}
                />
                {popup.active ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="flex flex-col gap-2 p-[16px]">
              <h3 className="truncate text-[15.5px] font-semibold text-[#292129]">
                {popup.title}
              </h3>

              <p className="text-[12.5px] text-[#6B616B]">
                Show on: {popup.showOn} · How often: {popup.howOften}
              </p>
              <p className="text-[12.5px] text-[#9E8C99]">
                Delay: {popup.delay} second{popup.delay === 1 ? "" : "s"} ·
                Order: {popup.order} · Starts: {popup.starts}
              </p>

              <div className="my-1.5 h-px w-full bg-[#F0E7EC]" />

              <div className="grid grid-cols-2 gap-[12px]">
                <button
                  type="button"
                  onClick={() => {
                    setEditing(popup);
                    setModalOpen(true);
                  }}
                  className="inline-flex h-[36px] cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border border-[#C7B8C1] bg-white text-[13px] font-medium text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                >
                  <Pencil className="size-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPopups((prev) => prev.filter((p) => p.id !== popup.id))
                  }
                  className="inline-flex h-[36px] cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border border-[#FECACA] bg-white text-[13px] font-medium text-[#F04438] hover:bg-[#FEF2F2]"
                >
                  <Trash2 className="size-3.5" />
                  Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      <AddOfferPopupModal
        open={modalOpen}
        initial={editing}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}
