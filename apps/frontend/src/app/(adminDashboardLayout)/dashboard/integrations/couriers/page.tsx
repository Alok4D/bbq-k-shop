"use client";

import { useState, type FormEvent } from "react";
import { Check, Truck } from "lucide-react";
import AdminPageHeader from "../../../_components/AdminPageHeader";

interface CourierConfig {
  id: string;
  name: string;
  desc: string;
  enabled: boolean;
  apiKey: string;
  secretKey: string;
}

const INITIAL_COURIERS: CourierConfig[] = [
  {
    id: "pathao",
    name: "Pathao Express",
    desc: "Automated parcel booking & webhook tracking for Pathao Courier.",
    enabled: true,
    apiKey: "",
    secretKey: "",
  },
  {
    id: "steadfast",
    name: "Steadfast Courier",
    desc: "Sync orders and track parcel status via Steadfast API.",
    enabled: true,
    apiKey: "",
    secretKey: "",
  },
  {
    id: "redx",
    name: "RedX Logistics",
    desc: "Nationwide parcel dispatch and cash-on-delivery settlement.",
    enabled: false,
    apiKey: "",
    secretKey: "",
  },
];

export default function AdminCouriersIntegrationPage() {
  const [couriers, setCouriers] = useState<CourierConfig[]>(INITIAL_COURIERS);
  const [toast, setToast] = useState<string | null>(null);

  const toggleCourier = (id: string) => {
    setCouriers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, enabled: !c.enabled } : c)),
    );
  };

  const updateCourierField = (
    id: string,
    field: "apiKey" | "secretKey",
    value: string,
  ) => {
    setCouriers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: value } : c)),
    );
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setToast("Courier integrations updated successfully.");
    setTimeout(() => setToast(null), 2600);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Courier Integrations"
        subtitle="Connect Pathao, Steadfast, and RedX APIs for parcel booking and live order tracking."
        showControls={false}
      />

      {toast && (
        <div className="flex w-full items-center gap-2 rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]">
          <Check className="size-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex w-full flex-col gap-[20px]">
        <div className="grid grid-cols-1 gap-[20px] xl:grid-cols-3">
          {couriers.map((courier) => (
            <section
              key={courier.id}
              className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]"
            >
              <div className="flex items-start justify-between gap-3 border-b border-[#E7DEE3] pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#FAF4F7] text-[#FF0080]">
                    <Truck className="size-5" />
                  </span>
                  <div>
                    <h2 className="text-[15.5px] font-semibold text-[#292129]">
                      {courier.name}
                    </h2>
                    <p className="mt-0.5 text-[12px] text-[#6B616B]">
                      {courier.desc}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={courier.enabled}
                  aria-label={`Enable ${courier.name}`}
                  onClick={() => toggleCourier(courier.id)}
                  className={`relative h-[24px] w-[42px] shrink-0 cursor-pointer rounded-full transition-colors ${
                    courier.enabled ? "bg-[#FF0080]" : "bg-[#D9C7D1]"
                  }`}
                >
                  <span
                    className={`absolute top-[3px] size-[18px] rounded-full bg-white shadow-sm transition-transform ${
                      courier.enabled ? "left-[21px]" : "left-[3px]"
                    }`}
                  />
                </button>
              </div>

              <div className="flex flex-col gap-[6px]">
                <label
                  htmlFor={`${courier.id}-key`}
                  className="text-[13px] font-medium text-[#292129]"
                >
                  API Key / Client ID
                </label>
                <input
                  id={`${courier.id}-key`}
                  type="text"
                  value={courier.apiKey}
                  onChange={(e) =>
                    updateCourierField(courier.id, "apiKey", e.target.value)
                  }
                  placeholder={`Enter ${courier.name} API Key`}
                  className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-[6px]">
                <label
                  htmlFor={`${courier.id}-secret`}
                  className="text-[13px] font-medium text-[#292129]"
                >
                  Secret Key / Token
                </label>
                <input
                  id={`${courier.id}-secret`}
                  type="password"
                  value={courier.secretKey}
                  onChange={(e) =>
                    updateCourierField(courier.id, "secretKey", e.target.value)
                  }
                  placeholder={`Enter ${courier.name} Secret`}
                  className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
                />
              </div>
            </section>
          ))}
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex h-[42px] cursor-pointer items-center justify-center rounded-[8px] bg-[#FF0080] px-[22px] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#e00070]"
          >
            Save Courier Settings
          </button>
        </div>
      </form>
    </div>
  );
}
