"use client";

import { useState } from "react";
import CourierCoverageCard from "./_components/CourierCoverageCard";
import DashboardBottomWidgets from "./_components/DashboardBottomWidgets";
import DashboardHeader from "./_components/DashboardHeader";
import DashboardStatsRow from "./_components/DashboardStatsRow";
import IncompleteCheckoutCard from "./_components/IncompleteCheckoutCard";
import NewVsRepeatCard from "./_components/NewVsRepeatCard";
import OrderSourceCard from "./_components/OrderSourceCard";
import OrderStatusCard from "./_components/OrderStatusCard";
import OrderTrendChart from "./_components/OrderTrendChart";
import OrdersByDistrictCard from "./_components/OrdersByDistrictCard";

export default function AdminDashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [range, setRange] = useState("Last 30 Days");

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <DashboardHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        range={range}
        onRangeChange={setRange}
      />

      <DashboardStatsRow />

      <div className="grid grid-cols-1 gap-[16px] xl:grid-cols-2">
        <OrderStatusCard />
        <OrderSourceCard />
      </div>

      <OrderTrendChart />

      <div className="grid grid-cols-1 gap-[16px] xl:grid-cols-[minmax(0,736fr)_minmax(320px,372fr)]">
        <OrdersByDistrictCard />
        <CourierCoverageCard />
      </div>

      <div className="grid grid-cols-1 gap-[16px] xl:grid-cols-[minmax(0,736fr)_minmax(320px,372fr)]">
        <IncompleteCheckoutCard />
        <NewVsRepeatCard />
      </div>

      <DashboardBottomWidgets />
    </div>
  );
}
