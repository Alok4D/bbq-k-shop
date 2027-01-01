"use client";

import { useState, type FormEvent } from "react";
import { Check, CreditCard, Wallet } from "lucide-react";
import AdminPageHeader from "../../../_components/AdminPageHeader";

export default function AdminPaymentIntegrationsPage() {
  const [codEnabled, setCodEnabled] = useState(true);
  const [bkashEnabled, setBkashEnabled] = useState(true);
  const [bkashSandbox, setBkashSandbox] = useState(true);
  const [bkashAppKey, setBkashAppKey] = useState("");
  const [bkashAppSecret, setBkashAppSecret] = useState("");

  const [sslEnabled, setSslEnabled] = useState(false);
  const [sslStoreId, setSslStoreId] = useState("");
  const [sslStorePass, setSslStorePass] = useState("");

  const [toast, setToast] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setToast("Payment gateway integrations saved successfully.");
    setTimeout(() => setToast(null), 2600);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Payment Gateways"
        subtitle="Configure Cash on Delivery, bKash, and SSLCommerz payment credentials."
        showControls={false}
      />

      {toast && (
        <div className="flex w-full items-center gap-2 rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]">
          <Check className="size-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex w-full flex-col gap-[20px]">
        {/* Cash on Delivery */}
        <section className="flex w-full items-center justify-between gap-4 rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-[10px] bg-[#FAF4F7] text-[#FF0080]">
              <Wallet className="size-5" />
            </span>
            <div>
              <h2 className="text-[15.5px] font-semibold text-[#292129]">
                Cash on Delivery (COD)
              </h2>
              <p className="text-[12.5px] text-[#6B616B]">
                Allow customers across Bangladesh to pay when their parcel arrives.
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={codEnabled}
            aria-label="Enable Cash on Delivery"
            onClick={() => setCodEnabled((prev) => !prev)}
            className={`relative h-[24px] w-[42px] shrink-0 cursor-pointer rounded-full transition-colors ${
              codEnabled ? "bg-[#FF0080]" : "bg-[#D9C7D1]"
            }`}
          >
            <span
              className={`absolute top-[3px] size-[18px] rounded-full bg-white shadow-sm transition-transform ${
                codEnabled ? "left-[21px]" : "left-[3px]"
              }`}
            />
          </button>
        </section>

        {/* bKash & SSLCommerz Grid */}
        <div className="grid grid-cols-1 gap-[20px] xl:grid-cols-2">
          {/* bKash */}
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]">
            <div className="flex items-center justify-between gap-4 border-b border-[#E7DEE3] pb-4">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-[10px] bg-[#FFE6F2] text-[#FF0080]">
                  <CreditCard className="size-5" />
                </span>
                <div>
                  <h2 className="text-[15.5px] font-semibold text-[#292129]">
                    bKash Tokenized Checkout
                  </h2>
                  <p className="text-[12.5px] text-[#6B616B]">
                    Accept instant bKash mobile wallet payments.
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={bkashEnabled}
                aria-label="Enable bKash"
                onClick={() => setBkashEnabled((prev) => !prev)}
                className={`relative h-[24px] w-[42px] shrink-0 cursor-pointer rounded-full transition-colors ${
                  bkashEnabled ? "bg-[#FF0080]" : "bg-[#D9C7D1]"
                }`}
              >
                <span
                  className={`absolute top-[3px] size-[18px] rounded-full bg-white shadow-sm transition-transform ${
                    bkashEnabled ? "left-[21px]" : "left-[3px]"
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between rounded-[8px] border border-[#E7DEE3] bg-[#FAF4F7]/50 px-3.5 py-2.5">
              <span className="text-[13px] font-medium text-[#292129]">
                Sandbox (Test) Mode
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={bkashSandbox}
                aria-label="bKash Sandbox Mode"
                onClick={() => setBkashSandbox((prev) => !prev)}
                className={`relative h-[22px] w-[38px] shrink-0 cursor-pointer rounded-full transition-colors ${
                  bkashSandbox ? "bg-[#FF0080]" : "bg-[#D9C7D1]"
                }`}
              >
                <span
                  className={`absolute top-[2px] size-[18px] rounded-full bg-white shadow-sm transition-transform ${
                    bkashSandbox ? "left-[18px]" : "left-[2px]"
                  }`}
                />
              </button>
            </div>

            <div className="flex flex-col gap-[6px]">
              <label
                htmlFor="bkash-app-key"
                className="text-[13px] font-medium text-[#292129]"
              >
                bKash App Key
              </label>
              <input
                id="bkash-app-key"
                type="text"
                value={bkashAppKey}
                onChange={(e) => setBkashAppKey(e.target.value)}
                placeholder="Enter bKash App Key"
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-[6px]">
              <label
                htmlFor="bkash-app-secret"
                className="text-[13px] font-medium text-[#292129]"
              >
                bKash App Secret
              </label>
              <input
                id="bkash-app-secret"
                type="password"
                value={bkashAppSecret}
                onChange={(e) => setBkashAppSecret(e.target.value)}
                placeholder="Enter bKash App Secret"
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
              />
            </div>
          </section>

          {/* SSLCommerz */}
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]">
            <div className="flex items-center justify-between gap-4 border-b border-[#E7DEE3] pb-4">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-[10px] bg-[#EFF6FF] text-[#2E90FA]">
                  <CreditCard className="size-5" />
                </span>
                <div>
                  <h2 className="text-[15.5px] font-semibold text-[#292129]">
                    SSLCommerz
                  </h2>
                  <p className="text-[12.5px] text-[#6B616B]">
                    Cards, Nagad, Rocket &amp; Net Banking gateway.
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={sslEnabled}
                aria-label="Enable SSLCommerz"
                onClick={() => setSslEnabled((prev) => !prev)}
                className={`relative h-[24px] w-[42px] shrink-0 cursor-pointer rounded-full transition-colors ${
                  sslEnabled ? "bg-[#FF0080]" : "bg-[#D9C7D1]"
                }`}
              >
                <span
                  className={`absolute top-[3px] size-[18px] rounded-full bg-white shadow-sm transition-transform ${
                    sslEnabled ? "left-[21px]" : "left-[3px]"
                  }`}
                />
              </button>
            </div>

            <div className="flex flex-col gap-[6px]">
              <label
                htmlFor="ssl-store-id"
                className="text-[13px] font-medium text-[#292129]"
              >
                Store ID
              </label>
              <input
                id="ssl-store-id"
                type="text"
                value={sslStoreId}
                onChange={(e) => setSslStoreId(e.target.value)}
                placeholder="Enter SSLCommerz Store ID"
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-[6px]">
              <label
                htmlFor="ssl-store-pass"
                className="text-[13px] font-medium text-[#292129]"
              >
                Store Password
              </label>
              <input
                id="ssl-store-pass"
                type="password"
                value={sslStorePass}
                onChange={(e) => setSslStorePass(e.target.value)}
                placeholder="Enter SSLCommerz Store Password"
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
              />
            </div>
          </section>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex h-[42px] cursor-pointer items-center justify-center rounded-[8px] bg-[#FF0080] px-[22px] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#e00070]"
          >
            Save Payment Gateways
          </button>
        </div>
      </form>
    </div>
  );
}
