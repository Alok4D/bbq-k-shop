interface BlogSummaryCalloutProps {
  summary: string;
}

export default function BlogSummaryCallout({
  summary,
}: BlogSummaryCalloutProps) {
  return (
    <div className="relative overflow-hidden rounded-[16px] bg-[#333333]/6 py-[20px] pl-[30px] pr-[24px]">
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-[10px] bg-[#FF0080]"
      />
      <p className="text-[14px] font-normal leading-[1.6] text-[#333333]/80 sm:text-[16px]">
        {summary}
      </p>
    </div>
  );
}
