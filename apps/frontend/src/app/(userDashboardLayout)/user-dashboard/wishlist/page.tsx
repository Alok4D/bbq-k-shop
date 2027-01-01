"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Trash2 } from "lucide-react";
import UserPageHeader from "../../_components/UserPageHeader";

interface WishlistItem {
  id: string;
  brand: string;
  name: string;
  price: number;
  originalPrice: number;
  inStock: boolean;
  image: string;
  href: string;
}

const INITIAL_WISHLIST: WishlistItem[] = [
  {
    id: "w1",
    brand: "COSRX",
    name: "Salicylic Acid Daily Gentle Cleanser 150ml",
    price: 999,
    originalPrice: 1200,
    inStock: true,
    image: "/images/order/item-thumb.png",
    href: "/products/cosrx-salicylic-cleanser",
  },
  {
    id: "w2",
    brand: "Jumiso",
    name: "All Day Vitamin Glow Niacinamide Serum",
    price: 1450,
    originalPrice: 1750,
    inStock: true,
    image: "/images/best-seller/product-2.png",
    href: "/products/jumiso-vitamin-serum-1",
  },
  {
    id: "w3",
    brand: "Kundal",
    name: "Honey & Macadamia Pure Body Lotion",
    price: 2080,
    originalPrice: 2400,
    inStock: true,
    image: "/images/best-seller/product-1.png",
    href: "/products/kundal-body-lotion-1",
  },
];

export default function UserWishlistPage() {
  const [items, setItems] = useState<WishlistItem[]>(INITIAL_WISHLIST);
  const [toast, setToast] = useState<string | null>(null);

  const handleRemove = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    setToast("Item removed from wishlist.");
    setTimeout(() => setToast(null), 2200);
  };

  const handleAddToCart = (name: string) => {
    setToast(`"${name}" added to your cart.`);
    setTimeout(() => setToast(null), 2400);
  };

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <UserPageHeader
        title="Wishlist"
        subtitle="Your saved Korean skincare and beauty favorites."
        action={
          <Link
            href="/products"
            className="inline-flex h-[40px] items-center justify-center rounded-[8px] border border-[#FF0080] bg-white px-[16px] text-[13.5px] font-medium text-[#FF0080] transition-colors hover:bg-[#FF0080] hover:text-white"
          >
            Browse More
          </Link>
        }
      />

      {toast && (
        <div className="w-full rounded-[10px] border border-[#BBF7D0] bg-[#ECFDF3] px-4 py-3 text-[13.5px] font-medium text-[#15803D]">
          {toast}
        </div>
      )}

      {items.length === 0 ? (
        <div className="flex w-full flex-col items-center justify-center gap-3 rounded-[12px] border border-[#E7DEE3] bg-white p-[40px] text-center">
          <p className="text-[15px] font-medium text-[#292129]">
            Your wishlist is currently empty.
          </p>
          <p className="text-[13px] text-[#6B616B]">
            Save products you love while browsing BBQ K Shop.
          </p>
          <Link
            href="/products"
            className="mt-1 inline-flex h-[40px] items-center justify-center rounded-[8px] bg-[#FF0080] px-5 text-[13.5px] font-semibold text-white hover:bg-[#e00070]"
          >
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-[12px] border border-[#E7DEE3] bg-white p-[18px]"
            >
              <div>
                <Link
                  href={item.href}
                  className="flex h-[170px] items-center justify-center overflow-hidden rounded-[10px] bg-[#FAF4F7] p-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-auto object-contain"
                  />
                </Link>

                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="text-[12px] font-medium text-[#FF0080]">
                    {item.brand}
                  </span>
                  <span className="rounded-full bg-[#ECFDF3] px-2.5 py-0.5 text-[11px] font-medium text-[#15803D]">
                    {item.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </div>

                <Link href={item.href}>
                  <h2 className="mt-1 line-clamp-2 text-[14.5px] font-medium text-[#292129] hover:text-[#FF0080]">
                    {item.name}
                  </h2>
                </Link>

                <div className="mt-2 flex items-center gap-2">
                  <span className="text-[16px] font-semibold text-[#FF0080]">
                    ৳{item.price}
                  </span>
                  <span className="text-[12.5px] text-[#9E8C99] line-through">
                    ৳{item.originalPrice}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleAddToCart(item.name)}
                  className="inline-flex h-[38px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] bg-[#FF0080] text-[13px] font-semibold text-white transition-colors hover:bg-[#e00070]"
                >
                  <ShoppingBag className="size-4" />
                  <span>Add to Cart</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRemove(item.id)}
                  aria-label={`Remove ${item.name} from wishlist`}
                  className="flex size-[38px] shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-[#E7DEE3] bg-white text-[#6B616B] transition-colors hover:border-[#DC2626] hover:text-[#DC2626]"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
