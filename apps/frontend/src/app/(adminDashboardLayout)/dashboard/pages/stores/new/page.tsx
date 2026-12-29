"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown, Image as ImageIcon } from "lucide-react";
import { CmsToggle } from "../../_components/WebPageUi";

export default function AddNewStorePage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [storeType, setStoreType] = useState("Store");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("Dhaka");
  const [phone, setPhone] = useState("");
  const [hours, setHours] = useState("10:00 AM – 9:00 PM");
  const [mapLink, setMapLink] = useState("");
  const [activeOnWebsite, setActiveOnWebsite] = useState(true);
  const [showOnContact, setShowOnContact] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setToast(`Store "${name.trim() || "New Store"}" saved successfully!`);
    setTimeout(() => {
      setToast(null);
      router.push("/dashboard/pages/stores");
    }, 1100);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full min-w-0 flex-col gap-[24px]"
    >
      <header>
        <h1 className="text-[22px] font-semibold leading-normal text-[#292129] sm:text-[24px]">
          Add New Store
        </h1>
        <p className="text-[13px] font-normal text-[#6B616B] sm:text-[14px]">
          Add a new store location to your website
        </p>
      </header>

      {toast && (
        <div
          role="status"
          className="rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]"
        >
          {toast}
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-[20px] xl:grid-cols-[minmax(0,764fr)_minmax(300px,340fr)]">
        {/* Left Card */}
        <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:p-[22px]">
          <h2 className="text-[16px] font-semibold text-[#292129]">
            Store Information
          </h2>

          <label className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Store Name
            </span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Banani"
              className="h-[46px] rounded-[8px] border border-[#E7DEE3] px-[15px] text-[13.5px] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Store Type
            </span>
            <div className="relative">
              <select
                value={storeType}
                onChange={(e) => setStoreType(e.target.value)}
                className="h-[46px] w-full cursor-pointer appearance-none rounded-[8px] border border-[#E7DEE3] bg-white pl-[15px] pr-10 text-[13.5px] focus:border-[#FF0080] focus:outline-none"
              >
                <option value="Store">Store</option>
                <option value="Flagship Store">Flagship Store</option>
                <option value="Pickup Point">Pickup Point</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#9E8C99]" />
            </div>
          </label>

          <label className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Full Address
            </span>
            <textarea
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House, Road, Area"
              className="w-full resize-none rounded-[8px] border border-[#E7DEE3] px-[15px] py-[14px] text-[13.5px] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                City
              </span>
              <div className="relative">
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="h-[46px] w-full cursor-pointer appearance-none rounded-[8px] border border-[#E7DEE3] bg-white pl-[15px] pr-10 text-[13.5px] focus:border-[#FF0080] focus:outline-none"
                >
                  {["Dhaka", "Chattogram", "Sylhet", "Rajshahi", "Khulna"].map(
                    (c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ),
                  )}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#9E8C99]" />
              </div>
            </label>

            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Phone Number
              </span>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01XXX-XXXXXX"
                className="h-[46px] rounded-[8px] border border-[#E7DEE3] px-[15px] text-[13.5px] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
          </div>

          <label className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Opening Hours
            </span>
            <input
              type="text"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className="h-[46px] rounded-[8px] border border-[#E7DEE3] px-[15px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Google Map Link
            </span>
            <input
              type="text"
              value={mapLink}
              onChange={(e) => setMapLink(e.target.value)}
              placeholder="Paste the Google Maps location link"
              className="h-[46px] rounded-[8px] border border-[#E7DEE3] px-[15px] text-[13.5px] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <div className="flex flex-col gap-[7px]">
            <span className="text-[12.5px] font-medium text-[#292129]">
              Shop Image
            </span>
            <button
              type="button"
              onClick={() => setToast("Image uploader opened.")}
              className="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[10px] border border-dashed border-[#F5B8D5] bg-[#FFF5F9] px-4 py-6 text-center transition-colors hover:bg-[#FFEBF3]"
            >
              <span className="flex size-[40px] items-center justify-center rounded-[10px] bg-[#FFE0EF] text-[#FF0080]">
                <ImageIcon className="size-5" />
              </span>
              <p className="text-[13.5px] font-semibold text-[#292129]">
                Click to upload shop image
              </p>
              <p className="text-[11.5px] text-[#9E8C99]">
                PNG, JPG or WebP · Max 5MB
              </p>
            </button>
          </div>
        </section>

        {/* Right Rail */}
        <div className="flex flex-col gap-[16px]">
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <h2 className="text-[16px] font-semibold text-[#292129]">
              Status &amp; Visibility
            </h2>
            <div className="flex items-center justify-between text-[13.5px]">
              <span className="text-[#292129]">Active on Website</span>
              <CmsToggle
                checked={activeOnWebsite}
                onChange={setActiveOnWebsite}
                label="Active on Website"
              />
            </div>
            <div className="flex items-center justify-between text-[13.5px]">
              <span className="text-[#292129]">Show on Contact Page</span>
              <CmsToggle
                checked={showOnContact}
                onChange={setShowOnContact}
                label="Show on Contact Page"
              />
            </div>
          </section>

          <button
            type="submit"
            className="h-[44px] w-full cursor-pointer rounded-[10px] bg-[#FF0080] text-[14px] font-semibold text-white hover:bg-[#E00070]"
          >
            Save Store
          </button>

          <Link
            href="/dashboard/pages/stores"
            className="inline-flex h-[44px] w-full items-center justify-center rounded-[10px] border border-[#C7B8C1] bg-white text-[14px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
          >
            Cancel
          </Link>
        </div>
      </div>
    </form>
  );
}
