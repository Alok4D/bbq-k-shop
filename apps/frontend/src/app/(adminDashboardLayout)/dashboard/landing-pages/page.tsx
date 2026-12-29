"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Search } from "lucide-react";
import AddSectionModal, { SectionIconBadge } from "./_components/AddSectionModal";
import EditSectionModal from "./_components/EditSectionModal";
import {
  INITIAL_LP_SECTIONS,
  LP_PRODUCTS,
  LP_TEMPLATES,
  type LpSectionItem,
} from "./_components/landingPagesData";
import LandingTemplatePreview from "./_components/LandingTemplatePreview";

export default function LandingPagesBuilderPage() {
  const router = useRouter();
  const [productQuery, setProductQuery] = useState("");
  const [selectedProductId, setSelectedProductId] = useState(LP_PRODUCTS[0]!.id);
  const [pageTitle, setPageTitle] = useState(LP_PRODUCTS[0]!.name);
  const [slug, setSlug] = useState(LP_PRODUCTS[0]!.slug);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(
    LP_TEMPLATES[0]!.id,
  );
  const [sections, setSections] =
    useState<LpSectionItem[]>(INITIAL_LP_SECTIONS);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editingSection, setEditingSection] = useState<LpSectionItem | null>(
    null,
  );
  const [toast, setToast] = useState<string | null>(null);

  const selectedProduct =
    LP_PRODUCTS.find((p) => p.id === selectedProductId) ?? LP_PRODUCTS[0]!;
  const selectedTemplate =
    LP_TEMPLATES.find((t) => t.id === selectedTemplateId) ?? LP_TEMPLATES[0]!;

  const filteredProducts = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    return q
      ? LP_PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q),
        )
      : LP_PRODUCTS;
  }, [productQuery]);

  const selectProduct = (id: string) => {
    setSelectedProductId(id);
    const found = LP_PRODUCTS.find((p) => p.id === id);
    if (found) {
      setPageTitle(found.name);
      setSlug(found.slug);
    }
  };

  const toggleSection = (id: string) => {
    setSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)),
    );
  };

  const handleCreate = () => {
    setToast(`Landing page "/landing/${slug}" created successfully!`);
    setTimeout(() => setToast(null), 2600);
  };

  const aboutSection = sections.find((s) => s.type === "about");

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      {/* Header */}
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-[22px] font-semibold leading-normal text-[#292129] sm:text-[24px]">
            New Landing Page
          </h1>
          <p className="text-[13px] font-normal text-[#6B616B] sm:text-[14px]">
            Pick a product, name the page, choose a starting point.
          </p>
        </div>

        <div className="flex items-center gap-[10px]">
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="h-[40px] cursor-pointer rounded-[8px] border border-[#C7B8C1] bg-white px-[18px] text-[13px] font-semibold text-[#292129] hover:border-[#FF0080] hover:text-[#FF0080]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleCreate}
            className="h-[40px] cursor-pointer rounded-[8px] bg-[#FF0080] px-[18px] text-[13px] font-semibold text-white hover:bg-[#E00070]"
          >
            Create &amp; Open Builder
          </button>
        </div>
      </header>

      {toast && (
        <div
          role="status"
          className="rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]"
        >
          {toast}
        </div>
      )}

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 items-start gap-[24px] xl:grid-cols-[minmax(0,460fr)_minmax(0,640fr)]">
        {/* Left Column: Product Picker + Page Content */}
        <div className="flex flex-col gap-[20px]">
          {/* Product Card */}
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <div className="flex items-center gap-[10px]">
              <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-white">
                <Check className="size-3.5 stroke-[3]" />
              </span>
              <div>
                <h2 className="text-[15.5px] font-semibold leading-tight text-[#292129]">
                  Product
                </h2>
                <p className="text-[11.5px] text-[#9E8C99]">
                  Every landing page sells one product
                </p>
              </div>
            </div>

            <div className="flex h-[40px] items-center gap-2 rounded-[8px] border border-[#E7DEE3] bg-white px-3 focus-within:border-[#FF0080]">
              <Search className="size-4 shrink-0 text-[#9E8C99]" />
              <input
                type="text"
                value={productQuery}
                onChange={(e) => setProductQuery(e.target.value)}
                placeholder="Search products by name"
                className="min-w-0 flex-1 bg-transparent text-[13px] text-[#292129] placeholder:text-[#9E8C99] focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-[8px]">
              {filteredProducts.map((product) => {
                const selected = product.id === selectedProductId;
                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => selectProduct(product.id)}
                    className={`flex cursor-pointer items-center gap-[12px] rounded-[10px] border p-[11px] text-left transition-colors ${
                      selected
                        ? "border-[#FF0080] bg-[#FFF8FB]"
                        : "border-[#E7DEE3] bg-white hover:border-[#C7B8C1]"
                    }`}
                  >
                    {selected ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        width={40}
                        height={40}
                        className="size-[40px] shrink-0 rounded-[8px] object-cover"
                      />
                    ) : (
                      <span className="flex size-[40px] shrink-0 items-center justify-center rounded-[8px] bg-[#FDEFF6] text-[14px] font-semibold text-[#FF0080]">
                        {product.initial}
                      </span>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-semibold text-[#292129]">
                        {product.name}
                      </p>
                      <p className="text-[11.5px] text-[#9E8C99]">
                        {product.brand} · ৳{product.price.toLocaleString()}
                      </p>
                    </div>

                    {selected && (
                      <span className="flex size-[20px] shrink-0 items-center justify-center rounded-full bg-[#FF0080] text-white">
                        <Check className="size-3 stroke-[3]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Page Content Card */}
          <section className="flex flex-col gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[15.5px] font-semibold text-[#292129]">
                  Page Content
                </h2>
                <p className="text-[11.5px] text-[#9E8C99]">
                  Add or edit what each section says
                </p>
              </div>

              <button
                type="button"
                onClick={() => setAddModalOpen(true)}
                className="h-[34px] cursor-pointer rounded-[8px] bg-[#FF0080] px-[14px] text-[12.5px] font-semibold text-white hover:bg-[#E00070]"
              >
                + Add Section
              </button>
            </div>

            <div className="flex flex-col gap-[10px]">
              {sections.map((section) => (
                <div
                  key={section.id}
                  className="flex items-center gap-[12px] rounded-[10px] border border-[#E7DEE3] bg-white p-[11px]"
                >
                  <SectionIconBadge icon={section.icon} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13.5px] font-semibold text-[#292129]">
                      {section.title}
                    </p>
                    <p className="truncate text-[11.5px] text-[#9E8C99]">
                      {section.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={section.enabled}
                    aria-label={`Toggle ${section.title}`}
                    onClick={() => toggleSection(section.id)}
                    className={`relative h-[22px] w-[38px] shrink-0 cursor-pointer rounded-full transition-colors ${
                      section.enabled ? "bg-[#FF0080]" : "bg-[#D9C7D1]"
                    }`}
                  >
                    <span
                      className={`absolute top-[3px] size-[16px] rounded-full bg-white shadow-sm transition-transform ${
                        section.enabled ? "left-[19px]" : "left-[3px]"
                      }`}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => setEditingSection(section)}
                    className="h-[30px] cursor-pointer rounded-[8px] border border-[#FF0080] bg-white px-[12px] text-[12px] font-semibold text-[#FF0080] hover:bg-[#FFF8FB]"
                  >
                    Edit
                  </button>
                </div>
              ))}
            </div>

            <p className="text-[11.5px] text-[#9E8C99]">
              Changes apply to this page only — the template stays untouched.
            </p>
          </section>
        </div>

        {/* Right Column: Page Details + Template & Live Preview */}
        <div className="flex flex-col gap-[20px]">
          {/* Page Details Card */}
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <div className="flex items-center gap-[10px]">
              <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-white">
                <Check className="size-3.5 stroke-[3]" />
              </span>
              <div>
                <h2 className="text-[15.5px] font-semibold leading-tight text-[#292129]">
                  Page Details
                </h2>
                <p className="text-[11.5px] text-[#9E8C99]">
                  The slug becomes the public URL
                </p>
              </div>
            </div>

            {/* Selected Product Strip */}
            <div className="flex items-center gap-[12px] rounded-[10px] bg-[#FFF0F6] p-[12px]">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                width={42}
                height={42}
                className="size-[42px] shrink-0 rounded-[8px] object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13.5px] font-semibold text-[#292129]">
                  {selectedProduct.name}
                </p>
                <p className="text-[11.5px] text-[#6B616B]">
                  {selectedProduct.variant}
                </p>
              </div>
              <p className="shrink-0 text-[14px] font-semibold text-[#FF0080]">
                ৳{selectedProduct.price.toLocaleString()}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
              <label className="flex flex-col gap-[7px]">
                <span className="text-[12.5px] font-medium text-[#292129]">
                  Page title <span className="text-[#F04438]">*</span>
                </span>
                <input
                  type="text"
                  value={pageTitle}
                  onChange={(e) => setPageTitle(e.target.value)}
                  className="h-[44px] rounded-[8px] border border-[#C7B8C1] px-[13px] text-[13px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
                />
              </label>

              <div className="flex flex-col gap-[6px]">
                <label className="flex flex-col gap-[7px]">
                  <span className="text-[12.5px] font-medium text-[#292129]">
                    Slug <span className="text-[#F04438]">*</span>
                  </span>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    className="h-[44px] rounded-[8px] border border-[#C7B8C1] px-[13px] text-[13px] text-[#292129] focus:border-[#FF0080] focus:outline-none"
                  />
                </label>
                <p className="truncate text-[11px] text-[#9E8C99]">
                  /landing/{slug || "product-slug"}
                </p>
              </div>
            </div>
          </section>

          {/* Template & Live Preview Card */}
          <section className="flex flex-col gap-[16px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
            <div className="flex items-center gap-[10px]">
              <span className="flex size-[22px] shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-white">
                <Check className="size-3.5 stroke-[3]" />
              </span>
              <div>
                <h2 className="text-[15.5px] font-semibold leading-tight text-[#292129]">
                  Template
                </h2>
                <p className="text-[11.5px] text-[#9E8C99]">
                  Pick a design — the preview is exactly what gets created
                </p>
              </div>
            </div>

            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#9E8C99]">
              Designed Templates
            </p>

            <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-3">
              {LP_TEMPLATES.map((tpl) => {
                const active = tpl.id === selectedTemplateId;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setSelectedTemplateId(tpl.id)}
                    className={`flex cursor-pointer flex-col gap-2 rounded-[10px] border p-[14px] text-left transition-colors ${
                      active
                        ? "border-[#FF0080] bg-[#FFF8FB]"
                        : "border-[#E7DEE3] bg-white hover:border-[#C7B8C1]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="size-[12px] shrink-0 rounded-[3px] bg-[#FF0080]" />
                      <p className="truncate text-[13px] font-semibold text-[#292129]">
                        {tpl.name}
                      </p>
                    </div>
                    <span className="self-start rounded-full bg-[#290D1A] px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-white">
                      {tpl.badge}
                    </span>
                    <p className="text-[11.5px] leading-snug text-[#6B616B]">
                      {tpl.description}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-1 pt-1">
                      {tpl.chips.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-[#E7DEE3] bg-white px-2 py-0.5 text-[10.5px] text-[#292129]"
                        >
                          {chip}
                        </span>
                      ))}
                      <span className="rounded-full border border-[#E7DEE3] bg-white px-2 py-0.5 text-[10.5px] text-[#6B616B]">
                        +{tpl.extraCount}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <LandingTemplatePreview
              templateName={selectedTemplate.name}
              product={selectedProduct}
              slug={slug}
              aboutSection={aboutSection}
            />

            <div className="flex items-center gap-2 pt-1 text-[11.5px] text-[#9E8C99]">
              <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#22C55E] text-white">
                <Check className="size-3 stroke-[3]" />
              </span>
              <span>
                Every section stays editable in the builder — About, How to Use,
                Choose Your Scent, FAQs and more.
              </span>
            </div>
          </section>
        </div>
      </div>

      <AddSectionModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onAdd={(newSec) => setSections((prev) => [...prev, newSec])}
      />

      <EditSectionModal
        section={editingSection}
        onClose={() => setEditingSection(null)}
        onSave={(updated) =>
          setSections((prev) =>
            prev.map((s) => (s.id === updated.id ? updated : s)),
          )
        }
        onDelete={(id) =>
          setSections((prev) => prev.filter((s) => s.id !== id))
        }
      />
    </div>
  );
}
