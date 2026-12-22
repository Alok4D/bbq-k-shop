import Link from "next/link";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/app/(landing)/_components/Footer";

interface InfoPageShellProps {
  breadcrumbLabel: string;
  badge?: string;
  titlePrefix: string;
  titleHighlight?: string;
  subtitle: string;
  metaNote?: string;
  children: React.ReactNode;
}

export default function InfoPageShell({
  breadcrumbLabel,
  badge,
  titlePrefix,
  titleHighlight,
  subtitle,
  metaNote,
  children,
}: InfoPageShellProps) {
  return (
    <div className="min-h-screen bg-[#FBF5F8] text-[#292129]">
      <SiteHeader />

      <main className="w-full py-6 sm:py-10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-6 sm:gap-8">
            {/* Hero Header Banner */}
            <section className="rounded-[20px] border border-[#FF0080]/15 bg-gradient-to-r from-[#FFE6F2] via-[#FFF5FA] to-[#FDEFF6] px-5 py-6 sm:px-8 sm:py-9">
              <nav
                aria-label="Breadcrumb"
                className="mb-3 flex items-center gap-2 text-[13px] text-[#666666]"
              >
                <Link href="/" className="transition-colors hover:text-[#FF0080]">
                  Home
                </Link>
                <span>/</span>
                <span className="font-medium text-[#FF0080]">
                  {breadcrumbLabel}
                </span>
              </nav>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-[760px]">
                  {badge && (
                    <span className="mb-2.5 inline-flex items-center rounded-full bg-white px-3 py-1 text-[11.5px] font-semibold uppercase tracking-wider text-[#FF0080] ring-1 ring-[#FF0080]/20">
                      {badge}
                    </span>
                  )}

                  <h1 className="text-[26px] font-semibold leading-[1.25] text-[#292129] sm:text-[36px]">
                    {titlePrefix}{" "}
                    {titleHighlight && (
                      <span className="text-[#FF0080]">{titleHighlight}</span>
                    )}
                  </h1>

                  <p className="mt-2 text-[14px] leading-[1.6] text-[#52454D] sm:text-[15.5px]">
                    {subtitle}
                  </p>
                </div>

                {metaNote && (
                  <p className="shrink-0 rounded-full border border-[#FF0080]/15 bg-white/90 px-3.5 py-1.5 text-[12px] font-medium text-[#52454D]">
                    {metaNote}
                  </p>
                )}
              </div>
            </section>

            {/* Main Body */}
            {children}

            {/* Shared Support Footer CTA */}
            <section className="flex flex-col items-start justify-between gap-4 rounded-[16px] border border-[#E7DEE3] bg-white p-5 sm:flex-row sm:items-center sm:p-7">
              <div>
                <h2 className="text-[18px] font-semibold text-[#292129] sm:text-[20px]">
                  Need more help with your order or skincare routine?
                </h2>
                <p className="mt-1 text-[13.5px] text-[#52454D] sm:text-[14.5px]">
                  Our K-Beauty specialists are ready to assist you 7 days a
                  week from Dhanmondi, Dhaka.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex h-[42px] items-center justify-center rounded-full bg-[#FF0080] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#E00874]"
                >
                  Contact Support
                </Link>
                <Link
                  href="/products"
                  className="inline-flex h-[42px] items-center justify-center rounded-full border border-[#FF0080] bg-[#FFF5FA] px-5 text-[14px] font-medium text-[#FF0080] transition-colors hover:bg-[#FFE6F2]"
                >
                  Browse Products
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
