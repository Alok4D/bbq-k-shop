"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Gift,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

type AuthMode = "login" | "signup";

export default function AuthPageView() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [showPassword, setShowPassword] = useState(false);

  // Form states
  const [fullName, setFullName] = useState("");
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [error, setError] = useState("");
  const [authenticatedUser, setAuthenticatedUser] = useState<string | null>(
    null,
  );

  function switchMode(next: AuthMode) {
    setMode(next);
    setError("");
    setAuthenticatedUser(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (mode === "signup" && !fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!phoneOrEmail.trim()) {
      setError(
        mode === "login"
          ? "Please enter your mobile number or email."
          : "Please enter your 11-digit mobile number.",
      );
      return;
    }

    if (mode === "signup") {
      const digits = phoneOrEmail.replace(/\D/g, "");
      if (digits.length !== 11 || !digits.startsWith("01")) {
        setError("Enter a valid 11-digit BD mobile number starting with 01.");
        return;
      }
      if (!agreeTerms) {
        setError("Please agree to our Terms & Privacy Policy to continue.");
        return;
      }
    }

    if (password.trim().length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    setError("");
    setAuthenticatedUser(
      mode === "signup" ? fullName.trim() : phoneOrEmail.trim(),
    );
  }

  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 sm:py-14 lg:px-12 xl:px-16">
      <div className="mx-auto grid max-w-[1060px] grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Left Benefits Panel */}
        <div className="order-2 flex flex-col gap-6 rounded-[24px] bg-[#FFF5FA] p-6 border border-[#FF0080]/15 sm:p-8 lg:order-1 lg:col-span-5">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF0080] px-3.5 py-1 text-[11px] font-medium uppercase tracking-wider text-white">
              <Sparkles className="h-3.5 w-3.5" />
              BBQ K Shop Member Perks
            </span>
            <h2 className="mt-4 text-[24px] font-semibold leading-tight text-[#292129] sm:text-[28px]">
              Healthy, glowing Korean skincare awaits.
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-[#52454D]">
              Sign in or create a free account to unlock faster checkout, order
              tracking, and exclusive member rewards.
            </p>
          </div>

          <ul className="flex flex-col gap-4 text-[14px] text-[#333333]">
            <li className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#FF0080] shadow-xs">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <p className="font-medium text-[#292129]">
                  100% Authentic Korean Imports
                </p>
                <p className="text-[12.5px] text-[#52454D]">
                  Verified COSRX, Anua, SKIN1004, Beauty of Joseon &amp; more.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#FF0080] shadow-xs">
                <Gift className="h-5 w-5" />
              </span>
              <div>
                <p className="font-medium text-[#292129]">
                  Refer &amp; Earn ৳200 Credits
                </p>
                <p className="text-[12.5px] text-[#52454D]">
                  Get instant member vouchers &amp; referral discounts at checkout.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#FF0080] shadow-xs">
                <Truck className="h-5 w-5" />
              </span>
              <div>
                <p className="font-medium text-[#292129]">
                  Live Order &amp; Glow AI History
                </p>
                <p className="text-[12.5px] text-[#52454D]">
                  Access your custom skincare routine and delivery updates anytime.
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* Right Auth Card */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <div className="rounded-[24px] border border-[#333333]/18 bg-white p-5 shadow-[0_8px_24px_rgba(217,51,115,0.06)] sm:p-8">
            {authenticatedUser ? (
              <div className="flex flex-col items-center py-6 text-center">
                <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-[#FFE6F2] text-[#FF0080]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h1 className="text-[24px] font-semibold text-[#292129]">
                  Welcome, {authenticatedUser}!
                </h1>
                <p className="mt-2 max-w-md text-[14px] text-[#52454D]">
                  {mode === "signup"
                    ? "Your BBQ K Shop account is ready. Explore Winter Mega Sale deals or build your personalized Glow AI routine."
                    : "You are signed in and ready to shop."}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF0080] px-6 py-2.5 text-[14px] font-medium text-white hover:bg-[#e50073]"
                  >
                    <span>Shop Products</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/wishlist"
                    className="rounded-full border border-[#333333]/20 px-5 py-2.5 text-[14px] font-medium text-[#333333] hover:border-[#FF0080] hover:text-[#FF0080]"
                  >
                    View Wishlist
                  </Link>
                  <button
                    type="button"
                    onClick={() => setAuthenticatedUser(null)}
                    className="cursor-pointer rounded-full px-4 py-2.5 text-[13px] font-medium text-[#FF0080] hover:underline"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Tab Switcher */}
                <div className="mb-6 grid grid-cols-2 rounded-full bg-[#FFF5FA] p-1 border border-[#FF0080]/15">
                  <button
                    type="button"
                    onClick={() => switchMode("login")}
                    className={`cursor-pointer rounded-full py-2.5 text-[14px] font-medium transition ${
                      mode === "login"
                        ? "bg-[#FF0080] text-white shadow-xs"
                        : "text-[#52454D] hover:text-[#FF0080]"
                    }`}
                  >
                    Log In
                  </button>
                  <button
                    type="button"
                    onClick={() => switchMode("signup")}
                    className={`cursor-pointer rounded-full py-2.5 text-[14px] font-medium transition ${
                      mode === "signup"
                        ? "bg-[#FF0080] text-white shadow-xs"
                        : "text-[#52454D] hover:text-[#FF0080]"
                    }`}
                  >
                    Sign Up
                  </button>
                </div>

                <div className="mb-5">
                  <h1 className="text-[22px] font-semibold text-[#292129] sm:text-[26px]">
                    {mode === "login"
                      ? "Log in to your account"
                      : "Create your BBQ K Shop account"}
                  </h1>
                  <p className="mt-1 text-[14px] text-[#52454D]">
                    {mode === "login"
                      ? "Enter your mobile number or email to continue shopping."
                      : "Join thousands of K-beauty lovers across Bangladesh."}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
                  {mode === "signup" && (
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="auth-fullname"
                        className="text-[13px] font-medium text-[#292129]"
                      >
                        Full Name
                      </label>
                      <input
                        id="auth-fullname"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (error) setError("");
                        }}
                        placeholder="e.g. Rina Akter"
                        className="h-[46px] rounded-[10px] border border-[#333333]/20 px-4 text-[14px] text-[#1E1E1E] outline-none focus:border-[#FF0080]"
                      />
                    </div>
                  )}

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="auth-phone-email"
                      className="text-[13px] font-medium text-[#292129]"
                    >
                      {mode === "login"
                        ? "Mobile Number or Email"
                        : "Mobile Number"}
                    </label>
                    <input
                      id="auth-phone-email"
                      type="text"
                      value={phoneOrEmail}
                      onChange={(e) => {
                        setPhoneOrEmail(e.target.value);
                        if (error) setError("");
                      }}
                      placeholder={
                        mode === "login"
                          ? "01712345678 or name@example.com"
                          : "01712345678"
                      }
                      className="h-[46px] rounded-[10px] border border-[#333333]/20 px-4 text-[14px] text-[#1E1E1E] outline-none focus:border-[#FF0080]"
                    />
                  </div>

                  {mode === "signup" && (
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="auth-email"
                        className="text-[13px] font-medium text-[#292129]"
                      >
                        Email Address{" "}
                        <span className="font-normal text-[#8A8A8A]">
                          (Optional)
                        </span>
                      </label>
                      <input
                        id="auth-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="h-[46px] rounded-[10px] border border-[#333333]/20 px-4 text-[14px] text-[#1E1E1E] outline-none focus:border-[#FF0080]"
                      />
                    </div>
                  )}

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="auth-password"
                      className="text-[13px] font-medium text-[#292129]"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="auth-password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          if (error) setError("");
                        }}
                        placeholder="Minimum 6 characters"
                        className="h-[46px] w-full rounded-[10px] border border-[#333333]/20 px-4 pr-11 text-[14px] text-[#1E1E1E] outline-none focus:border-[#FF0080]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#666666] hover:text-[#FF0080]"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  {mode === "signup" && (
                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="auth-referral"
                        className="text-[13px] font-medium text-[#292129]"
                      >
                        Referral Code{" "}
                        <span className="font-normal text-[#8A8A8A]">
                          (Optional — get ৳200 off)
                        </span>
                      </label>
                      <input
                        id="auth-referral"
                        type="text"
                        value={referralCode}
                        onChange={(e) => setReferralCode(e.target.value)}
                        placeholder="e.g. BBQGLOW200"
                        className="h-[46px] rounded-[10px] border border-[#333333]/20 px-4 text-[14px] uppercase text-[#1E1E1E] outline-none placeholder:normal-case focus:border-[#FF0080]"
                      />
                    </div>
                  )}

                  {mode === "login" ? (
                    <div className="flex items-center justify-between text-[13px]">
                      <label className="flex cursor-pointer items-center gap-2 text-[#52454D]">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="accent-[#FF0080]"
                        />
                        <span>Keep me signed in</span>
                      </label>
                      <Link
                        href="/contact"
                        className="font-medium text-[#FF0080] hover:underline"
                      >
                        Forgot password?
                      </Link>
                    </div>
                  ) : (
                    <label className="flex cursor-pointer items-start gap-2 text-[13px] text-[#52454D]">
                      <input
                        type="checkbox"
                        checked={agreeTerms}
                        onChange={(e) => setAgreeTerms(e.target.checked)}
                        className="mt-0.5 accent-[#FF0080]"
                      />
                      <span>
                        I agree to BBQ K Shop&apos;s Terms &amp; Conditions and
                        Privacy Policy.
                      </span>
                    </label>
                  )}

                  {error ? (
                    <p className="rounded-[10px] bg-[#FF0080]/8 px-3.5 py-2.5 text-[13px] font-medium text-[#D9006C]">
                      {error}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    className="mt-1 flex h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF0080] text-[15px] font-medium text-white transition hover:bg-[#e50073]"
                  >
                    <span>
                      {mode === "login" ? "Log In" : "Create Account"}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
