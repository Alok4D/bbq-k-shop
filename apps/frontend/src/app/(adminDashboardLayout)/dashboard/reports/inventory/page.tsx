"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, Ban, Layers } from "lucide-react";
import ReportHeader from "../_components/ReportHeader";
import {
  INVENTORY_HIGH,
  INVENTORY_LOW,
  INVENTORY_OUT,
} from "../_components/reportsData";

export default function InventoryReportPage() {
  return (
    <div className="flex w-full min-w-0 flex-col gap-[20px]">
      <ReportHeader />

      <div className="rounded-[12px] border border-[#E7DEE3] bg-white px-[20px] py-[16px]">
        <h2 className="text-[17px] font-semibold text-[#292129]">
          Inventory Report
        </h2>
        <p className="text-[12px] text-[#9E8C99]">Stock status · 3 Dec 2026</p>
      </div>

      {/* 4 Accent Left-Bar KPI Cards */}
      <section className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Stock Value (Cost)", value: "৳ 32,45,800", sub: "48,250 units on hand", bar: "#2E90FA", valColor: "#292129" },
          { label: "Stock Value (Retail)", value: "৳ 45,86,400", sub: "৳ 13,40,600 potential profit", bar: "#2FA84F", valColor: "#292129" },
          { label: "Low Stock", value: "46", sub: "at or below 10 units", bar: "#F59E0B", valColor: "#292129" },
          { label: "Out of Stock", value: "18", sub: "2,330 of 2,348 in stock", bar: "#F04438", valColor: "#F04438" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-[14px] rounded-[12px] border border-[#E7DEE3] bg-white p-[18px]"
          >
            <span
              className="h-[46px] w-[4px] shrink-0 rounded-full"
              style={{ backgroundColor: stat.bar }}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#9E8C99]">
                {stat.label}
              </p>
              <p
                className="mt-1 text-[22px] font-semibold leading-tight"
                style={{ color: stat.valColor }}
              >
                {stat.value}
              </p>
              <p className="mt-1 text-[11.5px] text-[#9E8C99]">{stat.sub}</p>
            </div>
          </div>
        ))}
      </section>

      {/* 3 Stock Columns */}
      <div className="grid grid-cols-1 gap-[18px] xl:grid-cols-3">
        {/* High Stock */}
        <section className="flex flex-col rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex size-[36px] items-center justify-center rounded-[10px] bg-[#EFF6FF] text-[#2E90FA]">
              <Layers className="size-4.5" />
            </span>
            <div>
              <h2 className="text-[15.5px] font-semibold text-[#292129]">
                High stock
              </h2>
              <p className="text-[12px] text-[#9E8C99]">Most units in stock</p>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-3">
            {INVENTORY_HIGH.map((item) => (
              <div key={item.name} className="flex items-center gap-3">
                <span className="flex size-[34px] shrink-0 items-center justify-center rounded-[8px] bg-[#FDEFF6] text-[12px] font-semibold text-[#FF0080]">
                  {item.initial}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-[#292129]">
                    {item.name}
                  </p>
                  <p className="text-[11.5px] text-[#9E8C99]">{item.meta}</p>
                </div>
                <p className="shrink-0 whitespace-nowrap text-[12.5px] font-semibold text-[#292129]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <Link
            href="/dashboard/products"
            className="mt-4 inline-flex items-center justify-center gap-1.5 border-t border-[#F0E7EC] pt-3 text-[12.5px] font-semibold text-[#FF0080] hover:underline"
          >
            View All <ArrowRight className="size-3.5" />
          </Link>
        </section>

        {/* Low Stock */}
        <section className="flex flex-col rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex size-[36px] items-center justify-center rounded-[10px] bg-[#FFF8E8] text-[#F59E0B]">
              <AlertTriangle className="size-4.5" />
            </span>
            <div>
              <h2 className="text-[15.5px] font-semibold text-[#292129]">
                Low stock
              </h2>
              <p className="text-[12px] text-[#9E8C99]">At or below 10 units</p>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-3">
            {INVENTORY_LOW.map((item) => (
              <div key={item.name} className="flex items-center gap-3">
                <span className="flex size-[34px] shrink-0 items-center justify-center rounded-[8px] bg-[#FDEFF6] text-[12px] font-semibold text-[#FF0080]">
                  {item.initial}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-[#292129]">
                    {item.name}
                  </p>
                  <p className="text-[11.5px] text-[#9E8C99]">{item.meta}</p>
                </div>
                <span className="shrink-0 text-[12.5px] font-semibold text-[#D97706]">
                  {item.status}
                </span>
              </div>
            ))}
          </div>

          <Link
            href="/dashboard/products"
            className="mt-4 inline-flex items-center justify-center gap-1.5 border-t border-[#F0E7EC] pt-3 text-[12.5px] font-semibold text-[#FF0080] hover:underline"
          >
            View All <ArrowRight className="size-3.5" />
          </Link>
        </section>

        {/* Out of Stock */}
        <section className="flex flex-col rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]">
          <div className="mb-4 flex items-center gap-3">
            <span className="flex size-[36px] items-center justify-center rounded-[10px] bg-[#FEF2F2] text-[#F04438]">
              <Ban className="size-4.5" />
            </span>
            <div>
              <h2 className="text-[15.5px] font-semibold text-[#292129]">
                Out of stock
              </h2>
              <p className="text-[12px] text-[#9E8C99]">Needs reordering</p>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-3">
            {INVENTORY_OUT.map((item) => (
              <div key={item.name} className="flex items-center gap-3">
                <span className="flex size-[34px] shrink-0 items-center justify-center rounded-[8px] bg-[#FDEFF6] text-[12px] font-semibold text-[#FF0080]">
                  {item.initial}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-[#292129]">
                    {item.name}
                  </p>
                  <p className="text-[11.5px] text-[#9E8C99]">{item.meta}</p>
                </div>
                <span className="shrink-0 text-[12.5px] font-semibold text-[#F04438]">
                  Out
                </span>
              </div>
            ))}
          </div>

          <Link
            href="/dashboard/products"
            className="mt-4 inline-flex items-center justify-center gap-1.5 border-t border-[#F0E7EC] pt-3 text-[12.5px] font-semibold text-[#FF0080] hover:underline"
          >
            View All <ArrowRight className="size-3.5" />
          </Link>
        </section>
      </div>
    </div>
  );
}
