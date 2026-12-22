import type { Metadata } from "next";
import InfoPageShell from "@/components/common/InfoPageShell";
import PolicySectionsCard, {
  type PolicySectionItem,
} from "@/components/common/PolicySectionsCard";

export const metadata: Metadata = {
  title: "Terms & Conditions | BBQ K Shop",
  description:
    "Read the terms and conditions governing orders, pricing, delivery, promotions, and website use at BBQ K Shop.",
};

const TERMS_SECTIONS: PolicySectionItem[] = [
  {
    number: "1",
    heading: "General & Acceptance of Terms",
    paragraphs: [
      "Welcome to BBQ K Shop. By accessing or placing an order through our website or official social channels, you agree to comply with these Terms & Conditions.",
    ],
  },
  {
    number: "2",
    heading: "Product Authenticity, Pricing & Availability",
    paragraphs: [
      "All prices are listed in Bangladeshi Taka (৳ / BDT) and include applicable promotional markdowns shown at the time of checkout.",
      "While we ensure accurate product descriptions and stock availability, BBQ K Shop reserves the right to cancel or adjust orders in case of an unexpected stock-out or pricing error, with prompt customer notification.",
    ],
  },
  {
    number: "3",
    heading: "Orders, Delivery & Cash on Delivery",
    paragraphs: [
      "Once you place an order, our team may verify your phone number and delivery address prior to dispatch via Pathao, Steadfast, or RedX.",
      "Standard delivery charges (৳80 Inside Dhaka, ৳150 Outside Dhaka) are clearly itemized before final order confirmation.",
    ],
  },
  {
    number: "4",
    heading: "Promotions, Coupons & Refer & Earn Rewards",
    paragraphs: [
      "Discount coupons, Winter Mega Sale markdowns, and Refer & Earn credits apply strictly according to active campaign eligibility and cannot be exchanged for cash.",
    ],
  },
  {
    number: "5",
    heading: "Skincare Guidance & Glow AI Disclaimer",
    paragraphs: [
      "Glow AI skin analysis, Skin Quiz recommendations, and Skin School guides are informational beauty tools designed to help you choose suitable formulas and do not replace professional medical dermatology advice.",
    ],
  },
  {
    number: "6",
    heading: "Governing Law",
    paragraphs: [
      "These terms are governed by the applicable laws of the People's Republic of Bangladesh. Any disputes shall be resolved in the appropriate courts of Dhaka, Bangladesh.",
    ],
  },
];

export default function TermsPage() {
  return (
    <InfoPageShell
      breadcrumbLabel="Terms & Conditions"
      badge="Legal"
      titlePrefix="Terms &"
      titleHighlight="Conditions"
      subtitle="Clear, fair guidelines for shopping, delivery, campaigns, and rewards on BBQ K Shop."
      metaNote="Effective: December 2026"
    >
      <PolicySectionsCard sections={TERMS_SECTIONS} />
    </InfoPageShell>
  );
}
