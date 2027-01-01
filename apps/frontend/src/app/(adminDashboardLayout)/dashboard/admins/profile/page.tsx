"use client";

import { useState, type FormEvent } from "react";
import { Check, ShieldCheck } from "lucide-react";
import AdminPageHeader from "../../../_components/AdminPageHeader";

export default function AdminProfilePage() {
  const [name, setName] = useState("Shop Admin");
  const [email, setEmail] = useState("admin@bbqkshop.com");
  const [phone, setPhone] = useState("01723-914141");
  const [toast, setToast] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setToast("Admin profile updated successfully.");
    setTimeout(() => setToast(null), 2600);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Admin Profile"
        subtitle="Manage your administrator account details and contact information."
        showControls={false}
      />

      {toast && (
        <div className="flex items-center gap-2 rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]">
          <Check className="size-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex max-w-[720px] flex-col gap-[20px] rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7DEE3] pb-[20px]">
          <div className="flex items-center gap-[16px]">
            <img
              src="/images/admin/admin-avatar.png"
              alt="Shop Admin"
              width={64}
              height={64}
              className="size-[64px] shrink-0 rounded-full border border-[#E7DEE3] object-cover"
            />
            <div>
              <h2 className="text-[16px] font-semibold text-[#292129]">
                {name || "Shop Admin"}
              </h2>
              <p className="text-[13px] text-[#6B616B]">{email}</p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF0080]/20 bg-[#FFE6F2] px-3 py-1 text-[12px] font-medium text-[#FF0080]">
            <ShieldCheck className="size-3.5" />
            <span>Super Admin</span>
          </span>
        </div>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="admin-name"
              className="text-[13px] font-medium text-[#292129]"
            >
              Full Name
            </label>
            <input
              id="admin-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-[6px]">
            <label
              htmlFor="admin-phone"
              className="text-[13px] font-medium text-[#292129]"
            >
              Phone Number
            </label>
            <input
              id="admin-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor="admin-email"
            className="text-[13px] font-medium text-[#292129]"
          >
            Email Address
          </label>
          <input
            id="admin-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex h-[42px] cursor-pointer items-center justify-center rounded-[8px] bg-[#FF0080] px-[22px] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#e00070]"
          >
            Save Profile
          </button>
        </div>
      </form>
    </div>
  );
}
