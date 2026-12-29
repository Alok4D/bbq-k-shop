"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import AdminPageHeader from "../../../_components/AdminPageHeader";
import {
  CUSTOMER_DISTRICTS,
  CUSTOMER_SOURCES,
} from "../_components/customersData";

export default function AddCustomerPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [district, setDistrict] = useState("");
  const [ordersFrom, setOrdersFrom] = useState("Website");
  const [status, setStatus] = useState<"Active" | "Blocked">("Active");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setToast(
      `Customer ${fullName.trim() || "profile"} saved successfully.`,
    );
    setTimeout(() => {
      setToast(null);
      router.push("/dashboard/customers");
    }, 1100);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full min-w-0 flex-col gap-[24px]"
    >
      <AdminPageHeader
        title="Add Customer"
        subtitle="Add a customer manually — for phone or offline orders"
        showControls={false}
      />

      {toast && (
        <div
          role="status"
          className="rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]"
        >
          {toast}
        </div>
      )}

      <section className="flex flex-col gap-[20px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px] sm:p-[26px]">
        <h2 className="text-[18px] font-semibold leading-normal text-[#292129]">
          Customer Information
        </h2>

        <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
          <label className="flex flex-col gap-[8px]">
            <span className="text-[13px] font-medium text-[#292129]">
              Full Name <span className="text-[#F04438]">*</span>
            </span>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Nusrat Jahan"
              className="h-[44px] w-full rounded-[8px] border border-[#E7DEE3] bg-white px-[15px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-[8px]">
            <span className="text-[13px] font-medium text-[#292129]">
              Phone Number <span className="text-[#F04438]">*</span>
            </span>
            <input
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="01XXXXXXXXX"
              className="h-[44px] w-full rounded-[8px] border border-[#E7DEE3] bg-white px-[15px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-[8px]">
            <span className="text-[13px] font-medium text-[#292129]">
              Email
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              className="h-[44px] w-full rounded-[8px] border border-[#E7DEE3] bg-white px-[15px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-[8px]">
            <span className="text-[13px] font-medium text-[#292129]">
              District <span className="text-[#F04438]">*</span>
            </span>
            <div className="relative">
              <select
                required
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="h-[44px] w-full cursor-pointer appearance-none rounded-[8px] border border-[#E7DEE3] bg-white pl-[15px] pr-10 text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
              >
                <option value="">Select district</option>
                {CUSTOMER_DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#9E8C99]" />
            </div>
          </label>

          <label className="flex flex-col gap-[8px]">
            <span className="text-[13px] font-medium text-[#292129]">
              Orders From
            </span>
            <div className="relative">
              <select
                value={ordersFrom}
                onChange={(e) => setOrdersFrom(e.target.value)}
                className="h-[44px] w-full cursor-pointer appearance-none rounded-[8px] border border-[#E7DEE3] bg-white pl-[15px] pr-10 text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
              >
                {CUSTOMER_SOURCES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-[#9E8C99]" />
            </div>
          </label>

          <div className="flex flex-col gap-[8px]">
            <span className="text-[13px] font-medium text-[#292129]">
              Status
            </span>
            <div className="grid h-[44px] grid-cols-2 rounded-[8px] bg-[#FAF0F5] p-[4px]">
              {(["Active", "Blocked"] as const).map((opt) => {
                const selected = status === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setStatus(opt)}
                    className={`cursor-pointer rounded-[6px] text-[13.5px] font-semibold transition-colors ${
                      selected
                        ? "bg-[#FF0080] text-white"
                        : "text-[#6B616B] hover:text-[#292129]"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <label className="flex flex-col gap-[8px]">
          <span className="text-[13px] font-medium text-[#292129]">
            Address
          </span>
          <textarea
            rows={2}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="House, Road, Area..."
            className="w-full resize-none rounded-[8px] border border-[#E7DEE3] bg-white px-[15px] py-[14px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
          />
        </label>

        <label className="flex flex-col gap-[8px]">
          <span className="text-[13px] font-medium text-[#292129]">Note</span>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Any note about this customer..."
            className="h-[44px] w-full rounded-[8px] border border-[#E7DEE3] bg-white px-[15px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
          />
        </label>
      </section>

      <div className="flex items-center justify-end gap-[12px]">
        <Link
          href="/dashboard/customers"
          className="inline-flex h-[44px] items-center rounded-[8px] border border-[#E7DEE3] bg-white px-[20px] text-[13.5px] font-semibold text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
        >
          Cancel
        </Link>
        <button
          type="submit"
          className="h-[44px] cursor-pointer rounded-[8px] bg-[#FF0080] px-[22px] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#E00070]"
        >
          Save Customer
        </button>
      </div>
    </form>
  );
}
