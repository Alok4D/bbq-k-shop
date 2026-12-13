"use client";

import { useState } from "react";
import ContactFormCard from "./ContactFormCard";
import ContactInfoCard from "./ContactInfoCard";
import StoreLocationsSection from "./StoreLocationsSection";

type MobileTab = "contact" | "stores";

export default function ContactPageView() {
  const [activeMobileTab, setActiveMobileTab] = useState<MobileTab>("contact");

  return (
    <div className="w-full bg-[#FBF5F8] py-8 sm:py-[44px]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-16">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-[24px] sm:gap-[28px]">
          {/* Page Header */}
          <div className="flex flex-col gap-[6px] sm:gap-[8px]">
            <h1 className="text-[24px] font-bold leading-normal text-[#292129] sm:text-[32px] sm:font-semibold sm:text-[#333333]">
              Contact Us
            </h1>
            <p className="text-[13px] font-normal leading-[1.5] text-[#333333]/80 sm:text-[14px] sm:text-[#6B616B]">
              Questions about an order, a product, or your skin? Send us a
              message or visit one of our stores.
            </p>
          </div>

          {/* Mobile Toggle Pills (Figma node 580:1857) */}
          <div className="flex items-center gap-[10px] md:hidden">
            <button
              type="button"
              onClick={() => setActiveMobileTab("contact")}
              className={`inline-flex h-[44px] flex-1 items-center justify-center gap-[8px] rounded-full text-[14px] font-medium transition-colors ${
                activeMobileTab === "contact"
                  ? "bg-[#FF0080] text-white"
                  : "border border-[#333333]/20 bg-white text-[#333333]"
              }`}
            >
              <img
                src="/images/contact/tab-contact.svg"
                alt=""
                width={18}
                height={18}
                className={`size-[18px] ${
                  activeMobileTab === "contact" ? "" : "brightness-0 opacity-80"
                }`}
              />
              <span>Contact</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveMobileTab("stores")}
              className={`inline-flex h-[44px] flex-1 items-center justify-center gap-[8px] rounded-full text-[14px] font-medium transition-colors ${
                activeMobileTab === "stores"
                  ? "bg-[#FF0080] text-white"
                  : "border border-[#333333]/20 bg-white text-[#333333]"
              }`}
            >
              <img
                src="/images/contact/tab-store.svg"
                alt=""
                width={18}
                height={18}
                className={`size-[18px] ${
                  activeMobileTab === "stores" ? "brightness-0 invert" : ""
                }`}
              />
              <span>Store Locations</span>
            </button>
          </div>

          {/* Contact Form + Info Cards (Always shown on md+, tab-controlled on mobile) */}
          <div
            className={`flex-col items-start gap-[24px] lg:flex-row ${
              activeMobileTab === "contact" ? "flex" : "hidden md:flex"
            }`}
          >
            <ContactFormCard />
            <ContactInfoCard />
          </div>

          {/* Store Locations Section (Always shown below on md+, tab-controlled on mobile) */}
          <div
            className={`pt-2 sm:pt-4 ${
              activeMobileTab === "stores" ? "block" : "hidden md:block"
            }`}
          >
            <StoreLocationsSection showHeading={true} />
          </div>
        </div>
      </div>
    </div>
  );
}
