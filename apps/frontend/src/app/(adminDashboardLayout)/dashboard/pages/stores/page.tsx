"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, ExternalLink, MapPin, Pencil, Phone, Plus, Trash2 } from "lucide-react";
import { CmsToggle } from "../_components/WebPageUi";

interface StoreItem {
  id: string;
  name: string;
  badge?: string;
  subtitle: string;
  address: string;
  phone: string;
  hours: string;
  active: boolean;
}

const INITIAL_STORES: StoreItem[] = [
  {
    id: "dhanmondi",
    name: "Dhanmondi",
    badge: "Flagship",
    subtitle: "Flagship Store · Dhaka",
    address: "House 52, Road 3A, Dhanmondi, Dhaka 1209",
    phone: "01755-6465496",
    hours: "Open Daily: 10:00 AM – 9:00 PM",
    active: true,
  },
  {
    id: "uttara",
    name: "Uttara",
    subtitle: "Store · Dhaka",
    address: "House 12, Road 7, Sector 6, Uttara, Dhaka 1230",
    phone: "01755-6465497",
    hours: "Open Daily: 10:00 AM – 9:00 PM",
    active: true,
  },
  {
    id: "mirpur",
    name: "Mirpur",
    subtitle: "Store · Dhaka",
    address: "Plaza AR, Road 2, Mirpur 10, Dhaka 1216",
    phone: "01755-6465498",
    hours: "Open Daily: 10:00 AM – 9:00 PM",
    active: true,
  },
  {
    id: "chattogram",
    name: "Chattogram",
    subtitle: "Store · Chattogram",
    address: "GEC Circle, Khulshi, Chattogram 4000",
    phone: "01755-6465499",
    hours: "Open Daily: 10:00 AM – 9:00 PM",
    active: true,
  },
  {
    id: "sylhet",
    name: "Sylhet",
    subtitle: "Store · Sylhet",
    address: "Zindabazar Point, Sylhet 3100",
    phone: "01755-6465450",
    hours: "Open Daily: 10:00 AM – 9:00 PM",
    active: false,
  },
];

export default function AdminStoreLocationsPage() {
  const [stores, setStores] = useState<StoreItem[]>(INITIAL_STORES);

  const toggleActive = (id: string) => {
    setStores((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s)),
    );
  };

  const deleteStore = (id: string) => {
    setStores((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[22px] font-semibold leading-normal text-[#292129] sm:text-[24px]">
            Store Location
          </h1>
          <p className="text-[13px] font-normal text-[#6B616B] sm:text-[14px]">
            Manage the store locations shown on your website
          </p>
        </div>

        <Link
          href="/dashboard/pages/stores/new"
          className="inline-flex h-[40px] items-center gap-2 self-start rounded-[8px] bg-[#FF0080] px-[18px] text-[13.5px] font-semibold text-white hover:bg-[#E00070] sm:self-auto"
        >
          <Plus className="size-4" />
          Add New Store
        </Link>
      </header>

      <div className="flex items-center gap-[10px]">
        <h2 className="text-[16px] font-semibold text-[#292129]">All Stores</h2>
        <span className="inline-flex h-[22px] min-w-[26px] items-center justify-center rounded-full bg-[#FFE6F2] px-2 text-[12px] font-semibold text-[#FF0080]">
          {stores.length}
        </span>
      </div>

      <div className="flex flex-col gap-[16px]">
        {stores.map((store) => (
          <section
            key={store.id}
            className="flex flex-col gap-[18px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]"
          >
            {/* Card Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-[14px]">
                <img
                  src="/images/admin/product-thumb.png"
                  alt={store.name}
                  width={64}
                  height={64}
                  className="size-[64px] shrink-0 rounded-[10px] border border-[#F0E7EC] object-cover"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[16px] font-semibold text-[#292129]">
                      {store.name}
                    </h3>
                    {store.badge && (
                      <span className="rounded-full bg-[#FFE6F2] px-2.5 py-0.5 text-[11px] font-semibold text-[#FF0080]">
                        {store.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[12.5px] text-[#6B616B]">
                    {store.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-[12px]">
                <span className="text-[12.5px] font-medium text-[#292129]">
                  {store.active ? "Active" : "Inactive"}
                </span>
                <CmsToggle
                  checked={store.active}
                  onChange={() => toggleActive(store.id)}
                  label={`Toggle ${store.name}`}
                />
              </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <p className="text-[10.5px] font-semibold uppercase tracking-wide text-[#9E8C99]">
                  Address
                </p>
                <p className="flex items-center gap-2 text-[13.5px] text-[#292129]">
                  <MapPin className="size-3.5 shrink-0 text-[#FF0080]" />
                  {store.address}
                </p>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-[10.5px] font-semibold uppercase tracking-wide text-[#9E8C99]">
                  Phone
                </p>
                <p className="flex items-center gap-2 text-[13.5px] text-[#292129]">
                  <Phone className="size-3.5 shrink-0 text-[#FF0080]" />
                  {store.phone}
                </p>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-[10.5px] font-semibold uppercase tracking-wide text-[#9E8C99]">
                  Opening Hours
                </p>
                <p className="flex items-center gap-2 text-[13.5px] text-[#292129]">
                  <Clock className="size-3.5 shrink-0 text-[#FF0080]" />
                  {store.hours}
                </p>
              </div>

              <div className="flex flex-col gap-1">
                <p className="text-[10.5px] font-semibold uppercase tracking-wide text-[#9E8C99]">
                  Google Map
                </p>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(store.address)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#FF0080] hover:underline"
                >
                  <ExternalLink className="size-3.5 shrink-0" />
                  Open in Google Maps
                </a>
              </div>
            </div>

            <div className="h-px w-full bg-[#F0E7EC]" />

            {/* Actions */}
            <div className="flex items-center gap-[10px]">
              <Link
                href="/dashboard/pages/stores/new"
                className="inline-flex h-[34px] items-center gap-1.5 rounded-[8px] border border-[#C7B8C1] bg-white px-[14px] text-[12.5px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
              >
                <Pencil className="size-3.5" />
                Edit
              </Link>
              <button
                type="button"
                onClick={() => deleteStore(store.id)}
                className="inline-flex h-[34px] cursor-pointer items-center gap-1.5 rounded-[8px] border border-[#FECACA] bg-white px-[14px] text-[12.5px] font-semibold text-[#F04438] hover:bg-[#FEF2F2]"
              >
                <Trash2 className="size-3.5" />
                Delete
              </button>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
