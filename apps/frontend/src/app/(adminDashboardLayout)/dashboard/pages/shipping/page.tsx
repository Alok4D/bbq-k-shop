import PolicyPageEditor from "../_components/PolicyPageEditor";

export default function AdminShippingPolicyPage() {
  return (
    <PolicyPageEditor
      pageTitle="Shipping & Delivery"
      pageSubtitle="Update nationwide delivery timelines, courier partners, and shipping guidelines."
      publicHref="/shipping"
      initialHeroTitle="Shipping & Delivery Policy"
      initialLastUpdated="January 2027"
      initialSections={[
        {
          id: "s1",
          heading: "1. Inside Dhaka Delivery",
          content:
            "Standard delivery inside Dhaka Metro takes 24–48 hours with a flat delivery charge of ৳80.",
        },
        {
          id: "s2",
          heading: "2. Outside Dhaka Delivery",
          content:
            "Nationwide delivery outside Dhaka takes 2–4 working days via Pathao, Steadfast, or RedX with a delivery charge of ৳150.",
        },
      ]}
    />
  );
}
