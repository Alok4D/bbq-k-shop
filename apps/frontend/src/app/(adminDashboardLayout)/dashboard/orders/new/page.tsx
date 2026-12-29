"use client";

import { useMemo, useState } from "react";
import { Minus, Plus, X } from "lucide-react";
import AdminPageHeader from "../../../_components/AdminPageHeader";
import {
  COURIER_OPTIONS,
  DISTRICTS,
  ORDER_CATALOG,
  ORDER_SOURCES,
  type CatalogProduct,
} from "../_components/ordersData";

interface CartLine {
  product: CatalogProduct;
  qty: number;
}

const PAYMENT_METHODS = ["Cash on Delivery", "bKash", "Full Paid"] as const;

export default function AddNewOrderPage() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("");
  const [source, setSource] = useState<string>("Mobile Call");
  const [address, setAddress] = useState("");

  const [productQuery, setProductQuery] = useState("");
  const [lines, setLines] = useState<CartLine[]>([
    { product: ORDER_CATALOG[0]!, qty: 1 },
    { product: ORDER_CATALOG[1]!, qty: 1 },
  ]);

  const [paymentMethod, setPaymentMethod] = useState<string>("Cash on Delivery");
  const [deliveryArea, setDeliveryArea] = useState<"inside" | "outside">("inside");
  const [areaName, setAreaName] = useState("");
  const [courier, setCourier] = useState("Pathao");

  const [advance, setAdvance] = useState("0");
  const [discount, setDiscount] = useState("0");
  const [discountType, setDiscountType] = useState<"amount" | "percent">("amount");

  const [noteText, setNoteText] = useState("");
  const [savedNotes, setSavedNotes] = useState<string[]>([]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const searchResults = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    if (!q) return [];
    return ORDER_CATALOG.filter((p) => p.name.toLowerCase().includes(q));
  }, [productQuery]);

  const addProduct = (product: CatalogProduct) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.product.id === product.id);
      if (existing) {
        return prev.map((l) =>
          l.product.id === product.id ? { ...l, qty: l.qty + 1 } : l,
        );
      }
      return [...prev, { product, qty: 1 }];
    });
    setProductQuery("");
  };

  const updateQty = (productId: string, delta: number) => {
    setLines((prev) =>
      prev.map((l) =>
        l.product.id === productId
          ? { ...l, qty: Math.max(1, l.qty + delta) }
          : l,
      ),
    );
  };

  const removeLine = (productId: string) => {
    setLines((prev) => prev.filter((l) => l.product.id !== productId));
  };

  const subtotal = lines.reduce(
    (sum, line) => sum + line.product.price * line.qty,
    0,
  );
  const deliveryCharge = deliveryArea === "inside" ? 60 : 120;
  const advanceVal = Math.max(0, Number(advance) || 0);
  const rawDiscount = Math.max(0, Number(discount) || 0);
  const discountVal =
    discountType === "percent"
      ? Math.round((subtotal * Math.min(100, rawDiscount)) / 100)
      : rawDiscount;
  const total = Math.max(0, subtotal + deliveryCharge - discountVal - advanceVal);
  const totalQty = lines.reduce((sum, l) => sum + l.qty, 0);

  const handleAddNote = () => {
    const trimmed = noteText.trim();
    if (!trimmed) return;
    setSavedNotes((prev) => [trimmed, ...prev]);
    setNoteText("");
  };

  const handleSubmit = (mode: "pending" | "incomplete") => {
    setStatusMessage(
      mode === "pending"
        ? `Order created successfully (৳${total.toLocaleString()}) and saved as Pending.`
        : `Order saved as Incomplete (৳${total.toLocaleString()}).`,
    );
    setTimeout(() => setStatusMessage(null), 3200);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="Add New Order"
        subtitle="Add a manual order from phone, messenger or walk-in"
        showControls={false}
      />

      {statusMessage && (
        <div
          role="status"
          className="rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]"
        >
          {statusMessage}
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-[20px] xl:grid-cols-[minmax(0,712fr)_minmax(320px,392fr)]">
        {/* Left Column */}
        <div className="flex flex-col gap-[20px]">
          {/* Customer Information */}
          <section className="flex flex-col gap-[18px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:p-[24px]">
            <h2 className="text-[18px] font-semibold leading-normal text-[#292129]">
              Customer Information
            </h2>

            <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
              <label className="flex flex-col gap-[8px]">
                <span className="text-[13px] font-medium text-[#292129]">
                  Full Name
                </span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Nusrat Jahan"
                  className="h-[44px] w-full rounded-[8px] border border-[#C7B8C1] bg-white px-[15px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-[8px]">
                <span className="text-[13px] font-medium text-[#292129]">
                  Phone Number
                </span>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="h-[44px] w-full rounded-[8px] border border-[#C7B8C1] bg-white px-[15px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-[8px]">
                <span className="text-[13px] font-medium text-[#292129]">
                  District
                </span>
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="h-[44px] w-full cursor-pointer rounded-[8px] border border-[#C7B8C1] bg-white px-[15px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
                >
                  <option value="">Select district</option>
                  {DISTRICTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-[8px]">
                <span className="text-[13px] font-medium text-[#292129]">
                  Order Source
                </span>
                <select
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className="h-[44px] w-full cursor-pointer rounded-[8px] border border-[#C7B8C1] bg-white px-[15px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
                >
                  {ORDER_SOURCES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-[8px]">
              <span className="text-[13px] font-medium text-[#292129]">
                Full Address
              </span>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House, road, area..."
                className="h-[44px] w-full rounded-[8px] border border-[#C7B8C1] bg-white px-[15px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
          </section>

          {/* Products Card */}
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:p-[24px]">
            <h2 className="text-[18px] font-semibold leading-normal text-[#292129]">
              Products
            </h2>

            <div className="relative">
              <div className="flex h-[44px] w-full items-center gap-[10px] rounded-[8px] border border-[#C7B8C1] bg-white px-[14px] focus-within:border-[#FF0080]">
                <img
                  src="/images/admin/search.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="size-[18px] shrink-0 opacity-70"
                />
                <input
                  type="text"
                  value={productQuery}
                  onChange={(e) => setProductQuery(e.target.value)}
                  placeholder="Search product to add..."
                  className="min-w-0 flex-1 bg-transparent text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:outline-none"
                />
              </div>

              {searchResults.length > 0 && (
                <ul className="absolute left-0 right-0 z-20 mt-1.5 overflow-hidden rounded-[10px] border border-[#E7DEE3] bg-white py-1 shadow-lg">
                  {searchResults.map((product) => (
                    <li key={product.id}>
                      <button
                        type="button"
                        onClick={() => addProduct(product)}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-2 text-left text-[13px] hover:bg-[#FAF4F7]"
                      >
                        <span className="truncate font-medium text-[#292129]">
                          {product.name}
                        </span>
                        <span className="shrink-0 text-[#FF0080]">
                          ৳{product.price.toLocaleString()}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="divide-y divide-[#F0E7EC]">
              {lines.map((line) => (
                <div
                  key={line.product.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-[14px]"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-[12px]">
                    <img
                      src={line.product.image}
                      alt={line.product.name}
                      width={40}
                      height={40}
                      className="size-[40px] shrink-0 rounded-[8px] object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[13.5px] font-medium text-[#292129]">
                        {line.product.name}
                      </p>
                      <p className="text-[12px] text-[#9E8C99]">
                        ৳{line.product.price.toLocaleString()} ·{" "}
                        {line.product.variant}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-[14px]">
                    <div className="flex items-center gap-[10px]">
                      <button
                        type="button"
                        onClick={() => updateQty(line.product.id, -1)}
                        aria-label="Decrease quantity"
                        className="flex size-[28px] cursor-pointer items-center justify-center rounded-[6px] border border-[#C7B8C1] text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="w-4 text-center text-[13.5px] font-medium text-[#292129]">
                        {line.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(line.product.id, 1)}
                        aria-label="Increase quantity"
                        className="flex size-[28px] cursor-pointer items-center justify-center rounded-[6px] border border-[#C7B8C1] text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>

                    <p className="w-[62px] text-right text-[13.5px] font-semibold text-[#292129]">
                      ৳{(line.product.price * line.qty).toLocaleString()}
                    </p>

                    <button
                      type="button"
                      onClick={() => removeLine(line.product.id)}
                      aria-label={`Remove ${line.product.name}`}
                      className="cursor-pointer text-[#9E8C99] hover:text-[#F04438]"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                const nextProd =
                  ORDER_CATALOG.find(
                    (p) => !lines.some((l) => l.product.id === p.id),
                  ) ?? ORDER_CATALOG[0]!;
                addProduct(nextProd);
              }}
              className="cursor-pointer self-start text-[13px] font-semibold text-[#FF0080] hover:underline"
            >
              + Add Another Product
            </button>
          </section>

          {/* Payment & Delivery Card */}
          <section className="flex flex-col gap-[18px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:p-[24px]">
            <h2 className="text-[18px] font-semibold leading-normal text-[#292129]">
              Payment &amp; Delivery
            </h2>

            <div className="flex flex-col gap-[10px]">
              <p className="text-[13px] font-medium text-[#292129]">
                Payment Method
              </p>
              <div className="flex flex-wrap items-center gap-[10px]">
                {PAYMENT_METHODS.map((method) => {
                  const selected = paymentMethod === method;
                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`inline-flex h-[40px] cursor-pointer items-center gap-[8px] rounded-[8px] border px-[14px] text-[13px] font-medium transition-colors ${
                        selected
                          ? "border-[#FF0080] bg-[#FFF8FB] text-[#292129]"
                          : "border-[#C7B8C1] bg-white text-[#292129] hover:border-[#FF0080]"
                      }`}
                    >
                      <span
                        className={`flex size-[16px] items-center justify-center rounded-full border-2 ${
                          selected ? "border-[#FF0080]" : "border-[#9E8C99]"
                        }`}
                      >
                        {selected && (
                          <span className="size-[8px] rounded-full bg-[#FF0080]" />
                        )}
                      </span>
                      {method}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-[10px]">
              <p className="text-[13px] font-medium text-[#292129]">
                Delivery Area
              </p>
              <div className="flex flex-wrap items-center gap-[10px]">
                {[
                  { id: "inside" as const, label: "Inside Dhaka · ৳60" },
                  { id: "outside" as const, label: "Outside Dhaka · ৳120" },
                ].map((opt) => {
                  const selected = deliveryArea === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDeliveryArea(opt.id)}
                      className={`inline-flex h-[40px] cursor-pointer items-center gap-[8px] rounded-[8px] border px-[14px] text-[13px] font-medium transition-colors ${
                        selected
                          ? "border-[#FF0080] bg-[#FFF8FB] text-[#292129]"
                          : "border-[#C7B8C1] bg-white text-[#292129] hover:border-[#FF0080]"
                      }`}
                    >
                      <span
                        className={`flex size-[16px] items-center justify-center rounded-full border-2 ${
                          selected ? "border-[#FF0080]" : "border-[#9E8C99]"
                        }`}
                      >
                        {selected && (
                          <span className="size-[8px] rounded-full bg-[#FF0080]" />
                        )}
                      </span>
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <input
                type="text"
                value={areaName}
                onChange={(e) => setAreaName(e.target.value)}
                placeholder="Area name — e.g. Dhanmondi, Mirpur, Uttara..."
                className="mt-1 h-[44px] w-full rounded-[8px] border border-[#C7B8C1] bg-white px-[15px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
              />
            </div>

            <label className="flex flex-col gap-[8px]">
              <span className="text-[13px] font-medium text-[#292129]">
                Courier
              </span>
              <select
                value={courier}
                onChange={(e) => setCourier(e.target.value)}
                className="h-[44px] w-full cursor-pointer rounded-[8px] border border-[#C7B8C1] bg-white px-[15px] text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
              >
                {COURIER_OPTIONS.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
          </section>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-[20px]">
          {/* Order Summary Card */}
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:p-[24px]">
            <h2 className="text-[18px] font-semibold leading-normal text-[#292129]">
              Order Summary
            </h2>

            <div className="flex flex-col gap-[12px] text-[13.5px]">
              <div className="flex items-center justify-between text-[#6B616B]">
                <span>Subtotal ({totalQty} items)</span>
                <span className="font-semibold text-[#292129]">
                  ৳{subtotal.toLocaleString()}
                </span>
              </div>

              <div className="flex items-center justify-between text-[#6B616B]">
                <span>Delivery Charge</span>
                <span className="font-semibold text-[#292129]">
                  ৳{deliveryCharge}
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 text-[#6B616B]">
                <span>Advance payment</span>
                <input
                  type="number"
                  min={0}
                  value={advance}
                  onChange={(e) => setAdvance(e.target.value)}
                  className="h-[36px] w-[140px] rounded-[8px] border border-[#C7B8C1] bg-white px-3 text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between gap-3 text-[#6B616B]">
                <span>Discount</span>
                <div className="flex items-center gap-[8px]">
                  <input
                    type="number"
                    min={0}
                    value={discount}
                    onChange={(e) => setDiscount(e.target.value)}
                    className="h-[36px] w-[78px] rounded-[8px] border border-[#C7B8C1] bg-white px-3 text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
                  />
                  <div className="inline-flex overflow-hidden rounded-[8px] border border-[#C7B8C1]">
                    <button
                      type="button"
                      onClick={() => setDiscountType("amount")}
                      className={`h-[34px] w-[30px] cursor-pointer text-[13px] font-semibold transition-colors ${
                        discountType === "amount"
                          ? "bg-[#FF0080] text-white"
                          : "bg-white text-[#292129]"
                      }`}
                    >
                      ৳
                    </button>
                    <button
                      type="button"
                      onClick={() => setDiscountType("percent")}
                      className={`h-[34px] w-[30px] cursor-pointer text-[13px] font-semibold transition-colors ${
                        discountType === "percent"
                          ? "bg-[#FF0080] text-white"
                          : "bg-white text-[#292129]"
                      }`}
                    >
                      %
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-px w-full bg-[#E7DEE3]" />

            <div className="flex items-center justify-between">
              <span className="text-[18px] font-semibold text-[#292129]">
                Total
              </span>
              <span className="text-[20px] font-semibold text-[#FF0080]">
                ৳{total.toLocaleString()}
              </span>
            </div>

            <div className="flex flex-col gap-[10px]">
              <button
                type="button"
                onClick={() => handleSubmit("pending")}
                className="h-[46px] w-full cursor-pointer rounded-[10px] bg-[#FF0080] text-[14.5px] font-semibold text-white transition-colors hover:bg-[#E00070]"
              >
                Create Order
              </button>
              <button
                type="button"
                onClick={() => handleSubmit("incomplete")}
                className="h-[46px] w-full cursor-pointer rounded-[10px] border border-[#C7B8C1] bg-white text-[14.5px] font-semibold text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
              >
                Save as Incomplete
              </button>
            </div>

            <p className="text-[12px] leading-snug text-[#6B616B]">
              New orders are saved as Pending and appear in the Pending Orders
              list.
            </p>
          </section>

          {/* Add Note Card */}
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:p-[24px]">
            <h2 className="text-[18px] font-semibold leading-normal text-[#292129]">
              Add note
            </h2>

            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              rows={3}
              placeholder="Write here....."
              className="w-full resize-none rounded-[8px] border border-[#C7B8C1] bg-white p-[14px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
            />

            <button
              type="button"
              onClick={handleAddNote}
              className="h-[44px] w-full cursor-pointer rounded-[10px] bg-[#FF0080] text-[14px] font-semibold text-white transition-colors hover:bg-[#E00070]"
            >
              Add note
            </button>

            {savedNotes.length > 0 && (
              <ul className="flex flex-col gap-2 pt-1 text-[12.5px] text-[#6B616B]">
                {savedNotes.map((note, idx) => (
                  <li
                    key={`${note}-${idx}`}
                    className="rounded-[8px] bg-[#FAF4F7] px-3 py-2"
                  >
                    {note}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
