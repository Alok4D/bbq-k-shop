import Link from "next/link";

export default function TopHeader() {
  return (
    <div className="w-full bg-[#FFCCE6] text-[#1E1E1E]">
      <div className="mx-auto max-w-[1440px] px-0 sm:px-6 lg:px-12 xl:px-16">
        <div className="relative flex h-[34px] items-center justify-between overflow-hidden text-[11px] font-normal leading-tight tracking-[0.005em] sm:h-auto sm:min-h-[42px] sm:gap-4 sm:overflow-visible sm:py-1.5 sm:text-[12.5px] lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6 lg:py-0 lg:text-[13.5px]">
          {/* Left: Welcome text (Desktop lg+ only so Tablet 768px has plenty of room) */}
          <div className="hidden lg:flex lg:items-center lg:justify-start">
            <span className="truncate">Welcome to BBQ K Shop</span>
          </div>

          {/* Center: Promo message (Marquee on mobile, static on sm+) */}
          <div className="min-w-0 flex-1 overflow-hidden px-3 sm:px-0 lg:text-center">
            {/* Mobile Marquee */}
            <div className="animate-marquee-slide flex w-max items-center gap-8 whitespace-nowrap sm:hidden">
              <span>Winter Mega Sale Is On. Flat 10% discount on all products</span>
              <span aria-hidden="true">
                Winter Mega Sale Is On. Flat 10% discount on all products
              </span>
            </div>

            {/* Tablet / Desktop Static */}
            <p className="hidden sm:block sm:truncate lg:whitespace-nowrap">
              Winter Mega Sale Is On. Flat 10% discount on all products
            </p>
          </div>

          {/* Right: Phone + Divider + Track Order */}
          <div className="relative z-10 flex h-full shrink-0 items-center justify-end gap-2 bg-[#FFCCE6] pl-2.5 pr-4 shadow-[-4px_0_8px_rgba(0,0,0,0.12)] sm:h-auto sm:gap-3 sm:bg-transparent sm:px-0 sm:shadow-none">
            <a
              href="tel:+8801723914141"
              className="hidden whitespace-nowrap transition-opacity hover:opacity-75 sm:inline-block"
            >
              Call +8801723-914141
            </a>

            <span
              className="hidden h-3.5 w-[1px] bg-[#1E1E1E]/45 sm:inline-block"
              aria-hidden="true"
            />

              <Link
                href="/track-order"
                className="inline-flex items-center gap-1.5 whitespace-nowrap transition-opacity hover:opacity-75"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[19px] w-[19px] shrink-0 text-[#1E1E1E]"
                  aria-hidden="true"
                >
                  <path d="M1.5 9h3.5" />
                  <path d="M2.5 12h2.5" />
                  <path d="M3.5 15h1.5" />
                  <path d="M7 7h8.5a1 1 0 0 1 1 1v7.5H7V7Z" />
                  <path d="M16.5 10h3.2a1 1 0 0 1 .85.47l1.7 2.78c.16.26.25.56.25.87v1.38a1 1 0 0 1-1 1h-1" />
                  <path d="M11.5 16.5h4.5" />
                  <circle cx="9.5" cy="16.5" r="2" />
                  <circle cx="18.5" cy="16.5" r="2" />
                </svg>
                <span>Track Order</span>
              </Link>
            </div>

          </div>
        </div>
      </div>
  );
}