export interface CustomerKpiItem {
  label: string;
  value: string;
}

interface CustomerKpiRowProps {
  items: CustomerKpiItem[];
}

export default function CustomerKpiRow({ items }: CustomerKpiRowProps) {
  return (
    <section className="grid grid-cols-1 gap-[16px] sm:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col gap-[8px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px]"
        >
          <p className="text-[13px] font-normal text-[#6B616B]">{item.label}</p>
          <p className="text-[26px] font-semibold leading-tight text-[#292129] sm:text-[28px]">
            {item.value}
          </p>
        </div>
      ))}
    </section>
  );
}
