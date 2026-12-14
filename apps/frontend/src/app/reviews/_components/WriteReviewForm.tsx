"use client";

import React, { useState } from "react";
import { CheckCircle2, Star } from "lucide-react";
import { CATALOG_PRODUCTS } from "@/app/products/_components/productsData";
import type { CustomerReviewEntry } from "./reviewsData";

interface WriteReviewFormProps {
  onAddReview: (entry: CustomerReviewEntry) => void;
  onCancel?: () => void;
}

const SKIN_TYPE_CHOICES = [
  "Oily Skin",
  "Dry Skin",
  "Combination",
  "Sensitive",
  "Acne-Prone",
  "Normal",
];

export function WriteReviewForm({
  onAddReview,
  onCancel,
}: WriteReviewFormProps) {
  const [name, setName] = useState("");
  const [city, setCity] = useState("Dhaka");
  const [skinType, setSkinType] = useState("Oily Skin");
  const [productIndex, setProductIndex] = useState(0);
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const featuredProducts = CATALOG_PRODUCTS.slice(0, 6);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanQuote = quote.trim();

    if (!cleanName) {
      setError("Please enter your name.");
      return;
    }
    if (cleanQuote.length < 12) {
      setError("Please share at least a short sentence about your experience.");
      return;
    }

    const chosenProduct = featuredProducts[productIndex] ?? featuredProducts[0]!;
    const initials = cleanName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("");

    onAddReview({
      id: `rev-${Date.now()}`,
      initials: initials || "BK",
      name: cleanName,
      location: `Verified Buyer · ${city.trim() || "Bangladesh"}`,
      rating,
      skinType,
      category: chosenProduct.category,
      dateLabel: "Just now",
      quote: `“${cleanQuote.replace(/^["“]|["”]$/g, "")}”`,
      productName: chosenProduct.title,
      productImage: chosenProduct.image,
      productHref: chosenProduct.href,
      helpfulCount: 1,
    });

    setError("");
    setName("");
    setQuote("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  }

  return (
    <section
      id="write-review"
      className="mt-10 rounded-[20px] border border-[#FF0080]/20 bg-[#FFF9FC] p-5 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-semibold text-[#292129] sm:text-[24px]">
            Share Your <span className="text-[#FF0080]">Skincare Story</span>
          </h2>
          <p className="mt-1 text-[13.5px] text-[#52454D]">
            Help other shoppers choose what suits their skin type.
          </p>
        </div>

        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer text-[13px] font-medium text-[#6B616B] hover:text-[#FF0080]"
          >
            Hide form
          </button>
        )}
      </div>

      {submitted ? (
        <div className="mt-4 flex items-center gap-2.5 rounded-[12px] bg-[#ECFDF3] p-4 text-[14px] font-medium text-[#15803D]">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <span>
            Thank you! Your review has been added to our Customer Reviews list.
          </span>
        </div>
      ) : null}

      <form
        onSubmit={handleSubmit}
        className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2"
        noValidate
      >
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="rev-name"
            className="text-[13px] font-medium text-[#292129]"
          >
            Your Name
          </label>
          <input
            id="rev-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError("");
            }}
            placeholder="e.g. Nadia Islam"
            className="h-[44px] rounded-[10px] border border-[#333333]/20 bg-white px-3.5 text-[14px] outline-none focus:border-[#FF0080]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="rev-city"
            className="text-[13px] font-medium text-[#292129]"
          >
            City
          </label>
          <input
            id="rev-city"
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Dhaka"
            className="h-[44px] rounded-[10px] border border-[#333333]/20 bg-white px-3.5 text-[14px] outline-none focus:border-[#FF0080]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="rev-product"
            className="text-[13px] font-medium text-[#292129]"
          >
            Product Purchased
          </label>
          <select
            id="rev-product"
            value={productIndex}
            onChange={(e) => setProductIndex(Number(e.target.value))}
            className="h-[44px] rounded-[10px] border border-[#333333]/20 bg-white px-3.5 text-[14px] outline-none focus:border-[#FF0080]"
          >
            {featuredProducts.map((item, idx) => (
              <option key={item.id} value={idx}>
                {item.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="rev-skin-type"
            className="text-[13px] font-medium text-[#292129]"
          >
            Your Skin Type
          </label>
          <select
            id="rev-skin-type"
            value={skinType}
            onChange={(e) => setSkinType(e.target.value)}
            className="h-[44px] rounded-[10px] border border-[#333333]/20 bg-white px-3.5 text-[14px] outline-none focus:border-[#FF0080]"
          >
            {SKIN_TYPE_CHOICES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <span className="block text-[13px] font-medium text-[#292129]">
            Rating
          </span>
          <div className="mt-1.5 flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`Rate ${star} stars`}
                className="cursor-pointer p-0.5 transition hover:scale-110"
              >
                <Star
                  className={`h-6 w-6 ${
                    star <= rating
                      ? "fill-[#FF0080] text-[#FF0080]"
                      : "text-[#D4D4D4]"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label
            htmlFor="rev-quote"
            className="text-[13px] font-medium text-[#292129]"
          >
            Your Review
          </label>
          <textarea
            id="rev-quote"
            rows={3}
            value={quote}
            onChange={(e) => {
              setQuote(e.target.value);
              if (error) setError("");
            }}
            placeholder="Share how this product felt on your skin and delivery experience..."
            className="rounded-[10px] border border-[#333333]/20 bg-white p-3.5 text-[14px] outline-none focus:border-[#FF0080]"
          />
        </div>

        {error ? (
          <p className="rounded-[8px] bg-[#FF0080]/8 px-3 py-2 text-[13px] font-medium text-[#D9006C] sm:col-span-2">
            {error}
          </p>
        ) : null}

        <div className="sm:col-span-2">
          <button
            type="submit"
            className="inline-flex h-[44px] cursor-pointer items-center justify-center rounded-full bg-[#FF0080] px-7 text-[14px] font-medium text-white transition hover:bg-[#e50073]"
          >
            Submit Review
          </button>
        </div>
      </form>
    </section>
  );
}
