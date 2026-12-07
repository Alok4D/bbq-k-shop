import Link from "next/link";
import Image from "next/image";

interface ConsultExpertProps {
  appointmentHref?: string;
}

export default function ConsultExpert({
  appointmentHref = "/appointment",
}: ConsultExpertProps) {
  return (
    <section className="w-full bg-white py-6 sm:py-10">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="relative overflow-hidden rounded-[16px] bg-[#f9e2e2] lg:min-h-[340px]">
          {/* Background Wave Texture */}
          <Image
            src="/images/consult-expert/consult-bg.png"
            alt=""
            fill
            sizes="(max-width: 1440px) 100vw, 1440px"
            className="pointer-events-none object-cover object-center"
          />

          {/* Soft Left White Glow for Text Readability */}
          <div
            className="pointer-events-none absolute left-0 top-1/2 h-[420px] w-[317px] -translate-y-1/2 bg-white blur-[120px]"
            aria-hidden="true"
          />

          {/* Foreground Content */}
          <div className="relative z-10 flex flex-col gap-6 p-6 sm:p-8 lg:min-h-[340px] lg:flex-row lg:items-end lg:gap-[50px] xl:gap-[70px] lg:px-[40px] lg:py-[36px] lg:pr-[390px] xl:pr-[420px]">
            {/* Left: Heading, Expert Info & CTA */}
            <div className="flex max-w-[554px] flex-col items-start gap-5 sm:gap-[28px]">
              <div className="flex w-full flex-col items-start gap-4 sm:gap-[20px]">
                <h2 className="font-serif text-[28px] font-bold leading-[1.3] sm:text-[36px] lg:text-[44px]">
                  <span className="text-[#FF0080]">Consult with Beauty </span>
                  <span className="text-[#333333]">Expert</span>
                </h2>

                {/* Expert Name & Title */}
                <div className="flex items-start gap-[10px]">
                  <div
                    className="h-[54px] w-[6px] shrink-0 rounded-r-[16px] bg-[#333333] sm:h-[66px]"
                    aria-hidden="true"
                  />
                  <div className="flex flex-col gap-[4px] sm:gap-[6px] leading-[1.3]">
                    <p className="text-[20px] font-medium text-[#FF0080] sm:text-[24px] lg:text-[28px]">
                      FARZANA RAHMAN
                    </p>
                    <p className="text-[14px] font-normal text-[#333333] sm:text-[16px]">
                      Managing Director, BBQ K Shop
                    </p>
                  </div>
                </div>
              </div>

              {/* Subtext + CTA */}
              <div className="flex max-w-[350px] flex-col items-start gap-[12px]">
                <p className="text-[13px] leading-[1.3] text-[#333333]/80 sm:text-[14px]">
                  Personalized skin &amp; hair solutions tailored just for you.
                </p>

                <Link
                  href={appointmentHref}
                  className="inline-flex h-[44px] items-center gap-[8px] rounded-[48px] bg-[#FF0080] px-[22px] text-[14px] font-medium leading-[1.3] text-white transition-colors hover:bg-[#E00874] sm:h-[48px] sm:px-[26px] sm:text-[16px]"
                >
                  <span className="whitespace-nowrap">
                    Book Your Appointment Now
                  </span>
                  <span className="inline-flex size-[20px] shrink-0 items-center justify-center">
                    <img
                      src="/images/consult-expert/arrow-right.svg"
                      alt=""
                      width={12}
                      height={14}
                      className="-rotate-90"
                    />
                  </span>
                </Link>
              </div>
            </div>

            {/* Middle: Experience & Rating Card + Mobile Portrait */}
            <div className="flex flex-wrap items-end justify-between gap-4 lg:contents">
              <div className="flex shrink-0 items-center rounded-[12px] bg-white px-[28px] py-[14px] sm:px-[40px] sm:py-[16px]">
                <div className="flex w-[88px] flex-col items-center gap-[6px]">
                  <div className="flex size-[48px] items-center justify-center rounded-full bg-[#FF0080]/10">
                    <img
                      src="/images/consult-expert/experience-icon.svg"
                      alt=""
                      width={24}
                      height={24}
                    />
                  </div>

                  <div className="flex w-full flex-col items-center gap-[8px]">
                    <div className="flex flex-col items-center gap-[4px] whitespace-nowrap text-[14px] leading-[1.3]">
                      <p className="text-center font-medium text-[#FF0080]">
                        10+Years
                      </p>
                      <p className="font-normal text-[#333333]/80">
                        Experienced
                      </p>
                    </div>

                    <div
                      className="flex items-center gap-[2px]"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, index) => (
                        <img
                          key={index}
                          src="/images/consult-expert/star.svg"
                          alt=""
                          width={15}
                          height={14}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile / Tablet Portrait */}
              <div className="relative -mb-6 h-[220px] w-[230px] shrink-0 sm:-mb-8 sm:h-[260px] sm:w-[275px] lg:hidden">
                <Image
                  src="/images/consult-expert/expert-portrait.png"
                  alt="Farzana Rahman - Beauty Expert"
                  fill
                  sizes="275px"
                  className="object-contain object-bottom"
                />
              </div>
            </div>
          </div>

          {/* Desktop Right Portrait */}
          <div className="pointer-events-none hidden lg:block lg:absolute lg:right-[20px] xl:right-[40px] lg:top-[-14px] lg:h-[353px] lg:w-[372px]">
            <Image
              src="/images/consult-expert/expert-portrait.png"
              alt="Farzana Rahman - Beauty Expert"
              fill
              sizes="372px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
