"use client";

import { useState } from "react";
import AdminPageHeader from "../../_components/AdminPageHeader";
import ActivityFeedCard from "./_components/ActivityFeedCard";
import ActivityStatsSection from "./_components/ActivityStatsSection";
import EmployeeActivityTable from "./_components/EmployeeActivityTable";
import {
  EMPLOYEE_ACTIVITY_STATS,
  USER_ACTIVITY_STATS,
} from "./_components/userActivityData";

export default function UserActivityPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [range, setRange] = useState("Today");

  return (
    <div className="flex w-full min-w-0 flex-col gap-[24px]">
      <AdminPageHeader
        title="User Activity"
        subtitle="See everything your team does in the shop — live"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search user, order id..."
        range={range}
        onRangeChange={setRange}
      />

      <ActivityStatsSection
        title="User Activity"
        meta="Website customers · Last 24 hours"
        cards={USER_ACTIVITY_STATS}
      />

      <ActivityStatsSection
        title="Employee Activity"
        meta="12 team members"
        cards={EMPLOYEE_ACTIVITY_STATS}
      />

      <EmployeeActivityTable searchQuery={searchQuery} />

      <ActivityFeedCard searchQuery={searchQuery} />
    </div>
  );
}
