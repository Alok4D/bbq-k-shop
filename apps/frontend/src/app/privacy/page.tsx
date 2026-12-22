import type { Metadata } from "next";
import InfoPageShell from "@/components/common/InfoPageShell";
import PolicySectionsCard, {
  type PolicySectionItem,
} from "@/components/common/PolicySectionsCard";

export const metadata: Metadata = {
  title: "Privacy Policy | BBQ K Shop",
  description:
    "How BBQ K Shop collects, protects, and uses your contact and order details safely for skincare shopping and delivery.",
};

const PRIVACY_SECTIONS: PolicySectionItem[] = [
  {
    number: "1",
    heading: "Information We Collect",
    paragraphs: [
      "When you place an order, subscribe to our newsletter, book a consultation, or use Skin Quiz / Glow AI, we collect only the details needed to serve you — such as your name, phone number, delivery address, and optional skin concern preferences.",
    ],
  },
  {
    number: "2",
    heading: "How We Use Your Information",
    paragraphs: [
      "Your details are used strictly to verify and deliver your orders via our courier partners (Pathao, Steadfast, RedX), provide customer support, and remember items in your shopping cart.",
      "If you subscribe to our newsletter, we send occasional restock alerts and Winter Mega Sale offers. You can unsubscribe anytime.",
    ],
  },
  {
    number: "3",
    heading: "Data Sharing & Protection",
    paragraphs: [
      "We never sell, rent, or trade your personal phone number or address to third-party marketers. Only essential delivery fields are shared with the selected courier solely to complete parcel handoff.",
    ],
  },
  {
    number: "4",
    heading: "Cookies & Local Browser Storage",
    paragraphs: [
      "BBQ K Shop uses browser storage (`localStorage` / `sessionStorage`) to keep your shopping bag items, wishlist, and recent order confirmation summary available smoothly across visits.",
    ],
  },
  {
    number: "5",
    heading: "Your Rights & Contact",
    paragraphs: [
      "You may request correction or deletion of your order contact information anytime by emailing bbqkshop@gmail.com or messaging our official support channels.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <InfoPageShell
      breadcrumbLabel="Privacy Policy"
      badge="Your Data Matters"
      titlePrefix="Privacy"
      titleHighlight="Policy"
      subtitle="We respect your privacy and handle your personal and delivery details responsibly."
      metaNote="Updated: December 2026"
    >
      <PolicySectionsCard sections={PRIVACY_SECTIONS} />
    </InfoPageShell>
  );
}
