import PolicyPageEditor from "../_components/PolicyPageEditor";

export default function AdminTermsPage() {
  return (
    <PolicyPageEditor
      pageTitle="Terms & Conditions"
      pageSubtitle="Manage storefront terms of service, order rules, and referral program policies."
      publicHref="/terms"
      initialHeroTitle="Terms & Conditions"
      initialLastUpdated="January 2027"
      initialSections={[
        {
          id: "t1",
          heading: "1. Product Authenticity & Pricing",
          content:
            "All Korean skincare and beauty products sold on BBQ K Shop are 100% authentic and sourced directly from authorized Korean distributors. Prices are listed in BDT (৳) and include applicable VAT.",
        },
        {
          id: "t2",
          heading: "2. Orders & Cash on Delivery",
          content:
            "Orders placed with Cash on Delivery are confirmed via phone/SMS verification. BBQ K Shop reserves the right to cancel suspicious or duplicate orders.",
        },
        {
          id: "t3",
          heading: "3. Referral Points & Rewards",
          content:
            "Referral points are credited only after a referred customer's order is marked as Delivered. Self-referrals and cancelled orders do not qualify for reward points.",
        },
      ]}
    />
  );
}
