import Link from "next/link";

export default function TopHeader() {
  return (
    <div className="w-full bg-[#FFCCE6] text-[#1E1E1E]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="flex min-h-[38px] flex-col items-center justify-center gap-1.5 py-2 text-center text-[11.5px] font-normal leading-tight tracking-[0.005em] sm:min-h-[42px] sm:flex-row sm:justify-between sm:gap-2 sm:py-1.5 sm:text-left sm:text-[13px] md:grid md:grid-cols-3 md:gap-4 md:py-0 lg:text-[13.5px]">
            
            {/* Left: Welcome text */}
            <div className="hidden md:flex md:items-center md:justify-start">
              <span className="truncate">Welcome to BBQ K Shop</span>
            </div>

            {/* Center: Promo message */}
            <div className="w-full min-w-0 sm:flex-1 sm:text-left md:text-center">
              <p className="sm:truncate lg:whitespace-nowrap">
                Winter Mega Sale Is On. Flat 10% discount on all products
              </p>
            </div>

            {/* Right: Phone + Divider + Track Order */}
            <div className="flex shrink-0 items-center justify-center gap-2.5 sm:justify-end sm:gap-3">
              <a
                href="tel:+8801723914141"
                className="whitespace-nowrap transition-opacity hover:opacity-75"
              >
                Call +8801723-914141
              </a>

              <span
                className="h-3.5 w-[1px] bg-[#1E1E1E]/45"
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