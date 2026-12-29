import { KPI_STATS } from "./dashboardData";

export default function DashboardStatsRow() {
  return (
    <section
      aria-label="Key metrics"
      className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 xl:grid-cols-4"
    >
      {KPI_STATS.map((stat) => (
        <div
          key={stat.id}
          className="flex flex-col gap-[8px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]"
        >
          <p className="text-[14px] font-normal text-[#6B616B]">
            {stat.label}
          </p>
          <p className="text-[28px] font-semibold leading-tight text-[#292129] sm:text-[32px]">
            {stat.value}
          </p>
          <div className="flex items-center gap-[6px] text-[12px]">
            <span
              className={`font-medium ${
                stat.positive ? "text-[#2FA84F]" : "text-[#F04438]"
              }`}
            >
              {stat.trend}
            </span>
            <span className="font-normal text-[#9E8C99]">
              {stat.comparison}
            </span>
          </div>
        </div>
      ))}
    </section>
  );
}
