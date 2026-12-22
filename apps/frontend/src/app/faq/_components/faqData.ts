export interface GeneralFaqItem {
  id: string;
  category:
    | "Orders & Delivery"
    | "Authenticity & Products"
    | "Returns & Refunds"
    | "Skincare & Glow AI";
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES = [
  "All",
  "Orders & Delivery",
  "Authenticity & Products",
  "Returns & Refunds",
  "Skincare & Glow AI",
] as const;

export const GENERAL_FAQS: GeneralFaqItem[] = [
  {
    id: "auth-1",
    category: "Authenticity & Products",
    question: "Are all products at BBQ K Shop 100% original Korean products?",
    answer:
      "Yes! Every product is sourced directly from authorized Korean distributors and verified brand partners. You can verify batch codes on packaging, and we stand behind a 100% authenticity guarantee.",
  },
  {
    id: "auth-2",
    category: "Authenticity & Products",
    question: "How do I know which skincare product suits my skin type?",
    answer:
      "You can browse by Skin Type on our homepage, take our quick Skin Quiz (/skin-quiz), use Glow AI (/glow-ai) for personalized suggestions, or chat directly with our skincare team on WhatsApp.",
  },
  {
    id: "del-1",
    category: "Orders & Delivery",
    question: "What are the delivery charges and delivery times across Bangladesh?",
    answer:
      "Inside Dhaka delivery charge is ৳80 with delivery in 1–2 business days. Outside Dhaka delivery charge is ৳150 with delivery in 2–4 business days via Pathao, Steadfast, or RedX.",
  },
  {
    id: "del-2",
    category: "Orders & Delivery",
    question: "Is Cash on Delivery (COD) available?",
    answer:
      "Yes, Cash on Delivery is available all over Bangladesh. Simply place your order at checkout and pay when your parcel arrives at your doorstep.",
  },
  {
    id: "del-3",
    category: "Orders & Delivery",
    question: "How can I track my order after placing it?",
    answer:
      "Click 'Track Order' in the top bar (or visit /track-order) and enter your Order ID (e.g. GMK-009715) and phone number to view live dispatch status.",
  },
  {
    id: "ret-1",
    category: "Returns & Refunds",
    question: "What if I receive a damaged, leaking, or wrong item?",
    answer:
      "Please report any damaged or wrong item within 7 working days of delivery along with a short unboxing video or clear photos via WhatsApp or Contact Us. We arrange a free replacement or full refund promptly.",
  },
  {
    id: "ret-2",
    category: "Returns & Refunds",
    question: "Can I return an opened skincare product if it doesn't suit me?",
    answer:
      "For hygiene and safety reasons, opened or used skincare products cannot be returned unless the item arrived damaged, defective, or incorrect.",
  },
  {
    id: "glow-1",
    category: "Skincare & Glow AI",
    question: "Is the Glow AI skin consultation free to use?",
    answer:
      "Yes, Glow AI and the Skin Quiz are 100% free! You can also book a 1-on-1 appointment with our skincare specialist on /appointment or visit our Dhanmondi flagship store.",
  },
];
