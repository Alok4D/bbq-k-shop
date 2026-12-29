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
    <div className="flex flex-col gap-[20px]">
      <DashboardHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        range={range}
        onRangeChange={setRange}
      />

      <DashboardStatsRow />

      <OrderTrendChart />

      <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-2">
        <OrderStatusCard />
        <OrderSourceCard />
      </div>

      <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
        <OrdersByDistrictCard />
        <CourierCoverageCard />
      </div>

      <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
        <IncompleteCheckoutCard />
        <NewVsRepeatCard />
      </div>

      <DashboardBottomWidgets />
    </div>
  );
}
