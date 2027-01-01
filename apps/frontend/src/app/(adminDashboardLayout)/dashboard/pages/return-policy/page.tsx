import PolicyPageEditor from "../_components/PolicyPageEditor";

export default function AdminReturnPolicyPage() {
  return (
    <PolicyPageEditor
      pageTitle="Return & Refund"
      pageSubtitle="Configure damaged-item reporting window, exchange rules, and refund timelines."
      publicHref="/return-policy"
      initialHeroTitle="Return & Refund Policy"
      initialLastUpdated="January 2027"
      initialSections={[
        {
          id: "r1",
          heading: "1. 7-Day Damaged or Wrong Item Guarantee",
          content:
            "If you receive a damaged, leaked, or wrong product, please report it within 7 working days with an unboxing photo or video for a free replacement or full refund.",
        },
        {
          id: "r2",
          heading: "2. Hygiene & Opened Products",
          content:
            "Due to skincare hygiene standards, opened or used products cannot be returned unless there is a verified manufacturing defect.",
        },
      ]}
    />
  );
}
