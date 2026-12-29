"use client";

import { useState } from "react";
import { Link2, Pencil, Plus, Trash2 } from "lucide-react";
import AddBannerModal, { type BannerCardItem } from "./_components/AddBannerModal";

const INITIAL_BANNERS: BannerCardItem[] = [
  {
    id: "b0",
    order: 0,
    title: "Winter Mega Sale — Up to 50% OFF",
    url: "https://bbqkshop.com/",
    image: "/images/banner-img/right-top-banner.png",
  },
  {
    id: "b1",
    order: 1,
    title: "Consult with Beauty Expert",
    url: "https://bbqkshop.com/consultation",
    image: "/images/articles/article-center.png",
  },
  {
    id: "b2",
    order: 2,
    title: "Premium Skincare Collection",
    url: "https://bbqkshop.com/shop",
    image: "/images/banner-img/left-banner.png",
  },
];

export default function AdminBannersPage() {
  const [banners, setBanners] = useState<BannerCardItem[]>(INITIAL_BANNERS);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<BannerCardItem | null>(null);

  const handleSave = (item: BannerCardItem) => {
    setBanners((prev) => {
      const exists = prev.some((b) => b.id === item.id);
      return exists
        ? prev.map((b) => (b.id === item.id ? item : b))
        : [...prev, item];
    });
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[22px]">
      <header>
        <h1 className="text-[22px] font-semibold leading-normal text-[#292129] sm:text-[24px]">
          Banners
        </h1>
        <p className="text-[13px] font-normal text-[#6B616B] sm:text-[14px]">
          Manage your homepage banners
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h2 className="text-[17px] font-semibold text-[#292129]">
            Main Banners (Carousel)
          </h2>
          <span className="inline-flex h-[22px] min-w-[26px] items-center justify-center rounded-full bg-[#FFE6F2] px-2 text-[12px] font-semibold text-[#FF0080]">
            {banners.length}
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
          Add New Banner
        </button>
      </div>

      <section className="grid grid-cols-1 gap-[22px] lg:grid-cols-2">
        {banners.map((banner) => (
          <article
            key={banner.id}
            className="overflow-hidden rounded-[12px] border border-[#E7DEE3] bg-white"
          >
            <div className="relative h-[222px] w-full overflow-hidden bg-[#FAF0F5]">
              <img
                src={banner.image}
                alt={banner.title}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-3 top-3 rounded-md bg-[#290D1A]/85 px-2.5 py-1 text-[11px] font-semibold text-white">
                Order {banner.order}
              </span>
            </div>

            <div className="flex flex-col gap-2.5 p-[16px]">
              <h3 className="truncate text-[15.5px] font-semibold text-[#292129]">
                {banner.title}
              </h3>

              <a
                href={banner.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 truncate text-[12.5px] font-medium text-[#FF0080] hover:underline"
              >
                <Link2 className="size-3.5 shrink-0" />
                <span className="truncate">{banner.url}</span>
              </a>

              <div className="my-1 h-px w-full bg-[#F0E7EC]" />

              <div className="grid grid-cols-2 gap-[12px]">
                <button
                  type="button"
                  onClick={() => {
                    setEditing(banner);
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
                    setBanners((prev) => prev.filter((b) => b.id !== banner.id))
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

      <AddBannerModal
        open={modalOpen}
        initial={editing}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}
