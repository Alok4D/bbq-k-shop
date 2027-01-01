"use client";

import { useState, type FormEvent } from "react";
import { Activity, Check } from "lucide-react";
import AdminPageHeader from "../../../_components/AdminPageHeader";

export default function AdminMetaPixelSettingsPage() {
  const [pixelEnabled, setPixelEnabled] = useState(true);
  const [pixelId, setPixelId] = useState("");
  const [capiToken, setCapiToken] = useState("");
  const [testEventCode, setTestEventCode] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setToast("Meta Pixel & Conversions API settings saved.");
    setTimeout(() => setToast(null), 2600);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Meta Pixel & CAPI"
        subtitle="Connect Facebook / Meta Pixel and Conversions API for ad event tracking."
        showControls={false}
      />

      {toast && (
        <div className="flex w-full items-center gap-2 rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]">
          <Check className="size-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="flex w-full flex-col gap-[18px] rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#E7DEE3] pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-[8px] bg-[#FAF4F7] text-[#FF0080]">
              <Activity className="size-4" />
            </span>
            <div>
              <h2 className="text-[15.5px] font-semibold text-[#292129]">
                Meta Tracking Configuration
              </h2>
              <p className="text-[12.5px] text-[#6B616B]">
                Tracks ViewContent, AddToCart, InitiateCheckout, and Purchase.
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={pixelEnabled}
            aria-label="Enable Meta Pixel Tracking"
            onClick={() => setPixelEnabled((prev) => !prev)}
            className={`relative h-[24px] w-[42px] shrink-0 cursor-pointer rounded-full transition-colors ${
              pixelEnabled ? "bg-[#FF0080]" : "bg-[#D9C7D1]"
            }`}
          >
            <span
              className={`absolute top-[3px] size-[18px] rounded-full bg-white shadow-sm transition-transform ${
                pixelEnabled ? "left-[21px]" : "left-[3px]"
              }`}
            />
          </button>
        </div>

        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor="meta-pixel-id"
            className="text-[13px] font-medium text-[#292129]"
          >
            Meta Pixel ID
          </label>
          <input
            id="meta-pixel-id"
            type="text"
            value={pixelId}
            onChange={(e) => setPixelId(e.target.value)}
            placeholder="e.g. 123456789012345"
            className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor="meta-capi-token"
            className="text-[13px] font-medium text-[#292129]"
          >
            Conversions API (CAPI) Access Token
          </label>
          <textarea
            id="meta-capi-token"
            rows={3}
            value={capiToken}
            onChange={(e) => setCapiToken(e.target.value)}
            placeholder="Paste your Meta Conversions API access token..."
            className="rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] py-[10px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
          />
        </div>

        <div className="flex flex-col gap-[6px]">
          <label
            htmlFor="meta-test-code"
            className="text-[13px] font-medium text-[#292129]"
          >
            Test Event Code (Optional)
          </label>
          <input
            id="meta-test-code"
            type="text"
            value={testEventCode}
            onChange={(e) => setTestEventCode(e.target.value)}
            placeholder="e.g. TEST12345"
            className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="inline-flex h-[42px] cursor-pointer items-center justify-center rounded-[8px] bg-[#FF0080] px-[22px] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#e00070]"
          >
            Save Meta Settings
          </button>
        </div>
      </form>
    </div>
  );
}
