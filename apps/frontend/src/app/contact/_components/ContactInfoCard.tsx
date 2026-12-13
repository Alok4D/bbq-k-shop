const CONTACT_ROWS = [
  {
    icon: "/images/contact/call.svg",
    label: "Call Us",
    value: "+880 1755-6465496",
    note: "Sat–Thu, 10:00 AM – 9:00 PM",
    href: "tel:+88017556465496",
  },
  {
    icon: "/images/contact/mail.svg",
    label: "Email Us",
    value: "bbqkshop@gmail.com",
    note: "We reply within 24 hours",
    href: "mailto:bbqkshop@gmail.com",
  },
  {
    icon: "/images/contact/whatsapp.svg",
    label: "WhatsApp",
    value: "+880 1755-6465496",
    note: "Chat with us anytime",
    href: "https://wa.me/88017556465496",
  },
  {
    icon: "/images/contact/location.svg",
    label: "Head Office",
    value: "House 52, Road 3A, Dhanmondi",
    note: "Dhaka 1209, Bangladesh",
    href: "https://maps.google.com/?q=House+52+Road+3A+Dhanmondi+Dhaka+1209",
  },
] as const;

const SOCIAL_ITEMS = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    icon: "/images/contact/facebook.svg",
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: "/images/contact/instagram.svg",
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    icon: "/images/contact/youtube.svg",
  },
] as const;

export default function ContactInfoCard() {
  return (
    <aside className="flex w-full shrink-0 flex-col gap-[18px] rounded-[12px] border border-[#E7DEE3] bg-white p-[20px] sm:gap-[20px] sm:p-[28px] lg:w-[420px]">
      <h2 className="text-[16px] font-semibold leading-normal text-[#292129] sm:text-[18px]">
        Contact Information
      </h2>

      <div className="flex flex-col gap-[18px] sm:gap-[20px]">
        {CONTACT_ROWS.map((row) => (
          <a
            key={row.label}
            href={row.href}
            target={row.href.startsWith("http") ? "_blank" : undefined}
            rel={row.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="group flex items-center gap-[12px] sm:gap-[14px]"
          >
            <div className="flex size-[40px] shrink-0 items-center justify-center rounded-[10px] bg-[#FDEFF6] sm:size-[44px]">
              <img
                src={row.icon}
                alt=""
                width={20}
                height={20}
                className="size-[18px] sm:size-[20px]"
              />
            </div>

            <div className="min-w-0 leading-normal">
              <p className="text-[12px] font-normal text-[#6B616B]">
                {row.label}
              </p>
              <p className="mt-[2px] text-[13px] font-semibold text-[#292129] transition-colors group-hover:text-[#FF0080] sm:text-[14px]">
                {row.value}
              </p>
              <p className="mt-[2px] text-[12px] font-normal text-[#6B616B]">
                {row.note}
              </p>
            </div>
          </a>
        ))}
      </div>

      <hr className="border-[#E7DEE3]" />

      <div className="flex items-center gap-[12px]">
        <span className="text-[13px] font-medium text-[#292129]">
          Follow Us
        </span>
        <div className="flex items-center gap-[12px]">
          {SOCIAL_ITEMS.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className="flex size-[36px] items-center justify-center rounded-full bg-[#FDEFF6] transition-transform hover:scale-105"
            >
              <img
                src={social.icon}
                alt=""
                width={17}
                height={17}
                className="size-[17px]"
              />
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
