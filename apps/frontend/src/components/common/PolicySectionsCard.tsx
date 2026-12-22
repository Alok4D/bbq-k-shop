export interface PolicySectionItem {
  number: string;
  heading: string;
  paragraphs: string[];
}

interface PolicySectionsCardProps {
  sections: PolicySectionItem[];
}

export default function PolicySectionsCard({
  sections,
}: PolicySectionsCardProps) {
  return (
    <section className="flex flex-col divide-y divide-[#E7DEE3] rounded-[16px] border border-[#E7DEE3] bg-white px-5 py-2 sm:px-8">
      {sections.map((section) => (
        <div key={section.number} className="flex flex-col gap-2.5 py-5 sm:py-6">
          <h2 className="flex items-center gap-2.5 text-[17px] font-semibold text-[#292129] sm:text-[18px]">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[#FFE6F2] text-[12.5px] font-semibold text-[#FF0080]">
              {section.number}
            </span>
            <span>{section.heading}</span>
          </h2>
          {section.paragraphs.map((text) => (
            <p
              key={text}
              className="pl-9.5 text-[14px] leading-[1.7] text-[#52454D]"
            >
              {text}
            </p>
          ))}
        </div>
      ))}
    </section>
  );
}
