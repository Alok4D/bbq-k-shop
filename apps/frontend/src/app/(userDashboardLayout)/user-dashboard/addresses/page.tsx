"use client";

import { useState, type FormEvent } from "react";
import { Check, MapPin, Plus, Trash2 } from "lucide-react";
import UserPageHeader from "../../_components/UserPageHeader";

interface AddressItem {
  id: string;
  label: string;
  recipient: string;
  phone: string;
  area: string;
  street: string;
  isDefault: boolean;
}

const INITIAL_ADDRESSES: AddressItem[] = [
  {
    id: "addr-1",
    label: "Home",
    recipient: "Sadia Rahman",
    phone: "01723-914141",
    area: "Dhanmondi, Dhaka (Inside Dhaka)",
    street: "House 14, Road 6/A, Dhanmondi",
    isDefault: true,
  },
  {
    id: "addr-2",
    label: "Office",
    recipient: "Sadia Rahman",
    phone: "01847-598758",
    area: "Banani, Dhaka (Inside Dhaka)",
    street: "Level 5, Kemals Ataturk Avenue, Banani",
    isDefault: false,
  },
];

export default function UserAddressesPage() {
  const [addresses, setAddresses] = useState<AddressItem[]>(INITIAL_ADDRESSES);
  const [showForm, setShowForm] = useState(false);
  const [label, setLabel] = useState("Home");
  const [recipient, setRecipient] = useState("");
  const [phone, setPhone] = useState("");
  const [area, setArea] = useState("Inside Dhaka");
  const [street, setStreet] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const handleAddAddress = (e: FormEvent) => {
    e.preventDefault();
    const newAddr: AddressItem = {
      id: `addr-${Date.now()}`,
      label,
      recipient,
      phone,
      area,
      street,
      isDefault: addresses.length === 0,
    };
    setAddresses((prev) => [newAddr, ...prev]);
    setRecipient("");
    setPhone("");
    setStreet("");
    setShowForm(false);
    setToast("New delivery address added.");
    setTimeout(() => setToast(null), 2400);
  };

  const handleSetDefault = (id: string) => {
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, isDefault: a.id === id })),
    );
  };

  const handleDelete = (id: string) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <UserPageHeader
        title="Addresses"
        subtitle="Manage your saved shipping and billing addresses."
        action={
          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="inline-flex h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-[8px] bg-[#FF0080] px-[16px] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#e00070]"
          >
            <Plus className="size-4" />
            <span>{showForm ? "Cancel" : "Add Address"}</span>
          </button>
        }
      />

      {toast && (
        <div className="flex w-full items-center gap-2 rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]">
          <Check className="size-4 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleAddAddress}
          className="flex w-full flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[24px]"
        >
          <h2 className="text-[15.5px] font-semibold text-[#292129]">
            Add New Delivery Address
          </h2>

          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
            <div className="flex flex-col gap-[6px]">
              <label className="text-[13px] font-medium text-[#292129]">
                Address Label
              </label>
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="e.g. Home, Office"
                required
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-[6px]">
              <label className="text-[13px] font-medium text-[#292129]">
                Delivery Zone
              </label>
              <select
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
              >
                <option value="Inside Dhaka">Inside Dhaka</option>
                <option value="Outside Dhaka">Outside Dhaka</option>
              </select>
            </div>

            <div className="flex flex-col gap-[6px]">
              <label className="text-[13px] font-medium text-[#292129]">
                Recipient Name
              </label>
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Full name"
                required
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-[6px]">
              <label className="text-[13px] font-medium text-[#292129]">
                Phone Number
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="01XXXXXXXXX"
                required
                className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-[6px]">
            <label className="text-[13px] font-medium text-[#292129]">
              Full Street Address
            </label>
            <input
              type="text"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              placeholder="House, Road, Area..."
              required
              className="h-[42px] rounded-[8px] border border-[#E7DEE3] bg-white px-[14px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex h-[42px] cursor-pointer items-center justify-center rounded-[8px] bg-[#FF0080] px-[22px] text-[13.5px] font-semibold text-white transition-colors hover:bg-[#e00070]"
            >
              Save Address
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2">
        {addresses.map((addr) => (
          <article
            key={addr.id}
            className={`flex flex-col justify-between gap-4 rounded-[12px] border bg-white p-[20px] ${
              addr.isDefault ? "border-[#FF0080]/40" : "border-[#E7DEE3]"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-[8px] bg-[#FAF4F7] text-[#FF0080]">
                  <MapPin className="size-4" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-[15px] font-semibold text-[#292129]">
                      {addr.label}
                    </h2>
                    {addr.isDefault && (
                      <span className="rounded-full bg-[#FFE6F2] px-2.5 py-0.5 text-[11px] font-semibold text-[#FF0080]">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[13.5px] font-medium text-[#292129]">
                    {addr.recipient} · {addr.phone}
                  </p>
                  <p className="mt-1 text-[13px] text-[#6B616B]">
                    {addr.street}
                  </p>
                  <p className="text-[12px] text-[#9E8C99]">{addr.area}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleDelete(addr.id)}
                aria-label={`Delete ${addr.label} address`}
                className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-[#E7DEE3] text-[#6B616B] hover:border-[#DC2626] hover:text-[#DC2626]"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>

            {!addr.isDefault && (
              <div className="border-t border-[#E7DEE3] pt-3">
                <button
                  type="button"
                  onClick={() => handleSetDefault(addr.id)}
                  className="cursor-pointer text-[12.5px] font-semibold text-[#FF0080] hover:underline"
                >
                  Set as Default Address
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
