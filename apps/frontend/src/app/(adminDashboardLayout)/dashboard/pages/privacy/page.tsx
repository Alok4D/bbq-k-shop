import PolicyPageEditor from "../_components/PolicyPageEditor";

export default function AdminPrivacyPage() {
  return (
    <PolicyPageEditor
      pageTitle="Privacy Policy"
      pageSubtitle="Edit customer data protection, cookies, and privacy disclosures."
      publicHref="/privacy"
      initialHeroTitle="Privacy Policy"
      initialLastUpdated="January 2027"
      initialSections={[
        {
          id: "p1",
          heading: "1. Information We Collect",
          content:
            "We collect your name, phone number, email address, and delivery address solely to process orders, provide parcel tracking, and personalize your K-Beauty experience.",
        },
        {
          id: "p2",
          heading: "2. Data Security & Sharing",
          content:
            "Your personal information is never sold to third parties. Delivery details are shared only with our trusted courier partners (Pathao, Steadfast, RedX) to fulfill your shipment.",
        },
      ]}
    />
  );
}
