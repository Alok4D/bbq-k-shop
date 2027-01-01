"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronDown, Plus, X } from "lucide-react";
import AdminPageHeader from "../../../_components/AdminPageHeader";
import {
  BRANDS_DATA,
  CATEGORIES_DATA,
  PRODUCT_TYPES_DATA,
  SKIN_CONCERNS,
  SUB_CATEGORIES_DATA,
  type AdminProductRow,
} from "./productsData";

interface VariantRow {
  id: string;
  value: string;
  salePrice: string;
  regularPrice: string;
  stock: string;
}

interface FaqRow {
  id: string;
  question: string;
  answer: string;
}

interface ProductFormViewProps {
  mode: "create" | "edit";
  initialProduct?: AdminProductRow;
}

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-[10px]">
      <span
        className="h-[20px] w-[4px] shrink-0 rounded-full bg-[#FF0080]"
        aria-hidden="true"
      />
      <h2 className="text-[17px] font-semibold leading-normal text-[#292129]">
        {title}
      </h2>
    </div>
  );
}

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-[24px] w-[42px] shrink-0 cursor-pointer rounded-full transition-colors ${
        checked ? "bg-[#FF0080]" : "bg-[#D9C7D1]"
      }`}
    >
      <span
        className={`absolute top-[3px] size-[18px] rounded-full bg-white shadow-sm transition-transform ${
          checked ? "left-[21px]" : "left-[3px]"
        }`}
      />
    </button>
  );
}

export default function ProductFormView({
  mode,
  initialProduct,
}: ProductFormViewProps) {
  const router = useRouter();
  const isEdit = mode === "edit";

  const [name, setName] = useState(
    isEdit ? (initialProduct?.name ?? "COSRX Salicylic Acid Daily Gentle Cleanser 150ml") : "",
  );
  const [brand, setBrand] = useState(isEdit ? (initialProduct?.brand ?? "COSRX") : "");
  const [productType, setProductType] = useState(
    isEdit ? (initialProduct?.productType ?? "Cleanser") : "",
  );
  const [category, setCategory] = useState(
    isEdit ? (initialProduct?.category ?? "Skin Care") : "",
  );
  const [subCategory, setSubCategory] = useState(
    isEdit ? (initialProduct?.subCategory ?? "Cleanser") : "",
  );
  const [description, setDescription] = useState(
    isEdit
      ? "A daily gentle cleanser with salicylic acid that removes excess oil, unclogs pores and keeps breakouts away — without drying the skin."
      : "",
  );

  const [salePrice, setSalePrice] = useState(
    isEdit ? String(initialProduct?.salePrice ?? 999) : "",
  );
  const [regularPrice, setRegularPrice] = useState(
    isEdit ? String(initialProduct?.regularPrice ?? 1100) : "",
  );
  const [sku, setSku] = useState(isEdit ? (initialProduct?.sku ?? "GMK-P0211") : "");
  const [stock, setStock] = useState(
    isEdit ? String(initialProduct?.stock ?? 142) : "",
  );
  const [referralPoints, setReferralPoints] = useState(
    isEdit ? String(initialProduct?.referralPoints ?? 25) : "25",
  );
  const [isRedeemable, setIsRedeemable] = useState(
    isEdit ? (initialProduct?.isRedeemable ?? false) : false,
  );
  const [redeemPointsCost, setRedeemPointsCost] = useState(
    isEdit ? String(initialProduct?.redeemPointsCost ?? 500) : "500",
  );

  const [hasVariants, setHasVariants] = useState(true);
  const [variantOption, setVariantOption] = useState("Flavor");
  const [variants, setVariants] = useState<VariantRow[]>([
    { id: "v1", value: "Gummy Bear 20g", salePrice: "1,710", regularPrice: "2,100", stock: "54" },
    { id: "v2", value: "Berry 20g", salePrice: "1,529", regularPrice: "1,900", stock: "73" },
    { id: "v3", value: "Mango 20g", salePrice: "1,710", regularPrice: "1,900", stock: "41" },
  ]);

  const [about, setAbout] = useState(
    isEdit
      ? "A gentle daily cleanser powered by salicylic acid (BHA) that melts away excess sebum, unclogs pores and helps prevent breakouts — while keeping the skin balanced and comfortable."
      : "",
  );
  const [benefits, setBenefits] = useState(
    isEdit
      ? "Deep cleans pores and removes excess oil\nHelps prevent acne and blackheads\nGentle, non-drying daily formula"
      : "",
  );
  const [whyChoose, setWhyChoose] = useState(
    isEdit
      ? "Dermatologist-trusted K-beauty brand\nSuitable for oily and acne-prone skin"
      : "",
  );
  const [metaDesc, setMetaDesc] = useState("");

  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([
    "Acne & Blemishes",
    "Oiliness",
  ]);
  const [ingredients, setIngredients] = useState(
    isEdit ? "Salicylic Acid, Tea Tree Leaf Oil, Willow Bark Water" : "",
  );
  const [howToUse, setHowToUse] = useState(
    isEdit
      ? "Wet your face, massage a small amount into a lather, then rinse with lukewarm water. Use morning and night."
      : "",
  );
  const [faqs, setFaqs] = useState<FaqRow[]>([
    {
      id: "f1",
      question: isEdit ? "Is it suitable for sensitive skin?" : "",
      answer: isEdit
        ? "It is a gentle formula, but if your skin is very sensitive, patch test first."
        : "",
    },
  ]);

  const [visibility, setVisibility] = useState<"published" | "draft">("published");
  const [winterSale, setWinterSale] = useState(true);
  const [featured, setFeatured] = useState(true);
  const [newArrival, setNewArrival] = useState(true);
  const [bestSeller, setBestSeller] = useState(false);
  const [allowReviews, setAllowReviews] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const saleNum = Number(salePrice.replace(/,/g, "")) || 0;
  const regNum = Number(regularPrice.replace(/,/g, "")) || 0;
  const autoDiscountPct =
    regNum > 0 && saleNum > 0 && regNum > saleNum
      ? Math.round(((regNum - saleNum) / regNum) * 100)
      : isEdit
        ? 9
        : 18;

  const toggleConcern = (concern: string) => {
    setSelectedConcerns((prev) =>
      prev.includes(concern)
        ? prev.filter((c) => c !== concern)
        : [...prev, concern],
    );
  };

  const notify = (msg: string, goBack = false) => {
    setToast(msg);
    setTimeout(() => {
      setToast(null);
      if (goBack) router.push("/dashboard/products");
    }, 1100);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title={isEdit ? "Edit Product" : "Add New Product"}
        subtitle={
          isEdit
            ? "Update the details — changes go live as soon as you save"
            : "Fill in the details — the product goes live when you publish it"
        }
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

      <div className="grid grid-cols-1 items-start gap-[24px] xl:grid-cols-[minmax(0,712fr)_minmax(320px,388fr)]">
        {/* Left Main Form Column */}
        <div className="flex flex-col gap-[20px]">
          {/* Basic Information */}
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
            <SectionTitle title="Basic Information" />

            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Product Name
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. COSRX Salicylic Acid Daily Gentle Cleanser 150ml"
                className="h-[42px] w-full rounded-[8px] border border-[#C7B8C1] px-[14px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
              />
            </label>

            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
              {[
                { label: "Brand", val: brand, set: setBrand, opts: BRANDS_DATA.map((b) => b.name), placeholder: "Select Brand" },
                { label: "Product Type", val: productType, set: setProductType, opts: PRODUCT_TYPES_DATA.map((t) => t.name), placeholder: "Select type" },
                { label: "Category", val: category, set: setCategory, opts: CATEGORIES_DATA.map((c) => c.name), placeholder: "Select category" },
                { label: "Sub Category", val: subCategory, set: setSubCategory, opts: SUB_CATEGORIES_DATA.map((s) => s.name), placeholder: "Select sub category" },
              ].map((field) => (
                <label key={field.label} className="flex flex-col gap-[7px]">
                  <span className="text-[12.5px] font-medium text-[#292129]">
                    {field.label}
                  </span>
                  <div className="relative">
                    <select
                      value={field.val}
                      onChange={(e) => field.set(e.target.value)}
                      className="h-[42px] w-full cursor-pointer appearance-none rounded-[8px] border border-[#C7B8C1] bg-white pl-[14px] pr-9 text-[13.5px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
                    >
                      <option value="">{field.placeholder}</option>
                      {field.opts.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#9E8C99]" />
                  </div>
                </label>
              ))}
            </div>

            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Description
              </span>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Write the product description, benefits, how to use..."
                className="w-full resize-none rounded-[8px] border border-[#C7B8C1] px-[14px] py-[12px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
          </section>

          {/* Pricing & Stock */}
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
            <SectionTitle title="Pricing & Stock" />
            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
              <label className="flex flex-col gap-[7px]">
                <span className="text-[12.5px] font-medium text-[#292129]">
                  Sale Price (৳)
                </span>
                <input
                  type="text"
                  value={salePrice}
                  onChange={(e) => setSalePrice(e.target.value)}
                  placeholder="e.g. 999"
                  className="h-[42px] rounded-[8px] border border-[#C7B8C1] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-[7px]">
                <span className="text-[12.5px] font-medium text-[#292129]">
                  Regular Price (৳)
                </span>
                <input
                  type="text"
                  value={regularPrice}
                  onChange={(e) => setRegularPrice(e.target.value)}
                  placeholder="e.g. 1,100"
                  className="h-[42px] rounded-[8px] border border-[#C7B8C1] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-[7px]">
                <span className="text-[12.5px] font-medium text-[#292129]">
                  SKU
                </span>
                <input
                  type="text"
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="e.g. GMK-P0211"
                  className="h-[42px] rounded-[8px] border border-[#C7B8C1] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-[7px]">
                <span className="text-[12.5px] font-medium text-[#292129]">
                  Stock Quantity
                </span>
                <input
                  type="text"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  placeholder="e.g. 142"
                  className="h-[42px] rounded-[8px] border border-[#C7B8C1] px-[14px] text-[13.5px] focus:border-[#FF0080] focus:outline-none"
                />
              </label>
            </div>
          </section>

          {/* Variants */}
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
            <SectionTitle title="Variants" />

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[13.5px] font-medium text-[#292129]">
                  This product has variants
                </p>
                <p className="text-[12px] text-[#9E8C99]">
                  Sizes, flavors or shades — each with its own price
                </p>
              </div>
              <Toggle
                checked={hasVariants}
                onChange={setHasVariants}
                label="Toggle variants"
              />
            </div>

            {hasVariants && (
              <>
                <label className="flex flex-col gap-[7px]">
                  <span className="text-[12.5px] font-medium text-[#292129]">
                    Variant Option
                  </span>
                  <div className="relative">
                    <select
                      value={variantOption}
                      onChange={(e) => setVariantOption(e.target.value)}
                      className="h-[42px] w-full cursor-pointer appearance-none rounded-[8px] border border-[#C7B8C1] bg-white pl-[14px] pr-9 text-[13.5px] focus:border-[#FF0080] focus:outline-none"
                    >
                      {["Flavor", "Size", "Shade", "Pack"].map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#9E8C99]" />
                  </div>
                </label>

                <div className="overflow-x-auto">
                  <div className="min-w-[540px] space-y-2.5">
                    <div className="grid grid-cols-[minmax(0,1.4fr)_110px_120px_90px_28px] gap-2.5 text-[11px] font-semibold uppercase tracking-wide text-[#9E8C99]">
                      <span>Value</span>
                      <span>Sale Price (৳)</span>
                      <span>Regular Price (৳)</span>
                      <span>Stock</span>
                      <span />
                    </div>
                    {variants.map((v) => (
                      <div
                        key={v.id}
                        className="grid grid-cols-[minmax(0,1.4fr)_110px_120px_90px_28px] items-center gap-2.5"
                      >
                        <input
                          value={v.value}
                          onChange={(e) =>
                            setVariants((prev) =>
                              prev.map((row) =>
                                row.id === v.id
                                  ? { ...row, value: e.target.value }
                                  : row,
                              ),
                            )
                          }
                          className="h-[38px] rounded-[8px] border border-[#C7B8C1] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                        />
                        <input
                          value={v.salePrice}
                          onChange={(e) =>
                            setVariants((prev) =>
                              prev.map((row) =>
                                row.id === v.id
                                  ? { ...row, salePrice: e.target.value }
                                  : row,
                              ),
                            )
                          }
                          className="h-[38px] rounded-[8px] border border-[#C7B8C1] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                        />
                        <input
                          value={v.regularPrice}
                          onChange={(e) =>
                            setVariants((prev) =>
                              prev.map((row) =>
                                row.id === v.id
                                  ? { ...row, regularPrice: e.target.value }
                                  : row,
                              ),
                            )
                          }
                          className="h-[38px] rounded-[8px] border border-[#C7B8C1] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                        />
                        <input
                          value={v.stock}
                          onChange={(e) =>
                            setVariants((prev) =>
                              prev.map((row) =>
                                row.id === v.id
                                  ? { ...row, stock: e.target.value }
                                  : row,
                              ),
                            )
                          }
                          className="h-[38px] rounded-[8px] border border-[#C7B8C1] px-3 text-[13px] focus:border-[#FF0080] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setVariants((prev) =>
                              prev.filter((row) => row.id !== v.id),
                            )
                          }
                          aria-label="Remove variant"
                          className="flex size-7 cursor-pointer items-center justify-center text-[#F04438] hover:opacity-75"
                        >
                          <X className="size-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setVariants((prev) => [
                      ...prev,
                      {
                        id: `v-${Date.now()}`,
                        value: "",
                        salePrice: "",
                        regularPrice: "",
                        stock: "0",
                      },
                    ])
                  }
                  className="cursor-pointer self-start text-[12.5px] font-semibold text-[#FF0080] hover:underline"
                >
                  + Add Variant
                </button>
              </>
            )}
          </section>

          {/* Product Images */}
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
            <SectionTitle title="Product Images" />

            <div className="flex flex-col items-center justify-center gap-2 rounded-[10px] border border-dashed border-[#D9C7D1] bg-[#FDF7FA] px-6 py-8 text-center">
              <p className="text-[14px] font-semibold text-[#292129]">
                Upload product images
              </p>
              <p className="text-[12px] text-[#9E8C99]">
                Drag &amp; drop or click to browse — first image is the cover
              </p>
              <button
                type="button"
                onClick={() => notify("Image picker opened.")}
                className="mt-2 h-[36px] cursor-pointer rounded-[8px] bg-[#FF0080] px-[18px] text-[13px] font-semibold text-white hover:bg-[#E00070]"
              >
                Browse Images
              </button>
            </div>

            <div className="flex items-center gap-[12px]">
              {isEdit ? (
                <img
                  src="/images/admin/product-thumb.png"
                  alt="Product cover"
                  width={76}
                  height={76}
                  className="size-[76px] rounded-[10px] border border-[#E7DEE3] object-cover"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => notify("Select image slot 1")}
                  className="flex size-[76px] cursor-pointer items-center justify-center rounded-[10px] border border-[#E7DEE3] bg-[#FAF0F5] text-[#9E8C99] hover:border-[#FF0080] hover:text-[#FF0080]"
                >
                  <Plus className="size-4" />
                </button>
              )}
              {[1, 2].map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => notify(`Select image slot ${slot + 1}`)}
                  className="flex size-[76px] cursor-pointer items-center justify-center rounded-[10px] border border-[#E7DEE3] bg-[#FAF0F5] text-[#9E8C99] hover:border-[#FF0080] hover:text-[#FF0080]"
                >
                  <Plus className="size-4" />
                </button>
              ))}
            </div>
          </section>

          {/* Description Details */}
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
            <SectionTitle title="Description" />
            {[
              {
                label: "About",
                val: about,
                set: setAbout,
                placeholder:
                  "Write about the product — what it is, what it does, key ingredients...",
                rows: 3,
              },
              {
                label: "Benefits",
                val: benefits,
                set: setBenefits,
                placeholder:
                  "Write one benefit per line — each line shows with a bolt icon on the product page",
                rows: 3,
              },
              {
                label: "Why Choose This Product",
                val: whyChoose,
                set: setWhyChoose,
                placeholder:
                  "Write one reason per line — shows in two columns on the product page",
                rows: 3,
              },
              {
                label: "Meta Description",
                val: metaDesc,
                set: setMetaDesc,
                placeholder:
                  "Short summary for search results — shows under the product name on Google...",
                rows: 2,
              },
            ].map((field) => (
              <label key={field.label} className="flex flex-col gap-[7px]">
                <span className="text-[12.5px] font-medium text-[#292129]">
                  {field.label}
                </span>
                <textarea
                  rows={field.rows}
                  value={field.val}
                  onChange={(e) => field.set(e.target.value)}
                  placeholder={field.placeholder}
                  className="w-full resize-none rounded-[8px] border border-[#C7B8C1] px-[14px] py-[12px] text-[13.5px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
                />
              </label>
            ))}
          </section>

          {/* Skin Concerns */}
          <section className="flex flex-col gap-[12px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
            <SectionTitle title="Skin Concerns" />
            <p className="text-[12px] text-[#9E8C99]">
              Pick the concerns this product targets — customers filter by these
              on the Products page.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-1">
              {SKIN_CONCERNS.map((concern) => {
                const checked = selectedConcerns.includes(concern);
                return (
                  <button
                    key={concern}
                    type="button"
                    onClick={() => toggleConcern(concern)}
                    className="inline-flex cursor-pointer items-center gap-[8px] text-[13px] text-[#292129]"
                  >
                    <span
                      className={`flex size-[18px] items-center justify-center rounded-[5px] border transition-colors ${
                        checked
                          ? "border-[#FF0080] bg-[#FF0080] text-white"
                          : "border-[#C7B8C1] bg-white"
                      }`}
                    >
                      {checked && <Check className="size-3 stroke-[3]" />}
                    </span>
                    {concern}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Ingredients */}
          <section className="flex flex-col gap-[12px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
            <SectionTitle title="Ingredients" />
            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                Ingredients
              </span>
              <textarea
                rows={3}
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)}
                placeholder="List the key ingredients — e.g. Berry Mix Complex™, Vitamin C, Hyaluronic Acid..."
                className="w-full resize-none rounded-[8px] border border-[#C7B8C1] px-[14px] py-[12px] text-[13.5px] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
          </section>

          {/* How to Use */}
          <section className="flex flex-col gap-[12px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
            <SectionTitle title="How to Use" />
            <label className="flex flex-col gap-[7px]">
              <span className="text-[12.5px] font-medium text-[#292129]">
                How to Use
              </span>
              <textarea
                rows={3}
                value={howToUse}
                onChange={(e) => setHowToUse(e.target.value)}
                placeholder="Write the steps — how and when to apply the product..."
                className="w-full resize-none rounded-[8px] border border-[#C7B8C1] px-[14px] py-[12px] text-[13.5px] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
              />
            </label>
          </section>

          {/* FAQ */}
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[22px]">
            <SectionTitle title="FAQ" />
            {faqs.map((faq, idx) => (
              <div key={faq.id} className="flex flex-col gap-[12px]">
                <label className="flex flex-col gap-[7px]">
                  <span className="text-[12.5px] font-medium text-[#292129]">
                    Question {idx + 1}
                  </span>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) =>
                      setFaqs((prev) =>
                        prev.map((row) =>
                          row.id === faq.id
                            ? { ...row, question: e.target.value }
                            : row,
                        ),
                      )
                    }
                    placeholder="e.g. Is it suitable for sensitive skin?"
                    className="h-[42px] rounded-[8px] border border-[#C7B8C1] px-[14px] text-[13.5px] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-[7px]">
                  <span className="text-[12.5px] font-medium text-[#292129]">
                    Answer {idx + 1}
                  </span>
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) =>
                      setFaqs((prev) =>
                        prev.map((row) =>
                          row.id === faq.id
                            ? { ...row, answer: e.target.value }
                            : row,
                        ),
                      )
                    }
                    placeholder="Write the answer..."
                    className="w-full resize-none rounded-[8px] border border-[#C7B8C1] px-[14px] py-[12px] text-[13.5px] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
                  />
                </label>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setFaqs((prev) => [
                  ...prev,
                  { id: `f-${Date.now()}`, question: "", answer: "" },
                ])
              }
              className="cursor-pointer self-start text-[12.5px] font-semibold text-[#FF0080] hover:underline"
            >
              + Add Another FAQ
            </button>
          </section>
        </div>

        {/* Right Sticky Controls Column */}
        <div className="flex flex-col gap-[18px] xl:sticky xl:top-[28px]">
          {/* Status & Visibility */}
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <SectionTitle title="Status & Visibility" />
            {(
              [
                {
                  id: "published" as const,
                  title: "Published",
                  desc: "Visible on the website right away",
                },
                {
                  id: "draft" as const,
                  title: "Draft",
                  desc: "Saved, but not visible on the website",
                },
              ] as const
            ).map((opt) => {
              const selected = visibility === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setVisibility(opt.id)}
                  className={`flex cursor-pointer items-center gap-[12px] rounded-[10px] border p-[14px] text-left transition-colors ${
                    selected
                      ? "border-[#FF0080] bg-[#FFF8FB]"
                      : "border-[#E7DEE3] bg-white hover:border-[#C7B8C1]"
                  }`}
                >
                  <span
                    className={`flex size-[18px] shrink-0 items-center justify-center rounded-full border-2 ${
                      selected ? "border-[#FF0080]" : "border-[#9E8C99]"
                    }`}
                  >
                    {selected && (
                      <span className="size-[9px] rounded-full bg-[#FF0080]" />
                    )}
                  </span>
                  <div>
                    <p className="text-[13.5px] font-semibold text-[#292129]">
                      {opt.title}
                    </p>
                    <p className="text-[11.5px] text-[#9E8C99]">{opt.desc}</p>
                  </div>
                </button>
              );
            })}
          </section>

          {/* Sale & Campaign */}
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <SectionTitle title="Sale & Campaign" />
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[13.5px] font-medium text-[#292129]">
                  Winter Mega Sale
                </p>
                <p className="text-[11.5px] text-[#9E8C99]">
                  Show the sale badge on the product card
                </p>
              </div>
              <Toggle
                checked={winterSale}
                onChange={setWinterSale}
                label="Winter Mega Sale"
              />
            </div>

            <div className="flex flex-col gap-[6px]">
              <p className="text-[12px] font-medium text-[#292129]">Discount</p>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-[38px] min-w-[76px] items-center rounded-[8px] border border-[#E7DEE3] bg-[#FFF8FB] px-3 text-[13px] font-semibold text-[#FF0080]">
                  {autoDiscountPct}%
                </span>
                <span className="text-[11.5px] text-[#9E8C99]">
                  Auto from sale &amp; regular price
                </span>
              </div>
            </div>
          </section>

          {/* Referral & Loyalty Points */}
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <SectionTitle title="Referral &amp; Loyalty Points" />
            <div className="flex flex-col gap-[6px]">
              <label
                htmlFor="product-referral-points"
                className="text-[12px] font-medium text-[#292129]"
              >
                Referral Points Earned (per unit)
              </label>
              <input
                id="product-referral-points"
                type="number"
                min={0}
                value={referralPoints}
                onChange={(e) => setReferralPoints(e.target.value)}
                placeholder="e.g. 25"
                className="h-[38px] rounded-[8px] border border-[#E7DEE3] bg-white px-3 text-[13px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
              />
              <p className="text-[11.5px] leading-snug text-[#9E8C99]">
                Referrer earns these points once a referred order is delivered.
              </p>
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <div>
                <p className="text-[13.5px] font-medium text-[#292129]">
                  Free Redemption with Points
                </p>
                <p className="text-[11.5px] text-[#9E8C99]">
                  Allow customers to claim free using points
                </p>
              </div>
              <Toggle
                checked={isRedeemable}
                onChange={setIsRedeemable}
                label="Free Redemption with Points"
              />
            </div>

            {isRedeemable && (
              <div className="flex flex-col gap-[6px]">
                <label
                  htmlFor="product-redeem-cost"
                  className="text-[12px] font-medium text-[#292129]"
                >
                  Points Required to Redeem
                </label>
                <input
                  id="product-redeem-cost"
                  type="number"
                  min={1}
                  value={redeemPointsCost}
                  onChange={(e) => setRedeemPointsCost(e.target.value)}
                  placeholder="e.g. 500"
                  className="h-[38px] rounded-[8px] border border-[#E7DEE3] bg-white px-3 text-[13px] text-[#292129] placeholder:text-[#9E8C99] focus:border-[#FF0080] focus:outline-none"
                />
              </div>
            )}
          </section>

          {/* Homepage Sections */}
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <SectionTitle title="Homepage Sections" />
            {[
              {
                title: "Featured Product",
                desc: "Show in the featured area of the homepage",
                checked: featured,
                onChange: setFeatured,
              },
              {
                title: "New Arrival",
                desc: "Show in the New Arrivals section",
                checked: newArrival,
                onChange: setNewArrival,
              },
              {
                title: "Best Seller",
                desc: "Pin to the Best Seller section",
                checked: bestSeller,
                onChange: setBestSeller,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-[13.5px] font-medium text-[#292129]">
                    {item.title}
                  </p>
                  <p className="text-[11.5px] text-[#9E8C99]">{item.desc}</p>
                </div>
                <Toggle
                  checked={item.checked}
                  onChange={item.onChange}
                  label={item.title}
                />
              </div>
            ))}
            <p className="text-[11.5px] leading-snug text-[#9E8C99]">
              Shop From Cleanser, Serum, Toner and the other sections fill
              automatically from the product category — no toggle needed.
            </p>
          </section>

          {/* Reviews */}
          <section className="flex flex-col gap-[12px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <SectionTitle title="Reviews" />
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[13.5px] font-medium text-[#292129]">
                  Allow Reviews
                </p>
                <p className="text-[11.5px] text-[#9E8C99]">
                  Customers can review after delivery
                </p>
              </div>
              <Toggle
                checked={allowReviews}
                onChange={setAllowReviews}
                label="Allow Reviews"
              />
            </div>
            <p className="text-[11.5px] text-[#9E8C99]">
              This product has {isEdit ? "312" : "0"} reviews.
            </p>
          </section>

          {/* Publish Card */}
          <section className="flex flex-col gap-[12px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <SectionTitle title="Publish" />
            <p className="text-[11.5px] text-[#9E8C99]">
              {isEdit
                ? "Last updated 05 Nov 2026 by Shop Admin."
                : "Double-check the price, stock and images before publishing."}
            </p>
            <button
              type="button"
              onClick={() =>
                notify(
                  isEdit
                    ? "Product changes saved successfully."
                    : "Product published successfully.",
                  true,
                )
              }
              className="h-[44px] w-full cursor-pointer rounded-[10px] bg-[#FF0080] text-[14px] font-semibold text-white transition-colors hover:bg-[#E00070]"
            >
              {isEdit ? "Save Changes" : "Publish Product"}
            </button>
            <button
              type="button"
              onClick={() =>
                notify(
                  isEdit
                    ? "Product moved to trash."
                    : "Product saved as draft.",
                  true,
                )
              }
              className="h-[44px] w-full cursor-pointer rounded-[10px] border border-[#C7B8C1] bg-white text-[14px] font-semibold text-[#292129] transition-colors hover:border-[#FF0080] hover:text-[#FF0080]"
            >
              {isEdit ? "Move to Trash" : "Save as Draft"}
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
