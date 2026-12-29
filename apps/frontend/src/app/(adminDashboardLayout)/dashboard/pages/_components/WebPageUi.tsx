export function CmsToggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-[22px] w-[40px] shrink-0 cursor-pointer rounded-full transition-colors ${
        checked ? "bg-[#FF0080]" : "bg-[#D9C7D1]"
      }`}
    >
      <span
        className={`absolute top-[3px] size-[16px] rounded-full bg-white shadow-sm transition-transform ${
          checked ? "left-[21px]" : "left-[3px]"
        }`}
      />
    </button>
  );
}

export function CmsStatsRow({
  items,
}: {
  items: { label: string; value: string }[];
}) {
  return (
    <section className="grid grid-cols-1 gap-[16px] sm:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col gap-[6px] rounded-[12px] border border-[#E7DEE3] bg-white px-[20px] py-[16px]"
        >
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#9E8C99]">
            {item.label}
          </p>
          <p className="text-[24px] font-semibold leading-tight text-[#292129]">
            {item.value}
          </p>
        </div>
      ))}
    </section>
  );
}
