"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useDispatch } from "react-redux";
import {
  Check,
  Heart,
  ShoppingBag,
  Sparkles,
  Star,
  Trash2,
  ArrowRight,
} from "lucide-react";
import { addCartItem } from "@/store/cartSlice";
import {
  CATALOG_PRODUCTS,
  type CatalogProduct,
} from "@/app/products/_components/productsData";

const INITIAL_WISHLIST = [
  CATALOG_PRODUCTS[5]!,
  CATALOG_PRODUCTS[1]!,
  CATALOG_PRODUCTS[3]!,
  CATALOG_PRODUCTS[4]!,
];

export default function WishlistView() {
  const dispatch = useDispatch();
  const [items, setItems] = useState<CatalogProduct[]>(INITIAL_WISHLIST);
  const [addedIds, setAddedIds] = useState<string[]>([]);
  const [movedAll, setMovedAll] = useState(false);

  const recommended = CATALOG_PRODUCTS.slice(0, 4).filter(
    (p) => !items.some((item) => item.id === p.id),
  );

  function handleRemove(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function handleAddToCart(id: string) {
    const prod = items.find((p) => p.id === id);
    if (prod) {
      dispatch(
        addCartItem({
          id: prod.id,
          title: prod.title,
          brand: prod.brand,
          price: prod.price,
          originalPrice: prod.originalPrice,
          image: prod.image,
          href: prod.href,
        }),
      );
    }
    setAddedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setTimeout(() => {
      setAddedIds((prev) => prev.filter((x) => x !== id));
    }, 1800);
  }

  function handleMoveAll() {
    for (const prod of items) {
      dispatch(
        addCartItem({
          id: prod.id,
          title: prod.title,
          brand: prod.brand,
          price: prod.price,
          originalPrice: prod.originalPrice,
          image: prod.image,
          href: prod.href,
        }),
      );
    }
    setAddedIds(items.map((item) => item.id));
    setMovedAll(true);
    setTimeout(() => setMovedAll(false), 2500);
  }

  const totalValue = items.reduce((sum, item) => sum + item.price, 0);
  const totalSavings = items.reduce(
    (sum, item) => sum + Math.max(0, item.originalPrice - item.price),
    0,
  );

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 sm:py-10 lg:px-12 xl:px-16">
      {/* Breadcrumb & Header Banner */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#333333]/12 pb-5 sm:mb-8">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="mb-2 flex items-center gap-2 text-[13px] text-[#666666]"
          >
            <Link href="/" className="hover:text-[#FF0080]">
              Home
            </Link>
            <span>/</span>
            <span className="font-medium text-[#FF0080]">Wishlist</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-[26px] font-semibold leading-tight text-[#1E1E1E] sm:text-[34px]">
              My <span className="text-[#FF0080]">Wishlist</span>
            </h1>
            <span className="rounded-full bg-[#FFE6F2] px-3.5 py-1 text-[13px] font-medium text-[#FF0080]">
              {items.length} {items.length === 1 ? "item" : "items"}
            </span>
          </div>
          <p className="mt-1.5 text-[14px] text-[#52454D] sm:text-[15px]">
            Save your favourite authentic K-beauty picks and move them to your
            bag anytime.
          </p>
        </div>

        {items.length > 0 && (
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={handleMoveAll}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FF0080] px-5 py-2.5 text-[14px] font-medium text-white transition hover:bg-[#e50073]"
            >
              {movedAll ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Added All to Bag!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  <span>Add All to Cart (৳{totalValue.toLocaleString()})</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setItems([])}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#333333]/20 bg-white px-4 py-2.5 text-[13px] font-medium text-[#52454D] transition hover:border-[#FF0080]/40 hover:text-[#FF0080]"
            >
              <Trash2 className="h-4 w-4" />
              <span>Clear All</span>
            </button>
          </div>
        )}
      </div>

      {/* Savings Strip */}
      {items.length > 0 && totalSavings > 0 && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[14px] bg-[#FFF5FA] px-4 py-3.5 border border-[#FF0080]/15 sm:px-6">
          <div className="flex items-center gap-2.5 text-[14px] text-[#292129]">
            <Sparkles className="h-4 w-4 shrink-0 text-[#FF0080]" />
            <span>
              Bundle your saved picks today and save{" "}
              <strong className="text-[#FF0080]">
                ৳{totalSavings.toLocaleString()}
              </strong>{" "}
              with current mega sale offers.
            </span>
          </div>
          <Link
            href="/checkout"
            className="inline-flex items-center gap-1 text-[13.5px] font-medium text-[#FF0080] hover:underline"
          >
            <span>Proceed to Checkout</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}

      {/* Wishlist Grid or Empty State */}
      {items.length === 0 ? (
        <div className="mx-auto flex max-w-[540px] flex-col items-center rounded-[20px] border border-[#333333]/15 bg-[#FFF9FC] px-6 py-12 text-center sm:py-16">
          <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-[#FFE6F2] text-[#FF0080]">
            <Heart className="h-7 w-7" />
          </div>
          <h2 className="text-[22px] font-semibold text-[#1E1E1E]">
            Your wishlist is empty
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-[#52454D]">
            Tap the heart icon on any cleanser, serum, sunscreen, or combo set to
            save it here for your next skincare haul.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF0080] px-6 py-3 text-[14px] font-medium text-white transition hover:bg-[#e50073]"
            >
              <span>Explore All Products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/glow-ai"
              className="inline-flex items-center gap-2 rounded-full border border-[#FF0080]/40 bg-white px-5 py-3 text-[14px] font-medium text-[#FF0080] transition hover:bg-[#FFE6F2]/50"
            >
              <span>Take Glow AI Quiz</span>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {items.map((product) => {
            const isAdded = addedIds.includes(product.id);
            const saveAmount = Math.max(
              0,
              product.originalPrice - product.price,
            );

            return (
              <article
                key={product.id}
                className="group flex flex-col justify-between rounded-[12px] border border-[#333333]/16 bg-white p-2.5 transition-shadow hover:shadow-md sm:rounded-[16px] sm:p-3.5"
              >
                <div>
                  <div
                    className={`relative h-[160px] w-full overflow-hidden rounded-[8px] sm:h-[245px] sm:rounded-[12px] ${product.imageBgClass}`}
                  >
                    <Link href={product.href} className="block h-full w-full">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        className="object-contain p-3 drop-shadow-[0_9px_16px_rgba(0,0,0,0.2)] transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </Link>

                    {product.discountLabel && (
                      <span className="absolute left-2.5 top-2.5 rounded-full bg-[#FF0080] px-2.5 py-0.5 text-[10px] font-medium text-white sm:text-[11px]">
                        {product.discountLabel} Off
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => handleRemove(product.id)}
                      aria-label={`Remove ${product.title} from wishlist`}
                      className="absolute right-2.5 top-2.5 flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#FF0080] shadow-sm transition hover:bg-[#FF0080] hover:text-white"
                    >
                      <Heart className="h-4 w-4 fill-current" />
                    </button>
                  </div>

                  <div className="mt-3 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2 text-[12px] sm:text-[13px]">
                      <span className="font-medium text-[#FF0080]">
                        {product.brand}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#52454D]">
                        <Star className="h-3.5 w-3.5 fill-[#FBBF24] text-[#FBBF24]" />
                        {product.rating.toFixed(1)} ({product.reviewCount})
                      </span>
                    </div>

                    <Link
                      href={product.href}
                      className="line-clamp-2 min-h-[38px] text-[13.5px] font-medium leading-snug text-[#1E1E1E] hover:text-[#FF0080] sm:min-h-[44px] sm:text-[15.5px]"
                    >
                      {product.title}
                    </Link>

                    <div className="mt-1 flex flex-wrap items-baseline gap-2">
                      <span className="text-[15px] font-semibold text-[#FF0080] sm:text-[18px]">
                        ৳{product.price}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-[12px] text-[#666666] line-through sm:text-[13.5px]">
                          ৳{product.originalPrice}
                        </span>
                      )}
                      {saveAmount > 0 && (
                        <span className="text-[11px] font-medium text-[#16A34A]">
                          Save ৳{saveAmount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleAddToCart(product.id)}
                    className={`flex h-[36px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full text-[12.5px] font-medium text-white transition sm:h-[40px] sm:text-[13.5px] ${
                      isAdded
                        ? "bg-[#22A06B]"
                        : "bg-[#FF0080] hover:bg-[#e50073]"
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-3.5 w-3.5" />
                        <span>Add to Cart</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* You Might Also Love */}
      {recommended.length > 0 && (
        <section className="mt-12 border-t border-[#333333]/12 pt-10">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-[20px] font-semibold text-[#1E1E1E] sm:text-[26px]">
              You Might <span className="text-[#FF0080]">Also Love</span>
            </h2>
            <Link
              href="/products"
              className="rounded-full border border-[#FF0080]/40 bg-[#FFF5FA] px-4 py-1.5 text-[13px] font-medium text-[#FF0080] hover:bg-[#FFE6F2]"
            >
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {recommended.map((product) => (
              <div
                key={product.id}
                className="flex flex-col justify-between rounded-[14px] border border-[#333333]/14 bg-white p-3"
              >
                <Link
                  href={product.href}
                  className={`relative block h-[150px] rounded-[10px] sm:h-[190px] ${product.imageBgClass}`}
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-contain p-3"
                  />
                </Link>
                <div className="mt-3">
                  <p className="text-[12px] font-medium text-[#FF0080]">
                    {product.brand}
                  </p>
                  <Link
                    href={product.href}
                    className="mt-0.5 line-clamp-2 text-[13.5px] font-medium text-[#1E1E1E] hover:text-[#FF0080]"
                  >
                    {product.title}
                  </Link>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="text-[15px] font-semibold text-[#FF0080]">
                      ৳{product.price}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setItems((prev) =>
                          prev.some((x) => x.id === product.id)
                            ? prev
                            : [...prev, product],
                        )
                      }
                      className="cursor-pointer rounded-full border border-[#FF0080]/40 px-3 py-1 text-[12px] font-medium text-[#FF0080] transition hover:bg-[#FF0080] hover:text-white"
                    >
                      + Save
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
