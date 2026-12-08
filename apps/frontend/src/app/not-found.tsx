import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#FFF9FC] px-4 text-center">
      <span className="rounded-full bg-[#FFE6F2] px-4 py-1.5 text-[13px] font-medium text-[#FF0080]">
        404 — Page Not Found
      </span>
      <h1 className="mt-4 text-[28px] font-semibold text-[#333333] sm:text-[36px]">
        Oops! This page doesn&apos;t exist
      </h1>
      <p className="mt-2 max-w-[420px] text-[14px] text-[#333333]/75 sm:text-[15px]">
        The page you are looking for might have been moved or is coming soon.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-[44px] items-center justify-center rounded-full bg-[#FF0080] px-7 text-[15px] font-medium text-white transition-colors hover:bg-[#E00874]"
      >
        Back to Home
      </Link>
    </main>
  );
}
